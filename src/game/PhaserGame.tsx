import React, { useEffect, useRef } from 'react';
import Phaser from 'phaser';
import { createGameConfig, PhaserPuzzleInitData } from './config';
import { GameEvents, PuzzleSuccessPayload, SoundName } from './events';
import { PuzzleScene } from './scenes/PuzzleScene';

export interface PhaserGameProps {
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
  onSuccess: (payload: PuzzleSuccessPayload) => void;
  onSound: (name: SoundName) => void;
  onScoreChange?: (score: number) => void;
  onTimerTick?: (remaining: number, elapsed: number) => void;
}

/**
 * React bridge that mounts a Phaser.Game instance into a div.
 * Destroys cleanly on unmount / prop identity change for puzzle/difficulty.
 */
export default function PhaserGame({
  imageUrl,
  puzzleId,
  puzzleName,
  gridSize,
  timerSeconds,
  pointsPerPiece,
  timeBonusMax,
  perfectBonus,
  showHint,
  soundMuted,
  onSuccess,
  onSound,
  onScoreChange,
  onTimerTick,
}: PhaserGameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<Phaser.Game | null>(null);
  const sceneReadyRef = useRef(false);

  // Stable callback refs to avoid re-creating game on parent re-render
  const onSuccessRef = useRef(onSuccess);
  const onSoundRef = useRef(onSound);
  const onScoreChangeRef = useRef(onScoreChange);
  const onTimerTickRef = useRef(onTimerTick);
  onSuccessRef.current = onSuccess;
  onSoundRef.current = onSound;
  onScoreChangeRef.current = onScoreChange;
  onTimerTickRef.current = onTimerTick;

  // Create / recreate game when puzzle or grid changes
  useEffect(() => {
    const parent = containerRef.current;
    if (!parent) return;

    // Destroy previous
    if (gameRef.current) {
      gameRef.current.destroy(true);
      gameRef.current = null;
      sceneReadyRef.current = false;
    }

    const width = parent.clientWidth || 480;
    const height = parent.clientHeight || 560;

    const game = new Phaser.Game(createGameConfig(parent, width, height));
    gameRef.current = game;

    const initData: PhaserPuzzleInitData = {
      imageUrl,
      puzzleId,
      puzzleName,
      gridSize,
      timerSeconds,
      pointsPerPiece,
      timeBonusMax,
      perfectBonus,
      showHint,
      soundMuted,
    };

    // Start scene with init data once the game boots
    const boot = () => {
      if (game.scene.getScene('PuzzleScene')) {
        game.scene.start('PuzzleScene', initData);
      } else {
        game.scene.add('PuzzleScene', PuzzleScene, true, initData);
      }
      sceneReadyRef.current = true;
    };

    // Phaser emits 'ready' on the game; also use a microtask fallback
    game.events.once('ready', boot);
    // If the game becomes ready synchronously in some environments:
    setTimeout(() => {
      if (!sceneReadyRef.current && gameRef.current === game) {
        boot();
      }
    }, 0);


    const handleSuccess = (payload: PuzzleSuccessPayload) => {
      onSuccessRef.current?.(payload);
    };
    const handleSound = (name: SoundName) => {
      onSoundRef.current?.(name);
    };
    const handleScore = (payload: { score: number }) => {
      onScoreChangeRef.current?.(payload.score);
    };
    const handleTimer = (payload: { remainingSeconds: number; elapsedSeconds: number }) => {
      onTimerTickRef.current?.(payload.remainingSeconds, payload.elapsedSeconds);
    };

    game.events.on(GameEvents.SUCCESS, handleSuccess);
    game.events.on(GameEvents.SOUND, handleSound);
    game.events.on(GameEvents.SCORE_CHANGED, handleScore);
    game.events.on(GameEvents.TIMER_TICK, handleTimer);

    // Resize observer for container
    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || !gameRef.current) return;
      const { width: w, height: h } = entry.contentRect;
      if (w > 0 && h > 0) {
        gameRef.current.scale.resize(w, h);
      }
    });
    ro.observe(parent);

    return () => {
      ro.disconnect();
      game.events.off(GameEvents.SUCCESS, handleSuccess);
      game.events.off(GameEvents.SOUND, handleSound);
      game.events.off(GameEvents.SCORE_CHANGED, handleScore);
      game.events.off(GameEvents.TIMER_TICK, handleTimer);
      game.destroy(true);
      gameRef.current = null;
      sceneReadyRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imageUrl, puzzleId, gridSize, timerSeconds, pointsPerPiece, timeBonusMax, perfectBonus]);

  // Sync hint toggle without restarting the scene
  useEffect(() => {
    const game = gameRef.current;
    if (!game) return;
    const scene = game.scene.getScene('PuzzleScene') as PuzzleScene | null;
    if (scene && typeof scene.setHintVisible === 'function') {
      scene.setHintVisible(showHint);
    }
  }, [showHint]);

  return (
    <div
      ref={containerRef}
      className="phaser-host w-full h-full min-h-[240px] sm:min-h-[360px] rounded-2xl sm:rounded-3xl overflow-hidden border-2 sm:border-4 border-slate-300 shadow-thick-gray bg-sky-50"
      style={{ touchAction: 'none', WebkitUserSelect: 'none', userSelect: 'none' }}
    />
  );
}


