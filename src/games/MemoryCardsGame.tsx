import React, { useCallback, useEffect, useState } from 'react';
import {
  Anchor,
  Compass,
  Crown,
  Diamond,
  Flame,
  Hexagon,
  Moon,
  RotateCcw,
  Shield,
  Sun,
  Zap,
  Award,
  Feather,
} from 'lucide-react';
import { SoundEffectType } from '../utils/sound';

interface MiniGameProps {
  onScore: (score: number) => void;
  playFx: (type: SoundEffectType) => void;
  restartKey: number;
}

type Difficulty = '4x3' | '4x4' | '6x4';

const ICON_SET = [
  { id: 'flame', Icon: Flame, color: 'text-orange-400' },
  { id: 'zap', Icon: Zap, color: 'text-sky-400' },
  { id: 'diamond', Icon: Diamond, color: 'text-purple-400' },
  { id: 'crown', Icon: Crown, color: 'text-amber-400' },
  { id: 'shield', Icon: Shield, color: 'text-emerald-400' },
  { id: 'moon', Icon: Moon, color: 'text-indigo-400' },
  { id: 'sun', Icon: Sun, color: 'text-yellow-400' },
  { id: 'compass', Icon: Compass, color: 'text-cyan-400' },
  { id: 'hexagon', Icon: Hexagon, color: 'text-fuchsia-400' },
  { id: 'anchor', Icon: Anchor, color: 'text-blue-400' },
  { id: 'award', Icon: Award, color: 'text-rose-400' },
  { id: 'feather', Icon: Feather, color: 'text-teal-400' },
];

interface CardItem {
  uid: number;
  iconId: string;
  matched: boolean;
}

function buildDeck(diff: Difficulty): CardItem[] {
  const pairsCount = diff === '4x3' ? 6 : diff === '4x4' ? 8 : 12;
  const chosen = ICON_SET.slice(0, pairsCount);
  const raw = [...chosen, ...chosen].map((item, idx) => ({
    uid: idx,
    iconId: item.id,
    matched: false,
  }));
  for (let i = raw.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [raw[i], raw[j]] = [raw[j], raw[i]];
  }
  return raw;
}

export const MemoryCardsGame: React.FC<MiniGameProps> = ({ onScore, playFx, restartKey }) => {
  const [difficulty, setDifficulty] = useState<Difficulty>('4x4');
  const [cards, setCards] = useState<CardItem[]>(() => buildDeck('4x4'));
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const [locked, setLocked] = useState(false);
  const [won, setWon] = useState(false);

  const startNewGame = useCallback((diff: Difficulty) => {
    setDifficulty(diff);
    setCards(buildDeck(diff));
    setFlipped([]);
    setMoves(0);
    setSeconds(0);
    setStarted(false);
    setLocked(false);
    setWon(false);
  }, []);

  useEffect(() => {
    if (restartKey > 0) {
      startNewGame(difficulty);
    }
  }, [restartKey, difficulty, startNewGame]);

  useEffect(() => {
    if (!started || won) return;
    const timer = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(timer);
  }, [started, won]);

  const handleCardClick = (uid: number) => {
    if (locked || won) return;
    if (flipped.includes(uid)) return;
    const card = cards.find((c) => c.uid === uid);
    if (!card || card.matched) return;

    if (!started) setStarted(true);
    playFx('flip');

    const nextFlipped = [...flipped, uid];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      setLocked(true);
      const [firstUid, secondUid] = nextFlipped;
      const firstCard = cards.find((c) => c.uid === firstUid);
      const secondCard = cards.find((c) => c.uid === secondUid);

      if (firstCard && secondCard && firstCard.iconId === secondCard.iconId) {
        window.setTimeout(() => {
          playFx('score');
          setCards((prev) => {
            const updated = prev.map((c) =>
              c.uid === firstUid || c.uid === secondUid ? { ...c, matched: true } : c
            );
            if (updated.every((c) => c.matched)) {
              setWon(true);
              playFx('win');
              const base = difficulty === '6x4' ? 1200 : difficulty === '4x4' ? 850 : 600;
              const finalScore = Math.max(150, base - moves * 15 - seconds * 3);
              onScore(finalScore);
            }
            return updated;
          });
          setFlipped([]);
          setLocked(false);
        }, 280);
      } else {
        window.setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 680);
      }
    }
  };

  const gridCols = difficulty === '6x4' ? 'grid-cols-4 sm:grid-cols-6' : 'grid-cols-4';
  const matchedPairs = cards.filter((c) => c.matched).length / 2;
  const totalPairs = cards.length / 2;

  return (
    <div className="flex flex-col items-center w-full gap-5 select-none">
      {/* Difficulty + Stats */}
      <div className="flex flex-wrap items-center justify-between w-full max-w-[560px] gap-3 px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800">
        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-950 border border-slate-800">
          {(['4x3', '4x4', '6x4'] as Difficulty[]).map((diff) => (
            <button
              key={diff}
              type="button"
              onClick={() => {
                playFx('click');
                startNewGame(diff);
              }}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                difficulty === diff ? 'bg-purple-500 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-5 text-xs">
          <div>
            <span className="text-slate-400 mr-1.5">Pairs</span>
            <span className="font-mono font-bold text-sky-400 tabular-nums">
              {matchedPairs}/{totalPairs}
            </span>
          </div>
          <div>
            <span className="text-slate-400 mr-1.5">Moves</span>
            <span className="font-mono font-bold text-white tabular-nums">{moves}</span>
          </div>
          <div>
            <span className="text-slate-400 mr-1.5">Time</span>
            <span className="font-mono font-bold text-orange-400 tabular-nums">{seconds}s</span>
          </div>
        </div>
      </div>

      {/* Card Grid */}
      <div className={`grid ${gridCols} gap-2.5 sm:gap-3 w-full max-w-[560px]`}>
        {cards.map((card) => {
          const isOpen = card.matched || flipped.includes(card.uid);
          const iconInfo = ICON_SET.find((i) => i.id === card.iconId)!;
          const IconComp = iconInfo.Icon;

          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleCardClick(card.uid)}
              className={`aspect-square rounded-xl border flex items-center justify-center transition-all duration-200 cursor-pointer ${
                card.matched
                  ? 'bg-emerald-500/15 border-emerald-500/50 scale-[0.98]'
                  : isOpen
                  ? 'bg-slate-800 border-purple-400 shadow-lg'
                  : 'bg-slate-900 border-slate-800 hover:border-sky-500/50 hover:bg-slate-800/80'
              }`}
            >
              {isOpen ? (
                <IconComp className={`w-7 h-7 sm:w-8 sm:h-8 ${iconInfo.color}`} />
              ) : (
                <div className="w-3 h-3 rounded-sm rotate-45 bg-slate-700/70" />
              )}
            </button>
          );
        })}
      </div>

      {/* Victory Banner */}
      {won && (
        <div className="flex items-center justify-between w-full max-w-[560px] px-4 py-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200">
          <span className="text-sm font-medium">
            Board Cleared in {moves} moves and {seconds}s!
          </span>
          <button
            type="button"
            onClick={() => {
              playFx('click');
              startNewGame(difficulty);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-semibold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Play Again
          </button>
        </div>
      )}
    </div>
  );
};
