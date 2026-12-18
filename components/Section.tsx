import React from 'react';

// One part of the page: a small label on the left (on wide screens) and the content on the right.
const Section: React.FC<{ id: string; title: string; children: React.ReactNode }> = ({ id, title, children }) => (
  <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 px-6">
    <div className="mx-auto max-w-4xl border-t border-zinc-200 py-14 dark:border-zinc-800 md:grid md:grid-cols-[10rem_1fr] md:gap-10 md:py-20">
      <h2
        id={`${id}-title`}
        className="mb-8 text-sm font-medium text-zinc-500 dark:text-zinc-400 md:mb-0 md:pt-1"
      >
        {title}
      </h2>
      <div>{children}</div>
    </div>
  </section>
);

export default Section;
