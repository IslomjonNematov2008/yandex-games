import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Trophy } from 'lucide-react';
import { GAMES_CATALOG } from '../data/games';
import { MiniGameId } from '../types/game';
import { usePortal } from '../context/PortalContext';
import { AvatarCrest } from '../components/AvatarCrest';

export const LeaderboardPage: React.FC = () => {
  const { leaderboard, t, playFx } = usePortal();
  const [gameFilter, setGameFilter] = useState<MiniGameId | 'all'>('all');
  const [sortMode, setSortMode] = useState<'points' | 'recent'>('points');

  const rows = useMemo(() => {
    const filtered = leaderboard.filter((entry) =>
      gameFilter === 'all' ? true : entry.gameId === gameFilter
    );
    return [...filtered].sort((a, b) => {
      if (sortMode === 'recent') {
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      }
      return b.score - a.score;
    });
  }, [leaderboard, gameFilter, sortMode]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
            {t.leaderboard.title}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {t.leaderboard.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={gameFilter}
            onChange={(e) => {
              playFx('click');
              setGameFilter(e.target.value as MiniGameId | 'all');
            }}
            aria-label="Filter by game"
            className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:border-sky-500 cursor-pointer"
          >
            <option value="all">{t.leaderboard.allGames}</option>
            {GAMES_CATALOG.map((g) => (
              <option key={g.id} value={g.id}>
                {g.title}
              </option>
            ))}
          </select>

          <select
            value={sortMode}
            onChange={(e) => {
              playFx('click');
              setSortMode(e.target.value as 'points' | 'recent');
            }}
            aria-label="Sort leaderboard"
            className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:border-sky-500 cursor-pointer"
          >
            <option value="points">{t.leaderboard.sortByPoints}</option>
            <option value="recent">{t.leaderboard.sortByRecent}</option>
          </select>
        </div>
      </div>

      {/* Rankings Table */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                <th className="py-3.5 px-4 font-semibold w-16">{t.leaderboard.rank}</th>
                <th className="py-3.5 px-4 font-semibold">{t.leaderboard.player}</th>
                <th className="py-3.5 px-4 font-semibold">{t.leaderboard.game}</th>
                <th className="py-3.5 px-4 font-semibold text-right">{t.leaderboard.score}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800/70 text-sm">
              {rows.map((entry, idx) => {
                const game = GAMES_CATALOG.find((g) => g.id === entry.gameId);
                return (
                  <tr
                    key={entry.id}
                    className={
                      entry.isCurrentUser
                        ? 'bg-sky-500/8 dark:bg-sky-500/10'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }
                  >
                    <td className="py-3.5 px-4 font-mono font-bold tabular-nums text-slate-700 dark:text-slate-300">
                      <span className="inline-flex items-center gap-1.5">
                        {idx === 0 && <Trophy className="w-4 h-4 text-amber-400" />}
                        {idx === 1 && <Trophy className="w-4 h-4 text-slate-300" />}
                        {idx === 2 && <Trophy className="w-4 h-4 text-orange-400" />}
                        #{idx + 1}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <AvatarCrest avatarId={entry.avatarId} size="sm" />
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {entry.username}
                        </span>
                        {entry.isCurrentUser && (
                          <span className="text-xs font-semibold text-sky-600 dark:text-sky-400">
                            · {t.leaderboard.you}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      {game ? (
                        <Link
                          to={`/game/${game.slug}`}
                          className="text-slate-600 dark:text-slate-300 hover:text-sky-500 transition-colors"
                        >
                          {game.title}
                        </Link>
                      ) : (
                        entry.gameId
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono font-bold tabular-nums text-sky-600 dark:text-sky-400">
                      {entry.score.toLocaleString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
