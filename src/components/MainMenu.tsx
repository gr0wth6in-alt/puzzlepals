import React from 'react';
import { Puzzle, PuzzleDifficulty } from '../types';
import { playSound } from '../utils/sounds';

interface MainMenuProps {
  puzzles: Puzzle[];
  userLevel: number;
  totalStars: number;
  weeklyGoalStars: number;
  completedPuzzleIds: string[];
  soundMuted: boolean;
  onToggleSound: () => void;
  onPlayPuzzle: (puzzleId: string) => void;
  difficulty: PuzzleDifficulty;
  onSelectDifficulty: (difficulty: PuzzleDifficulty) => void;
}

export default function MainMenu({
  puzzles,
  userLevel,
  totalStars,
  weeklyGoalStars,
  completedPuzzleIds,
  soundMuted,
  onToggleSound,
  onPlayPuzzle,
  difficulty,
  onSelectDifficulty
}: MainMenuProps) {

  // Retrieve categorized puzzles
  const sunRainbowPuzzle = puzzles.find(p => p.id === 'sun-rainbow');
  const farmyardPuzzle = puzzles.find(p => p.id === 'farmyard');
  const junglePuzzle = puzzles.find(p => p.id === 'jungle-adventure');
  const oceanPuzzle = puzzles.find(p => p.id === 'ocean-wonders');
  const spacePuzzle = puzzles.find(p => p.id === 'outer-space');

  // Interactive world handlers
  const handleWorldClick = (category: string, requiredLevel: number, puzzleId: string | undefined) => {
    playSound.click(soundMuted);
    if (userLevel < requiredLevel) {
      alert(`Opps! Dunia ini terkunci. Kamu harus mencapai Level ${requiredLevel} terlebih dahulu untuk bermain! 🔒`);
      return;
    }
    if (puzzleId) {
      onPlayPuzzle(puzzleId);
    }
  };

  return (
    <div className="flex-grow w-full max-w-6xl mx-auto space-y-4 sm:space-y-6 md:space-y-8 pb-28 md:pb-8 relative z-10 safe-x">
      
      {/* Immersive Top Bar Dashboard Header */}
      <header className="flex justify-between items-center w-full py-2.5 sm:py-4 bg-white/90 backdrop-blur-md rounded-2xl shadow-sm border-2 border-slate-100 px-3 sm:px-6 texture-paper gap-2">
        <div className="font-headline text-xl sm:text-3xl font-extrabold text-sky-600 italic tracking-tight flex items-center gap-1 min-w-0 truncate">
          🎈 PuzzlePals
        </div>
        
        {/* Navigation & Mute Sound toggles */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <button 
            id="sound-toggle-btn"
            type="button"
            aria-label={soundMuted ? "Aktifkan Suara" : "Matikan Suara"}
            className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full shadow-sm border-2 border-slate-300 bouncy-btn touch-manipulation"
            onClick={() => {
              onToggleSound();
              // Play micro sound immediately to test context
              setTimeout(() => playSound.click(!soundMuted), 50);
            }}
          >
            <span className="text-xl">{soundMuted ? '🔇' : '🔊'}</span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2 bg-amber-100 border border-amber-300 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-inner">
            <span className="text-base sm:text-lg">⭐</span>
            <span className="font-headline font-extrabold text-amber-800 text-xs sm:text-sm whitespace-nowrap">
              Lv {userLevel}
            </span>
          </div>

          {/* Profile Circle */}
          <div className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center bg-sky-400 rounded-full text-white shadow-thick-blue cursor-pointer font-bold border-2 border-white">
            👶
          </div>
        </div>
      </header>


      {/* Hero Section Banner */}
      <section className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-8 bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-thick-blue texture-paper border-2 border-sky-200 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-200 rounded-full opacity-50 blur-xl"></div>
        
        {/* Content text side */}
        <div className="flex-1 text-center md:text-left space-y-3 sm:space-y-4 w-full">
          <h1 className="font-headline text-2xl sm:text-4xl md:text-5xl font-extrabold text-sky-800 leading-tight">
            Mari Bermain & Belajar!
          </h1>
          <p className="font-headline text-slate-600 text-sm sm:text-base md:text-lg font-medium max-w-md mx-auto md:mx-0 leading-relaxed">
            Bergabunglah dengan Leo si Singa dalam petualangan menyusun puzzle. Cocokkan kepingan gambar, kumpulkan bintang, dan buka dunia baru!
          </p>
          <button 
            id="hero-play-btn"
            type="button"
            className="bouncy-btn bg-amber-400 hover:bg-amber-300 text-amber-900 font-headline font-extrabold text-base sm:text-xl px-6 sm:px-10 py-3.5 sm:py-4 rounded-2xl shadow-thick-yellow border-2 border-amber-500 flex items-center justify-center gap-2 sm:gap-3 mx-auto md:mx-0 mt-2 sm:mt-6 w-full sm:w-auto min-h-[48px] touch-manipulation"
            onClick={() => {
              playSound.click(soundMuted);
              if (sunRainbowPuzzle) {
                onPlayPuzzle(sunRainbowPuzzle.id);
              }
            }}
          >
            <span>▶</span> Main Sekarang
          </button>
        </div>

        {/* Character illustration side */}
        <div className="flex-1 flex justify-center relative w-full h-40 sm:h-56 md:h-72">

          <img 
            className="object-contain w-full h-full drop-shadow-xl z-10 float-anim referrer-policy-no-referrer"
            referrerPolicy="no-referrer"
            alt="Singa Leo yang ramah melambai"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdhLoi3ecg1a9S8-ZsV2FLDO_S03e6KkPSdczwI_o4eej2gVJlBIAqLZFKMNxlpECtsLynzgHTbnMTdkaKsJcsm8lK0dakXdpJ4ct9-vEqMm2PLw_Ml94VJrCtTcJVmwp9cJQIyfc6qxI-OC7fl3atBaXx9DPc2d3Apu96SU4obB3DRobHZtunPAz805uKVUzDkAd3iBZbGc2bPO_PsCA9RTAUO-cDRL5y3DsLJGx4d8aK5fZvo58s" 
          />
          <div className="absolute bottom-0 w-3/4 h-6 bg-black/10 rounded-[100%] blur-sm"></div>
        </div>
      </section>

      {/* Dynamic Difficulty Selector Section */}
      <section 
        id="difficulty-selector-section"
        className="bg-white rounded-3xl p-6 shadow-thick-blue border-2 border-sky-200 texture-paper relative overflow-hidden"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 text-center sm:text-left relative z-10">
          <div>
            <h2 className="font-headline text-2xl font-extrabold text-sky-800 flex items-center gap-2 justify-center sm:justify-start">
              🧩 Pilih Tantangan Kamu!
            </h2>
            <p className="font-headline text-slate-500 text-sm font-medium">
              Ubah jumlah kepingan puzzle untuk melatih otak cerdasmu!
            </p>
          </div>
          
          <div className="self-center bg-sky-50 border-2 border-sky-300 px-4 py-2 rounded-2xl shadow-sm">
            <span className="font-headline font-bold text-sky-700 text-sm">
              Aktif: {difficulty === 'easy' ? 'Mudah (4)' : difficulty === 'medium' ? 'Sedang (9)' : 'Sulit (16+)'} Keping · Timer & skor aktif
            </span>

          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          {/* Easy Selector */}
          <button
            id="diff-btn-easy"
            className={`tactile-button p-4 rounded-2xl border-2 flex flex-col items-center gap-3 relative overflow-hidden text-center transition-all cursor-pointer ${
              difficulty === 'easy'
                ? 'bg-emerald-50 border-emerald-500 ring-4 ring-emerald-300 shadow-thick-green scale-102'
                : 'bg-slate-50 border-slate-200 hover:bg-slate-100 hover:scale-101 shadow-thick-gray'
            }`}
            onClick={() => {
              playSound.pop(soundMuted);
              onSelectDifficulty('easy');
            }}
          >
            {difficulty === 'easy' && (
              <span className="absolute top-3 right-3 text-emerald-500 text-lg font-bold">✅</span>
            )}
            <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center text-3xl shadow-inner animate-pulse">
              🟢
            </div>
            <div>
              <h3 className="font-headline text-lg font-extrabold text-slate-800">Mudah (2x2)</h3>
              <p className="font-headline text-xs font-semibold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full mt-1.5 inline-block">
                4 Keping Lucu
              </p>
            </div>
          </button>

          {/* Medium Selector */}
          <button
            id="diff-btn-medium"
            className={`tactile-button p-4 rounded-2xl border-2 flex flex-col items-center gap-3 relative overflow-hidden text-center transition-all cursor-pointer ${
              difficulty === 'medium'
                ? 'bg-amber-50 border-amber-500 ring-4 ring-amber-300 shadow-thick-yellow scale-102'
                : 'bg-slate-50 border-slate-200 hover:bg-slate-100 hover:scale-101 shadow-thick-gray'
            }`}
            onClick={() => {
              playSound.pop(soundMuted);
              onSelectDifficulty('medium');
            }}
          >
            {difficulty === 'medium' && (
              <span className="absolute top-3 right-3 text-amber-500 text-lg font-bold">✅</span>
            )}
            <div className="w-14 h-14 rounded-full bg-amber-100 flex items-center justify-center text-3xl shadow-inner">
              🟡
            </div>
            <div>
              <h3 className="font-headline text-lg font-extrabold text-slate-800">Sedang (3x3)</h3>
              <p className="font-headline text-xs font-semibold text-amber-800 bg-amber-100 px-3 py-1 rounded-full mt-1.5 inline-block">
                9 Keping Menantang
              </p>
            </div>
          </button>

          {/* Hard Selector */}
          <button
            id="diff-btn-hard"
            className={`tactile-button p-4 rounded-2xl border-2 flex flex-col items-center gap-3 relative overflow-hidden text-center transition-all cursor-pointer ${
              difficulty === 'hard'
                ? 'bg-rose-50 border-rose-500 ring-4 ring-rose-300 shadow-thick-red scale-102'
                : 'bg-slate-50 border-slate-200 hover:bg-slate-100 hover:scale-101 shadow-thick-gray'
            }`}
            onClick={() => {
              playSound.pop(soundMuted);
              onSelectDifficulty('hard');
            }}
          >
            {difficulty === 'hard' && (
              <span className="absolute top-3 right-3 text-rose-500 text-lg font-bold">✅</span>
            )}
            <div className="w-14 h-14 rounded-full bg-rose-100 flex items-center justify-center text-3xl shadow-inner">
              🔴
            </div>
            <div>
              <h3 className="font-headline text-lg font-extrabold text-slate-800">Sulit (4×4+)</h3>
              <p className="font-headline text-xs font-semibold text-rose-700 bg-rose-100 px-3 py-1 rounded-full mt-1.5 inline-block">
                16–25 Keping + Timer!
              </p>

            </div>
          </button>
        </div>
      </section>

      {/* Grid: Daily Puzzle (Left) & Explore Worlds (Right) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Daily Puzzle Card Tile */}
        <div 
          className="lg:col-span-5 bg-sky-200/90 rounded-3xl p-6 shadow-thick-blue border-2 border-sky-400 texture-paper flex flex-col justify-between group cursor-pointer bouncy-btn"
          onClick={() => {
            if (farmyardPuzzle) {
              playSound.click(soundMuted);
              onPlayPuzzle(farmyardPuzzle.id);
            }
          }}
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="font-headline text-2xl font-bold text-sky-800">Puzzle Harian</h2>
              <p className="font-headline text-sky-700/80 font-bold text-sm">Main cepat hari ini!</p>
            </div>
            <div className="bg-white rounded-full p-2 shadow-sm text-amber-400">
              <span className="text-xl">★</span>
            </div>
          </div>

          {/* Farm yard preview image */}
          <div className="w-full h-40 bg-white rounded-2xl mb-4 border-2 border-sky-300 overflow-hidden relative">
            <img 
              className="object-cover w-full h-full referrer-policy-no-referrer"
              referrerPolicy="no-referrer"
              alt="Pratinjau puzzle peternakan"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkvDlAs6L8HWxsUTij7hfT1QgKhiMQhPBCxIsh5YiSc-lcW5zJFNrqGCBNTHE05_I8icPDdYphU1tM0qCi9ICb5b-q2ZYGvFvQlZxkw7Dadtqvih8V8UyNEnDY7tvumDwfwVzVe2g_NG7xbEjBE17M8ZZ6xqsens5JqkMp0IM2RFEA8YlF2qETryVCay1Qfps6Oh2mTVTHb3hDyYxYO_xb_Ytd_HcP_M20kmosCejMYe0hoYqIThHj" 
            />
            <div className="absolute inset-0 bg-sky-600/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-white text-4xl drop-shadow-md">👉 Sentuh</span>
            </div>
          </div>

          <div className="flex justify-between items-center text-sky-800 font-headline font-bold">
            <span>Peternakan Sapi</span>
            <span className="bg-white px-4 py-1 rounded-full text-xs text-emerald-600 font-extrabold shadow-sm">
              Baru!
            </span>
          </div>
        </div>

        {/* Explore Worlds Section */}
        <div className="lg:col-span-7 bg-slate-50 rounded-3xl p-6 shadow-thick-gray border-2 border-slate-200 texture-paper">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-headline text-2xl font-bold text-slate-800">Jelajahi Dunia</h2>
            <button className="text-sky-600 font-headline font-bold text-sm flex items-center gap-1 hover:underline">
              Semua Dunia ➔
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            
            {/* World 1: Jungle */}
            <div 
              className="flex flex-col items-center gap-2 cursor-pointer group"
              onClick={() => handleWorldClick('Jungle', 1, junglePuzzle?.id)}
            >
              <div className="w-full max-w-[130px] aspect-square rounded-full border-4 border-emerald-400 shadow-thick-green overflow-hidden group-hover:scale-105 group-active:translate-y-1 transition-transform bg-white">
                <img 
                  className="object-cover w-full h-full referrer-policy-no-referrer"
                  referrerPolicy="no-referrer"
                  alt="Dunia hutan"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvofsP8JEngaud7nju8AX1LIkukCddgz695BPbR0195YinaXbihCF5eUrnILNOH2I6j42q6ofrdOjLiU9c__cQJFg85eFAaZFE_KbZOqvpYmasMkATPp436W56GTDffO78fKAf9dZyyM6uI1zAhw0LuVr7Fp6sbF6KpwMTd5QAoTdpItMbRn7SYk6rYaap48buEamWeFJt1TPaeEAkco_l1eX26hrTpkPmrN4D6O5LmO-d_tH8w1ir" 
                />
              </div>
              <span className="font-headline font-bold text-slate-700 group-hover:text-emerald-600">
                Hutan Hijau
              </span>
            </div>

            {/* World 2: Ocean (Locked below Level 4) */}
            {userLevel >= 4 ? (
              <div 
                className="flex flex-col items-center gap-2 cursor-pointer group"
                onClick={() => handleWorldClick('Ocean', 4, oceanPuzzle?.id)}
              >
                <div className="w-full max-w-[130px] aspect-square rounded-full border-4 border-sky-400 shadow-thick-blue overflow-hidden group-hover:scale-105 group-active:translate-y-1 transition-transform bg-white">
                  <img 
                    className="object-cover w-full h-full referrer-policy-no-referrer"
                    referrerPolicy="no-referrer"
                    alt="Dunia lautan"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAm7SaOeGiAL2si-uL_RJ5PGsT9GeneKywSIzeIFEnLV9fLLPLC0HRXoM7mScQeIrGGGWVNg7NZ-sPWihc6REVy-jb3vGRUUWYffImXXpIeb1w26zDDY410JPyANqv3s1VzoXS_jpPvr9H9ZMr0KI1Kv3vFLJaMI4ZbINMOp7wCeJ6wP3WJDWR2ByVt6IWahr8L6E5Gqbg2cJ8LtTCToqkBn9yVQkAz1voUKke1mfuk3M075sPyOi8F" 
                  />
                </div>
                <span className="font-headline font-bold text-slate-700 group-hover:text-sky-600">
                  Lautan Biru
                </span>
              </div>
            ) : (
              <div 
                className="flex flex-col items-center gap-2 cursor-not-allowed opacity-75 group"
                onClick={() => handleWorldClick('Ocean', 4, undefined)}
              >
                <div className="w-full max-w-[130px] aspect-square rounded-full border-4 border-slate-300 shadow-sm overflow-hidden relative bg-slate-200">
                  <div className="absolute inset-0 bg-neutral-950/45 flex items-center justify-center z-10">
                    <span className="text-white text-3xl">🔒</span>
                  </div>
                  <img 
                    className="object-cover w-full h-full grayscale referrer-policy-no-referrer"
                    referrerPolicy="no-referrer"
                    alt="Lautan Terkunci"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAm7SaOeGiAL2si-uL_RJ5PGsT9GeneKywSIzeIFEnLV9fLLPLC0HRXoM7mScQeIrGGGWVNg7NZ-sPWihc6REVy-jb3vGRUUWYffImXXpIeb1w26zDDY410JPyANqv3s1VzoXS_jpPvr9H9ZMr0KI1Kv3vFLJaMI4ZbINMOp7wCeJ6wP3WJDWR2ByVt6IWahr8L6E5Gqbg2cJ8LtTCToqkBn9yVQkAz1voUKke1mfuk3M075sPyOi8F" 
                  />
                </div>
                <span className="font-headline font-bold text-slate-400">
                  Laut (Level 4)
                </span>
              </div>
            )}

            {/* World 3: Space (Locked below Level 6) */}
            {userLevel >= 6 ? (
              <div 
                className="flex flex-col items-center gap-2 cursor-pointer group"
                onClick={() => handleWorldClick('Space', 6, spacePuzzle?.id)}
              >
                <div className="w-full max-w-[130px] aspect-square rounded-full border-4 border-amber-400 shadow-thick-yellow overflow-hidden group-hover:scale-105 group-active:translate-y-1 transition-transform bg-white">
                  <img 
                    className="object-cover w-full h-full referrer-policy-no-referrer"
                    referrerPolicy="no-referrer"
                    alt="Dunia luar angkasa"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjVewStIzp6OPnvXb_i2zuL-8xidq70pj3KrDsJI245GiIeZXD-Y3S3hhTbcfRGqt-3okBI9hNKfxYgjm71AiFmHGeNGFk4aoLuvVH1CDAp-4fVHWCygygjvQoTI06ZVWksAKasXAw-krW9W1KxARrQT0ja8EpBJAhbFxvuZxx21lNnEzZoLj3ryCSaFSsB972FBDA6vnRkwwVjNaFlqcmWk8QRHw3D3bhShDt50Pi3lu2x6Z4pzE4" 
                  />
                </div>
                <span className="font-headline font-bold text-slate-700 group-hover:text-amber-600">
                  Luar Angkasa
                </span>
              </div>
            ) : (
              <div 
                className="flex flex-col items-center gap-2 cursor-not-allowed opacity-75 group"
                onClick={() => handleWorldClick('Space', 6, undefined)}
              >
                <div className="w-full max-w-[130px] aspect-square rounded-full border-4 border-slate-300 shadow-sm overflow-hidden relative bg-slate-200">
                  <div className="absolute inset-0 bg-neutral-950/45 flex items-center justify-center z-10">
                    <span className="text-white text-3xl">🔒</span>
                  </div>
                  <img 
                    className="object-cover w-full h-full grayscale referrer-policy-no-referrer"
                    referrerPolicy="no-referrer"
                    alt="Angkasa terkunci"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjVewStIzp6OPnvXb_i2zuL-8xidq70pj3KrDsJI245GiIeZXD-Y3S3hhTbcfRGqt-3okBI9hNKfxYgjm71AiFmHGeNGFk4aoLuvVH1CDAp-4fVHWCygygjvQoTI06ZVWksAKasXAw-krW9W1KxARrQT0ja8EpBJAhbFxvuZxx21lNnEzZoLj3ryCSaFSsB972FBDA6vnRkwwVjNaFlqcmWk8QRHw3D3bhShDt50Pi3lu2x6Z4pzE4" 
                  />
                </div>
                <span className="font-headline font-bold text-slate-400">
                  Angkasa (Level 6)
                </span>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* Progress & Goal Section Tracker */}
      <section className="bg-white rounded-3xl p-6 shadow-thick-blue border-2 border-slate-200 texture-paper flex items-center gap-4">
        <div className="bg-amber-300 p-3 rounded-full shadow-inner flex items-center justify-center">
          <span className="text-3xl text-amber-900 font-bold">🏆</span>
        </div>
        <div className="flex-1">
          <div className="flex justify-between mb-2">
            <span className="font-headline font-bold text-slate-700 text-sm md:text-base">
              Target Mingguan Bintang
            </span>
            <span className="font-headline font-bold text-amber-600 text-sm md:text-base">
              {weeklyGoalStars} / 5 Bintang
            </span>
          </div>
          {/* Real progress bar */}
          <div className="h-6 w-full bg-slate-100 rounded-full overflow-hidden border-2 border-slate-200 relative shadow-inner">
            <div 
              className="h-full bg-amber-400 rounded-full relative transition-all duration-500 ease-out flex items-center justify-end"
              style={{ width: `${(weeklyGoalStars / 5) * 100}%` }}
            >
              <span className="text-amber-900 text-xs font-bold mr-2">⭐</span>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Mobile Floating Navigation Console */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-40 flex justify-around items-center px-3 sm:px-6 pt-2 bg-emerald-100 border-t-4 border-emerald-300 shadow-thick-green rounded-t-3xl texture-paper safe-b pb-3">
        <button type="button" className="flex flex-col items-center justify-center bg-amber-300 text-amber-900 rounded-2xl p-2 px-3 min-w-[56px] min-h-[48px] shadow-thick-yellow border-2 border-amber-400 bouncy-btn touch-manipulation">
          <span className="text-xl sm:text-2xl">🏠</span>
          <span className="font-headline font-extrabold text-[10px] mt-0.5">Home</span>
        </button>
        <button
          type="button"
          className="flex flex-col items-center justify-center text-emerald-800 p-2 min-w-[56px] min-h-[48px] touch-manipulation font-headline"
          onClick={() => {
            playSound.click(soundMuted);
            if (sunRainbowPuzzle) onPlayPuzzle(sunRainbowPuzzle.id);
          }}
        >
          <span className="text-xl sm:text-2xl">🧩</span>
          <span className="font-headline font-bold text-[10px] mt-0.5">Puzzles</span>
        </button>
        <button type="button" className="flex flex-col items-center justify-center text-emerald-800 p-2 min-w-[56px] min-h-[48px] touch-manipulation font-headline" onClick={() => { playSound.click(soundMuted); alert("Fitur Musik sedang disiapkan! 🎵"); }}>
          <span className="text-xl sm:text-2xl">🎵</span>
          <span className="font-headline font-bold text-[10px] mt-0.5">Music</span>
        </button>
        <button type="button" className="flex flex-col items-center justify-center text-emerald-800 p-2 min-w-[56px] min-h-[48px] touch-manipulation font-headline" onClick={() => { playSound.click(soundMuted); onToggleSound(); }}>
          <span className="text-xl sm:text-2xl">{soundMuted ? '🔇' : '🔊'}</span>
          <span className="font-headline font-bold text-[10px] mt-0.5">Sound</span>
        </button>
      </nav>

    </div>
  );
}
