import React, { useContext } from 'react';
import { LanguageContext } from '../App';
import { CONTACT } from '../site';
import { contactText, location } from '../content';
import ExternalLink, { linkClass } from './ExternalLink';
import Section from './Section';

const Contact: React.FC = () => {
  const { lang, t } = useContext(LanguageContext);

  const rows = [
    {
      label: t.email,
      value: (
        <a href={`mailto:${CONTACT.email}`} className={linkClass}>
          {CONTACT.email}
        </a>
      ),
    },
    {
      label: t.phone,
      value: (
        <a href={CONTACT.phoneLink} className={linkClass}>
          {CONTACT.phone}
        </a>
      ),
    },
    { label: 'LinkedIn', value: <ExternalLink href={CONTACT.linkedin}>{CONTACT.linkedinLabel}</ExternalLink> },
    { label: 'GitHub', value: <ExternalLink href={CONTACT.github}>{CONTACT.githubLabel}</ExternalLink> },
    { label: t.location, value: <span className="text-zinc-700 dark:text-zinc-300">{location[lang]}</span> },
  ];

  return (
    <Section id="contact" title={t.contact}>
      <p className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">{contactText[lang]}</p>
      <dl className="mt-8 space-y-4 sm:grid sm:grid-cols-[8rem_1fr] sm:gap-x-6 sm:gap-y-4 sm:space-y-0">
        {rows.map((row) => (
          <div key={row.label} className="sm:contents">
            <dt className="text-sm text-zinc-500 dark:text-zinc-400 sm:pt-0.5">{row.label}</dt>
            <dd className="mt-0.5 break-words sm:mt-0">{row.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
};

export default Contact;
