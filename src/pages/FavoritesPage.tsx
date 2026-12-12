import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { GAMES_CATALOG } from '../data/games';
import { usePortal } from '../context/PortalContext';
import { GameCard } from '../components/GameCard';

export const FavoritesPage: React.FC = () => {
  const { favorites, t } = usePortal();

  const favoriteGames = useMemo(
    () => GAMES_CATALOG.filter((g) => favorites.includes(g.id)),
    [favorites]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="space-y-1.5">
        <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
          {t.favorites.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {t.favorites.subtitle}
        </p>
      </div>

      {favoriteGames.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {favoriteGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-12 text-center flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-500">
            <Heart className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {t.favorites.emptyTitle}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
              {t.favorites.emptyDesc}
            </p>
          </div>
          <Link
            to="/library"
            className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-semibold transition-colors"
          >
            {t.favorites.exploreGames}
          </Link>
        </div>
      )}
    </div>
  );
};
