import React, { useCallback, useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { SoundEffectType } from '../utils/sound';

interface MiniGameProps {
  onScore: (score: number) => void;
  playFx: (type: SoundEffectType) => void;
  restartKey: number;
}

const ZONES = [
  { id: 0, label: 'Top Left' },
  { id: 1, label: 'Top Center' },
  { id: 2, label: 'Top Right' },
  { id: 3, label: 'Bottom Left' },
  { id: 4, label: 'Bottom Center' },
  { id: 5, label: 'Bottom Right' },
];

export const PenaltyKickGame: React.FC<MiniGameProps> = ({ onScore, playFx, restartKey }) => {
  const [round, setRound] = useState(1);
  const [goals, setGoals] = useState(0);
  const [saves, setSaves] = useState(0);
  const [score, setScore] = useState(0);
  const [keeperZone, setKeeperZone] = useState<number | null>(null);
  const [shotZone, setShotZone] = useState<number | null>(null);
  const [resultText, setResultText] = useState<string>('Choose a corner to strike!');
  const [shooting, setShooting] = useState(false);
  const [finished, setFinished] = useState(false);

  const resetMatch = useCallback(() => {
    setRound(1);
    setGoals(0);
    setSaves(0);
    setScore(0);
    setKeeperZone(null);
    setShotZone(null);
    setResultText('Choose a corner to strike!');
    setShooting(false);
    setFinished(false);
  }, []);

  useEffect(() => {
    if (restartKey > 0) resetMatch();
  }, [restartKey, resetMatch]);

  const shootAt = (zoneId: number) => {
    if (shooting || finished) return;
    setShooting(true);
    setShotZone(zoneId);
    const dive = Math.floor(Math.random() * 6);
    setKeeperZone(dive);

    const isGoal = dive !== zoneId;
    if (isGoal) {
      playFx('win');
      const nextGoals = goals + 1;
      const nextScore = score + 130;
      setGoals(nextGoals);
      setScore(nextScore);
      onScore(nextScore);
      setResultText('GOAL! Clean finish past the keeper.');
    } else {
      playFx('lose');
      setSaves((s) => s + 1);
      setResultText('SAVED! The goalkeeper guessed your corner.');
    }

    window.setTimeout(() => {
      if (round >= 5) {
        setFinished(true);
      } else {
        setRound((r) => r + 1);
        setShotZone(null);
        setKeeperZone(null);
      }
      setShooting(false);
    }, 850);
  };

  return (
    <div className="flex flex-col items-center w-full gap-5 select-none">
      {/* Stadium HUD */}
      <div className="grid grid-cols-4 gap-2.5 w-full max-w-[480px]">
        <div className="px-3 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
          <span className="text-[11px] text-slate-400 block">Kick</span>
          <span className="font-mono text-lg font-bold text-white tabular-nums">{round}/5</span>
        </div>
        <div className="px-3 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
          <span className="text-[11px] text-slate-400 block">Goals</span>
          <span className="font-mono text-lg font-bold text-emerald-400 tabular-nums">{goals}</span>
        </div>
        <div className="px-3 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
          <span className="text-[11px] text-slate-400 block">Saved</span>
          <span className="font-mono text-lg font-bold text-rose-400 tabular-nums">{saves}</span>
        </div>
        <div className="px-3 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
          <span className="text-[11px] text-slate-400 block">Points</span>
          <span className="font-mono text-lg font-bold text-orange-400 tabular-nums">{score}</span>
        </div>
      </div>

      {/* Goal Net Interactive Target */}
      <div className="relative w-full max-w-[480px] p-4 rounded-2xl bg-gradient-to-b from-[#081224] to-[#0B2219] border border-slate-800">
        <div className="grid grid-cols-3 gap-2.5 p-3 rounded-xl border-4 border-slate-200/80 bg-slate-950/60">
          {ZONES.map((z) => {
            const hasBall = shotZone === z.id;
            const hasKeeper = keeperZone === z.id;
            return (
              <button
                key={z.id}
                type="button"
                onClick={() => shootAt(z.id)}
                disabled={shooting || finished}
                className={`h-24 rounded-lg border border-dashed transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                  hasBall && !hasKeeper
                    ? 'bg-emerald-500/25 border-emerald-400'
                    : hasBall && hasKeeper
                    ? 'bg-rose-500/25 border-rose-400'
                    : hasKeeper
                    ? 'bg-purple-500/20 border-purple-400'
                    : 'bg-slate-900/50 border-slate-700 hover:border-orange-400 hover:bg-slate-800/70'
                }`}
              >
                {hasKeeper && <span className="text-xs font-bold text-purple-300">KEEPER</span>}
                {hasBall && <span className="w-5 h-5 rounded-full bg-orange-400 border-2 border-white" />}
                {!hasKeeper && !hasBall && <span className="text-xs text-slate-400">{z.label}</span>}
              </button>
            );
          })}
        </div>

        <p className="text-center text-sm font-medium text-slate-200 mt-4">{resultText}</p>
      </div>

      {finished && (
        <div className="flex items-center justify-between w-full max-w-[480px] px-4 py-3 rounded-xl bg-orange-500/15 border border-orange-500/40">
          <span className="text-sm font-semibold text-white">
            Shootout Complete: {goals}/5 Goals · {score} pts
          </span>
          <button
            type="button"
            onClick={() => {
              playFx('click');
              resetMatch();
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-400 text-slate-950 text-xs font-semibold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            New Shootout
          </button>
        </div>
      )}
    </div>
  );
};
