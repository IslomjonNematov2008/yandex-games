import React, { useCallback, useEffect, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Diamond, RotateCcw, ShieldAlert } from 'lucide-react';
import { SoundEffectType } from '../utils/sound';

interface MiniGameProps {
  onScore: (score: number) => void;
  playFx: (type: SoundEffectType) => void;
  restartKey: number;
}

type Pos = { x: number; y: number };
const GRID = 8;

const WALLS_BY_FLOOR: Pos[][] = [
  [
    { x: 2, y: 1 },
    { x: 2, y: 2 },
    { x: 5, y: 2 },
    { x: 5, y: 3 },
    { x: 3, y: 5 },
    { x: 4, y: 5 },
  ],
  [
    { x: 1, y: 2 },
    { x: 2, y: 2 },
    { x: 2, y: 5 },
    { x: 5, y: 1 },
    { x: 5, y: 4 },
    { x: 6, y: 4 },
  ],
  [
    { x: 1, y: 1 },
    { x: 3, y: 2 },
    { x: 4, y: 2 },
    { x: 2, y: 4 },
    { x: 5, y: 5 },
    { x: 6, y: 2 },
  ],
];

function generateFloor(floorNum: number) {
  const walls = WALLS_BY_FLOOR[(floorNum - 1) % WALLS_BY_FLOOR.length];
  const wallSet = new Set(walls.map((w) => `${w.x},${w.y}`));
  const isBlocked = (x: number, y: number) => wallSet.has(`${x},${y}`) || (x === 0 && y === 0);

  const crystals: Pos[] = [];
  while (crystals.length < 4 + Math.min(3, floorNum)) {
    const x = Math.floor(Math.random() * GRID);
    const y = Math.floor(Math.random() * GRID);
    if (!isBlocked(x, y) && !crystals.some((c) => c.x === x && c.y === y)) {
      crystals.push({ x, y });
    }
  }

  const guards: Pos[] = [];
  while (guards.length < Math.min(3, 1 + Math.floor(floorNum / 2))) {
    const x = 3 + Math.floor(Math.random() * (GRID - 3));
    const y = 3 + Math.floor(Math.random() * (GRID - 3));
    if (!isBlocked(x, y) && !guards.some((g) => g.x === x && g.y === y)) {
      guards.push({ x, y });
    }
  }

  return { walls, crystals, guards };
}

export const CrystalQuestGame: React.FC<MiniGameProps> = ({ onScore, playFx, restartKey }) => {
  const [floor, setFloor] = useState(1);
  const [score, setScore] = useState(0);
  const [player, setPlayer] = useState<Pos>({ x: 0, y: 0 });
  const [levelData, setLevelData] = useState(() => generateFloor(1));
  const [gameOver, setGameOver] = useState(false);

  const resetAll = useCallback(() => {
    setFloor(1);
    setScore(0);
    setPlayer({ x: 0, y: 0 });
    setLevelData(generateFloor(1));
    setGameOver(false);
  }, []);

  useEffect(() => {
    if (restartKey > 0) resetAll();
  }, [restartKey, resetAll]);

  const stepMove = useCallback(
    (dx: number, dy: number) => {
      if (gameOver) return;
      const nx = player.x + dx;
      const ny = player.y + dy;
      if (nx < 0 || nx >= GRID || ny < 0 || ny >= GRID) return;
      if (levelData.walls.some((w) => w.x === nx && w.y === ny)) return;

      const nextPlayer = { x: nx, y: ny };

      // Check crystal collection
      let remainingCrystals = levelData.crystals;
      const hitCrystal = remainingCrystals.some((c) => c.x === nx && c.y === ny);
      let nextScore = score;
      if (hitCrystal) {
        remainingCrystals = remainingCrystals.filter((c) => !(c.x === nx && c.y === ny));
        nextScore += 50 * floor;
        setScore(nextScore);
        onScore(nextScore);
        playFx('score');
      } else {
        playFx('move');
      }

      // Advance floor if all crystals gathered
      if (remainingCrystals.length === 0) {
        const nextFloor = floor + 1;
        const bonus = nextScore + 150;
        setScore(bonus);
        onScore(bonus);
        playFx('win');
        setFloor(nextFloor);
        setPlayer({ x: 0, y: 0 });
        setLevelData(generateFloor(nextFloor));
        return;
      }

      // Move guards 1 step toward or patrol
      const wallSet = new Set(levelData.walls.map((w) => `${w.x},${w.y}`));
      const nextGuards = levelData.guards.map((g) => {
        if (Math.random() < 0.35) return g;
        const options: Pos[] = [
          { x: g.x + Math.sign(nx - g.x), y: g.y },
          { x: g.x, y: g.y + Math.sign(ny - g.y) },
        ].filter(
          (p) => p.x >= 0 && p.x < GRID && p.y >= 0 && p.y < GRID && !wallSet.has(`${p.x},${p.y}`)
        );
        return options.length > 0 ? options[Math.floor(Math.random() * options.length)] : g;
      });

      const caught = nextGuards.some((g) => g.x === nextPlayer.x && g.y === nextPlayer.y);
      setPlayer(nextPlayer);
      setLevelData({ ...levelData, crystals: remainingCrystals, guards: nextGuards });

      if (caught) {
        playFx('lose');
        setGameOver(true);
        onScore(nextScore);
      }
    },
    [floor, gameOver, levelData, onScore, playFx, player, score]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) e.preventDefault();
      if (e.key === 'ArrowUp' || e.key === 'w') stepMove(0, -1);
      if (e.key === 'ArrowDown' || e.key === 's') stepMove(0, 1);
      if (e.key === 'ArrowLeft' || e.key === 'a') stepMove(-1, 0);
      if (e.key === 'ArrowRight' || e.key === 'd') stepMove(1, 0);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [stepMove]);

  return (
    <div className="flex flex-col items-center w-full gap-5 select-none">
      <div className="flex items-center justify-between w-full max-w-[400px] px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
        <div>
          <span className="text-xs text-slate-400 block">Floor</span>
          <span className="font-mono text-lg font-bold text-purple-400 tabular-nums">{floor}</span>
        </div>
        <div>
          <span className="text-xs text-slate-400 block">Crystals Left</span>
          <span className="font-mono text-lg font-bold text-sky-400 tabular-nums">
            {levelData.crystals.length}
          </span>
        </div>
        <div>
          <span className="text-xs text-slate-400 block">Score</span>
          <span className="font-mono text-lg font-bold text-orange-400 tabular-nums">{score}</span>
        </div>
      </div>

      <div className="relative grid grid-cols-8 gap-1.5 w-full max-w-[400px] aspect-square p-2.5 rounded-2xl bg-[#070B14] border border-slate-800">
        {Array.from({ length: GRID * GRID }).map((_, idx) => {
          const x = idx % GRID;
          const y = Math.floor(idx / GRID);
          const isPlayer = player.x === x && player.y === y;
          const isWall = levelData.walls.some((w) => w.x === x && w.y === y);
          const isCrystal = levelData.crystals.some((c) => c.x === x && c.y === y);
          const isGuard = levelData.guards.some((g) => g.x === x && g.y === y);

          return (
            <div
              key={`${x},${y}`}
              className={`rounded-lg flex items-center justify-center border ${
                isWall
                  ? 'bg-slate-800 border-slate-700'
                  : isPlayer
                  ? 'bg-sky-500/25 border-sky-400'
                  : isGuard
                  ? 'bg-rose-500/20 border-rose-500/50'
                  : isCrystal
                  ? 'bg-purple-500/15 border-purple-500/40'
                  : 'bg-slate-900/60 border-slate-800/70'
              }`}
            >
              {isPlayer && <div className="w-4 h-4 rounded-full bg-sky-400 shadow-[0_0_10px_#38BDF8]" />}
              {!isPlayer && isGuard && <ShieldAlert className="w-4 h-4 text-rose-400" />}
              {!isPlayer && !isGuard && isCrystal && <Diamond className="w-4 h-4 text-purple-400" />}
            </div>
          );
        })}

        {gameOver && (
          <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-xs rounded-2xl flex flex-col items-center justify-center p-6 text-center">
            <h3 className="font-display text-2xl font-bold text-white mb-2">Captured by Sentinel</h3>
            <p className="text-sm text-slate-300 mb-5">
              Reached Floor {floor} · Final Score: {score}
            </p>
            <button
              type="button"
              onClick={() => {
                playFx('click');
                resetAll();
              }}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-white text-sm font-semibold cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Play Again
            </button>
          </div>
        )}
      </div>

      {/* Directional Pad */}
      <div className="grid grid-cols-3 gap-2 w-40">
        <div />
        <button
          type="button"
          onClick={() => stepMove(0, -1)}
          aria-label="Move Up"
          className="h-11 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 flex items-center justify-center cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
        <div />
        <button
          type="button"
          onClick={() => stepMove(-1, 0)}
          aria-label="Move Left"
          className="h-11 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 flex items-center justify-center cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => stepMove(0, 1)}
          aria-label="Move Down"
          className="h-11 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 flex items-center justify-center cursor-pointer"
        >
          <ArrowDown className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => stepMove(1, 0)}
          aria-label="Move Right"
          className="h-11 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 flex items-center justify-center cursor-pointer"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
