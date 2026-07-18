import React, { useEffect } from 'react';
import { playSound } from '../utils/sounds';

interface LevelUpPopupProps {
  soundMuted: boolean;
  onContinue: () => void;
  onViewProgress: () => void;
}

export default function LevelUpPopup({ soundMuted, onContinue, onViewProgress }: LevelUpPopupProps) {
  useEffect(() => {
    // Play level up fanfare!
    playSound.levelUp(soundMuted);
  }, [soundMuted]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dimmed Background Overlay representing the game world */}
      <div 
        className="absolute inset-0 bg-sky-900/40 backdrop-blur-sm transition-opacity"
        onClick={onContinue}
      />

      {/* Main Content Card (Popup Area) */}
      <main 
        id="level-up-card"
        className="relative z-20 bg-white rounded-[1.75rem] sm:rounded-[2.5rem] shadow-thick-yellow border-4 border-amber-400 p-5 sm:p-8 md:p-10 max-w-lg w-full max-h-[min(92dvh,900px)] overflow-y-auto no-scrollbar flex flex-col items-center bouncy-enter paper-texture texture-paper"
      >
        {/* Sparkles */}
        <span className="text-amber-400 text-4xl absolute top-8 left-8 sparkle-anim">★</span>
        <span className="text-amber-400 text-3xl absolute top-12 right-12 sparkle-anim" style={{ animationDelay: '0.5s' }}>★</span>
        <span className="text-emerald-400 text-2xl absolute bottom-24 left-10 sparkle-anim" style={{ animationDelay: '1s' }}>✦</span>

        {/* Title */}
        <h1 className="font-headline text-5xl font-extrabold text-sky-600 text-center mb-4 float-anim drop-shadow-md">
          Naik Level!
        </h1>

        {/* Subtitle Badge */}
        <p className="font-headline text-lg text-amber-900 text-center mb-6 font-bold bg-amber-300 px-6 py-2 rounded-full border-2 border-amber-500 shadow-thick-yellow transform -rotate-2">
          Level Baru Tercapai: <span className="text-amber-900 text-2xl font-extrabold">Level 5</span>
        </p>

        {/* Character Illustration */}
        <div className="w-44 h-44 mb-6 relative">
          <div className="absolute inset-0 bg-sky-100 rounded-full shadow-inner opacity-70 transform scale-110"></div>
          <img 
            className="w-full h-full object-contain relative z-10 float-anim referrer-policy-no-referrer"
            referrerPolicy="no-referrer"
            alt="Singa Leo merayakan kenaikan level dengan piala emas"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB25K-fUyINlqQ1P7HtkQ43kkRDbpDhha-vTjpzgiMW5SicZSDxnrE5XEBN-h-oY2q7GeZ-0LR-jIygyX0PdVjxPfeeBh65x-NBd6F2Su0Possf40ksq2mP8tN7SNE3CznskNje3oDb0EH9-eyuF2YK55DWNB88fuEqpSbgRsC7x7Xm2bFNJi5Fvf0DFeqcUYe0VxipDHynQ8WZLwtMJ58x-1oB7s8iW-Mlk_aKSSK8yyyYeI81A2xA" 
            style={{ animationDelay: '0.2s' }}
          />
        </div>

        {/* Reward Section */}
        <div className="w-full bg-slate-50 rounded-2xl p-4 mb-6 border-2 border-slate-200 flex flex-col items-center">
          <p className="font-headline text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">
            Hadiah Terbuka!
          </p>
          <div className="flex items-center gap-3 bg-white px-6 py-3 rounded-full border-2 border-emerald-400 shadow-thick-green">
            <span className="text-2xl">🧩</span>
            <span className="font-headline text-lg text-slate-800 font-extrabold">
              Kepingan Puzzle Emas
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 w-full">
          {/* Secondary Button */}
          <button 
            id="view-progress-btn"
            className="tactile-button flex-1 bg-slate-100 hover:bg-slate-50 text-slate-700 font-headline font-bold py-4 px-6 rounded-full border-2 border-slate-300 shadow-thick-gray flex justify-center items-center gap-2 min-h-[56px] text-base active:translate-y-1"
            onClick={() => {
              playSound.click(soundMuted);
              onViewProgress();
            }}
          >
            🗺️ Lihat Progres
          </button>
          
          {/* Primary Button */}
          <button 
            id="continue-level-up-btn"
            className="tactile-button flex-1 bg-green-600 hover:bg-green-500 text-white font-headline font-bold py-4 px-6 rounded-full border-2 border-green-700 shadow-thick-green flex justify-center items-center gap-2 min-h-[56px] text-lg active:translate-y-1"
            onClick={() => {
              playSound.click(soundMuted);
              onContinue();
            }}
          >
            Lanjutkan ➔
          </button>
        </div>
      </main>
    </div>
  );
}
