/** Event names shared between Phaser scenes and React bridge */
export const GameEvents = {
  READY: 'puzzle-ready',
  PIECE_CORRECT: 'piece-correct',
  PIECE_WRONG: 'piece-wrong',
  SCORE_CHANGED: 'score-changed',
  TIMER_TICK: 'timer-tick',
  HINT_USED: 'hint-used',
  SUCCESS: 'puzzle-success',
  EXIT: 'puzzle-exit',
  SOUND: 'puzzle-sound',
} as const;

export type SoundName = 'click' | 'pop' | 'correct' | 'success' | 'levelUp';

export interface PuzzleSuccessPayload {
  score: number;
  stars: number;
  elapsedSeconds: number;
  remainingSeconds: number;
  piecesCorrect: number;
  totalPieces: number;
  usedHint: boolean;
  perfect: boolean;
}

export interface ScoreChangedPayload {
  score: number;
  delta: number;
  x?: number;
  y?: number;
}

export interface TimerTickPayload {
  remainingSeconds: number;
  elapsedSeconds: number;
  totalSeconds: number;
}

export interface PieceResultPayload {
  pieceId: string;
  slotIndex: number;
  correct: boolean;
  scoreDelta: number;
}
