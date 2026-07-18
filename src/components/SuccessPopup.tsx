import React, { useEffect, useState } from 'react';
import { playSound } from '../utils/sounds';

interface SuccessPopupProps {
  soundMuted: boolean;
  score?: number;
  stars?: number;
  elapsedSeconds?: number;
  perfect?: boolean;
  onPlayNext: () => void;
  onBackToWorlds: () => void;
}

interface ConfettiPiece {
  id: number;
  left: string;
  color: string;
  delay: string;
  duration: string;
  isCircle: boolean;
}

export default function SuccessPopup({
  soundMuted,
  score = 0,
  stars = 3,
  elapsedSeconds = 0,
  perfect = false,
  onPlayNext,
  onBackToWorlds,
}: SuccessPopupProps) {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    playSound.correct(soundMuted);
    setTimeout(() => playSound.success(soundMuted), 300);

    const colors = ['#fdd34d', '#4fc3f7', '#81c784', '#ffdad6', '#ffb74d'];
    const items: ConfettiPiece[] = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}vw`,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: `${Math.random() * 2}s`,
      duration: `${Math.random() * 3 + 2}s`,
      isCircle: Math.random() > 0.5,
    }));
    setConfetti(items);
  }, [soundMuted]);

  // Animated score counter
  useEffect(() => {
    if (score <= 0) {
      setDisplayScore(0);
      return;
    }
    let frame = 0;
    const totalFrames = 30;
    const id = window.setInterval(() => {
      frame += 1;
      const t = Math.min(1, frame / totalFrames);
      // ease out
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayScore(Math.round(score * eased));
      if (frame >= totalFrames) window.clearInterval(id);
    }, 30);
    return () => window.clearInterval(id);
  }, [score]);

  const mins = Math.floor(elapsedSeconds / 60);
  const secs = elapsedSeconds % 60;
  const timeLabel = `${mins}:${secs.toString().padStart(2, '0')}`;
  const starCount = Math.min(3, Math.max(1, stars));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-neutral-900/40 backdrop-blur-sm transition-opacity"
        onClick={onBackToWorlds}
      />

      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        {confetti.map((c) => (
          <div
            key={c.id}
            className="absolute"
            style={{
              left: c.left,
              top: '-20px',
              backgroundColor: c.color,
              width: c.isCircle ? '10px' : '8px',
              height: c.isCircle ? '10px' : '16px',
              borderRadius: c.isCircle ? '50%' : '2px',
              animation: `fall ${c.duration} linear infinite`,
              animationDelay: c.delay,
              transform: 'translateY(-10vh)',
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes fall {
          0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; }
          100% { transform: translateY(110vh) rotate(360deg); opacity: 0; }
        }
      `}</style>

      <main
        id="success-card"
        className="relative z-20 bg-white rounded-[1.75rem] sm:rounded-[2.5rem] shadow-thick-blue border-4 border-slate-200 p-5 sm:p-8 md:p-10 w-full max-w-[480px] max-h-[min(92dvh,900px)] overflow-y-auto no-scrollbar flex flex-col items-center gap-3 sm:gap-5 text-center stamp-animation texture-paper"
      >

        <div className="relative w-full flex justify-center">
          <span className="text-amber-400 absolute -top-8 -left-2 text-6xl star-spin">★</span>
          <span
            className="text-amber-400 absolute -top-4 -right-2 text-5xl star-spin"
            style={{ animationDelay: '-2s' }}
          >
            ★
          </span>
          <h1 className="font-headline text-4xl md:text-5xl font-extrabold text-sky-700 drop-shadow-[2px_2px_0px_rgba(14,165,233,0.15)] leading-tight">
            Hebat Sekali!
          </h1>
        </div>

        <div className="w-40 h-40 rounded-full bg-sky-100 border-4 border-sky-300 flex items-center justify-center overflow-hidden shadow-inner relative float-anim">
          <img
            className="object-contain w-full h-full scale-110"
            referrerPolicy="no-referrer"
            alt="Leo si anak singa bersorak gembira"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaPijr3sh7Zse2zMU_MKLT3YxDvUDE-J3pxixDOwbk32v1yi2Ie2twORHy4Rhh05pmLKZYZLEMybZROq0JNrDVc11kYC1v0xZJuhEQwKPGy6chzzCfuamgTHRxDuFExFgtTHfTFec-r0uFxkwlu2_RJED0H9iSpDD684sM8h8kdFBZIgC4QERSeE_bH_uYQIwTKLtuzr4nmjutLNPnJtbAnhBaC18sdcHyeTCXbP4NKmiHUCtHeu41"
          />
        </div>

        {/* Score animation panel */}
        <div className="bg-sky-50 rounded-2xl p-4 border-2 border-sky-200 w-full space-y-2">
          <p className="font-headline text-sm font-bold text-sky-600 uppercase tracking-wide">
            Skor Kamu
          </p>
          <p className="font-headline text-4xl font-extrabold text-sky-800 tabular-nums">
            {displayScore.toLocaleString('id-ID')}
          </p>
          <div className="flex justify-center gap-4 text-xs font-headline font-bold text-slate-500">
            <span>⏱ Waktu {timeLabel}</span>
            {perfect && <span className="text-purple-600">✨ Sempurna!</span>}
          </div>
        </div>

        <div className="bg-amber-100/60 rounded-2xl p-4 border-2 border-amber-300 w-full">
          <p className="font-headline text-xl md:text-2xl font-bold text-amber-800 mb-2">
            Kamu dapat {starCount} Bintang!
          </p>
          <div className="flex justify-center gap-3">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={`text-5xl drop-shadow-[0px_4px_0px_rgba(115,92,0,0.3)] ${
                  i < starCount ? 'text-amber-400 animate-pulse' : 'text-slate-300'
                }`}
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                ★
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full mt-1">
          <button
            id="play-next-btn"
            className="tactile-button flex-1 bg-green-600 hover:bg-green-500 text-white font-headline font-bold py-4 px-6 rounded-full shadow-thick-green border-2 border-green-700 flex items-center justify-center gap-2 min-h-[56px] text-lg active:translate-y-1"
            onClick={() => {
              playSound.click(soundMuted);
              onPlayNext();
            }}
          >
            <span className="text-xl">▶</span> Main Lagi
          </button>

          <button
            id="back-worlds-btn"
            className="tactile-button flex-1 bg-slate-100 hover:bg-slate-50 text-slate-700 font-headline font-bold py-4 px-6 rounded-full shadow-thick-gray border-2 border-slate-300 flex items-center justify-center gap-2 min-h-[56px] text-lg active:translate-y-1"
            onClick={() => {
              playSound.click(soundMuted);
              onBackToWorlds();
            }}
          >
            🗺️ Menu Utama
          </button>
        </div>
      </main>
    </div>
  );
}
