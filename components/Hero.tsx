import React, { useContext } from 'react';
import { LanguageContext } from '../App';
import { CONTACT } from '../site';
import { hero } from '../content';
import ExternalLink from './ExternalLink';

// Downloads the CV and opens the on-site viewer in a new tab.
const openCv = (event: React.MouseEvent<HTMLAnchorElement>) => {
  event.preventDefault();

  const downloadLink = document.createElement('a');
  downloadLink.href = '/resume.pdf';
  downloadLink.download = 'MahdiMosaviResume.pdf';
  document.body.appendChild(downloadLink);
  downloadLink.click();
  document.body.removeChild(downloadLink);

  window.open('/resume', '_blank', 'noopener,noreferrer');
};

const button =
  'inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium transition-colors';
const primary = `${button} bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300`;
const secondary = `${button} border border-zinc-200 text-zinc-900 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-900`;
const textLink =
  'text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100';

const Hero: React.FC = () => {
  const { lang, t } = useContext(LanguageContext);

  return (
    <section id="top" className="px-6 pb-16 pt-16 md:pb-24 md:pt-24">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center gap-5">
          <img
            src="/avatar.webp"
            width={320}
            height={320}
            alt="Mahdi Mosavi"
            className="h-20 w-20 shrink-0 rounded-full object-cover ring-1 ring-zinc-200 dark:ring-zinc-800"
          />
          <div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Mahdi Mosavi</h1>
            <p className="mt-1 text-zinc-500 dark:text-zinc-400">{hero.tagline[lang]}</p>
          </div>
        </div>

        <p className="mt-10 inline-flex items-center gap-2 rounded-full border border-zinc-200 px-3 py-1 text-sm text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
          <span aria-hidden="true" className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          {hero.status[lang]}
        </p>

        <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          {hero.paragraphs.map((paragraph) => (
            <p key={paragraph.en}>{paragraph[lang]}</p>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a href="/resume" onClick={openCv} className={primary}>
            {t.downloadCv}
          </a>
          <a href={`mailto:${CONTACT.email}`} className={secondary}>
            {t.emailMe}
          </a>
          <span className="flex items-center gap-5 px-1">
            <ExternalLink href={CONTACT.linkedin} className={textLink}>
              LinkedIn
            </ExternalLink>
            <ExternalLink href={CONTACT.github} className={textLink}>
              GitHub
            </ExternalLink>
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
