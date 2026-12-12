import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Flag,
  Gamepad2,
  Play,
  Puzzle,
  Swords,
  Trophy,
  Users,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { GAME_CATEGORIES, GAMES_CATALOG, HERO_BANNER_IMAGE } from '../data/games';
import { usePortal } from '../context/PortalContext';
import { GameCard } from '../components/GameCard';
import { GameCategory } from '../types/game';

const CATEGORY_ICONS: Record<GameCategory, React.FC<{ className?: string }>> = {
  Action: Zap,
  Adventure: Compass,
  Racing: Flag,
  Puzzle: Puzzle,
  Strategy: Swords,
  Sports: Trophy,
  Arcade: Gamepad2,
  Multiplayer: Users,
};

export const HomePage: React.FC = () => {
  const { playRecords, t } = usePortal();
  const [heroImgErr, setHeroImgErr] = useState(false);

  const featuredGames = useMemo(() => GAMES_CATALOG.filter((g) => g.featured), []);
  const popularGames = useMemo(() => GAMES_CATALOG.filter((g) => g.popular).slice(0, 4), []);
  const recommendedGames = useMemo(() => GAMES_CATALOG.filter((g) => g.recommended).slice(0, 4), []);

  const recentlyPlayedGames = useMemo(() => {
    return playRecords
      .map((rec) => GAMES_CATALOG.find((g) => g.id === rec.gameId))
      .filter((g): g is NonNullable<typeof g> => Boolean(g))
      .slice(0, 4);
  }, [playRecords]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-14">
      {/* Hero Spotlight */}
      <section className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800/90 bg-slate-950 min-h-[380px] sm:min-h-[430px] flex items-end">
        {!heroImgErr ? (
          <img
            src={HERO_BANNER_IMAGE}
            alt="ISLOMJONGAMES Arena Spotlight"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgErr(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-[#121936] to-[#1D1030]" />
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-[#060912]/95 via-[#060912]/75 to-[#060912]/25" />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 p-6 sm:p-10 lg:p-12 max-w-2xl space-y-5"
        >
          <p className="text-xs font-semibold tracking-wide text-sky-400">
            {t.home.heroEyebrow}
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.1] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            {t.home.heroTitle}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
            {t.home.heroDesc}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to="/game/snake"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm transition-colors whitespace-nowrap"
            >
              <Play className="w-4 h-4 fill-current" />
              {t.home.playFeatured}
            </Link>
            <Link
              to="/library"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/15 font-medium text-sm transition-colors whitespace-nowrap"
            >
              {t.home.browseAll}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Trending Categories */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            {t.home.trendingCategories}
          </h2>
          <Link
            to="/library"
            className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
          >
            {t.home.viewAll}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {GAME_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category];
            return (
              <Link
                key={category}
                to={`/library?category=${encodeURIComponent(category)}`}
                className="group flex flex-col items-center justify-center gap-2.5 p-4 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 hover:border-sky-500/60 transition-all text-center"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800/80 group-hover:bg-sky-500/15 flex items-center justify-center transition-colors">
                  <Icon className="w-5 h-5 text-slate-700 dark:text-slate-300 group-hover:text-sky-500 transition-colors" />
                </div>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 whitespace-nowrap">
                  {t.categories[category]}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Recently Played (dynamic when user has launched games) */}
      {recentlyPlayedGames.length > 0 && (
        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {t.home.recentlyPlayed}
            </h2>
            <Link
              to="/profile"
              className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
            >
              {t.nav.profile}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {recentlyPlayedGames.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </section>
      )}

      {/* Featured Games */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            {t.home.featuredGames}
          </h2>
          <Link
            to="/library"
            className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
          >
            {t.home.viewAll}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featuredGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      {/* Popular Games */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            {t.home.popularGames}
          </h2>
          <Link
            to="/library"
            className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
          >
            {t.home.viewAll}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {popularGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      {/* Recommended Games */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            {t.home.recommendedGames}
          </h2>
          <Link
            to="/library"
            className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
          >
            {t.home.viewAll}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {recommendedGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>
    </div>
  );
};
