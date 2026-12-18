import React, { useContext, useState } from 'react';
import { LanguageContext, ThemeContext } from '../App';

const iconButton =
  'rounded-md p-2 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100';

const Header: React.FC = () => {
  const { lang, setLang, t } = useContext(LanguageContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: '#projects', label: t.projects },
    { href: '#experience', label: t.experience },
    { href: '#education', label: t.education },
    { href: '#skills', label: t.skills },
    { href: '#contact', label: t.contact },
  ];

  const languageButton = (
    <button
      type="button"
      onClick={() => setLang(lang === 'en' ? 'sv' : 'en')}
      aria-label={t.switchLanguage}
      className="rounded-md px-2 py-1.5 text-xs font-semibold text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
    >
      {lang === 'en' ? 'SV' : 'EN'}
    </button>
  );

  const themeButton = (
    <button type="button" onClick={toggleTheme} aria-label={t.toggleTheme} className={iconButton}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        {theme === 'light' ? (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
          />
        ) : (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M16.243 17.657l-.707-.707M6.343 6.343l-.707-.707M14 12a2 2 0 11-4 0 2 2 0 014 0z"
          />
        )}
      </svg>
    </button>
  );

  return (
    <header className="sticky top-0 z-50 border-b px-6 border-zinc-200/70 bg-white/80 backdrop-blur-md dark:border-zinc-800/70 dark:bg-zinc-950/80">
      <nav className="mx-auto flex h-14 max-w-4xl items-center justify-between">
        <a href="#top" className="text-sm font-semibold tracking-tight">
          Mahdi Mosavi
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-1.5 text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              {link.label}
            </a>
          ))}
          <span aria-hidden="true" className="mx-2 h-4 w-px bg-zinc-200 dark:bg-zinc-800" />
          {languageButton}
          {themeButton}
        </div>

        <div className="flex items-center gap-1 md:hidden">
          {languageButton}
          {themeButton}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={t.toggleMenu}
            aria-expanded={menuOpen}
            className={iconButton}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 7h16M4 12h16M4 17h16'}
              />
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="-mx-6 border-t border-zinc-200 px-6 py-2 dark:border-zinc-800 md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-zinc-700 dark:text-zinc-300"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
