import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ExternalLink,
  Heart,
  Maximize2,
  Minimize2,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { GAMES_CATALOG } from '../data/games';
import { usePortal } from '../context/PortalContext';
import { GameRunner } from '../games/GameRunner';
import { GameCard } from '../components/GameCard';

export const GamePlayerPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const {
    isFavorite,
    toggleFavorite,
    recordGameLaunch,
    recordGameScore,
    getBestScore,
    settings,
    updateSettings,
    playFx,
    t,
  } = usePortal();

  const game = useMemo(
    () => GAMES_CATALOG.find((g) => g.slug === slug) ?? GAMES_CATALOG[0],
    [slug]
  );

  const stageRef = useRef<HTMLDivElement | null>(null);
  const [restartKey, setRestartKey] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isBooting, setIsBooting] = useState(true);
  const [playMode, setPlayMode] = useState<'builtin' | 'iframe'>('builtin');
  const [customIframeUrl, setCustomIframeUrl] = useState('');
  const [activeIframeUrl, setActiveIframeUrl] = useState('');

  useEffect(() => {
    setIsBooting(true);
    setRestartKey(0);
    setPlayMode('builtin');
    setActiveIframeUrl('');
    recordGameLaunch(game.id);
    const timer = window.setTimeout(() => setIsBooting(false), 260);
    return () => window.clearTimeout(timer);
  }, [game.id, recordGameLaunch]);

  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    playFx('click');
    if (!isFullscreen) {
      try {
        if (stageRef.current?.requestFullscreen) {
          await stageRef.current.requestFullscreen();
        }
      } catch {
        // Sandboxed iframe fallback uses expanded viewport container
      }
      setIsFullscreen(true);
    } else {
      try {
        if (document.fullscreenElement && document.exitFullscreen) {
          await document.exitFullscreen();
        }
      } catch {
        // Ignore
      }
      setIsFullscreen(false);
    }
  };

  const relatedGames = useMemo(
    () =>
      GAMES_CATALOG.filter(
        (g) =>
          g.id !== game.id &&
          (g.category === game.category || g.secondaryCategory === game.category)
      ).slice(0, 4),
    [game]
  );

  const fav = isFavorite(game.id);
  const bestScore = getBestScore(game.id);

  const handleLoadIframe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customIframeUrl.trim();
    if (!trimmed) return;
    const safeUrl = trimmed.startsWith('http://') || trimmed.startsWith('https://') ? trimmed : `https://${trimmed}`;
    setActiveIframeUrl(safeUrl);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Breadcrumb & Meta */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <Link
            to="/library"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {t.player.backToLibrary}
          </Link>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {game.title}
          </h1>
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>{t.categories[game.category]}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-amber-500 dark:text-amber-400">★ {game.rating.toFixed(1)}</span>
            <span aria-hidden="true">·</span>
            <span>
              {t.player.personalBest}:{' '}
              <strong className="font-mono text-sky-500 tabular-nums">{bestScore}</strong>
            </span>
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="flex flex-wrap items-center gap-2">
          {game.supportsRestart && playMode === 'builtin' && (
            <button
              type="button"
              onClick={() => {
                playFx('click');
                setRestartKey((k) => k + 1);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 hover:border-sky-500/60 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {t.player.restart}
            </button>
          )}

          <button
            type="button"
            onClick={() => updateSettings({ soundEnabled: !settings.soundEnabled })}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 hover:border-sky-500/60 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
          >
            {settings.soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-sky-400" /> : <VolumeX className="w-3.5 h-3.5 text-slate-400" />}
            {settings.soundEnabled ? t.player.soundOn : t.player.soundOff}
          </button>

          <button
            type="button"
            onClick={() => toggleFavorite(game.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              fav
                ? 'bg-orange-500/15 border-orange-500/50 text-orange-400'
                : 'bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-orange-500/50'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${fav ? 'fill-current' : ''}`} />
            {fav ? t.player.favorited : t.player.favorite}
          </button>

          {game.supportsFullscreen && (
            <button
              type="button"
              onClick={toggleFullscreen}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              {isFullscreen ? t.player.exitFullscreen : t.player.fullscreen}
            </button>
          )}
        </div>
      </div>

      {/* Interactive Game Stage */}
      <div
        ref={stageRef}
        className={`${
          isFullscreen
            ? 'fixed inset-0 z-50 bg-[#070B14] p-4 sm:p-8 flex flex-col items-center justify-center overflow-y-auto'
            : 'relative rounded-3xl border border-slate-200 dark:border-slate-800 bg-[#0B101B] p-4 sm:p-8 shadow-xl'
        }`}
      >
        {isFullscreen && (
          <div className="w-full max-w-4xl flex items-center justify-between mb-4">
            <span className="font-display font-bold text-white text-lg">{game.title}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setRestartKey((k) => k + 1)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-white text-xs font-medium cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {t.player.restart}
              </button>
              <button
                type="button"
                onClick={toggleFullscreen}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500 text-slate-950 text-xs font-semibold cursor-pointer"
              >
                <Minimize2 className="w-3.5 h-3.5" />
                {t.player.exitFullscreen}
              </button>
            </div>
          </div>
        )}

        {/* Mode Switcher: Built-in vs HTML5 Sandboxed Iframe */}
        {!isFullscreen && (
          <div className="flex items-center justify-between flex-wrap gap-3 mb-6 pb-4 border-b border-slate-800/80">
            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900 border border-slate-800">
              <button
                type="button"
                onClick={() => {
                  playFx('click');
                  setPlayMode('builtin');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  playMode === 'builtin' ? 'bg-sky-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                {t.player.builtInMode}
              </button>
              <button
                type="button"
                onClick={() => {
                  playFx('click');
                  setPlayMode('iframe');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  playMode === 'iframe' ? 'bg-purple-500 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <ExternalLink className="w-3 h-3" />
                {t.player.iframeMode}
              </button>
            </div>
            <span className="text-xs text-slate-400">
              {game.controls}
            </span>
          </div>
        )}

        {/* Loading Transition or Active Stage */}
        {isBooting ? (
          <div className="min-h-[360px] flex flex-col items-center justify-center gap-3">
            <div className="w-9 h-9 rounded-full border-2 border-sky-500 border-t-transparent animate-spin" />
            <span className="text-xs font-medium text-slate-400">Loading {game.title}...</span>
          </div>
        ) : playMode === 'builtin' ? (
          <GameRunner
            gameId={game.id}
            onScore={(s) => recordGameScore(game.id, s)}
            playFx={playFx}
            restartKey={restartKey}
          />
        ) : (
          <div className="space-y-4">
            <form onSubmit={handleLoadIframe} className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={customIframeUrl}
                onChange={(e) => setCustomIframeUrl(e.target.value)}
                placeholder="https://example.com/html5-game"
                className="flex-1 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-purple-500 hover:bg-purple-400 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
              >
                {t.player.loadUrl}
              </button>
            </form>

            {activeIframeUrl ? (
              <iframe
                src={activeIframeUrl}
                title={game.title}
                sandbox="allow-scripts allow-same-origin allow-pointer-lock"
                allowFullScreen
                className="w-full h-[460px] rounded-2xl border border-slate-800 bg-black"
              />
            ) : (
              <div className="h-[320px] rounded-2xl border border-dashed border-slate-700 bg-slate-900/50 flex flex-col items-center justify-center p-6 text-center gap-2">
                <p className="text-sm text-slate-300 max-w-md">{t.player.iframeHint}</p>
                <p className="text-xs text-slate-500">
                  Some external sites block embedding via X-Frame-Options; switch back to Built-in Game anytime for instant play.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Game Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            {t.player.aboutGame}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {game.description}
          </p>
        </div>
        <div className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            {t.player.controls}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {game.controls}
          </p>
        </div>
      </div>

      {/* Related Games */}
      {relatedGames.length > 0 && (
        <section className="space-y-5">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            {t.player.relatedGames}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedGames.map((rel) => (
              <GameCard key={rel.id} game={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
