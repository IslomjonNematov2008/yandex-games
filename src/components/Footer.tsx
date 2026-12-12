import React from 'react';
import { Link } from 'react-router-dom';
import { usePortal } from '../context/PortalContext';

export const Footer: React.FC = () => {
  const { t } = usePortal();

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#090D16] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-3">
          <span className="font-display font-bold text-slate-900 dark:text-white text-sm">
            ISLOMJON<span className="text-sky-500">GAMES</span>
          </span>
          <span aria-hidden="true">·</span>
          <span>Browser Gaming Portal</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <Link to="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            {t.nav.home}
          </Link>
          <Link to="/library" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            {t.nav.library}
          </Link>
          <Link to="/favorites" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            {t.nav.favorites}
          </Link>
          <Link to="/leaderboard" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            {t.nav.leaderboard}
          </Link>
          <Link to="/profile" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            {t.nav.profile}
          </Link>
          <Link to="/settings" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            {t.nav.settings}
          </Link>
        </div>
      </div>
    </footer>
  );
};
