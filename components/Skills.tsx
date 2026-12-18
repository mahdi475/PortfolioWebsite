import React, { useContext } from 'react';
import { LanguageContext } from '../App';
import { skills } from '../content';
import ExternalLink from './ExternalLink';
import Section from './Section';

const Skills: React.FC = () => {
  const { lang, t } = useContext(LanguageContext);

  return (
    <Section id="skills" title={t.skills}>
      <dl className="space-y-5 sm:grid sm:grid-cols-[8rem_1fr] sm:gap-x-6 sm:gap-y-5 sm:space-y-0">
        {skills.map((group) => (
          <div key={group.label.en} className="sm:contents">
            <dt className="text-sm font-medium text-zinc-900 dark:text-zinc-100 sm:pt-0.5">{group.label[lang]}</dt>
            <dd className="mt-1 leading-relaxed text-zinc-600 dark:text-zinc-400 sm:mt-0">
              {group.items?.[lang]}
              {group.links && (
                <ul className="space-y-1">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <ExternalLink href={link.href}>{link.label[lang]}</ExternalLink>
                    </li>
                  ))}
                </ul>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
};

export default Skills;
