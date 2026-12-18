import React, { useContext } from 'react';
import { LanguageContext } from '../App';

const Footer: React.FC = () => {
  const { t } = useContext(LanguageContext);

  return (
    <footer className="px-6">
      <div className="mx-auto max-w-4xl border-t border-zinc-200 py-8 text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        <p>
          © 2026 Mahdi Mosavi. {t.updated}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
