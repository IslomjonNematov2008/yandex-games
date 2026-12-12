import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { SoundEffectType } from '../utils/sound';

interface MiniGameProps {
  onScore: (score: number) => void;
  playFx: (type: SoundEffectType) => void;
  restartKey: number;
}

interface RoadEntity {
  id: number;
  lane: number;
  y: number;
  type: 'traffic' | 'nitro';
}

type Status = 'IDLE' | 'PLAYING' | 'GAME_OVER';

export const TurboLaneGame: React.FC<MiniGameProps> = ({ onScore, playFx, restartKey }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<Status>('IDLE');
  const [score, setScore] = useState(0);
  const [speedLevel, setSpeedLevel] = useState(1);

  const playerLaneRef = useRef(1);
  const entitiesRef = useRef<RoadEntity[]>([]);
  const scoreRef = useRef(0);
  const statusRef = useRef<Status>('IDLE');
  const roadOffsetRef = useRef(0);
  const spawnTimerRef = useRef(0);
  const nextIdRef = useRef(1);

  const startGame = useCallback(() => {
    playerLaneRef.current = 1;
    entitiesRef.current = [];
    scoreRef.current = 0;
    spawnTimerRef.current = 0;
    statusRef.current = 'PLAYING';
    setScore(0);
    setSpeedLevel(1);
    setStatus('PLAYING');
  }, []);

  useEffect(() => {
    if (restartKey > 0) startGame();
  }, [restartKey, startGame]);

  const steer = useCallback(
    (delta: -1 | 1) => {
      if (statusRef.current !== 'PLAYING') return;
      const next = Math.max(0, Math.min(2, playerLaneRef.current + delta));
      if (next !== playerLaneRef.current) {
        playerLaneRef.current = next;
        playFx('move');
      }
    },
    [playFx]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (['ArrowLeft', 'ArrowRight'].includes(e.key)) e.preventDefault();
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') steer(-1);
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') steer(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [steer]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let lastTime = performance.now();

    const drawCar = (x: number, y: number, color: string, glow: string) => {
      ctx.save();
      ctx.shadowColor = glow;
      ctx.shadowBlur = 14;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(x - 22, y - 36, 44, 72, 10);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#0B1220';
      ctx.beginPath();
      ctx.roundRect(x - 15, y - 16, 30, 26, 5);
      ctx.fill();
      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const W = canvas.width;
      const H = canvas.height;
      const laneCenters = [W * 0.22, W * 0.5, W * 0.78];

      // Background asphalt
      ctx.fillStyle = '#070B14';
      ctx.fillRect(0, 0, W, H);

      // Edge neon rails
      ctx.fillStyle = '#0EA5E9';
      ctx.fillRect(10, 0, 4, H);
      ctx.fillRect(W - 14, 0, 4, H);

      const currentSpeed = 240 + Math.min(360, scoreRef.current * 0.16);
      if (statusRef.current === 'PLAYING') {
        roadOffsetRef.current = (roadOffsetRef.current + currentSpeed * dt) % 60;
        scoreRef.current += Math.round(dt * 45);
        setScore(scoreRef.current);
        setSpeedLevel(1 + Math.floor(scoreRef.current / 350));

        spawnTimerRef.current += dt;
        const spawnEvery = Math.max(0.45, 0.95 - scoreRef.current * 0.00025);
        if (spawnTimerRef.current >= spawnEvery) {
          spawnTimerRef.current = 0;
          const lane = Math.floor(Math.random() * 3);
          const isNitro = Math.random() < 0.25;
          entitiesRef.current.push({
            id: nextIdRef.current++,
            lane,
            y: -50,
            type: isNitro ? 'nitro' : 'traffic',
          });
        }

        const playerY = H - 72;
        const nextEntities: RoadEntity[] = [];

        for (const ent of entitiesRef.current) {
          ent.y += currentSpeed * dt;
          const hit = ent.lane === playerLaneRef.current && Math.abs(ent.y - playerY) < 58;
          if (hit) {
            if (ent.type === 'nitro') {
              playFx('score');
              scoreRef.current += 120;
              setScore(scoreRef.current);
              onScore(scoreRef.current);
              continue;
            } else {
              playFx('lose');
              statusRef.current = 'GAME_OVER';
              setStatus('GAME_OVER');
              onScore(scoreRef.current);
            }
          }
          if (ent.y < H + 70) {
            nextEntities.push(ent);
          }
        }
        entitiesRef.current = nextEntities;
      }

      // Dashed lane dividers
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
      ctx.lineWidth = 3;
      ctx.setLineDash([28, 32]);
      ctx.lineDashOffset = -roadOffsetRef.current;
      [W * 0.36, W * 0.64].forEach((lx) => {
        ctx.beginPath();
        ctx.moveTo(lx, 0);
        ctx.lineTo(lx, H);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Draw entities
      for (const ent of entitiesRef.current) {
        const cx = laneCenters[ent.lane];
        if (ent.type === 'nitro') {
          ctx.save();
          ctx.shadowColor = 'rgba(249, 115, 22, 0.9)';
          ctx.shadowBlur = 16;
          ctx.fillStyle = '#F97316';
          ctx.beginPath();
          ctx.arc(cx, ent.y, 15, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          drawCar(cx, ent.y, '#A855F7', 'rgba(168, 85, 247, 0.55)');
        }
      }

      // Draw Player Car
      drawCar(laneCenters[playerLaneRef.current], H - 72, '#38BDF8', 'rgba(56, 189, 248, 0.75)');

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onScore, playFx]);

  return (
    <div className="flex flex-col items-center w-full gap-4 select-none">
      <div className="flex items-center justify-between w-full max-w-[360px] px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
        <div>
          <span className="text-xs text-slate-400 block">Distance</span>
          <span className="font-mono text-lg font-bold text-sky-400 tabular-nums">{score}m</span>
        </div>
        <div>
          <span className="text-xs text-slate-400 block">Gear</span>
          <span className="font-mono text-lg font-bold text-orange-400 tabular-nums">Lv {speedLevel}</span>
        </div>
        <button
          type="button"
          onClick={() => {
            playFx('click');
            startGame();
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 text-xs font-medium cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Restart
        </button>
      </div>

      <div className="relative w-full max-w-[360px] rounded-2xl overflow-hidden border border-slate-800 bg-[#070B14]">
        <canvas ref={canvasRef} width={360} height={460} className="w-full h-auto block" />

        {status !== 'PLAYING' && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center">
            <h3 className="font-display text-2xl font-bold text-white mb-2">
              {status === 'IDLE' ? 'Turbo Lane' : 'Crashed!'}
            </h3>
            <p className="text-sm text-slate-300 mb-5">
              {status === 'IDLE'
                ? 'Dodge purple traffic and grab orange nitro orbs (+120m).'
                : `Final Distance: ${score}m`}
            </p>
            <button
              type="button"
              onClick={() => {
                playFx('click');
                startGame();
              }}
              className="px-6 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm cursor-pointer"
            >
              {status === 'IDLE' ? 'Start Race' : 'Race Again'}
            </button>
          </div>
        )}
      </div>

      {/* Mobile / Mouse Lane Buttons */}
      <div className="grid grid-cols-2 gap-3 w-full max-w-[360px]">
        <button
          type="button"
          onClick={() => steer(-1)}
          className="h-12 rounded-xl bg-slate-900 hover:bg-slate-800 active:bg-sky-500 active:text-slate-950 border border-slate-800 text-slate-200 flex items-center justify-center gap-2 text-sm font-medium cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
          Left Lane
        </button>
        <button
          type="button"
          onClick={() => steer(1)}
          className="h-12 rounded-xl bg-slate-900 hover:bg-slate-800 active:bg-sky-500 active:text-slate-950 border border-slate-800 text-slate-200 flex items-center justify-center gap-2 text-sm font-medium cursor-pointer"
        >
          Right Lane
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
