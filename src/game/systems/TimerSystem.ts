import Phaser from 'phaser';
import { GameEvents, TimerTickPayload } from '../events';

/**
 * Countdown timer for a puzzle run. Emits TIMER_TICK each second.
 */
export class TimerSystem {
  private scene: Phaser.Scene;
  private totalSeconds: number;
  private remainingSeconds: number;
  private elapsedSeconds = 0;
  private event?: Phaser.Time.TimerEvent;
  private running = false;
  private finished = false;

  constructor(scene: Phaser.Scene, totalSeconds: number) {
    this.scene = scene;
    this.totalSeconds = totalSeconds;
    this.remainingSeconds = totalSeconds;
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.finished = false;
    this.emitTick();

    this.event = this.scene.time.addEvent({
      delay: 1000,
      loop: true,
      callback: () => {
        if (!this.running || this.finished) return;
        this.elapsedSeconds += 1;
        this.remainingSeconds = Math.max(0, this.totalSeconds - this.elapsedSeconds);
        this.emitTick();
        if (this.remainingSeconds <= 0) {
          // Time up: keep running elapsed but remaining stays 0 (kids can still finish)
          // We don't auto-fail — just no more time bonus
        }
      },
    });
  }

  stop() {
    this.running = false;
    this.finished = true;
    if (this.event) {
      this.event.remove(false);
      this.event = undefined;
    }
  }

  getRemaining() {
    return this.remainingSeconds;
  }

  getElapsed() {
    return this.elapsedSeconds;
  }

  getTotal() {
    return this.totalSeconds;
  }

  isExpired() {
    return this.remainingSeconds <= 0;
  }

  private emitTick() {
    const payload: TimerTickPayload = {
      remainingSeconds: this.remainingSeconds,
      elapsedSeconds: this.elapsedSeconds,
      totalSeconds: this.totalSeconds,
    };
    this.scene.game.events.emit(GameEvents.TIMER_TICK, payload);
  }
}

export function formatTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, '0')}`;
}
