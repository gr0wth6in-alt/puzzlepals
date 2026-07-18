import Phaser from 'phaser';

export interface PhaserPuzzleInitData {

  imageUrl: string;
  puzzleId: string;
  puzzleName: string;
  gridSize: number;
  timerSeconds: number;
  pointsPerPiece: number;
  timeBonusMax: number;
  perfectBonus: number;
  showHint: boolean;
  soundMuted: boolean;
}

export function createGameConfig(
  parent: HTMLElement,
  width: number,
  height: number
): Phaser.Types.Core.GameConfig {
  return {
    type: Phaser.AUTO,
    parent,
    width,
    height,
    backgroundColor: '#e8f4fc',
    transparent: false,
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      width,
      height,
    },
    // Scene is started manually from PhaserGame with init data
    scene: [],
    banner: false,

    audio: {
      noAudio: true, // we use React Web Audio sounds
    },
    input: {
      activePointers: 3,
    },
    render: {
      antialias: true,
      roundPixels: true,
    },
  };
}
