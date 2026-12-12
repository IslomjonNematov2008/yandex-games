import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { GameItem } from '../types/game';
import { usePortal } from '../context/PortalContext';
import { GameCover } from './GameCover';

interface GameCardProps {
  game: GameItem;
}

function formatPlays(count: number): string {
  if (count >= 1000) return `${(count / 1000).toFixed(0)}k`;
  return String(count);
}

export const GameCard: React.FC<GameCardProps> = ({ game }) => {
  const { isFavorite, toggleFavorite, t } = usePortal();
  const fav = isFavorite(game.id);

  const accentBorder =
    game.accentColor === 'purple'
      ? 'hover:border-purple-500/50'
      : game.accentColor === 'orange'
      ? 'hover:border-orange-500/50'
      : 'hover:border-sky-500/50';

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800/90 ${accentBorder} transition-colors`}
    >
      {/* Cover Artwork */}
      <Link to={`/game/${game.slug}`} className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950 block">
        <GameCover
          game={game}
          className="transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent opacity-80" />

        <div className="absolute bottom-3 right-3 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500 text-slate-950 text-xs font-semibold shadow-lg">
            <Play className="w-3.5 h-3.5 fill-current" />
            {t.common.playNow}
          </span>
        </div>
      </Link>

      {/* Card Body — Zero-pill metadata */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/game/${game.slug}`} className="min-w-0">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100 truncate group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors">
              {game.title}
            </h3>
          </Link>

          <button
            type="button"
            onClick={() => toggleFavorite(game.id)}
            aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer shrink-0 ${
              fav
                ? 'text-orange-500 bg-orange-500/10'
                : 'text-slate-400 hover:text-orange-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Heart className={`w-4 h-4 ${fav ? 'fill-current' : ''}`} />
          </button>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
          {game.shortDesc}
        </p>

        <div className="mt-auto pt-2 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>{t.categories[game.category]}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums text-amber-500 dark:text-amber-400">
            ★ {game.rating.toFixed(1)}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">
            {formatPlays(game.plays)} {t.common.plays}
          </span>
        </div>
      </div>
    </motion.article>
  );
};
