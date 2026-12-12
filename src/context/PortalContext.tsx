import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  AppSettings,
  LeaderboardEntry,
  MiniGameId,
  PlayRecord,
  UserProfile,
} from '../types/game';
import { GAMES_CATALOG, SEED_LEADERBOARD } from '../data/games';
import { TRANSLATIONS } from '../data/translations';
import { playSynthSound, SoundEffectType } from '../utils/sound';

const STORAGE_KEYS = {
  PROFILE: 'islomjongames_profile_v1',
  FAVORITES: 'islomjongames_favorites_v1',
  PLAY_RECORDS: 'islomjongames_records_v1',
  SETTINGS: 'islomjongames_settings_v1',
};

const DEFAULT_PROFILE: UserProfile = {
  username: 'PlayerOne',
  avatarId: 'nova',
  joinedAt: '2026-12-12T00:00:00Z',
};

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'dark',
  soundEnabled: true,
  soundVolume: 0.7,
  language: 'en',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return { ...fallback, ...JSON.parse(raw) };
  } catch {
    return fallback;
  }
}

function readArrayStorage<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

interface PortalContextValue {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
  favorites: MiniGameId[];
  toggleFavorite: (gameId: MiniGameId) => void;
  isFavorite: (gameId: MiniGameId) => boolean;
  playRecords: PlayRecord[];
  recordGameLaunch: (gameId: MiniGameId) => void;
  recordGameScore: (gameId: MiniGameId, score: number) => void;
  getBestScore: (gameId: MiniGameId) => number;
  settings: AppSettings;
  updateSettings: (updates: Partial<AppSettings>) => void;
  resetLocalData: () => void;
  playFx: (type: SoundEffectType) => void;
  leaderboard: LeaderboardEntry[];
  t: (typeof TRANSLATIONS)['en'];
}

const PortalContext = createContext<PortalContextValue | null>(null);

export const PortalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile>(() =>
    readStorage<UserProfile>(STORAGE_KEYS.PROFILE, DEFAULT_PROFILE)
  );
  const [favorites, setFavorites] = useState<MiniGameId[]>(() =>
    readArrayStorage<MiniGameId>(STORAGE_KEYS.FAVORITES, ['snake', 'turbo-lane'])
  );
  const [playRecords, setPlayRecords] = useState<PlayRecord[]>(() =>
    readArrayStorage<PlayRecord>(STORAGE_KEYS.PLAY_RECORDS, [])
  );
  const [settings, setSettings] = useState<AppSettings>(() =>
    readStorage<AppSettings>(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS)
  );

  // Sync Tailwind dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
    } catch {
      // Ignore storage quota issues
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
    } catch {
      // Ignore
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PLAY_RECORDS, JSON.stringify(playRecords));
    } catch {
      // Ignore
    }
  }, [playRecords]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch {
      // Ignore
    }
  }, [settings]);

  const playFx = useCallback(
    (type: SoundEffectType) => {
      playSynthSound(type, settings.soundEnabled, settings.soundVolume);
    },
    [settings.soundEnabled, settings.soundVolume]
  );

  const updateProfile = useCallback((updates: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  }, []);

  const toggleFavorite = useCallback(
    (gameId: MiniGameId) => {
      playFx('click');
      setFavorites((prev) =>
        prev.includes(gameId) ? prev.filter((id) => id !== gameId) : [gameId, ...prev]
      );
    },
    [playFx]
  );

  const isFavorite = useCallback(
    (gameId: MiniGameId) => favorites.includes(gameId),
    [favorites]
  );

  const recordGameLaunch = useCallback((gameId: MiniGameId) => {
    const now = new Date().toISOString();
    setPlayRecords((prev) => {
      const existing = prev.find((r) => r.gameId === gameId);
      if (existing) {
        return [
          { ...existing, lastPlayedAt: now, playCount: existing.playCount + 1 },
          ...prev.filter((r) => r.gameId !== gameId),
        ];
      }
      return [{ gameId, lastPlayedAt: now, playCount: 1, bestScore: 0 }, ...prev];
    });
  }, []);

  const recordGameScore = useCallback((gameId: MiniGameId, score: number) => {
    if (score <= 0) return;
    const now = new Date().toISOString();
    setPlayRecords((prev) => {
      const existing = prev.find((r) => r.gameId === gameId);
      if (existing) {
        return [
          {
            ...existing,
            lastPlayedAt: now,
            bestScore: Math.max(existing.bestScore, score),
          },
          ...prev.filter((r) => r.gameId !== gameId),
        ];
      }
      return [{ gameId, lastPlayedAt: now, playCount: 1, bestScore: score }, ...prev];
    });
  }, []);

  const getBestScore = useCallback(
    (gameId: MiniGameId) => {
      return playRecords.find((r) => r.gameId === gameId)?.bestScore ?? 0;
    },
    [playRecords]
  );

  const updateSettings = useCallback((updates: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...updates }));
  }, []);

  const resetLocalData = useCallback(() => {
    setProfile(DEFAULT_PROFILE);
    setFavorites([]);
    setPlayRecords([]);
    setSettings(DEFAULT_SETTINGS);
    try {
      Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
    } catch {
      // Ignore
    }
  }, []);

  const leaderboard = useMemo(() => {
    const userEntries: LeaderboardEntry[] = playRecords
      .filter((r) => r.bestScore > 0 && GAMES_CATALOG.some((g) => g.id === r.gameId))
      .map((r) => ({
        id: `user-${r.gameId}`,
        username: profile.username || 'PlayerOne',
        avatarId: profile.avatarId,
        gameId: r.gameId,
        score: r.bestScore,
        updatedAt: r.lastPlayedAt,
        isCurrentUser: true,
      }));
    return [...SEED_LEADERBOARD, ...userEntries];
  }, [playRecords, profile.username, profile.avatarId]);

  const t = TRANSLATIONS[settings.language] || TRANSLATIONS.en;

  return (
    <PortalContext.Provider
      value={{
        profile,
        updateProfile,
        favorites,
        toggleFavorite,
        isFavorite,
        playRecords,
        recordGameLaunch,
        recordGameScore,
        getBestScore,
        settings,
        updateSettings,
        resetLocalData,
        playFx,
        leaderboard,
        t,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
};

export function usePortal(): PortalContextValue {
  const ctx = useContext(PortalContext);
  if (!ctx) {
    throw new Error('usePortal must be used inside PortalProvider');
  }
  return ctx;
}
