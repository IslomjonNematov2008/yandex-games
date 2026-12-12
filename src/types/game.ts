export type GameCategory =
  | 'Action'
  | 'Adventure'
  | 'Racing'
  | 'Puzzle'
  | 'Strategy'
  | 'Sports'
  | 'Arcade'
  | 'Multiplayer';

export type LanguageCode = 'en' | 'uz' | 'ru';

export type ThemeMode = 'dark' | 'light';

export type MiniGameId =
  | 'snake'
  | 'tic-tac-toe'
  | 'memory-cards'
  | 'rock-paper-scissors'
  | 'number-puzzle'
  | 'click-challenge'
  | 'turbo-lane'
  | 'crystal-quest'
  | 'penalty-kick'
  | 'cyber-brick';

export interface GameItem {
  id: MiniGameId;
  slug: string;
  title: string;
  shortDesc: string;
  description: string;
  controls: string;
  category: GameCategory;
  secondaryCategory?: GameCategory;
  rating: number;
  plays: number;
  featured?: boolean;
  popular?: boolean;
  recommended?: boolean;
  supportsRestart: boolean;
  supportsFullscreen: boolean;
  iframeUrl?: string;
  coverImage?: string;
  accentColor: 'blue' | 'purple' | 'orange';
}

export interface AvatarOption {
  id: string;
  name: string;
  accent: string;
}

export interface UserProfile {
  username: string;
  avatarId: string;
  joinedAt: string;
}

export interface PlayRecord {
  gameId: MiniGameId;
  lastPlayedAt: string;
  playCount: number;
  bestScore: number;
}

export interface AppSettings {
  theme: ThemeMode;
  soundEnabled: boolean;
  soundVolume: number;
  language: LanguageCode;
}

export interface LeaderboardEntry {
  id: string;
  username: string;
  avatarId: string;
  gameId: MiniGameId;
  score: number;
  updatedAt: string;
  isCurrentUser?: boolean;
}
