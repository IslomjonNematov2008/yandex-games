import React, { useCallback, useEffect, useState } from 'react';
import { Crosshair, MousePointerClick, RotateCcw } from 'lucide-react';
import { SoundEffectType } from '../utils/sound';

interface MiniGameProps {
  onScore: (score: number) => void;
  playFx: (type: SoundEffectType) => void;
  restartKey: number;
}

type ChallengeMode = 'sprint' | 'targets';
type Phase = 'READY' | 'ACTIVE' | 'DONE';

export const ClickChallengeGame: React.FC<MiniGameProps> = ({ onScore, playFx, restartKey }) => {
  const [mode, setMode] = useState<ChallengeMode>('targets');
  const [phase, setPhase] = useState<Phase>('READY');
  const [clicks, setClicks] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [targetPos, setTargetPos] = useState({ x: 50, y: 50 });

  const resetChallenge = useCallback(
    (nextMode: ChallengeMode) => {
      setMode(nextMode);
      setPhase('READY');
      setClicks(0);
      setScore(0);
      setCombo(0);
      setTimeLeft(nextMode === 'sprint' ? 10 : 20);
      setTargetPos({ x: 50, y: 50 });
    },
    []
  );

  useEffect(() => {
    if (restartKey > 0) resetChallenge(mode);
  }, [restartKey, mode, resetChallenge]);

  useEffect(() => {
    if (phase !== 'ACTIVE') return;
    const interval = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setPhase('DONE');
          playFx('win');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [phase, playFx]);

  useEffect(() => {
    if (phase === 'DONE' && score > 0) {
      onScore(score);
    }
  }, [phase, score, onScore]);

  const handleSprintTap = () => {
    if (phase === 'DONE') return;
    if (phase === 'READY') setPhase('ACTIVE');
    playFx('click');
    const nextClicks = clicks + 1;
    const nextScore = nextClicks * 15;
    setClicks(nextClicks);
    setScore(nextScore);
  };

  const handleTargetHit = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (phase === 'DONE') return;
    if (phase === 'READY') setPhase('ACTIVE');
    playFx('score');
    const nextCombo = combo + 1;
    const gained = 30 + Math.min(nextCombo, 10) * 5;
    setCombo(nextCombo);
    setClicks((c) => c + 1);
    setScore((s) => s + gained);
    setTargetPos({
      x: 12 + Math.random() * 76,
      y: 14 + Math.random() * 72,
    });
  };

  const handleArenaMiss = () => {
    if (mode !== 'targets' || phase !== 'ACTIVE') return;
    playFx('lose');
    setCombo(0);
  };

  const duration = mode === 'sprint' ? 10 : 20;
  const elapsed = Math.max(1, duration - timeLeft);
  const cps = (clicks / elapsed).toFixed(1);

  return (
    <div className="flex flex-col items-center w-full gap-5 select-none">
      {/* Mode Switch & Metrics */}
      <div className="flex flex-wrap items-center justify-between w-full max-w-[540px] gap-3 px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800">
        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-950 border border-slate-800">
          <button
            type="button"
            onClick={() => {
              playFx('click');
              resetChallenge('targets');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              mode === 'targets' ? 'bg-orange-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Crosshair className="w-3.5 h-3.5" />
            Target Rush
          </button>
          <button
            type="button"
            onClick={() => {
              playFx('click');
              resetChallenge('sprint');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              mode === 'sprint' ? 'bg-sky-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            <MousePointerClick className="w-3.5 h-3.5" />
            CPS Sprint
          </button>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <div>
            <span className="text-slate-400 mr-1">Score</span>
            <span className="font-mono font-bold text-orange-400 tabular-nums">{score}</span>
          </div>
          <div>
            <span className="text-slate-400 mr-1">Time</span>
            <span className="font-mono font-bold text-sky-400 tabular-nums">{timeLeft}s</span>
          </div>
          {mode === 'sprint' ? (
            <div>
              <span className="text-slate-400 mr-1">CPS</span>
              <span className="font-mono font-bold text-white tabular-nums">{cps}</span>
            </div>
          ) : (
            <div>
              <span className="text-slate-400 mr-1">Combo</span>
              <span className="font-mono font-bold text-purple-400 tabular-nums">{combo}x</span>
            </div>
          )}
        </div>
      </div>

      {/* Play Arena */}
      {mode === 'sprint' ? (
        <button
          type="button"
          onClick={handleSprintTap}
          disabled={phase === 'DONE'}
          className="w-full max-w-[540px] h-72 rounded-2xl bg-[#070B14] border border-slate-800 hover:border-sky-500/50 active:scale-[0.99] transition-all flex flex-col items-center justify-center gap-3 cursor-pointer"
        >
          <span className="font-mono text-5xl font-bold text-white tabular-nums">{clicks}</span>
          <span className="text-sm text-slate-300">
            {phase === 'READY'
              ? 'Click rapidly anywhere inside this pad to start 10s sprint'
              : phase === 'ACTIVE'
              ? `Keep clicking! Current pace: ${cps} CPS`
              : `Sprint Complete! ${cps} clicks per second`}
          </span>
        </button>
      ) : (
        <div
          onClick={handleArenaMiss}
          className="relative w-full max-w-[540px] h-80 rounded-2xl bg-[#070B14] border border-slate-800 overflow-hidden cursor-crosshair"
        >
          {phase !== 'DONE' && (
            <button
              type="button"
              onClick={handleTargetHit}
              style={{ left: `${targetPos.x}%`, top: `${targetPos.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-orange-500 hover:bg-orange-400 border-4 border-white/80 shadow-[0_0_20px_rgba(249,115,22,0.85)] active:scale-90 transition-transform cursor-pointer flex items-center justify-center"
              aria-label="Hit target"
            >
              <span className="w-3 h-3 rounded-full bg-white" />
            </button>
          )}

          {phase === 'READY' && (
            <div className="absolute bottom-4 inset-x-0 text-center pointer-events-none">
              <span className="text-xs text-slate-400">Hit the glowing orange target to start the 20s timer</span>
            </div>
          )}

          {phase === 'DONE' && (
            <div className="absolute inset-0 bg-slate-950/85 flex flex-col items-center justify-center gap-3 p-6 text-center">
              <h3 className="font-display text-2xl font-bold text-white">Time Up!</h3>
              <p className="text-sm text-slate-300">
                Final Score: <span className="font-mono font-bold text-orange-400">{score}</span> · {clicks} targets hit
              </p>
              <button
                type="button"
                onClick={() => {
                  playFx('click');
                  resetChallenge(mode);
                }}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-slate-950 text-sm font-semibold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Play Again
              </button>
            </div>
          )}
        </div>
      )}

      {mode === 'sprint' && phase === 'DONE' && (
        <button
          type="button"
          onClick={() => {
            playFx('click');
            resetChallenge('sprint');
          }}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-sm font-semibold cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Retry Sprint
        </button>
      )}
    </div>
  );
};
