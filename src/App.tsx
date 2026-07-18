import React, { useState, useEffect } from 'react';
import { ScreenType, PuzzleDifficulty } from './types';
import { puzzlesData } from './data/puzzles';
import MainMenu from './components/MainMenu';
import GameRoom from './components/GameRoom';
import SuccessPopup from './components/SuccessPopup';
import LevelUpPopup from './components/LevelUpPopup';
import type { PuzzleSuccessPayload } from './game/events';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('home');
  const [selectedPuzzleId, setSelectedPuzzleId] = useState<string | null>(null);

  const [difficulty, setDifficulty] = useState<PuzzleDifficulty>(() => {
    const saved = localStorage.getItem('puzzlepals_difficulty');
    return (saved as PuzzleDifficulty) || 'easy';
  });

  const [userLevel, setUserLevel] = useState<number>(() => {
    const saved = localStorage.getItem('puzzlepals_level');
    return saved ? parseInt(saved, 10) : 5;
  });
  const [weeklyGoalStars, setWeeklyGoalStars] = useState<number>(() => {
    const saved = localStorage.getItem('puzzlepals_weekly_stars');
    return saved ? parseInt(saved, 10) : 3;
  });
  const [completedPuzzleIds, setCompletedPuzzleIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('puzzlepals_completed_ids');
    return saved ? JSON.parse(saved) : [];
  });
  const [soundMuted, setSoundMuted] = useState<boolean>(() => {
    const saved = localStorage.getItem('puzzlepals_muted');
    return saved === 'true';
  });

  const [showWellDone, setShowWellDone] = useState(false);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [lastResult, setLastResult] = useState<PuzzleSuccessPayload | null>(null);

  useEffect(() => {
    localStorage.setItem('puzzlepals_level', userLevel.toString());
  }, [userLevel]);

  useEffect(() => {
    localStorage.setItem('puzzlepals_weekly_stars', weeklyGoalStars.toString());
  }, [weeklyGoalStars]);

  useEffect(() => {
    localStorage.setItem('puzzlepals_completed_ids', JSON.stringify(completedPuzzleIds));
  }, [completedPuzzleIds]);

  useEffect(() => {
    localStorage.setItem('puzzlepals_muted', soundMuted.toString());
  }, [soundMuted]);

  useEffect(() => {
    localStorage.setItem('puzzlepals_difficulty', difficulty);
  }, [difficulty]);

  const activePuzzle = puzzlesData.find((p) => p.id === selectedPuzzleId) || puzzlesData[0];

  const handleToggleSound = () => {
    setSoundMuted(!soundMuted);
  };

  const handleSuccess = (payload: PuzzleSuccessPayload) => {
    setLastResult(payload);

    if (selectedPuzzleId && !completedPuzzleIds.includes(selectedPuzzleId)) {
      setCompletedPuzzleIds((prev) => [...prev, selectedPuzzleId]);

      // Weekly stars: use earned stars (cap weekly bar at 5)
      const earned = Math.min(3, Math.max(1, payload.stars));
      setWeeklyGoalStars((prev) => {
        const nextStars = Math.min(prev + earned, 5);
        if (nextStars >= 5 && prev < 5) {
          setTimeout(() => {
            setShowLevelUp(true);
          }, 3500);
        }
        return nextStars;
      });
    }

    setShowWellDone(true);
  };

  const handlePlayPuzzle = (puzzleId: string) => {
    setSelectedPuzzleId(puzzleId);
    setLastResult(null);
    setCurrentScreen('puzzle');
  };

  const handleExitPuzzle = () => {
    setCurrentScreen('home');
    setSelectedPuzzleId(null);
  };

  const handlePlayNext = () => {
    setShowWellDone(false);
    setLastResult(null);
    const currentIndex = puzzlesData.findIndex((p) => p.id === selectedPuzzleId);
    const nextIndex = (currentIndex + 1) % puzzlesData.length;
    setSelectedPuzzleId(puzzlesData[nextIndex].id);
  };

  const handleBackToWorlds = () => {
    setShowWellDone(false);
    setLastResult(null);
    setCurrentScreen('home');
    setSelectedPuzzleId(null);
  };

  const handleLevelUpContinue = () => {
    setShowLevelUp(false);
    setUserLevel((prev) => prev + 1);
    setWeeklyGoalStars(0);
    setCurrentScreen('home');
    setSelectedPuzzleId(null);
  };

  return (
    <div className="bg-clouds texture-paper min-h-dvh h-dvh max-h-dvh flex flex-col font-sans text-slate-800 relative overflow-hidden safe-t">
      <div className="absolute inset-0 cloud-pattern opacity-45 pointer-events-none z-0" />

      <div
        className={`flex-1 flex flex-col relative z-10 min-h-0 ${
          currentScreen === 'home'
            ? 'overflow-y-auto overflow-x-hidden no-scrollbar py-3 sm:py-6 md:py-8'
            : 'overflow-hidden py-1 sm:py-3'
        }`}
      >
        {currentScreen === 'home' ? (
          <MainMenu
            puzzles={puzzlesData}
            userLevel={userLevel}
            totalStars={weeklyGoalStars + (userLevel - 5) * 5}
            weeklyGoalStars={weeklyGoalStars}
            completedPuzzleIds={completedPuzzleIds}
            soundMuted={soundMuted}
            onToggleSound={handleToggleSound}
            onPlayPuzzle={handlePlayPuzzle}
            difficulty={difficulty}
            onSelectDifficulty={setDifficulty}
          />
        ) : (
          <GameRoom
            puzzle={activePuzzle}
            difficulty={difficulty}
            userLevel={userLevel}
            soundMuted={soundMuted}
            onExit={handleExitPuzzle}
            onSuccess={handleSuccess}
          />
        )}
      </div>

      {showWellDone && (
        <SuccessPopup
          soundMuted={soundMuted}
          score={lastResult?.score ?? 0}
          stars={lastResult?.stars ?? 3}
          elapsedSeconds={lastResult?.elapsedSeconds ?? 0}
          perfect={lastResult?.perfect ?? false}
          onPlayNext={handlePlayNext}
          onBackToWorlds={handleBackToWorlds}
        />
      )}

      {showLevelUp && (
        <LevelUpPopup
          soundMuted={soundMuted}
          onContinue={handleLevelUpContinue}
          onViewProgress={() => {
            setShowLevelUp(false);
            setCurrentScreen('home');
            setSelectedPuzzleId(null);
          }}
        />
      )}

      <footer className="absolute bottom-2 left-2 text-[10px] text-slate-500/40 hover:text-slate-500 z-50 safe-b">
        <button
          type="button"
          className="min-h-[44px] min-w-[44px] px-1"
          onClick={() => {
            localStorage.clear();
            window.location.reload();
          }}
        >
          Reset Data
        </button>
      </footer>
    </div>
  );
}

