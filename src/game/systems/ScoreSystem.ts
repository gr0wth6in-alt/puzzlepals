import Phaser from 'phaser';
import { DifficultyConfig } from './DifficultyAI';
import { GameEvents, ScoreChangedPayload } from '../events';

/**
 * Tracks score and spawns floating "+N" text animations in the scene.
 */
export class ScoreSystem {
  private scene: Phaser.Scene;
  private config: DifficultyConfig;
  private score = 0;
  private wrongDrops = 0;
  private usedHint = false;
  private piecesCorrect = 0;

  constructor(scene: Phaser.Scene, config: DifficultyConfig) {
    this.scene = scene;
    this.config = config;
  }

  getScore() {
    return this.score;
  }

  getWrongDrops() {
    return this.wrongDrops;
  }

  getUsedHint() {
    return this.usedHint;
  }

  getPiecesCorrect() {
    return this.piecesCorrect;
  }

  markHintUsed() {
    this.usedHint = true;
  }

  addCorrectPiece(worldX: number, worldY: number) {
    this.piecesCorrect += 1;
    const delta = this.config.pointsPerPiece;
    this.score += delta;
    this.spawnFloatingText(worldX, worldY, `+${delta}`, '#22c55e');
    this.emitScore(delta, worldX, worldY);
    return delta;
  }

  addWrongDrop(worldX: number, worldY: number) {
    this.wrongDrops += 1;
    // Small penalty for wrong placement (kids-friendly, not harsh)
    const delta = -10;
    this.score = Math.max(0, this.score + delta);
    this.spawnFloatingText(worldX, worldY, `${delta}`, '#ef4444');
    this.emitScore(delta, worldX, worldY);
    return delta;
  }

  applyTimeBonus(remainingSeconds: number, totalSeconds: number) {
    if (totalSeconds <= 0) return 0;
    const ratio = Math.max(0, Math.min(1, remainingSeconds / totalSeconds));
    const delta = Math.round(this.config.timeBonusMax * ratio);
    if (delta > 0) {
      this.score += delta;
      const cx = this.scene.scale.width / 2;
      const cy = this.scene.scale.height / 2;
      this.spawnFloatingText(cx, cy - 40, `Bonus Waktu +${delta}!`, '#f59e0b', 28);
      this.emitScore(delta, cx, cy);
    }
    return delta;
  }

  applyPerfectBonus() {
    if (this.usedHint || this.wrongDrops > 0) return 0;
    const delta = this.config.perfectBonus;
    this.score += delta;
    const cx = this.scene.scale.width / 2;
    const cy = this.scene.scale.height / 2;
    this.spawnFloatingText(cx, cy, `Sempurna +${delta}!`, '#a855f7', 30);
    this.emitScore(delta, cx, cy);
    return delta;
  }

  private emitScore(delta: number, x?: number, y?: number) {
    const payload: ScoreChangedPayload = { score: this.score, delta, x, y };
    this.scene.game.events.emit(GameEvents.SCORE_CHANGED, payload);
  }

  private spawnFloatingText(
    x: number,
    y: number,
    text: string,
    color: string,
    fontSize = 22
  ) {
    const label = this.scene.add
      .text(x, y, text, {
        fontFamily: 'Quicksand, Arial, sans-serif',
        fontSize: `${fontSize}px`,
        fontStyle: 'bold',
        color,
        stroke: '#ffffff',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(1000);

    this.scene.tweens.add({
      targets: label,
      y: y - 60,
      alpha: 0,
      scale: 1.35,
      duration: 900,
      ease: 'Cubic.easeOut',
      onComplete: () => label.destroy(),
    });
  }
}
