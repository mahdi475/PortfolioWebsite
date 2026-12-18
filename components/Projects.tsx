import React, { useContext } from 'react';
import { LanguageContext } from '../App';
import { projects } from '../content';
import Bullets from './Bullets';
import ExternalLink from './ExternalLink';
import Section from './Section';

const Projects: React.FC = () => {
  const { lang, t } = useContext(LanguageContext);

  return (
    <Section id="projects" title={t.projects}>
      <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {projects.map((project) => (
          <article key={project.id} className="py-10 first:pt-0 last:pb-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
              <span className="text-sm tabular-nums text-zinc-500 dark:text-zinc-400">{project.year[lang]}</span>
            </div>

            <p className="mt-2 leading-relaxed text-zinc-700 dark:text-zinc-300">{project.summary[lang]}</p>
            <Bullets items={project.highlights.map((h) => h[lang])} />

            <ul className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800/70 dark:text-zinc-300"
                >
                  {tech}
                </li>
              ))}
            </ul>

            {(project.links.length > 0 || project.note) && (
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                {project.links.map((link) => (
                  <ExternalLink key={link.href} href={link.href}>
                    {link.label[lang]}
                  </ExternalLink>
                ))}
                {project.note && <span className="text-zinc-500 dark:text-zinc-400">{project.note[lang]}</span>}
              </div>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
};

export default Projects;
