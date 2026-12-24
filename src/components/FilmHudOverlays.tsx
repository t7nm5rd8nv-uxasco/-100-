import { AlertTriangle, Coins, Gem, Shield, Sparkles, Sword, Heart } from "lucide-react";
import type { SceneData } from "../data/filmData";

interface FilmHudOverlaysProps {
  scene: SceneData;
  sceneOffset: number;
  visible: boolean;
}

const SCENE3_LEVEL_STEPS = [
  { at: 0, level: 1, hp: "250/250", exp: 18, gold: 500, label: "Шепчущий лес · Старт охоты" },
  { at: 12, level: 3, hp: "380/380", exp: 42, gold: 860, label: "+180 EXP · Волчья стая повержена" },
  { at: 26, level: 5, hp: "540/540", exp: 65, gold: 1420, label: "+320 EXP · Рейд гоблинов" },
  { at: 39, level: 8, hp: "790/790", exp: 84, gold: 2150, label: "+590 EXP · Лесной паук" },
  { at: 50, level: 10, hp: "1050/1050", exp: 100, gold: 2980, label: "УРОВЕНЬ ПОВЫШЕН · Готовы к подземелью" },
];

const SCENE5_LEVEL_STEPS = [
  { at: 0, level: 10, str: 38, agi: 44, vit: 36, floor: "Этаж 15" },
  { at: 11, level: 20, str: 64, agi: 72, vit: 58, floor: "Этаж 28" },
  { at: 23, level: 35, str: 104, agi: 118, vit: 94, floor: "Этаж 42" },
  { at: 36, level: 50, str: 148, agi: 166, vit: 138, floor: "Этаж 58" },
  { at: 49, level: 70, str: 214, agi: 240, vit: 196, floor: "Этаж 74" },
  { at: 61, level: 85, str: 272, agi: 304, vit: 248, floor: "Этаж 89" },
  { at: 72, level: 99, str: 344, agi: 380, vit: 312, floor: "Этаж 99" },
  { at: 79, level: 100, str: 360, agi: 400, vit: 325, floor: "Этаж 100 · МАКС" },
];

function getLatestStep<T extends { at: number }>(steps: T[], offset: number): T {
  let chosen = steps[0];
  for (const s of steps) {
    if (offset >= s.at) chosen = s;
  }
  return chosen;
}

export function FilmHudOverlays({ scene, sceneOffset, visible }: FilmHudOverlaysProps) {
  // Always display final ending black card & Scene 9 red warning regardless of optional HUD toggle?
  // Better: honor toggle for RPG overlays, but always keep Scene 1 title card and Scene 9 ending card.
  if (scene.id === 1 && sceneOffset >= 1.5 && sceneOffset <= 12) {
    return (
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-700">
        <p className="font-mono-num text-[11px] tracking-[0.28em] text-sky-200/90 drop-shadow">
          СЦЕНА 01 · АЙНКРАД · 100 ЭТАЖЕЙ
        </p>
        <h2 className="font-display-serif mt-2 text-4xl font-semibold tracking-tight text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)] sm:text-6xl">
          Хроники Айнкрада
        </h2>
        <p className="mt-2 text-sm text-amber-100/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
          Полнометражный аниме-фильм · 10:30 · 24 FPS
        </p>
      </div>
    );
  }

  if (scene.id === 9 && sceneOffset >= 42.5) {
    const showSub = sceneOffset >= 49;
    return (
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-black px-8 text-center">
        <p className="font-display-serif max-w-3xl text-2xl font-semibold leading-snug tracking-tight text-white sm:text-4xl lg:text-5xl">
          «ОНИ ДУМАЛИ, ЧТО ПРОШЛИ ИГРУ…
          <br />
          НО ИГРА ТОЛЬКО НАЧИНАЕТСЯ».
        </p>
        <div
          className={`mt-6 transition-opacity duration-1000 ${showSub ? "opacity-100" : "opacity-0"}`}
        >
          <p className="font-mono-num text-xs tracking-[0.3em] text-red-400">
            Продолжение следует…
          </p>
        </div>
      </div>
    );
  }

  if (!visible) return null;

  // SCENE 2 — Full RPG System Window & Economy
  if (scene.id === 2) {
    return (
      <div className="pointer-events-none absolute inset-0 flex items-start justify-end p-4 sm:p-6">
        <div className="w-full max-w-[270px] rounded-lg border border-sky-300/35 bg-[#090E18]/78 p-3.5 text-left backdrop-blur-md shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div>
              <p className="font-mono-num text-[10px] tracking-wider text-sky-300">
                KIRITO · УРОВЕНЬ 1
              </p>
              <p className="text-xs font-medium text-white">Игровая система</p>
            </div>
            <span className="font-mono-num flex items-center gap-1 text-xs font-semibold text-amber-300">
              <Coins className="h-3.5 w-3.5" />
              500 Col
            </span>
          </div>

          <div className="mt-2.5 space-y-2 text-[11px]">
            <div>
              <div className="flex justify-between text-white/85">
                <span>HP · Здоровье</span>
                <span className="font-mono-num">250 / 250</span>
              </div>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-full bg-emerald-400" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-white/85">
                <span>MP · Мана</span>
                <span className="font-mono-num">100 / 100</span>
              </div>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-4/5 bg-sky-400" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-white/75">
                <span>EXP · Опыт</span>
                <span className="font-mono-num">12 / 100</span>
              </div>
              <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[12%] bg-amber-300" />
              </div>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-1.5 border-t border-white/10 pt-2.5 text-center text-[10px]">
            <div className="rounded bg-white/5 py-1">
              <p className="text-white/50">STR</p>
              <p className="font-mono-num font-semibold text-white">14</p>
            </div>
            <div className="rounded bg-white/5 py-1">
              <p className="text-white/50">AGI</p>
              <p className="font-mono-num font-semibold text-white">18</p>
            </div>
            <div className="rounded bg-white/5 py-1">
              <p className="text-white/50">VIT</p>
              <p className="font-mono-num font-semibold text-white">12</p>
            </div>
          </div>

          <div className="mt-2.5 border-t border-white/10 pt-2 text-[10px] text-white/75">
            <div className="flex justify-between">
              <span>Стальной меч</span>
              <span className="font-mono-num text-amber-300">280 Col</span>
            </div>
            <div className="mt-1 flex justify-between">
              <span>Лёгкая броня</span>
              <span className="font-mono-num text-amber-300">190 Col</span>
            </div>
            <div className="mt-1 flex justify-between">
              <span>Лечебное зелье ×2</span>
              <span className="font-mono-num text-amber-300">30 Col</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // SCENE 3 — Level 1 -> 3 -> 5 -> 8 -> 10 Hunt Tracker
  if (scene.id === 3) {
    const step = getLatestStep(SCENE3_LEVEL_STEPS, sceneOffset);
    return (
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-4 sm:p-6">
        <div className="rounded-lg border border-emerald-300/35 bg-[#081512]/78 px-3.5 py-2.5 backdrop-blur-md">
          <div className="flex items-center gap-3 text-xs">
            <span className="font-mono-num font-semibold text-emerald-300">
              УРОВЕНЬ {step.level}
            </span>
            <span className="text-white/35">·</span>
            <span className="font-mono-num text-white/90">HP {step.hp}</span>
            <span className="text-white/35">·</span>
            <span className="font-mono-num text-amber-300">{step.gold} Col</span>
          </div>
          <div className="mt-1.5 h-1.5 w-52 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-emerald-400 transition-all duration-500"
              style={{ width: `${step.exp}%` }}
            />
          </div>
          <p className="mt-1.5 text-[11px] text-emerald-100/90">{step.label}</p>
        </div>
      </div>
    );
  }

  // SCENE 4 — Boss HP Bar + Victory Loot Chest
  if (scene.id === 4) {
    if (sceneOffset >= 59) {
      return (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-xl border border-amber-300/50 bg-[#0D1017]/88 p-5 text-center backdrop-blur-md shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
            <p className="font-mono-num text-[10px] tracking-[0.22em] text-amber-300">
              ПОБЕДА · СУНДУК С НАГРАДАМИ
            </p>
            <h3 className="font-display-serif mt-1 text-2xl font-semibold text-white">
              Трофеи древнего стража
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-2.5 text-left text-xs">
              <div className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2">
                <Sword className="h-4 w-4 shrink-0 text-sky-300" />
                <span className="text-white">Легендарный меч</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2">
                <Shield className="h-4 w-4 shrink-0 text-emerald-300" />
                <span className="text-white">Редкая броня</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2">
                <Coins className="h-4 w-4 shrink-0 text-amber-300" />
                <span className="font-mono-num text-white">10 000 зол.</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2">
                <Gem className="h-4 w-4 shrink-0 text-violet-300" />
                <span className="text-white">Кристалл опыта</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    const hpPct = Math.max(2, Math.round((1 - Math.min(1, sceneOffset / 56)) * 100));
    const barColor =
      hpPct > 55 ? "bg-emerald-400" : hpPct > 25 ? "bg-amber-400" : "bg-red-500";
    return (
      <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center p-4 sm:p-6">
        <div className="w-full max-w-md rounded-lg border border-white/15 bg-[#0A0D14]/75 px-4 py-2.5 backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-medium text-red-200">
              Страж Древнего Подземелья
            </span>
            <span className="font-mono-num text-white/85">{hpPct}% HP</span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/15">
            <div
              className={`h-full transition-all duration-300 ${barColor}`}
              style={{ width: `${hpPct}%` }}
            />
          </div>
        </div>
      </div>
    );
  }

  // SCENE 5 — Level 10 -> 100 Montage Counter
  if (scene.id === 5) {
    const step = getLatestStep(SCENE5_LEVEL_STEPS, sceneOffset);
    return (
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-4 sm:p-6">
        <div className="rounded-lg border border-amber-300/40 bg-[#0A0C12]/78 px-4 py-3 backdrop-blur-md">
          <p className="font-mono-num text-[10px] tracking-[0.2em] text-amber-300">
            {step.floor}
          </p>
          <div className="mt-0.5 flex items-baseline gap-2.5">
            <span className="font-display-serif text-3xl font-semibold text-white">
              Уровень {step.level}
            </span>
          </div>
          <div className="mt-2 flex items-center gap-3 font-mono-num text-[11px] text-white/80">
            <span>STR {step.str}</span>
            <span className="text-white/30">·</span>
            <span>AGI {step.agi}</span>
            <span className="text-white/30">·</span>
            <span>VIT {step.vit}</span>
          </div>
        </div>
      </div>
    );
  }

  // SCENE 6 — Floor 22 Location Tag
  if (scene.id === 6 && sceneOffset <= 18) {
    return (
      <div className="pointer-events-none absolute left-5 top-5 rounded-lg border border-white/15 bg-[#091214]/65 px-4 py-2 backdrop-blur-md">
        <p className="font-mono-num text-[10px] tracking-[0.2em] text-teal-200">
          ЭТАЖ 22 · ОЗЕРНЫЙ ДОМ
        </p>
        <p className="font-display-serif text-lg font-medium text-white">
          Место, о котором они мечтали
        </p>
      </div>
    );
  }

  // SCENE 7 — Rare Proposal Ring Item Card
  if (scene.id === 7 && sceneOffset >= 3 && sceneOffset <= 24) {
    return (
      <div className="pointer-events-none absolute right-5 top-5 rounded-lg border border-rose-200/40 bg-[#140E1A]/72 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center gap-2 text-xs text-rose-200">
          <Sparkles className="h-3.5 w-3.5" />
          <span className="font-mono-num text-[10px] tracking-wider">УНИКАЛЬНЫЙ ПРЕДМЕТ</span>
        </div>
        <p className="mt-1 font-display-serif text-lg font-medium text-white">
          Кольцо вечной связи
        </p>
      </div>
    );
  }

  // SCENE 8 — Official System Marriage Banner
  if (scene.id === 8 && sceneOffset >= 21 && sceneOffset <= 46) {
    return (
      <div className="pointer-events-none absolute inset-x-0 top-6 flex justify-center px-4">
        <div className="max-w-lg rounded-xl border border-amber-200/55 bg-[#121010]/78 px-6 py-4 text-center backdrop-blur-md shadow-[0_12px_40px_rgba(229,190,109,0.22)]">
          <div className="flex items-center justify-center gap-2 text-amber-200">
            <Heart className="h-4 w-4 fill-amber-200" />
            <span className="font-mono-num text-[10px] tracking-[0.22em]">
              СИСТЕМНОЕ УВЕДОМЛЕНИЕ
            </span>
          </div>
          <p className="mt-1.5 font-display-serif text-xl font-semibold text-white sm:text-2xl">
            Поздравляем! Игроки Kirito и Asuna зарегистрировали брак!
          </p>
        </div>
      </div>
    );
  }

  // SCENE 9 — Red Emergency System Alert (Floor 101)
  if (scene.id === 9 && sceneOffset < 26) {
    return (
      <div className="pointer-events-none absolute inset-x-0 top-6 flex justify-center px-4">
        <div className="max-w-lg rounded-lg border border-red-500/80 bg-[#1B0507]/88 px-6 py-4 text-center backdrop-blur-md shadow-[0_0_50px_rgba(220,38,38,0.45)]">
          <div className="flex items-center justify-center gap-2 text-red-400">
            <AlertTriangle className="h-4 w-4" />
            <span className="font-mono-num text-xs font-semibold tracking-[0.18em]">
              ВНИМАНИЕ! ОБНАРУЖЕНА СКРЫТАЯ ЛОКАЦИЯ
            </span>
          </div>
          <p className="mt-1.5 font-display-serif text-2xl font-semibold tracking-wide text-red-100 sm:text-3xl">
            ДОСТУПЕН 101-Й ЭТАЖ
          </p>
        </div>
      </div>
    );
  }

  return null;
}
