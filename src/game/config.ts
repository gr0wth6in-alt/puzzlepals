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
    width: Math.max(240, Math.floor(width)),
    height: Math.max(280, Math.floor(height)),
    backgroundColor: '#e8f4fc',
    transparent: false,
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      width: Math.max(240, Math.floor(width)),
      height: Math.max(280, Math.floor(height)),
      expandParent: false,
    },
    // Scene is started manually from PhaserGame with init data
    scene: [],
    banner: false,
    fps: {
      target: 60,
      forceSetTimeOut: false,
    },
    audio: {
      noAudio: true, // we use React Web Audio sounds
    },
    input: {
      activePointers: 3,
      // Better touch reliability on mobile browsers
      windowEvents: true,
    },
    render: {
      antialias: true,
      roundPixels: true,
      powerPreference: 'high-performance',
    },
    // Prevent page scroll / pull-to-refresh stealing drag on some mobile browsers
    disableContextMenu: true,
  };
}
