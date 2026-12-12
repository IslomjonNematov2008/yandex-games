import React from 'react';
import { MiniGameId } from '../types/game';
import { SoundEffectType } from '../utils/sound';
import { SnakeGame } from './SnakeGame';
import { TicTacToeGame } from './TicTacToeGame';
import { MemoryCardsGame } from './MemoryCardsGame';
import { RockPaperScissorsGame } from './RockPaperScissorsGame';
import { NumberPuzzleGame } from './NumberPuzzleGame';
import { ClickChallengeGame } from './ClickChallengeGame';
import { TurboLaneGame } from './TurboLaneGame';
import { CrystalQuestGame } from './CrystalQuestGame';
import { PenaltyKickGame } from './PenaltyKickGame';
import { CyberBrickGame } from './CyberBrickGame';

interface GameRunnerProps {
  gameId: MiniGameId;
  onScore: (score: number) => void;
  playFx: (type: SoundEffectType) => void;
  restartKey: number;
}

export const GameRunner: React.FC<GameRunnerProps> = ({ gameId, onScore, playFx, restartKey }) => {
  switch (gameId) {
    case 'snake':
      return <SnakeGame onScore={onScore} playFx={playFx} restartKey={restartKey} />;
    case 'tic-tac-toe':
      return <TicTacToeGame onScore={onScore} playFx={playFx} restartKey={restartKey} />;
    case 'memory-cards':
      return <MemoryCardsGame onScore={onScore} playFx={playFx} restartKey={restartKey} />;
    case 'rock-paper-scissors':
      return <RockPaperScissorsGame onScore={onScore} playFx={playFx} restartKey={restartKey} />;
    case 'number-puzzle':
      return <NumberPuzzleGame onScore={onScore} playFx={playFx} restartKey={restartKey} />;
    case 'click-challenge':
      return <ClickChallengeGame onScore={onScore} playFx={playFx} restartKey={restartKey} />;
    case 'turbo-lane':
      return <TurboLaneGame onScore={onScore} playFx={playFx} restartKey={restartKey} />;
    case 'crystal-quest':
      return <CrystalQuestGame onScore={onScore} playFx={playFx} restartKey={restartKey} />;
    case 'penalty-kick':
      return <PenaltyKickGame onScore={onScore} playFx={playFx} restartKey={restartKey} />;
    case 'cyber-brick':
      return <CyberBrickGame onScore={onScore} playFx={playFx} restartKey={restartKey} />;
    default:
      return null;
  }
};
