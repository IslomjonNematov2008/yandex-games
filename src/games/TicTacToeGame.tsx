import React, { useCallback, useEffect, useState } from 'react';
import { Bot, RotateCcw, Users } from 'lucide-react';
import { SoundEffectType } from '../utils/sound';

interface MiniGameProps {
  onScore: (score: number) => void;
  playFx: (type: SoundEffectType) => void;
  restartKey: number;
}

type Cell = 'X' | 'O' | null;
type GameMode = 'ai-smart' | 'ai-casual' | 'pvp';

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function checkWinner(board: Cell[]): { winner: 'X' | 'O' | 'DRAW' | null; line: number[] | null } {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  if (board.every((c) => c !== null)) {
    return { winner: 'DRAW', line: null };
  }
  return { winner: null, line: null };
}

function minimax(board: Cell[], isMaximizing: boolean, depth: number): number {
  const { winner } = checkWinner(board);
  if (winner === 'O') return 10 - depth;
  if (winner === 'X') return depth - 10;
  if (winner === 'DRAW') return 0;

  if (isMaximizing) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = 'O';
        best = Math.max(best, minimax(board, false, depth + 1));
        board[i] = null;
      }
    }
    return best;
  } else {
    let best = Infinity;
    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = 'X';
        best = Math.min(best, minimax(board, true, depth + 1));
        board[i] = null;
      }
    }
    return best;
  }
}

function pickBestMove(board: Cell[], smart: boolean): number {
  const open = board.map((v, i) => (v === null ? i : -1)).filter((i) => i !== -1);
  if (open.length === 0) return -1;
  if (!smart && Math.random() < 0.45) {
    return open[Math.floor(Math.random() * open.length)];
  }
  let bestScore = -Infinity;
  let move = open[0];
  for (const idx of open) {
    const copy = [...board];
    copy[idx] = 'O';
    const score = minimax(copy, false, 0);
    if (score > bestScore) {
      bestScore = score;
      move = idx;
    }
  }
  return move;
}

export const TicTacToeGame: React.FC<MiniGameProps> = ({ onScore, playFx, restartKey }) => {
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));
  const [turn, setTurn] = useState<'X' | 'O'>('X');
  const [mode, setMode] = useState<GameMode>('ai-casual');
  const [stats, setStats] = useState({ xWins: 0, oWins: 0, draws: 0, points: 0 });
  const [aiThinking, setAiThinking] = useState(false);

  const { winner, line } = checkWinner(board);

  const resetBoard = useCallback(() => {
    setBoard(Array(9).fill(null));
    setTurn('X');
    setAiThinking(false);
  }, []);

  useEffect(() => {
    if (restartKey > 0) {
      resetBoard();
    }
  }, [restartKey, resetBoard]);

  const finishOutcome = useCallback(
    (result: 'X' | 'O' | 'DRAW') => {
      if (result === 'X') {
        playFx('win');
        setStats((prev) => {
          const gained = mode === 'ai-smart' ? 150 : mode === 'ai-casual' ? 80 : 50;
          const nextPoints = prev.points + gained;
          onScore(nextPoints);
          return { ...prev, xWins: prev.xWins + 1, points: nextPoints };
        });
      } else if (result === 'O') {
        playFx(mode === 'pvp' ? 'win' : 'lose');
        setStats((prev) => ({ ...prev, oWins: prev.oWins + 1 }));
      } else {
        playFx('move');
        setStats((prev) => {
          const nextPoints = prev.points + 20;
          onScore(nextPoints);
          return { ...prev, draws: prev.draws + 1, points: nextPoints };
        });
      }
    },
    [mode, onScore, playFx]
  );

  // Trigger AI move
  useEffect(() => {
    if (mode === 'pvp' || winner || turn !== 'O') return;
    setAiThinking(true);
    const timer = window.setTimeout(() => {
      const moveIdx = pickBestMove(board, mode === 'ai-smart');
      if (moveIdx !== -1) {
        setBoard((prev) => {
          if (prev[moveIdx] !== null) return prev;
          const next = [...prev];
          next[moveIdx] = 'O';
          const outcome = checkWinner(next).winner;
          if (outcome) {
            finishOutcome(outcome);
          } else {
            playFx('move');
          }
          return next;
        });
        setTurn('X');
      }
      setAiThinking(false);
    }, 450);

    return () => window.clearTimeout(timer);
  }, [board, turn, mode, winner, finishOutcome, playFx]);

  const handleCellClick = (idx: number) => {
    if (board[idx] || winner || aiThinking) return;
    if (mode !== 'pvp' && turn === 'O') return;

    const next = [...board];
    next[idx] = turn;
    setBoard(next);

    const outcome = checkWinner(next).winner;
    if (outcome) {
      finishOutcome(outcome);
    } else {
      playFx('click');
      setTurn(turn === 'X' ? 'O' : 'X');
    }
  };

  return (
    <div className="flex flex-col items-center w-full gap-6 select-none">
      {/* Mode Selector */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-xl bg-slate-900 border border-slate-800">
        <button
          type="button"
          onClick={() => {
            playFx('click');
            setMode('ai-casual');
            resetBoard();
          }}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
            mode === 'ai-casual' ? 'bg-sky-500 text-slate-950' : 'text-slate-300 hover:text-white'
          }`}
        >
          <Bot className="w-3.5 h-3.5" />
          Casual Bot
        </button>
        <button
          type="button"
          onClick={() => {
            playFx('click');
            setMode('ai-smart');
            resetBoard();
          }}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
            mode === 'ai-smart' ? 'bg-purple-500 text-white' : 'text-slate-300 hover:text-white'
          }`}
        >
          <Bot className="w-3.5 h-3.5" />
          Master Bot
        </button>
        <button
          type="button"
          onClick={() => {
            playFx('click');
            setMode('pvp');
            resetBoard();
          }}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
            mode === 'pvp' ? 'bg-orange-500 text-slate-950' : 'text-slate-300 hover:text-white'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          2 Players Local
        </button>
      </div>

      {/* Score Strip */}
      <div className="grid grid-cols-3 gap-3 w-full max-w-[360px]">
        <div className="px-3 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
          <span className="text-xs text-sky-400 font-medium block">Player X</span>
          <span className="font-mono text-xl font-bold text-white tabular-nums">{stats.xWins}</span>
        </div>
        <div className="px-3 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
          <span className="text-xs text-slate-400 font-medium block">Draws</span>
          <span className="font-mono text-xl font-bold text-slate-300 tabular-nums">{stats.draws}</span>
        </div>
        <div className="px-3 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
          <span className="text-xs text-purple-400 font-medium block">
            {mode === 'pvp' ? 'Player O' : 'Arena Bot'}
          </span>
          <span className="font-mono text-xl font-bold text-white tabular-nums">{stats.oWins}</span>
        </div>
      </div>

      {/* 3x3 Board */}
      <div className="grid grid-cols-3 gap-3 w-full max-w-[340px] aspect-square p-3 rounded-2xl bg-[#070B14] border border-slate-800">
        {board.map((cell, idx) => {
          const isWinningCell = line?.includes(idx) ?? false;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleCellClick(idx)}
              disabled={Boolean(cell) || Boolean(winner) || aiThinking}
              className={`rounded-xl flex items-center justify-center text-4xl font-display font-extrabold transition-all duration-150 cursor-pointer border ${
                isWinningCell
                  ? 'bg-emerald-500/20 border-emerald-400 scale-[1.02]'
                  : cell
                  ? 'bg-slate-900 border-slate-700'
                  : 'bg-slate-900/60 border-slate-800 hover:border-sky-500/60 hover:bg-slate-800/80'
              }`}
            >
              {cell === 'X' && <span className="text-sky-400">X</span>}
              {cell === 'O' && <span className="text-purple-400">O</span>}
            </button>
          );
        })}
      </div>

      {/* Turn / Outcome Bar */}
      <div className="flex items-center justify-between w-full max-w-[340px] px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800">
        <div className="text-sm font-medium text-slate-200">
          {winner === 'X' && <span className="text-sky-400">Player X Wins!</span>}
          {winner === 'O' && (
            <span className="text-purple-400">{mode === 'pvp' ? 'Player O Wins!' : 'Arena Bot Wins!'}</span>
          )}
          {winner === 'DRAW' && <span className="text-orange-400">Match Drawn!</span>}
          {!winner && (
            <span>
              {aiThinking
                ? 'Arena Bot thinking...'
                : `Turn: ${turn === 'X' ? 'Player X' : mode === 'pvp' ? 'Player O' : 'Arena Bot'}`}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => {
            playFx('click');
            resetBoard();
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-semibold transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          {winner ? 'Play Again' : 'Reset'}
        </button>
      </div>
    </div>
  );
};
