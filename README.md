# PuzzlePals

Game puzzle anak interaktif dengan karakter Leo si Singa — **React UI + Phaser 3 gameplay**.

## Fitur

- Menu utama, worlds, difficulty, level & bintang (React + Tailwind)
- Gameplay puzzle di **Phaser 3**: drag & drop, snap, particle, hint
- **Timer** countdown + **skor animasi** (`+100`, bonus waktu, perfect)
- **Difficulty progressive**: makin tinggi level → lebih banyak kepingan (hingga 5×5) & timer lebih ketat
- Asset gambar existing **tidak diganti** (URL remote di `src/data/puzzles.ts`)

## Jalankan lokal

**Prerequisites:** Node.js

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run:
   ```bash
   npm run dev
   ```
   Buka http://localhost:3000

## Struktur game Phaser

```
src/game/
  PhaserGame.tsx          # Bridge React ↔ Phaser
  config.ts               # Phaser game config
  events.ts               # Event bus (success, score, timer, sound)
  scenes/PuzzleScene.ts   # Core puzzle gameplay
  systems/
    DifficultyAI.ts       # Progressive grid/timer/score (lokal, bukan API)
    ScoreSystem.ts        # Skor + floating text
    TimerSystem.ts        # Countdown
```

## Cara main

1. Pilih difficulty di menu (Mudah / Sedang / Sulit)
2. Pilih world / puzzle
3. Seret kepingan dari nampan hijau ke slot yang benar
4. Selesai → skor animasi, bintang 1–3, bonus waktu
