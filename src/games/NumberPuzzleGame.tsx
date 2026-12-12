import React, { useCallback, useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { SoundEffectType } from '../utils/sound';

interface MiniGameProps {
  onScore: (score: number) => void;
  playFx: (type: SoundEffectType) => void;
  restartKey: number;
}

function isSolved(tiles: number[]): boolean {
  for (let i = 0; i < tiles.length - 1; i++) {
    if (tiles[i] !== i + 1) return false;
  }
  return tiles[tiles.length - 1] === 0;
}

function createSolvableBoard(size: number): number[] {
  const total = size * size;
  const tiles = Array.from({ length: total }, (_, i) => (i + 1) % total);
  let emptyIdx = total - 1;
  let lastMoved = -1;

  const steps = size === 3 ? 90 : 180;
  for (let s = 0; s < steps; s++) {
    const r = Math.floor(emptyIdx / size);
    const c = emptyIdx % size;
    const neighbors: number[] = [];
    if (r > 0) neighbors.push(emptyIdx - size);
    if (r < size - 1) neighbors.push(emptyIdx + size);
    if (c > 0) neighbors.push(emptyIdx - 1);
    if (c < size - 1) neighbors.push(emptyIdx + 1);

    const filtered = neighbors.filter((n) => n !== lastMoved);
    const pick = filtered[Math.floor(Math.random() * filtered.length)] ?? neighbors[0];
    [tiles[emptyIdx], tiles[pick]] = [tiles[pick], tiles[emptyIdx]];
    lastMoved = emptyIdx;
    emptyIdx = pick;
  }

  if (isSolved(tiles)) {
    [tiles[0], tiles[1]] = [tiles[1], tiles[0]];
    [tiles[2], tiles[3]] = [tiles[3], tiles[2]];
  }
  return tiles;
}

export const NumberPuzzleGame: React.FC<MiniGameProps> = ({ onScore, playFx, restartKey }) => {
  const [size, setSize] = useState<3 | 4>(4);
  const [tiles, setTiles] = useState<number[]>(() => createSolvableBoard(4));
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const [solved, setSolved] = useState(false);

  const resetPuzzle = useCallback((nextSize: 3 | 4) => {
    setSize(nextSize);
    setTiles(createSolvableBoard(nextSize));
    setMoves(0);
    setSeconds(0);
    setStarted(false);
    setSolved(false);
  }, []);

  useEffect(() => {
    if (restartKey > 0) resetPuzzle(size);
  }, [restartKey, size, resetPuzzle]);

  useEffect(() => {
    if (!started || solved) return;
    const timer = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(timer);
  }, [started, solved]);

  const moveTile = useCallback(
    (idx: number) => {
      if (solved) return;
      const emptyIdx = tiles.indexOf(0);
      const r1 = Math.floor(idx / size);
      const c1 = idx % size;
      const r2 = Math.floor(emptyIdx / size);
      const c2 = emptyIdx % size;

      if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return;

      if (!started) setStarted(true);
      const next = [...tiles];
      [next[idx], next[emptyIdx]] = [next[emptyIdx], next[idx]];
      setTiles(next);
      const nextMoves = moves + 1;
      setMoves(nextMoves);

      if (isSolved(next)) {
        setSolved(true);
        playFx('win');
        const base = size === 4 ? 1200 : 750;
        const pts = Math.max(200, base - nextMoves * 4 - seconds * 2);
        onScore(pts);
      } else {
        playFx('move');
      }
    },
    [moves, onScore, playFx, seconds, size, solved, started, tiles]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      const emptyIdx = tiles.indexOf(0);
      const r = Math.floor(emptyIdx / size);
      const c = emptyIdx % size;
      let targetIdx = -1;
      if (e.key === 'ArrowUp' && r < size - 1) targetIdx = emptyIdx + size;
      if (e.key === 'ArrowDown' && r > 0) targetIdx = emptyIdx - size;
      if (e.key === 'ArrowLeft' && c < size - 1) targetIdx = emptyIdx + 1;
      if (e.key === 'ArrowRight' && c > 0) targetIdx = emptyIdx - 1;
      if (targetIdx !== -1) moveTile(targetIdx);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [moveTile, size, tiles]);

  return (
    <div className="flex flex-col items-center w-full gap-5 select-none">
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between w-full max-w-[380px] gap-3 px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800">
        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-950 border border-slate-800">
          {([3, 4] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                playFx('click');
                resetPuzzle(s);
              }}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                size === s ? 'bg-sky-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              {s}x{s}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs">
          <div>
            <span className="text-slate-400 mr-1">Moves</span>
            <span className="font-mono font-bold text-white tabular-nums">{moves}</span>
          </div>
          <div>
            <span className="text-slate-400 mr-1">Time</span>
            <span className="font-mono font-bold text-sky-400 tabular-nums">{seconds}s</span>
          </div>
          <button
            type="button"
            onClick={() => {
              playFx('click');
              resetPuzzle(size);
            }}
            className="text-slate-300 hover:text-white cursor-pointer"
            title="Shuffle"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Sliding Tile Grid */}
      <div
        className={`grid gap-2.5 w-full max-w-[380px] aspect-square p-3 rounded-2xl bg-[#070B14] border border-slate-800 ${
          size === 3 ? 'grid-cols-3' : 'grid-cols-4'
        }`}
      >
        {tiles.map((val, idx) => {
          if (val === 0) {
            return <div key="empty" className="rounded-xl bg-slate-950/60 border border-slate-900" />;
          }
          const correctSpot = val === idx + 1;
          return (
            <button
              key={val}
              type="button"
              onClick={() => moveTile(idx)}
              className={`rounded-xl font-mono text-2xl font-bold flex items-center justify-center transition-all duration-150 cursor-pointer border active:scale-95 ${
                correctSpot
                  ? 'bg-sky-500/20 border-sky-400/60 text-sky-300'
                  : 'bg-slate-900 border-slate-700 text-white hover:border-purple-400/60 hover:bg-slate-800'
              }`}
            >
              {val}
            </button>
          );
        })}
      </div>

      {solved && (
        <div className="flex items-center justify-between w-full max-w-[380px] px-4 py-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200">
          <span className="text-sm font-medium">Solved in {moves} moves!</span>
          <button
            type="button"
            onClick={() => {
              playFx('click');
              resetPuzzle(size);
            }}
            className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-semibold cursor-pointer"
          >
            Shuffle Again
          </button>
        </div>
      )}
    </div>
  );
};
