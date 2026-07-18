import Phaser from 'phaser';
import { DifficultyConfig, computeStars } from '../systems/DifficultyAI';
import { ScoreSystem } from '../systems/ScoreSystem';
import { TimerSystem, formatTime } from '../systems/TimerSystem';
import {
  GameEvents,
  PuzzleSuccessPayload,
  SoundName,
} from '../events';
import type { PhaserPuzzleInitData } from '../config';

interface PieceData {
  id: string;
  targetSlot: number;
  row: number;
  col: number;
  placed: boolean;
  sprite: Phaser.GameObjects.Image;
  homeX: number;
  homeY: number;
  rotation: number;
}

interface SlotData {
  index: number;
  row: number;
  col: number;
  x: number;
  y: number;
  zone: Phaser.GameObjects.Zone;
  graphics: Phaser.GameObjects.Graphics;
  occupied: boolean;
}

/**
 * Core Phaser puzzle gameplay scene.
 * Loads existing remote image URL, slices into grid, drag-drop to slots.
 */
export class PuzzleScene extends Phaser.Scene {
  private initData!: PhaserPuzzleInitData;
  private difficulty!: DifficultyConfig;
  private scoreSystem!: ScoreSystem;
  private timerSystem!: TimerSystem;

  private boardX = 0;
  private boardY = 0;
  private boardSize = 0;
  private cellSize = 0;
  private trayY = 0;

  private pieces: PieceData[] = [];
  private slots: SlotData[] = [];
  private draggingPiece: PieceData | null = null;
  private showHint = false;
  private completed = false;
  private guideImage?: Phaser.GameObjects.Image;
  private scoreText?: Phaser.GameObjects.Text;
  private timerText?: Phaser.GameObjects.Text;
  private trayBg?: Phaser.GameObjects.Graphics;
  private boardBg?: Phaser.GameObjects.Graphics;
  private particleEmitter?: Phaser.GameObjects.Particles.ParticleEmitter;
  private layoutReady = false;

  constructor() {
    super({ key: 'PuzzleScene' });
  }

  init(data: PhaserPuzzleInitData) {
    this.initData = data;
    this.showHint = !!data.showHint;
    this.completed = false;
    this.pieces = [];
    this.slots = [];
    this.draggingPiece = null;
    this.layoutReady = false;

    this.difficulty = {
      gridSize: data.gridSize,
      totalPieces: data.gridSize * data.gridSize,
      timerSeconds: data.timerSeconds,
      pointsPerPiece: data.pointsPerPiece,
      timeBonusMax: data.timeBonusMax,
      perfectBonus: data.perfectBonus,
      label: `${data.gridSize}x${data.gridSize}`,
      tier: data.gridSize <= 2 ? 'easy' : data.gridSize === 3 ? 'medium' : data.gridSize === 4 ? 'hard' : 'expert',
      challengeFactor: 0.5,
    };
  }

  preload() {
    // Load puzzle image from existing remote URL (assets NOT replaced)
    // crossOrigin helps remote images load cleanly into WebGL textures
    this.load.crossOrigin = 'anonymous';

    const key = this.textureKey();
    if (!this.textures.exists(key)) {
      this.load.image(key, this.initData.imageUrl);
    }

    this.load.on('loaderror', (file: Phaser.Loader.File) => {
      console.warn('Gagal memuat asset puzzle:', file?.key, file?.url);
    });
  }



  create() {
    this.scoreSystem = new ScoreSystem(this, this.difficulty);
    this.timerSystem = new TimerSystem(this, this.difficulty.timerSeconds);

    this.cameras.main.setBackgroundColor(0xe8f4fc);

    // Particle texture (created in create — safer than preload for Graphics)
    if (!this.textures.exists('px_white')) {
      const g = this.make.graphics({ x: 0, y: 0 }, false);
      g.fillStyle(0xffffff, 1);
      g.fillCircle(4, 4, 4);
      g.generateTexture('px_white', 8, 8);
      g.destroy();
    }

    // Loading fail-safe
    const key = this.textureKey();
    if (!this.textures.exists(key)) {
      this.add
        .text(this.scale.width / 2, this.scale.height / 2, 'Gagal memuat gambar puzzle…\nCoba muat ulang atau cek koneksi.', {
          fontFamily: 'Quicksand, Arial',
          fontSize: '16px',
          color: '#0369a1',
          align: 'center',
        })
        .setOrigin(0.5);
      return;
    }


    this.createHud();
    this.layoutBoard();
    this.createSlots();
    this.createGuide();
    this.sliceAndCreatePieces();
    this.createParticles();
    this.setupInput();
    this.timerSystem.start();
    this.layoutReady = true;

    this.scale.on('resize', this.handleResize, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off('resize', this.handleResize, this);
      this.timerSystem.stop();
    });

    this.game.events.emit(GameEvents.READY, {
      gridSize: this.difficulty.gridSize,
      totalPieces: this.difficulty.totalPieces,
    });
  }

  /** External control from React */
  setHintVisible(visible: boolean) {
    this.showHint = visible;
    if (this.guideImage) {
      this.tweens.add({
        targets: this.guideImage,
        alpha: visible ? 0.45 : 0.12,
        duration: 250,
      });
    }
    if (visible) {
      this.scoreSystem.markHintUsed();
      this.game.events.emit(GameEvents.HINT_USED);
      this.emitSound('pop');
    }
  }

  update() {
    // Keep HUD in sync
    if (this.timerText && this.timerSystem) {
      const rem = this.timerSystem.getRemaining();
      const urgent = rem <= 15;
      this.timerText.setText(`⏱ ${formatTime(rem)}`);
      this.timerText.setColor(urgent ? '#ef4444' : '#0c4a6e');
    }
    if (this.scoreText) {
      this.scoreText.setText(`⭐ ${this.scoreSystem.getScore()}`);
    }
  }

  private textureKey() {
    return `puzzle_${this.initData.puzzleId}_${this.initData.gridSize}`;
  }

  private createHud() {
    const pad = this.scale.width < 400 ? 8 : 12;
    const fontSize = this.scale.width < 400 ? '16px' : '20px';
    this.scoreText = this.add
      .text(pad, pad, '⭐ 0', {
        fontFamily: 'Quicksand, Arial',
        fontSize,
        fontStyle: 'bold',
        color: '#b45309',
        backgroundColor: '#fef3c7',
        padding: { x: 10, y: 5 },
      })
      .setDepth(500)
      .setScrollFactor(0);

    this.timerText = this.add
      .text(this.scale.width - pad, pad, `⏱ ${formatTime(this.difficulty.timerSeconds)}`, {
        fontFamily: 'Quicksand, Arial',
        fontSize,
        fontStyle: 'bold',
        color: '#0c4a6e',
        backgroundColor: '#e0f2fe',
        padding: { x: 10, y: 5 },
      })
      .setOrigin(1, 0)
      .setDepth(500)
      .setScrollFactor(0);
  }


  private layoutBoard() {
    const w = this.scale.width;
    const h = this.scale.height;
    const isNarrow = w < 480;
    const isShort = h < 640;
    const hudH = isShort ? 40 : 48;
    // Tray taller on phones so multi-row pieces fit
    const pieces = this.difficulty.totalPieces;
    const estimatedCols = Math.max(2, Math.min(pieces, Math.floor(w / (isNarrow ? 56 : 72))));
    const estimatedRows = Math.max(1, Math.ceil(pieces / estimatedCols));
    const trayH = Math.min(
      isNarrow ? 170 : 150,
      Math.max(isShort ? 100 : 120, h * (isNarrow ? 0.28 : 0.22) + (estimatedRows - 1) * 18)
    );
    const margin = isNarrow ? 10 : 16;

    const availableH = h - hudH - trayH - margin * 3;
    const availableW = w - margin * 2;
    this.boardSize = Math.floor(Math.min(availableW, availableH));
    // Keep board usable on very short screens
    this.boardSize = Math.max(160, this.boardSize);
    this.boardX = Math.floor((w - this.boardSize) / 2);
    this.boardY = hudH + margin;
    this.cellSize = this.boardSize / this.difficulty.gridSize;
    this.trayY = this.boardY + this.boardSize + margin;

    // Board background
    if (this.boardBg) this.boardBg.destroy();
    this.boardBg = this.add.graphics().setDepth(0);
    this.boardBg.fillStyle(0xf1f5f9, 1);
    this.boardBg.fillRoundedRect(this.boardX - 6, this.boardY - 6, this.boardSize + 12, this.boardSize + 12, isNarrow ? 14 : 20);
    this.boardBg.lineStyle(isNarrow ? 3 : 4, 0xcbd5e1, 1);
    this.boardBg.strokeRoundedRect(this.boardX - 6, this.boardY - 6, this.boardSize + 12, this.boardSize + 12, isNarrow ? 14 : 20);

    // Tray background
    if (this.trayBg) this.trayBg.destroy();
    this.trayBg = this.add.graphics().setDepth(0);
    const trayTop = this.trayY;
    const trayHeight = Math.max(72, h - trayTop - 6);
    this.trayBg.fillStyle(0x86efac, 0.85);
    this.trayBg.fillRoundedRect(margin, trayTop, w - margin * 2, trayHeight, isNarrow ? 16 : 24);
    this.trayBg.lineStyle(3, 0x4ade80, 1);
    this.trayBg.strokeRoundedRect(margin, trayTop, w - margin * 2, trayHeight, isNarrow ? 16 : 24);
  }


  private createGuide() {
    const key = this.textureKey();
    if (this.guideImage) this.guideImage.destroy();
    this.guideImage = this.add
      .image(this.boardX + this.boardSize / 2, this.boardY + this.boardSize / 2, key)
      .setDisplaySize(this.boardSize, this.boardSize)
      .setAlpha(this.showHint ? 0.45 : 0.12)
      .setDepth(1);
  }

  private createSlots() {
    // clear old
    this.slots.forEach((s) => {
      s.zone.destroy();
      s.graphics.destroy();
    });
    this.slots = [];

    const g = this.difficulty.gridSize;
    for (let r = 0; r < g; r++) {
      for (let c = 0; c < g; c++) {
        const index = r * g + c;
        const x = this.boardX + c * this.cellSize + this.cellSize / 2;
        const y = this.boardY + r * this.cellSize + this.cellSize / 2;

        const graphics = this.add.graphics().setDepth(2);
        this.drawSlot(graphics, x, y, false);

        const zone = this.add
          .zone(x, y, this.cellSize * 0.92, this.cellSize * 0.92)
          .setRectangleDropZone(this.cellSize * 0.92, this.cellSize * 0.92)
          .setData('slotIndex', index)
          .setDepth(3);

        this.slots.push({ index, row: r, col: c, x, y, zone, graphics, occupied: false });
      }
    }
  }

  private drawSlot(g: Phaser.GameObjects.Graphics, x: number, y: number, highlight: boolean) {
    g.clear();
    const half = this.cellSize * 0.46;
    if (highlight) {
      g.lineStyle(3, 0xfbbf24, 1);
      g.fillStyle(0xfde68a, 0.25);
    } else {
      g.lineStyle(2, 0x7dd3fc, 0.7);
      g.fillStyle(0xe0f2fe, 0.15);
    }
    g.strokeRoundedRect(x - half, y - half, half * 2, half * 2, 12);
    g.fillRoundedRect(x - half, y - half, half * 2, half * 2, 12);
  }

  private sliceAndCreatePieces() {
    // Destroy previous pieces if any
    this.pieces.forEach((p) => p.sprite.destroy());
    this.pieces = [];

    const key = this.textureKey();
    const source = this.textures.get(key).getSourceImage() as HTMLImageElement;
    const srcW = source.width;
    const srcH = source.height;
    const g = this.difficulty.gridSize;
    const pieceW = srcW / g;
    const pieceH = srcH / g;

    const rotations = [-10, 8, -6, 12, -14, 5, -8, 10, -5, 15, -12, 7, 18, -16, 4, -9, 11, -7, 14, -11, 6, -13, 9, -4, 16];

    // Create frames on the same texture (no canvas copy → fewer CORS issues)
    const texture = this.textures.get(key);
    for (let r = 0; r < g; r++) {
      for (let c = 0; c < g; c++) {
        const targetSlot = r * g + c;
        const frameKey = `p_${targetSlot}`;
        if (!texture.has(frameKey)) {
          texture.add(
            frameKey,
            0,
            Math.floor(c * pieceW),
            Math.floor(r * pieceH),
            Math.ceil(pieceW),
            Math.ceil(pieceH)
          );
        }
      }
    }


    // Tray layout positions (shuffled)
    const order: number[] = [];
    for (let i = 0; i < g * g; i++) order.push(i);
    // Fisher-Yates shuffle
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }

    // Multi-row tray so many pieces fit on narrow mobile screens
    const trayMargin = this.scale.width < 400 ? 12 : 18;
    const trayTop = this.trayY + 10;
    const trayHeight = Math.max(64, this.scale.height - trayTop - 8);
    const gap = this.scale.width < 400 ? 6 : 10;
    const maxPiece = this.scale.width < 400 ? 64 : 90;
    // Fit as many columns as possible while keeping pieces tappable (~44px+)
    const maxCols = Math.max(
      2,
      Math.min(order.length, Math.floor((this.scale.width - trayMargin * 2 + gap) / (44 + gap)))
    );
    const cols = Math.min(order.length, maxCols);
    const rows = Math.ceil(order.length / cols);
    const cellBudgetW = (this.scale.width - trayMargin * 2 - gap * (cols - 1)) / cols;
    const cellBudgetH = (trayHeight - gap * (rows - 1) - 8) / rows;
    const displaySize = Math.max(
      36,
      Math.min(this.cellSize * 0.85, cellBudgetW, cellBudgetH, maxPiece)
    );
    const gridW = cols * displaySize + (cols - 1) * gap;
    const gridH = rows * displaySize + (rows - 1) * gap;
    const startX = (this.scale.width - gridW) / 2 + displaySize / 2;
    const startY = trayTop + Math.max(4, (trayHeight - gridH) / 2) + displaySize / 2;

    order.forEach((targetSlot, trayIndex) => {
      const r = Math.floor(targetSlot / g);
      const c = targetSlot % g;
      const frameKey = `p_${targetSlot}`;
      const col = trayIndex % cols;
      const row = Math.floor(trayIndex / cols);
      const homeX = startX + col * (displaySize + gap);
      const homeY = startY + row * (displaySize + gap);
      const rotation = rotations[targetSlot % rotations.length];


      const sprite = this.add
        .image(homeX, homeY, key, frameKey)
        .setDisplaySize(displaySize, displaySize)
        .setInteractive({ draggable: true, useHandCursor: true })
        .setDepth(50)
        .setAngle(rotation)
        .setData('pieceId', `${this.initData.puzzleId}-${targetSlot}`)
        .setData('targetSlot', targetSlot);


      // Store tray scale for return animation; bounce-in on create
      const trayScaleX = displaySize / sprite.width;
      const trayScaleY = displaySize / sprite.height;
      sprite.setData('trayScaleX', trayScaleX);
      sprite.setData('trayScaleY', trayScaleY);
      sprite.setScale(trayScaleX * 0.01, trayScaleY * 0.01);
      this.tweens.add({
        targets: sprite,
        scaleX: trayScaleX,
        scaleY: trayScaleY,
        duration: 280,
        delay: trayIndex * 30,
        ease: 'Back.easeOut',
      });


      this.pieces.push({
        id: `${this.initData.puzzleId}-${targetSlot}`,
        targetSlot,
        row: r,
        col: c,
        placed: false,
        sprite,
        homeX,
        homeY,
        rotation,
      });
    });
  }

  private createParticles() {
    this.particleEmitter = this.add.particles(0, 0, 'px_white', {
      speed: { min: 60, max: 180 },
      angle: { min: 0, max: 360 },
      scale: { start: 0.8, end: 0 },
      lifespan: 500,
      quantity: 0,
      tint: [0xfbbf24, 0x38bdf8, 0x4ade80, 0xf472b6],
      emitting: false,
    });
    this.particleEmitter.setDepth(900);
  }

  private setupInput() {
    this.input.on('dragstart', (_pointer: Phaser.Input.Pointer, gameObject: Phaser.GameObjects.Image) => {
      if (this.completed) return;
      const piece = this.pieces.find((p) => p.sprite === gameObject);
      if (!piece || piece.placed) return;

      this.draggingPiece = piece;
      gameObject.setDepth(200);
      this.tweens.add({
        targets: gameObject,
        scaleX: (this.cellSize * 0.95) / gameObject.width,
        scaleY: (this.cellSize * 0.95) / gameObject.height,
        angle: 0,
        duration: 120,
      });
      this.emitSound('click');
      this.highlightSlots(true);
    });

    this.input.on(
      'drag',
      (
        _pointer: Phaser.Input.Pointer,
        gameObject: Phaser.GameObjects.Image,
        dragX: number,
        dragY: number
      ) => {
        if (this.completed) return;
        gameObject.x = dragX;
        gameObject.y = dragY;
      }
    );

    this.input.on(
      'drop',
      (
        _pointer: Phaser.Input.Pointer,
        gameObject: Phaser.GameObjects.Image,
        dropZone: Phaser.GameObjects.Zone
      ) => {
        if (this.completed) return;
        const piece = this.pieces.find((p) => p.sprite === gameObject);
        if (!piece || piece.placed) return;

        const slotIndex = dropZone.getData('slotIndex') as number;
        this.tryPlacePiece(piece, slotIndex);
      }
    );

    this.input.on('dragend', (_pointer: Phaser.Input.Pointer, gameObject: Phaser.GameObjects.Image, dropped: boolean) => {
      if (this.completed) return;
      const piece = this.pieces.find((p) => p.sprite === gameObject);
      if (!piece || piece.placed) return;

      this.highlightSlots(false);

      if (!dropped) {
        // Also try nearest slot snap if close enough
        const nearest = this.findNearestSlot(gameObject.x, gameObject.y);
        if (nearest && this.distance(gameObject.x, gameObject.y, nearest.x, nearest.y) < this.cellSize * 0.45) {
          this.tryPlacePiece(piece, nearest.index);
          return;
        }
        this.returnToTray(piece);
      } else if (!piece.placed) {
        this.returnToTray(piece);
      }
      this.draggingPiece = null;
    });
  }

  private tryPlacePiece(piece: PieceData, slotIndex: number) {
    const slot = this.slots.find((s) => s.index === slotIndex);
    if (!slot || slot.occupied) {
      this.returnToTray(piece);
      return;
    }

    if (piece.targetSlot === slotIndex) {
      // Correct!
      piece.placed = true;
      slot.occupied = true;
      piece.sprite.disableInteractive();
      piece.sprite.setDepth(40);

      this.tweens.add({
        targets: piece.sprite,
        x: slot.x,
        y: slot.y,
        angle: 0,
        scaleX: this.cellSize / piece.sprite.width,
        scaleY: this.cellSize / piece.sprite.height,
        duration: 180,
        ease: 'Back.easeOut',
      });

      // Hide slot outline under placed piece
      slot.graphics.setAlpha(0);

      const delta = this.scoreSystem.addCorrectPiece(slot.x, slot.y);
      this.burst(slot.x, slot.y);
      this.emitSound('pop');
      this.game.events.emit(GameEvents.PIECE_CORRECT, {
        pieceId: piece.id,
        slotIndex,
        correct: true,
        scoreDelta: delta,
      });

      this.checkWin();
    } else {
      // Wrong
      const delta = this.scoreSystem.addWrongDrop(piece.sprite.x, piece.sprite.y);
      this.emitSound('click');
      this.game.events.emit(GameEvents.PIECE_WRONG, {
        pieceId: piece.id,
        slotIndex,
        correct: false,
        scoreDelta: delta,
      });

      // Shake then return
      this.tweens.add({
        targets: piece.sprite,
        x: piece.sprite.x + 8,
        duration: 50,
        yoyo: true,
        repeat: 3,
        onComplete: () => this.returnToTray(piece),
      });
    }
  }

  private returnToTray(piece: PieceData) {
    // Restore the scale the piece had in the tray (stored via display size at create)
    const targetScaleX = piece.sprite.getData('trayScaleX') as number | undefined;
    const targetScaleY = piece.sprite.getData('trayScaleY') as number | undefined;
    const displaySize = Math.min(this.cellSize * 0.85, this.scale.width < 400 ? 64 : 90);
    const scaleX = targetScaleX ?? displaySize / piece.sprite.width;
    const scaleY = targetScaleY ?? displaySize / piece.sprite.height;
    this.tweens.add({
      targets: piece.sprite,
      x: piece.homeX,
      y: piece.homeY,
      angle: piece.rotation,
      scaleX,
      scaleY,
      duration: 220,
      ease: 'Cubic.easeOut',
    });
    piece.sprite.setDepth(50);
  }


  private findNearestSlot(x: number, y: number): SlotData | null {
    let best: SlotData | null = null;
    let bestD = Infinity;
    for (const s of this.slots) {
      if (s.occupied) continue;
      const d = this.distance(x, y, s.x, s.y);
      if (d < bestD) {
        bestD = d;
        best = s;
      }
    }
    return best;
  }

  private distance(x1: number, y1: number, x2: number, y2: number) {
    const dx = x1 - x2;
    const dy = y1 - y2;
    return Math.sqrt(dx * dx + dy * dy);
  }

  private highlightSlots(on: boolean) {
    for (const s of this.slots) {
      if (s.occupied) continue;
      this.drawSlot(s.graphics, s.x, s.y, on);
    }
  }

  private burst(x: number, y: number) {
    if (this.particleEmitter) {
      this.particleEmitter.setPosition(x, y);
      this.particleEmitter.explode(14);
    }
  }

  private checkWin() {
    if (this.completed) return;
    const allPlaced = this.pieces.every((p) => p.placed);
    if (!allPlaced) return;

    this.completed = true;
    this.timerSystem.stop();

    // Bonuses
    this.scoreSystem.applyTimeBonus(
      this.timerSystem.getRemaining(),
      this.timerSystem.getTotal()
    );
    this.scoreSystem.applyPerfectBonus();

    // Reveal full image
    if (this.guideImage) {
      this.tweens.add({
        targets: this.guideImage,
        alpha: 1,
        duration: 400,
      });
    }

    this.emitSound('correct');

    const stars = computeStars(
      this.scoreSystem.getScore(),
      this.difficulty,
      this.scoreSystem.getUsedHint(),
      this.scoreSystem.getWrongDrops()
    );

    const payload: PuzzleSuccessPayload = {
      score: this.scoreSystem.getScore(),
      stars,
      elapsedSeconds: this.timerSystem.getElapsed(),
      remainingSeconds: this.timerSystem.getRemaining(),
      piecesCorrect: this.scoreSystem.getPiecesCorrect(),
      totalPieces: this.difficulty.totalPieces,
      usedHint: this.scoreSystem.getUsedHint(),
      perfect: this.scoreSystem.getWrongDrops() === 0 && !this.scoreSystem.getUsedHint(),
    };

    // Slight delay so kids see the completed board
    this.time.delayedCall(900, () => {
      this.emitSound('success');
      this.game.events.emit(GameEvents.SUCCESS, payload);
    });
  }

  private emitSound(name: SoundName) {
    this.game.events.emit(GameEvents.SOUND, name);
  }

  private handleResize(gameSize: Phaser.Structs.Size) {
    if (!this.layoutReady || this.completed) return;
    // Avoid full rebuild mid-drag; reposition HUD for orientation / soft keyboard
    if (this.draggingPiece) {
      if (this.timerText) {
        this.timerText.setPosition(gameSize.width - 10, 10);
      }
      return;
    }

    // Soft re-layout for orientation change (portrait ↔ landscape)
    const prevW = this.boardSize;
    this.layoutBoard();
    // If board size changed significantly, rebuild slots/pieces positions
    if (Math.abs(prevW - this.boardSize) > 8) {
      // Reposition unplaced pieces proportionally within new tray
      this.createSlots();
      this.createGuide();
      // Keep placed pieces snapped; only reflow tray homes for unplaced
      const unplaced = this.pieces.filter((p) => !p.placed);
      if (unplaced.length > 0) {
        const trayMargin = gameSize.width < 400 ? 12 : 18;
        const trayTop = this.trayY + 10;
        const trayHeight = Math.max(64, gameSize.height - trayTop - 8);
        const gap = gameSize.width < 400 ? 6 : 10;
        const maxPiece = gameSize.width < 400 ? 64 : 90;
        const maxCols = Math.max(
          2,
          Math.min(unplaced.length, Math.floor((gameSize.width - trayMargin * 2 + gap) / (44 + gap)))
        );
        const cols = Math.min(unplaced.length, maxCols);
        const rows = Math.ceil(unplaced.length / cols);
        const cellBudgetW = (gameSize.width - trayMargin * 2 - gap * (cols - 1)) / cols;
        const cellBudgetH = (trayHeight - gap * (rows - 1) - 8) / rows;
        const displaySize = Math.max(
          36,
          Math.min(this.cellSize * 0.85, cellBudgetW, cellBudgetH, maxPiece)
        );
        const gridW = cols * displaySize + (cols - 1) * gap;
        const gridH = rows * displaySize + (rows - 1) * gap;
        const startX = (gameSize.width - gridW) / 2 + displaySize / 2;
        const startY = trayTop + Math.max(4, (trayHeight - gridH) / 2) + displaySize / 2;

        unplaced.forEach((piece, i) => {
          const col = i % cols;
          const row = Math.floor(i / cols);
          piece.homeX = startX + col * (displaySize + gap);
          piece.homeY = startY + row * (displaySize + gap);
          const sx = displaySize / piece.sprite.width;
          const sy = displaySize / piece.sprite.height;
          piece.sprite.setData('trayScaleX', sx);
          piece.sprite.setData('trayScaleY', sy);
          piece.sprite.setPosition(piece.homeX, piece.homeY);
          piece.sprite.setScale(sx, sy);
        });
      }
      // Re-snap placed pieces to new slot coords
      this.pieces
        .filter((p) => p.placed)
        .forEach((p) => {
          const slot = this.slots.find((s) => s.index === p.targetSlot);
          if (!slot) return;
          p.sprite.setPosition(slot.x, slot.y);
          p.sprite.setScale(this.cellSize / p.sprite.width, this.cellSize / p.sprite.height);
          slot.occupied = true;
          slot.graphics.setAlpha(0);
        });
    }

    if (this.timerText) {
      this.timerText.setPosition(gameSize.width - 10, 10);
    }
    if (this.scoreText) {
      this.scoreText.setPosition(10, 10);
    }
  }
}


