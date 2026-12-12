import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Pause, Play, RotateCcw } from 'lucide-react';
import { SoundEffectType } from '../utils/sound';

interface MiniGameProps {
  onScore: (score: number) => void;
  playFx: (type: SoundEffectType) => void;
  restartKey: number;
}

type Point = { x: number; y: number };
type GameStatus = 'IDLE' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 9, y: 10 },
  { x: 8, y: 10 },
];

function randomFood(occupied: Point[]): Point {
  const occupiedSet = new Set(occupied.map((p) => `${p.x},${p.y}`));
  const candidates: Point[] = [];
  for (let x = 0; x < GRID_SIZE; x++) {
    for (let y = 0; y < GRID_SIZE; y++) {
      if (!occupiedSet.has(`${x},${y}`)) candidates.push({ x, y });
    }
  }
  if (candidates.length === 0) return { x: 0, y: 0 };
  return candidates[Math.floor(Math.random() * candidates.length)];
}

export const SnakeGame: React.FC<MiniGameProps> = ({ onScore, playFx, restartKey }) => {
  const [status, setStatus] = useState<GameStatus>('IDLE');
  const [score, setScore] = useState(0);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 15, y: 10 });
  const [bonusFood, setBonusFood] = useState<Point | null>(null);

  const dirRef = useRef<Point>({ x: 1, y: 0 });
  const nextDirRef = useRef<Point>({ x: 1, y: 0 });
  const snakeRef = useRef<Point[]>(INITIAL_SNAKE);
  const foodRef = useRef<Point>({ x: 15, y: 10 });
  const bonusRef = useRef<Point | null>(null);
  const scoreRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const resetGame = useCallback((autoStart = false) => {
    const startSnake = [...INITIAL_SNAKE];
    const startFood = randomFood(startSnake);
    snakeRef.current = startSnake;
    foodRef.current = startFood;
    bonusRef.current = null;
    dirRef.current = { x: 1, y: 0 };
    nextDirRef.current = { x: 1, y: 0 };
    scoreRef.current = 0;

    setSnake(startSnake);
    setFood(startFood);
    setBonusFood(null);
    setScore(0);
    setStatus(autoStart ? 'PLAYING' : 'IDLE');
  }, []);

  useEffect(() => {
    if (restartKey > 0) {
      resetGame(true);
    }
  }, [restartKey, resetGame]);

  const changeDirection = useCallback((newDir: Point) => {
    const cur = dirRef.current;
    if (cur.x + newDir.x === 0 && cur.y + newDir.y === 0) return;
    nextDirRef.current = newDir;
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }
      if (e.key === ' ') {
        setStatus((prev) => (prev === 'PLAYING' ? 'PAUSED' : prev === 'PAUSED' ? 'PLAYING' : prev));
        return;
      }
      if (status === 'IDLE' && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(e.key)) {
        setStatus('PLAYING');
      }
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          changeDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          changeDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          changeDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          changeDirection({ x: 1, y: 0 });
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [changeDirection, status]);

  useEffect(() => {
    if (status !== 'PLAYING') return;

    const speedMs = Math.max(70, 145 - Math.floor(score / 40) * 8);
    const interval = window.setInterval(() => {
      const currentSnake = snakeRef.current;
      const moveDir = nextDirRef.current;
      dirRef.current = moveDir;

      const head = {
        x: currentSnake[0].x + moveDir.x,
        y: currentSnake[0].y + moveDir.y,
      };

      const hitWall = head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE;
      const hitSelf = currentSnake.slice(0, -1).some((seg) => seg.x === head.x && seg.y === head.y);

      if (hitWall || hitSelf) {
        playFx('lose');
        onScore(scoreRef.current);
        setStatus('GAME_OVER');
        return;
      }

      const ateFood = head.x === foodRef.current.x && head.y === foodRef.current.y;
      const ateBonus = bonusRef.current && head.x === bonusRef.current.x && head.y === bonusRef.current.y;

      const nextSnake = [head, ...currentSnake];
      if (!ateFood && !ateBonus) {
        nextSnake.pop();
      }

      snakeRef.current = nextSnake;
      setSnake(nextSnake);

      if (ateFood) {
        scoreRef.current += 20;
        setScore(scoreRef.current);
        onScore(scoreRef.current);
        playFx('score');
        const nextFood = randomFood(nextSnake);
        foodRef.current = nextFood;
        setFood(nextFood);

        if (!bonusRef.current && Math.random() < 0.25) {
          const nextBonus = randomFood([...nextSnake, nextFood]);
          bonusRef.current = nextBonus;
          setBonusFood(nextBonus);
        }
      } else if (ateBonus) {
        scoreRef.current += 50;
        setScore(scoreRef.current);
        onScore(scoreRef.current);
        playFx('win');
        bonusRef.current = null;
        setBonusFood(null);
      }
    }, speedMs);

    return () => window.clearInterval(interval);
  }, [status, score, onScore, playFx]);

  const snakeSet = new Set(snake.map((s) => `${s.x},${s.y}`));
  const headKey = `${snake[0].x},${snake[0].y}`;

  return (
    <div className="flex flex-col items-center justify-center w-full gap-5 select-none">
      {/* HUD */}
      <div className="flex items-center justify-between w-full max-w-[440px] px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-100">
        <div className="flex items-center gap-4">
          <div>
            <span className="text-xs text-slate-400 block">Score</span>
            <span className="font-mono text-lg font-bold text-sky-400 tabular-nums">{score}</span>
          </div>
          <div>
            <span className="text-xs text-slate-400 block">Length</span>
            <span className="font-mono text-lg font-bold text-purple-400 tabular-nums">{snake.length}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {status === 'PLAYING' || status === 'PAUSED' ? (
            <button
              type="button"
              onClick={() => {
                playFx('click');
                setStatus((s) => (s === 'PLAYING' ? 'PAUSED' : 'PLAYING'));
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium transition-colors"
            >
              {status === 'PLAYING' ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {status === 'PLAYING' ? 'Pause' : 'Resume'}
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => {
              playFx('click');
              resetGame(true);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 text-xs font-medium transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restart
          </button>
        </div>
      </div>

      {/* Arena Board */}
      <div
        className="relative w-full max-w-[440px] aspect-square rounded-2xl bg-[#070B14] border border-slate-800 p-2 shadow-2xl overflow-hidden touch-none"
        onTouchStart={(e) => {
          const t = e.touches[0];
          touchStartRef.current = { x: t.clientX, y: t.clientY };
        }}
        onTouchEnd={(e) => {
          if (!touchStartRef.current) return;
          const t = e.changedTouches[0];
          const dx = t.clientX - touchStartRef.current.x;
          const dy = t.clientY - touchStartRef.current.y;
          touchStartRef.current = null;
          if (Math.abs(dx) < 16 && Math.abs(dy) < 16) return;
          if (status === 'IDLE') setStatus('PLAYING');
          if (Math.abs(dx) > Math.abs(dy)) {
            changeDirection(dx > 0 ? { x: 1, y: 0 } : { x: -1, y: 0 });
          } else {
            changeDirection(dy > 0 ? { x: 0, y: 1 } : { x: 0, y: -1 });
          }
        }}
      >
        <div
          className="grid w-full h-full gap-[1px]"
          style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, idx) => {
            const x = idx % GRID_SIZE;
            const y = Math.floor(idx / GRID_SIZE);
            const key = `${x},${y}`;
            const isHead = key === headKey;
            const isBody = !isHead && snakeSet.has(key);
            const isFood = food.x === x && food.y === y;
            const isBonus = bonusFood && bonusFood.x === x && bonusFood.y === y;

            return (
              <div
                key={key}
                className={`rounded-[3px] transition-colors duration-75 ${
                  isHead
                    ? 'bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]'
                    : isBody
                    ? 'bg-sky-600/80'
                    : isFood
                    ? 'bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.85)] rounded-full'
                    : isBonus
                    ? 'bg-purple-500 shadow-[0_0_12px_rgba(168,85,247,0.9)] rounded-full animate-pulse'
                    : 'bg-slate-900/50'
                }`}
              />
            );
          })}
        </div>

        {/* Overlay Menus */}
        {status !== 'PLAYING' && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center">
            <h3 className="font-display text-2xl font-bold text-white mb-2">
              {status === 'IDLE' ? 'Neon Snake' : status === 'PAUSED' ? 'Game Paused' : 'Game Over'}
            </h3>
            <p className="text-sm text-slate-300 mb-5 max-w-xs">
              {status === 'GAME_OVER'
                ? `Final Score: ${score} points · Length ${snake.length}`
                : 'Collect orange energy cores (+20) and rare purple orbs (+50).'}
            </p>
            <button
              type="button"
              onClick={() => {
                playFx('click');
                if (status === 'PAUSED') setStatus('PLAYING');
                else resetGame(true);
              }}
              className="px-6 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm transition-colors cursor-pointer"
            >
              {status === 'IDLE' ? 'Start Game' : status === 'PAUSED' ? 'Resume Game' : 'Play Again'}
            </button>
          </div>
        )}
      </div>

      {/* Touch D-Pad for Mobile / Click */}
      <div className="grid grid-cols-3 gap-2 w-40 md:hidden">
        <div />
        <button
          type="button"
          aria-label="Move Up"
          onClick={() => {
            if (status === 'IDLE') setStatus('PLAYING');
            changeDirection({ x: 0, y: -1 });
          }}
          className="h-11 rounded-xl bg-slate-800 active:bg-sky-500 active:text-slate-950 text-slate-200 flex items-center justify-center"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
        <div />
        <button
          type="button"
          aria-label="Move Left"
          onClick={() => {
            if (status === 'IDLE') setStatus('PLAYING');
            changeDirection({ x: -1, y: 0 });
          }}
          className="h-11 rounded-xl bg-slate-800 active:bg-sky-500 active:text-slate-950 text-slate-200 flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          aria-label="Move Down"
          onClick={() => {
            if (status === 'IDLE') setStatus('PLAYING');
            changeDirection({ x: 0, y: 1 });
          }}
          className="h-11 rounded-xl bg-slate-800 active:bg-sky-500 active:text-slate-950 text-slate-200 flex items-center justify-center"
        >
          <ArrowDown className="w-5 h-5" />
        </button>
        <button
          type="button"
          aria-label="Move Right"
          onClick={() => {
            if (status === 'IDLE') setStatus('PLAYING');
            changeDirection({ x: 1, y: 0 });
          }}
          className="h-11 rounded-xl bg-slate-800 active:bg-sky-500 active:text-slate-950 text-slate-200 flex items-center justify-center"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
