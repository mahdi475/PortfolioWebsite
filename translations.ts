import { Language, TranslationSet } from './types';

// Short labels. The longer texts are in content.ts.
export const translations: Record<Language, TranslationSet> = {
  en: {
    switchLanguage: 'Byt till svenska',
    toggleTheme: 'Switch light/dark mode',
    toggleMenu: 'Open menu',
    projects: 'Projects',
    experience: 'Experience',
    education: 'Education',
    skills: 'Skills',
    contact: 'Contact',
    email: 'Email',
    phone: 'Phone',
    location: 'Location',
    downloadCv: 'Download CV',
    emailMe: 'Email me',
    updated: 'Updated December 2026.',
  },
  sv: {
    switchLanguage: 'Switch to English',
    toggleTheme: 'Byt mellan ljust och mörkt läge',
    toggleMenu: 'Öppna menyn',
    projects: 'Projekt',
    experience: 'Erfarenhet',
    education: 'Utbildning',
    skills: 'Kunskaper',
    contact: 'Kontakt',
    email: 'E-post',
    phone: 'Telefon',
    location: 'Plats',
    downloadCv: 'Ladda ner CV',
    emailMe: 'Mejla mig',
    updated: 'Uppdaterad december 2026.',
  },
};
