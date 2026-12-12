import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { SoundEffectType } from '../utils/sound';

interface MiniGameProps {
  onScore: (score: number) => void;
  playFx: (type: SoundEffectType) => void;
  restartKey: number;
}

interface Brick {
  x: number;
  y: number;
  w: number;
  h: number;
  alive: boolean;
  color: string;
}

type Status = 'IDLE' | 'PLAYING' | 'WON' | 'GAME_OVER';

const ROW_COLORS = ['#A855F7', '#38BDF8', '#F97316', '#0EA5E9'];

function createBricks(width: number): Brick[] {
  const cols = 7;
  const rows = 4;
  const pad = 8;
  const marginX = 18;
  const brickW = (width - marginX * 2 - pad * (cols - 1)) / cols;
  const list: Brick[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      list.push({
        x: marginX + c * (brickW + pad),
        y: 42 + r * (20 + pad),
        w: brickW,
        h: 20,
        alive: true,
        color: ROW_COLORS[r % ROW_COLORS.length],
      });
    }
  }
  return list;
}

export const CyberBrickGame: React.FC<MiniGameProps> = ({ onScore, playFx, restartKey }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<Status>('IDLE');
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);

  const statusRef = useRef<Status>('IDLE');
  const paddleXRef = useRef(180);
  const ballRef = useRef({ x: 220, y: 310, vx: 210, vy: -230 });
  const bricksRef = useRef<Brick[]>(createBricks(440));
  const scoreRef = useRef(0);
  const livesRef = useRef(3);
  const keysRef = useRef({ left: false, right: false });

  const startGame = useCallback(() => {
    paddleXRef.current = 175;
    ballRef.current = { x: 220, y: 310, vx: 215, vy: -240 };
    bricksRef.current = createBricks(440);
    scoreRef.current = 0;
    livesRef.current = 3;
    statusRef.current = 'PLAYING';
    setScore(0);
    setLives(3);
    setStatus('PLAYING');
  }, []);

  useEffect(() => {
    if (restartKey > 0) startGame();
  }, [restartKey, startGame]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') keysRef.current.left = true;
      if (e.key === 'ArrowRight' || e.key === 'd') keysRef.current.right = true;
    };
    const up = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') keysRef.current.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd') keysRef.current.right = false;
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let last = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(0.035, (now - last) / 1000);
      last = now;
      const W = canvas.width;
      const H = canvas.height;
      const paddleW = 90;
      const paddleH = 12;
      const paddleY = H - 28;

      if (statusRef.current === 'PLAYING') {
        if (keysRef.current.left) paddleXRef.current -= 340 * dt;
        if (keysRef.current.right) paddleXRef.current += 340 * dt;
        paddleXRef.current = Math.max(8, Math.min(W - paddleW - 8, paddleXRef.current));

        const b = ballRef.current;
        b.x += b.vx * dt;
        b.y += b.vy * dt;

        if (b.x <= 8) {
          b.x = 8;
          b.vx = Math.abs(b.vx);
          playFx('move');
        }
        if (b.x >= W - 8) {
          b.x = W - 8;
          b.vx = -Math.abs(b.vx);
          playFx('move');
        }
        if (b.y <= 8) {
          b.y = 8;
          b.vy = Math.abs(b.vy);
          playFx('move');
        }

        // Paddle bounce
        if (
          b.vy > 0 &&
          b.y >= paddleY - 8 &&
          b.y <= paddleY + paddleH &&
          b.x >= paddleXRef.current - 6 &&
          b.x <= paddleXRef.current + paddleW + 6
        ) {
          const hitOffset = (b.x - (paddleXRef.current + paddleW / 2)) / (paddleW / 2);
          b.vx = hitOffset * 290;
          b.vy = -Math.abs(b.vy);
          b.y = paddleY - 9;
          playFx('click');
        }

        // Brick collisions
        let remaining = 0;
        for (const brick of bricksRef.current) {
          if (!brick.alive) continue;
          remaining++;
          if (
            b.x >= brick.x - 6 &&
            b.x <= brick.x + brick.w + 6 &&
            b.y >= brick.y - 6 &&
            b.y <= brick.y + brick.h + 6
          ) {
            brick.alive = false;
            remaining--;
            b.vy = -b.vy;
            scoreRef.current += 45;
            setScore(scoreRef.current);
            onScore(scoreRef.current);
            playFx('score');
            break;
          }
        }

        if (remaining === 0) {
          scoreRef.current += 250;
          setScore(scoreRef.current);
          onScore(scoreRef.current);
          playFx('win');
          statusRef.current = 'WON';
          setStatus('WON');
        }

        // Missed bottom
        if (b.y > H + 12) {
          livesRef.current -= 1;
          setLives(livesRef.current);
          if (livesRef.current <= 0) {
            playFx('lose');
            statusRef.current = 'GAME_OVER';
            setStatus('GAME_OVER');
            onScore(scoreRef.current);
          } else {
            playFx('lose');
            ballRef.current = { x: paddleXRef.current + paddleW / 2, y: paddleY - 14, vx: 205, vy: -235 };
          }
        }
      }

      // Render
      ctx.fillStyle = '#070B14';
      ctx.fillRect(0, 0, W, H);

      for (const brick of bricksRef.current) {
        if (!brick.alive) continue;
        ctx.fillStyle = brick.color;
        ctx.beginPath();
        ctx.roundRect(brick.x, brick.y, brick.w, brick.h, 5);
        ctx.fill();
      }

      // Paddle
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.roundRect(paddleXRef.current, paddleY, paddleW, paddleH, 6);
      ctx.fill();

      // Ball
      ctx.fillStyle = '#F97316';
      ctx.beginPath();
      ctx.arc(ballRef.current.x, ballRef.current.y, 7, 0, Math.PI * 2);
      ctx.fill();

      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [onScore, playFx]);

  const movePaddlePointer = (clientX: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const x = (clientX - rect.left) * scaleX - 45;
    paddleXRef.current = Math.max(8, Math.min(canvas.width - 98, x));
  };

  return (
    <div className="flex flex-col items-center w-full gap-4 select-none">
      <div className="flex items-center justify-between w-full max-w-[440px] px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
        <div>
          <span className="text-xs text-slate-400 block">Score</span>
          <span className="font-mono text-lg font-bold text-sky-400 tabular-nums">{score}</span>
        </div>
        <div>
          <span className="text-xs text-slate-400 block">Shields</span>
          <span className="font-mono text-lg font-bold text-orange-400 tabular-nums">{lives}</span>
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

      <div className="relative w-full max-w-[440px] rounded-2xl overflow-hidden border border-slate-800 bg-[#070B14]">
        <canvas
          ref={canvasRef}
          width={440}
          height={380}
          onMouseMove={(e) => movePaddlePointer(e.clientX)}
          onTouchMove={(e) => movePaddlePointer(e.touches[0].clientX)}
          className="w-full h-auto block touch-none"
        />

        {status !== 'PLAYING' && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center">
            <h3 className="font-display text-2xl font-bold text-white mb-2">
              {status === 'IDLE' ? 'Cyber Brick' : status === 'WON' ? 'Sector Cleared!' : 'Shields Down'}
            </h3>
            <p className="text-sm text-slate-300 mb-5">
              {status === 'IDLE'
                ? 'Move mouse, drag finger, or use arrow keys to bounce the energy ball.'
                : `Final Score: ${score} points`}
            </p>
            <button
              type="button"
              onClick={() => {
                playFx('click');
                startGame();
              }}
              className="px-6 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm cursor-pointer"
            >
              {status === 'IDLE' ? 'Launch Ball' : 'Play Again'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
