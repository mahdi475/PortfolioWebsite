import React, { useContext } from 'react';
import { LanguageContext } from '../App';
import { schools } from '../content';
import Section from './Section';

const Education: React.FC = () => {
  const { lang, t } = useContext(LanguageContext);

  return (
    <Section id="education" title={t.education}>
      <div className="space-y-8">
        {schools.map((school) => (
          <article key={school.name.en}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold tracking-tight">{school.name[lang]}</h3>
              <span className="text-sm tabular-nums text-zinc-500 dark:text-zinc-400">{school.dates[lang]}</span>
            </div>
            <p className="mt-1 leading-relaxed text-zinc-700 dark:text-zinc-300">{school.program[lang]}</p>
            <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">{school.place[lang]}</p>
          </article>
        ))}
      </div>
    </Section>
  );
};

export default Education;
