import React from 'react';

export const linkClass =
  'font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-zinc-900 dark:text-zinc-100 dark:decoration-zinc-600 dark:hover:decoration-zinc-100';

// Links to other sites open in a new tab and end with a small arrow.
const ExternalLink: React.FC<{ href: string; children: React.ReactNode; className?: string }> = ({
  href,
  children,
  className = linkClass,
}) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
    {children}
    <span aria-hidden="true" className="ml-0.5 inline-block text-zinc-400 dark:text-zinc-500">
      ↗
    </span>
  </a>
);

export default ExternalLink;
