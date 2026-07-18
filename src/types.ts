export interface PuzzlePiece {
  id: string;
  name: string;
  targetSlot: number; // 0 for Top Left, 1 for Top Right, 2 for Bottom Left, 3 for Bottom Right (or 0..3 for 2x2 grid)
  currentSlot: number | null; // null means in tray, 0..3 means placed on board
  imageUrl: string;
  rotation: number; // initial rotated angle (e.g. 12 deg for cute offset)
  bgPosition: string; // e.g. "0% 0%" or similar
  bgSize: string; // "200% 200%" or similar
  dataAlt: string;
}

export interface Puzzle {
  id: string;
  name: string;
  description: string;
  category: string; // 'Jungle' | 'Ocean' | 'Space' | 'Farm'
  bgImage: string; // underlay image url
  difficulty: string;
  locked: boolean;
  levelRequired: number;
  pieces: PuzzlePiece[];
}

export type ScreenType = 'home' | 'puzzle';
export type PuzzleDifficulty = 'easy' | 'medium' | 'hard';

export interface GameState {
  currentScreen: ScreenType;
  selectedPuzzleId: string | null;
  weeklyGoalStars: number;
  totalStars: number;
  userLevel: number;
  unlockedWorlds: string[]; // ['Jungle', 'Ocean', 'Space', 'Farm']
  completedPuzzleIds: string[];
  soundMuted: boolean;
  musicPlaying: boolean;
}
