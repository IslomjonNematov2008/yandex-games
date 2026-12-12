import React, { useCallback, useEffect, useState } from 'react';
import { Hand, RotateCcw, Scissors, Shield } from 'lucide-react';
import { SoundEffectType } from '../utils/sound';

interface MiniGameProps {
  onScore: (score: number) => void;
  playFx: (type: SoundEffectType) => void;
  restartKey: number;
}

type Throw = 'rock' | 'paper' | 'scissors';
type Outcome = 'WIN' | 'LOSE' | 'DRAW';

interface RoundLog {
  id: number;
  player: Throw;
  bot: Throw;
  outcome: Outcome;
}

const THROWS: { id: Throw; label: string; Icon: React.FC<{ className?: string }>; shortcut: string }[] = [
  { id: 'rock', label: 'Rock', Icon: Shield, shortcut: '1' },
  { id: 'paper', label: 'Paper', Icon: Hand, shortcut: '2' },
  { id: 'scissors', label: 'Scissors', Icon: Scissors, shortcut: '3' },
];

function evaluateThrow(p: Throw, b: Throw): Outcome {
  if (p === b) return 'DRAW';
  if (
    (p === 'rock' && b === 'scissors') ||
    (p === 'paper' && b === 'rock') ||
    (p === 'scissors' && b === 'paper')
  ) {
    return 'WIN';
  }
  return 'LOSE';
}

export const RockPaperScissorsGame: React.FC<MiniGameProps> = ({ onScore, playFx, restartKey }) => {
  const [playerThrow, setPlayerThrow] = useState<Throw | null>(null);
  const [botThrow, setBotThrow] = useState<Throw | null>(null);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [history, setHistory] = useState<RoundLog[]>([]);

  const resetMatch = useCallback(() => {
    setPlayerThrow(null);
    setBotThrow(null);
    setOutcome(null);
    setScore(0);
    setStreak(0);
    setHistory([]);
  }, []);

  useEffect(() => {
    if (restartKey > 0) resetMatch();
  }, [restartKey, resetMatch]);

  const playRound = useCallback(
    (choice: Throw) => {
      const botOptions: Throw[] = ['rock', 'paper', 'scissors'];
      const botPick = botOptions[Math.floor(Math.random() * 3)];
      const result = evaluateThrow(choice, botPick);

      setPlayerThrow(choice);
      setBotThrow(botPick);
      setOutcome(result);

      if (result === 'WIN') {
        playFx('win');
        const nextStreak = streak + 1;
        const pointsEarned = 50 + (nextStreak - 1) * 25;
        const nextScore = score + pointsEarned;
        setStreak(nextStreak);
        setScore(nextScore);
        onScore(nextScore);
      } else if (result === 'LOSE') {
        playFx('lose');
        setStreak(0);
      } else {
        playFx('move');
        const nextScore = score + 10;
        setScore(nextScore);
        onScore(nextScore);
      }

      setHistory((prev) => [{ id: Date.now(), player: choice, bot: botPick, outcome: result }, ...prev].slice(0, 6));
    },
    [onScore, playFx, score, streak]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '1') playRound('rock');
      if (e.key === '2') playRound('paper');
      if (e.key === '3') playRound('scissors');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [playRound]);

  const renderIcon = (t: Throw | null, color: string) => {
    if (!t) return <span className="text-slate-600 font-mono text-2xl">?</span>;
    const item = THROWS.find((x) => x.id === t)!;
    const Icon = item.Icon;
    return <Icon className={`w-10 h-10 ${color}`} />;
  };

  return (
    <div className="flex flex-col items-center w-full gap-6 select-none">
      {/* Score Strip */}
      <div className="grid grid-cols-3 gap-3 w-full max-w-[440px]">
        <div className="px-3 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
          <span className="text-xs text-slate-400 block">Points</span>
          <span className="font-mono text-xl font-bold text-sky-400 tabular-nums">{score}</span>
        </div>
        <div className="px-3 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
          <span className="text-xs text-slate-400 block">Win Streak</span>
          <span className="font-mono text-xl font-bold text-orange-400 tabular-nums">{streak}x</span>
        </div>
        <div className="px-3 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-center">
          <button
            type="button"
            onClick={() => {
              playFx('click');
              resetMatch();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Run
          </button>
        </div>
      </div>

      {/* Arena Showdown */}
      <div className="grid grid-cols-3 items-center w-full max-w-[440px] p-5 rounded-2xl bg-[#070B14] border border-slate-800 text-center">
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-sky-400 font-medium">You</span>
          <div className="w-20 h-20 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center">
            {renderIcon(playerThrow, 'text-sky-400')}
          </div>
          <span className="text-xs text-slate-400 capitalize">{playerThrow ?? 'Ready'}</span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <span className="font-display text-sm font-bold text-slate-500">VS</span>
          {outcome && (
            <span
              className={`font-display text-lg font-bold ${
                outcome === 'WIN'
                  ? 'text-emerald-400'
                  : outcome === 'LOSE'
                  ? 'text-rose-400'
                  : 'text-orange-400'
              }`}
            >
              {outcome === 'WIN' ? 'Victory' : outcome === 'LOSE' ? 'Defeat' : 'Draw'}
            </span>
          )}
        </div>

        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-purple-400 font-medium">Arena Bot</span>
          <div className="w-20 h-20 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center">
            {renderIcon(botThrow, 'text-purple-400')}
          </div>
          <span className="text-xs text-slate-400 capitalize">{botThrow ?? 'Waiting'}</span>
        </div>
      </div>

      {/* Choice Controls */}
      <div className="grid grid-cols-3 gap-3 w-full max-w-[440px]">
        {THROWS.map(({ id, label, Icon, shortcut }) => (
          <button
            key={id}
            type="button"
            onClick={() => playRound(id)}
            className="flex flex-col items-center gap-2 py-4 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-orange-500/60 transition-all cursor-pointer active:scale-95"
          >
            <Icon className="w-7 h-7 text-orange-400" />
            <span className="text-sm font-semibold text-white">{label}</span>
            <span className="text-[11px] font-mono text-slate-500">Key {shortcut}</span>
          </button>
        ))}
      </div>

      {/* Recent Rounds */}
      {history.length > 0 && (
        <div className="w-full max-w-[440px] space-y-1.5">
          {history.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between px-3.5 py-2 rounded-lg bg-slate-900/70 border border-slate-800/80 text-xs"
            >
              <span className="text-slate-300 capitalize">
                {item.player} vs {item.bot}
              </span>
              <span
                className={`font-semibold ${
                  item.outcome === 'WIN'
                    ? 'text-emerald-400'
                    : item.outcome === 'LOSE'
                    ? 'text-rose-400'
                    : 'text-orange-400'
                }`}
              >
                {item.outcome}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
