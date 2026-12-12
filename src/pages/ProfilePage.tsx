import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Play } from 'lucide-react';
import { AVATAR_OPTIONS, GAMES_CATALOG } from '../data/games';
import { usePortal } from '../context/PortalContext';
import { AvatarCrest } from '../components/AvatarCrest';
import { GameCard } from '../components/GameCard';

export const ProfilePage: React.FC = () => {
  const { profile, updateProfile, playRecords, favorites, t, playFx } = usePortal();
  const [usernameDraft, setUsernameDraft] = useState(profile.username);
  const [avatarDraft, setAvatarDraft] = useState(profile.avatarId);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = usernameDraft.trim() || 'PlayerOne';
    setUsernameDraft(cleaned);
    updateProfile({ username: cleaned, avatarId: avatarDraft });
    playFx('score');
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  const topScore = useMemo(
    () => playRecords.reduce((max, r) => Math.max(max, r.bestScore), 0),
    [playRecords]
  );

  const playedGamesList = useMemo(() => {
    return playRecords
      .map((rec) => {
        const game = GAMES_CATALOG.find((g) => g.id === rec.gameId);
        return game ? { game, rec } : null;
      })
      .filter((item): item is NonNullable<typeof item> => Boolean(item));
  }, [playRecords]);

  const favoriteGamesList = useMemo(
    () => GAMES_CATALOG.filter((g) => favorites.includes(g.id)),
    [favorites]
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      <div className="space-y-1.5">
        <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
          {t.profile.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {t.profile.subtitle}
        </p>
      </div>

      {/* Profile Editor & Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form
          onSubmit={handleSave}
          className="lg:col-span-2 p-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-6"
        >
          <div className="flex items-center gap-4">
            <AvatarCrest avatarId={avatarDraft} size="lg" />
            <div className="flex-1">
              <label
                htmlFor="username-input"
                className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5"
              >
                {t.profile.usernameLabel}
              </label>
              <input
                id="username-input"
                type="text"
                maxLength={24}
                value={usernameDraft}
                onChange={(e) => setUsernameDraft(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-sky-500"
              />
            </div>
          </div>

          <div className="space-y-2.5">
            <span className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
              {t.profile.chooseAvatar}
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {AVATAR_OPTIONS.map((opt) => {
                const selected = avatarDraft === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      playFx('click');
                      setAvatarDraft(opt.id);
                    }}
                    className={`flex items-center gap-3 p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      selected
                        ? 'border-sky-500 bg-sky-500/10'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600'
                    }`}
                  >
                    <AvatarCrest avatarId={opt.id} size="sm" />
                    <span className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {opt.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-semibold transition-colors cursor-pointer"
            >
              {t.profile.saveProfile}
            </button>
            {savedNotice && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-500">
                <Check className="w-4 h-4" />
                {t.profile.savedMessage}
              </span>
            )}
          </div>
        </form>

        {/* Summary Stats */}
        <div className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-4">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
            <span className="text-xs text-slate-500 dark:text-slate-400 block">
              {t.profile.statsPlayed}
            </span>
            <span className="font-mono text-2xl font-bold text-sky-500 tabular-nums">
              {playRecords.length}
            </span>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
            <span className="text-xs text-slate-500 dark:text-slate-400 block">
              {t.profile.statsFavorites}
            </span>
            <span className="font-mono text-2xl font-bold text-orange-500 tabular-nums">
              {favorites.length}
            </span>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
            <span className="text-xs text-slate-500 dark:text-slate-400 block">
              {t.profile.statsBestScore}
            </span>
            <span className="font-mono text-2xl font-bold text-purple-500 tabular-nums">
              {topScore.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Played Games History */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          {t.profile.playedGames}
        </h2>
        {playedGamesList.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {playedGamesList.map(({ game, rec }) => (
              <Link
                key={game.id}
                to={`/game/${game.slug}`}
                className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 hover:border-sky-500/60 transition-colors"
              >
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white truncate">
                    {game.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-mono tabular-nums">
                    Best: {rec.bestScore} · Runs: {rec.playCount}
                  </p>
                </div>
                <span className="w-9 h-9 rounded-xl bg-sky-500/15 text-sky-500 flex items-center justify-center shrink-0">
                  <Play className="w-4 h-4 fill-current" />
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500 dark:text-slate-400">{t.profile.noPlayedYet}</p>
        )}
      </section>

      {/* Favorite Games */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          {t.profile.favoriteGames}
        </h2>
        {favoriteGamesList.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {favoriteGamesList.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500 dark:text-slate-400">{t.profile.noFavoritesYet}</p>
        )}
      </section>
    </div>
  );
};
