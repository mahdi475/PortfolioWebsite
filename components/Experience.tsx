import React, { useContext } from 'react';
import { LanguageContext } from '../App';
import { jobs, otherWork } from '../content';
import Bullets from './Bullets';
import ExternalLink from './ExternalLink';
import Section from './Section';

const Experience: React.FC = () => {
  const { lang, t } = useContext(LanguageContext);

  return (
    <Section id="experience" title={t.experience}>
      <div className="space-y-12">
        {jobs.map((job) => (
          <article key={job.role.en + job.company.en}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold tracking-tight">{job.role[lang]}</h3>
              <span className="text-sm tabular-nums text-zinc-500 dark:text-zinc-400">{job.dates[lang]}</span>
            </div>
            <p className="mt-0.5 text-zinc-500 dark:text-zinc-400">
              {job.company[lang]} · {job.place[lang]}
            </p>

            {job.summary && <p className="mt-3 leading-relaxed text-zinc-700 dark:text-zinc-300">{job.summary[lang]}</p>}
            <Bullets items={job.highlights.map((h) => h[lang])} />

            {job.links && (
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {job.links.map((link) => (
                  <ExternalLink key={link.href} href={link.href}>
                    {link.label[lang]}
                  </ExternalLink>
                ))}
              </div>
            )}
          </article>
        ))}

        <p className="leading-relaxed text-zinc-500 dark:text-zinc-400">{otherWork[lang]}</p>
      </div>
    </Section>
  );
};

export default Experience;
