import React, { useEffect, useRef, useState } from 'react';
import ThemeButton from './ThemeButton';

const RESUME_PDF_URL = '/resume.pdf';
const RESUME_DOWNLOAD_NAME = 'MahdiMosaviResume.pdf';

// Draws the first page of the CV on a canvas so the whole page is always visible.
const ResumeViewer: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    document.title = 'Mahdi Mosavi CV';
    let cancelled = false;

    (async () => {
      try {
        // The legacy build works in more browsers (the normal build needs very new JavaScript features).
        const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');
        pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
          'pdfjs-dist/legacy/build/pdf.worker.min.mjs',
          import.meta.url,
        ).toString();

        const doc = await pdfjsLib.getDocument({ url: RESUME_PDF_URL }).promise;
        const page = await doc.getPage(1);
        if (cancelled) return;

        const viewport = page.getViewport({ scale: 2.5 });
        const canvas = canvasRef.current;
        const context = canvas?.getContext('2d');
        if (!canvas || !context) return;

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        await page.render({ canvas, canvasContext: context, viewport }).promise;
      } catch (err) {
        console.error('Could not show the CV', err);
        if (!cancelled) setError(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-zinc-100 text-zinc-900 antialiased dark:bg-zinc-950 dark:text-zinc-100">
      <header className="flex h-14 items-center justify-between gap-4 border-b border-zinc-200 bg-white px-6 dark:border-zinc-800 dark:bg-zinc-900">
        <a href="/" className="text-sm font-semibold tracking-tight hover:text-zinc-600 dark:hover:text-zinc-300">
          Mahdi Mosavi
        </a>
        <div className="flex items-center gap-2">
          <ThemeButton />
          <a
            href={RESUME_PDF_URL}
            download={RESUME_DOWNLOAD_NAME}
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            Download PDF
          </a>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center p-4">
        {error ? (
          <p className="text-center">
            The CV could not be shown here.{' '}
            <a href={RESUME_PDF_URL} className="font-medium underline underline-offset-4">
              Open the PDF
            </a>{' '}
            instead.
          </p>
        ) : (
          // In dark mode the page is shown inverted (white paper becomes dark gray). The PDF file itself stays white.
          <canvas
            ref={canvasRef}
            aria-label="CV of Mahdi Mosavi"
            className="h-auto max-h-[calc(100vh-5.5rem)] w-auto max-w-full rounded-md bg-white shadow-sm ring-1 ring-zinc-200 transition-[filter] duration-300 dark:shadow-none dark:ring-zinc-200 dark:[filter:invert(0.9)_hue-rotate(180deg)]"
          />
        )}
      </main>
    </div>
  );
};

export default ResumeViewer;
