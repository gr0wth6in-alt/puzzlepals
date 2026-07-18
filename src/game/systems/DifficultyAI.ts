import { PuzzleDifficulty } from '../../types';

export interface DifficultyConfig {
  gridSize: number;
  totalPieces: number;
  /** Total countdown seconds for this run */
  timerSeconds: number;
  /** Base points awarded per correct piece */
  pointsPerPiece: number;
  /** Max time-bonus points if finished instantly */
  timeBonusMax: number;
  /** Perfect clear bonus (no wrong drops, no hint) */
  perfectBonus: number;
  /** Label shown in UI */
  label: string;
  /** Difficulty tier key */
  tier: PuzzleDifficulty | 'expert';
  /** Soft AI: how scrambled / strict the session feels (0-1) */
  challengeFactor: number;
}

/**
 * Progressive difficulty "AI":
 * - Manual override from menu (easy/medium/hard) still works
 * - As userLevel rises, auto mode becomes harder (more pieces + tighter timer)
 * - Expert (5x5) unlocks at higher levels for "makin sulit, makin banyak puzzle pieces"
 */
export function resolveDifficulty(
  userLevel: number,
  manual?: PuzzleDifficulty | 'auto'
): DifficultyConfig {
  const mode = manual ?? 'auto';

  // Manual fixed grids
  if (mode === 'easy') {
    return buildConfig(2, userLevel, 'easy', 'Mudah');
  }
  if (mode === 'medium') {
    return buildConfig(3, userLevel, 'medium', 'Sedang');
  }
  if (mode === 'hard') {
    // At high level, hard can escalate to 5x5 expert feel while keeping "hard" label band
    const grid = userLevel >= 8 ? 5 : 4;
    return buildConfig(grid, userLevel, grid === 5 ? 'expert' : 'hard', grid === 5 ? 'Expert' : 'Sulit');
  }

  // AUTO: scales with player level
  // Level 1-2 → 2x2, 3-4 → 3x3, 5-7 → 4x4, 8+ → 5x5
  let gridSize = 2;
  let tier: DifficultyConfig['tier'] = 'easy';
  let label = 'Mudah';

  if (userLevel >= 8) {
    gridSize = 5;
    tier = 'expert';
    label = 'Expert';
  } else if (userLevel >= 5) {
    gridSize = 4;
    tier = 'hard';
    label = 'Sulit';
  } else if (userLevel >= 3) {
    gridSize = 3;
    tier = 'medium';
    label = 'Sedang';
  } else {
    gridSize = 2;
    tier = 'easy';
    label = 'Mudah';
  }

  return buildConfig(gridSize, userLevel, tier, label);
}

function buildConfig(
  gridSize: number,
  userLevel: number,
  tier: DifficultyConfig['tier'],
  label: string
): DifficultyConfig {
  const totalPieces = gridSize * gridSize;

  // Base timer by grid, then tighten slightly as level rises
  const baseTimerByGrid: Record<number, number> = {
    2: 90,
    3: 120,
    4: 150,
    5: 180,
  };
  const base = baseTimerByGrid[gridSize] ?? 120;
  // Higher level → slightly less time (min 60% of base)
  const levelPressure = Math.min(0.4, Math.max(0, (userLevel - 1) * 0.03));
  const timerSeconds = Math.round(base * (1 - levelPressure));

  const pointsPerPiece = 100 + (gridSize - 2) * 25;
  const timeBonusMax = Math.round(timerSeconds * 8);
  const perfectBonus = 250 + gridSize * 50;
  const challengeFactor = Math.min(1, (gridSize - 2) / 3 + userLevel * 0.02);

  return {
    gridSize,
    totalPieces,
    timerSeconds,
    pointsPerPiece,
    timeBonusMax,
    perfectBonus,
    label,
    tier,
    challengeFactor,
  };
}

/** Map menu difficulty to grid size (legacy easy/medium/hard buttons) */
export function difficultyToGrid(difficulty: PuzzleDifficulty): number {
  if (difficulty === 'easy') return 2;
  if (difficulty === 'medium') return 3;
  return 4;
}

/** Compute 1-3 stars from score efficiency */
export function computeStars(
  score: number,
  config: DifficultyConfig,
  usedHint: boolean,
  wrongDrops: number
): number {
  const maxPossible =
    config.pointsPerPiece * config.totalPieces +
    config.timeBonusMax +
    config.perfectBonus;

  const ratio = score / Math.max(1, maxPossible);

  if (ratio >= 0.75 && !usedHint && wrongDrops === 0) return 3;
  if (ratio >= 0.55 || (!usedHint && wrongDrops <= 1)) return 3;
  if (ratio >= 0.35) return 2;
  return 1;
}
