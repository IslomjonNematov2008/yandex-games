import React, { useState } from 'react';
import { Check, Moon, RotateCcw, Sun, Volume2, VolumeX } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { LanguageCode } from '../types/game';

export const SettingsPage: React.FC = () => {
  const { settings, updateSettings, resetLocalData, playFx, t } = usePortal();
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [resetDoneNotice, setResetDoneNotice] = useState(false);

  const languages: { code: LanguageCode; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'uz', label: "O'zbekcha" },
    { code: 'ru', label: 'Русский' },
  ];

  const handleConfirmReset = () => {
    resetLocalData();
    setConfirmingReset(false);
    setResetDoneNotice(true);
    window.setTimeout(() => setResetDoneNotice(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="space-y-1.5">
        <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
          {t.settings.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {t.settings.subtitle}
        </p>
      </div>

      {/* Theme */}
      <section className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-4">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            {t.settings.appearance}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t.settings.themeDesc}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              playFx('click');
              updateSettings({ theme: 'dark' });
            }}
            className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
              settings.theme === 'dark'
                ? 'bg-sky-500/15 border-sky-500 text-sky-400'
                : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-400'
            }`}
          >
            <Moon className="w-4 h-4" />
            {t.settings.darkTheme}
          </button>
          <button
            type="button"
            onClick={() => {
              playFx('click');
              updateSettings({ theme: 'light' });
            }}
            className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
              settings.theme === 'light'
                ? 'bg-sky-500/15 border-sky-500 text-sky-600'
                : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-400'
            }`}
          >
            <Sun className="w-4 h-4" />
            {t.settings.lightTheme}
          </button>
        </div>
      </section>

      {/* Sound Preferences */}
      <section className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {t.settings.audio}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {t.settings.soundDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              const next = !settings.soundEnabled;
              updateSettings({ soundEnabled: next });
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              settings.soundEnabled
                ? 'bg-sky-500 text-slate-950'
                : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            {settings.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            {settings.soundEnabled ? 'Enabled' : 'Muted'}
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-200 dark:border-slate-800">
          <div className="flex-1 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-700 dark:text-slate-300">
                {t.settings.volumeLabel}
              </span>
              <span className="font-mono tabular-nums text-sky-500">
                {Math.round(settings.soundVolume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={settings.soundVolume}
              onChange={(e) => updateSettings({ soundVolume: Number(e.target.value) })}
              className="w-full accent-sky-500 cursor-pointer"
            />
          </div>

          <button
            type="button"
            onClick={() => playFx('win')}
            className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
          >
            {t.settings.testSound}
          </button>
        </div>
      </section>

      {/* Language Selector */}
      <section className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-4">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            {t.settings.language}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t.settings.languageDesc}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {languages.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => {
                playFx('click');
                updateSettings({ language: lang.code });
              }}
              className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                settings.language === lang.code
                  ? 'bg-purple-500/15 border-purple-500 text-purple-500 dark:text-purple-300'
                  : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-400'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </section>

      {/* Reset Local Storage */}
      <section className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-4">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            {t.settings.resetZone}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t.settings.resetDesc}
          </p>
        </div>

        {!confirmingReset ? (
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 text-rose-500 text-xs font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {t.settings.resetButton}
            </button>

            {resetDoneNotice && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-500">
                <Check className="w-4 h-4" />
                {t.settings.resetDone}
              </span>
            )}
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleConfirmReset}
              className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-white text-xs font-semibold cursor-pointer"
            >
              {t.settings.confirmReset}
            </button>
            <button
              type="button"
              onClick={() => setConfirmingReset(false)}
              className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold cursor-pointer"
            >
              {t.settings.cancel}
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
