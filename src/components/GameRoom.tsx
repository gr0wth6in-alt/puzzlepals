import React, { useMemo, useState, useCallback } from 'react';
import { Puzzle, PuzzleDifficulty } from '../types';
import { playSound } from '../utils/sounds';
import PhaserGame from '../game/PhaserGame';
import { resolveDifficulty } from '../game/systems/DifficultyAI';
import { PuzzleSuccessPayload, SoundName } from '../game/events';

interface GameRoomProps {
  puzzle: Puzzle;
  difficulty: PuzzleDifficulty;
  userLevel: number;
  soundMuted: boolean;
  onExit: () => void;
  onSuccess: (payload: PuzzleSuccessPayload) => void;
}

export default function GameRoom({
  puzzle,
  difficulty,
  userLevel,
  soundMuted,
  onExit,
  onSuccess,
}: GameRoomProps) {
  const [showHint, setShowHint] = useState(false);
  const [liveScore, setLiveScore] = useState(0);
  const [liveTime, setLiveTime] = useState('');

  const difficultyConfig = useMemo(
    () => resolveDifficulty(userLevel, difficulty),
    [userLevel, difficulty]
  );

  const handleSound = useCallback(
    (name: SoundName) => {
      const fn = playSound[name];
      if (fn) fn(soundMuted);
    },
    [soundMuted]
  );

  const handleSuccess = useCallback(
    (payload: PuzzleSuccessPayload) => {
      onSuccess(payload);
    },
    [onSuccess]
  );

  return (
    <div className="flex-1 flex flex-col w-full max-w-7xl mx-auto px-4 z-10">
      <div className="absolute inset-0 cloud-pattern opacity-50 pointer-events-none" />

      {/* Top Header Controls bar */}
      <header className="flex justify-between items-center w-full py-4 z-10 gap-2">
        <button
          id="quit-game-btn"
          aria-label="Kembali ke menu"
          className="bg-red-500 hover:bg-red-400 flex items-center justify-center rounded-2xl min-w-[56px] min-h-[56px] shadow-thick-red hover:scale-105 active:translate-y-1 active:shadow-none transition-all"
          onClick={() => {
            playSound.click(soundMuted);
            onExit();
          }}
        >
          <span className="text-white text-2xl font-bold">🚪</span>
        </button>

        <div className="bg-white/80 backdrop-blur-sm border-2 border-sky-200 px-4 py-2 rounded-full shadow-sm flex flex-col sm:flex-row items-center gap-1 sm:gap-3 min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-lg shrink-0">⭐</span>
            <span className="font-headline font-bold text-sky-700 text-sm md:text-base truncate">
              {puzzle.name}
            </span>
          </div>
          <span className="hidden sm:inline text-sky-300">|</span>
          <span className="font-headline font-bold text-emerald-700 text-xs md:text-sm">
            {difficultyConfig.label} ({difficultyConfig.gridSize}×{difficultyConfig.gridSize}) · {difficultyConfig.totalPieces} keping
          </span>
        </div>

        <button
          id="hint-game-btn"
          aria-label="Dapatkan Petunjuk"
          className={`${showHint ? 'bg-amber-400' : 'bg-amber-300'} hover:bg-amber-400 flex items-center justify-center rounded-2xl min-w-[56px] min-h-[56px] shadow-thick-yellow hover:scale-105 active:translate-y-1 active:shadow-none transition-all`}
          onClick={() => {
            playSound.pop(soundMuted);
            setShowHint((v) => !v);
          }}
        >
          <span className="text-amber-900 text-2xl font-bold">💡</span>
        </button>
      </header>

      {/* Live score / time strip (mirrors Phaser HUD for accessibility) */}
      <div className="flex justify-center gap-3 mb-2 z-10">
        <div className="bg-amber-100 border-2 border-amber-300 px-4 py-1 rounded-full font-headline font-bold text-amber-800 text-sm shadow-sm">
          Skor: {liveScore}
        </div>
        {liveTime && (
          <div className="bg-sky-100 border-2 border-sky-300 px-4 py-1 rounded-full font-headline font-bold text-sky-800 text-sm shadow-sm">
            ⏱ {liveTime}
          </div>
        )}
      </div>

      {/* Phaser Game Arena */}
      <main className="flex-1 flex flex-col items-center justify-center w-full min-h-[480px] z-10 pb-2">
        <div className="w-full max-w-xl h-[min(70vh,640px)]">
          <PhaserGame
            imageUrl={puzzle.bgImage}
            puzzleId={puzzle.id}
            puzzleName={puzzle.name}
            gridSize={difficultyConfig.gridSize}
            timerSeconds={difficultyConfig.timerSeconds}
            pointsPerPiece={difficultyConfig.pointsPerPiece}
            timeBonusMax={difficultyConfig.timeBonusMax}
            perfectBonus={difficultyConfig.perfectBonus}
            showHint={showHint}
            soundMuted={soundMuted}
            onSuccess={handleSuccess}
            onSound={handleSound}
            onScoreChange={setLiveScore}
            onTimerTick={(remaining) => {
              const m = Math.floor(remaining / 60);
              const s = remaining % 60;
              setLiveTime(`${m}:${s.toString().padStart(2, '0')}`);
            }}
          />
        </div>
      </main>

      <footer className="text-center py-3 text-sky-800/80 font-headline font-bold text-xs md:text-sm z-10">
        💡 <span className="underline">Tip:</span> Seret kepingan dari nampan hijau ke kotak yang tepat di papan! Benar = skor + particle ✨
      </footer>
    </div>
  );
}
