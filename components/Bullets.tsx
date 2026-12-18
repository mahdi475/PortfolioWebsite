import React from 'react';

// A short list with thin dashes in front of each line.
const Bullets: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="mt-3 space-y-1.5 text-zinc-600 dark:text-zinc-400">
    {items.map((item) => (
      <li key={item} className="relative pl-5 leading-relaxed">
        <span aria-hidden="true" className="absolute left-0 top-[0.8em] h-px w-2.5 bg-zinc-400 dark:bg-zinc-600" />
        {item}
      </li>
    ))}
  </ul>
);

export default Bullets;
