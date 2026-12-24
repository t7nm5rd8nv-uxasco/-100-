import { useState } from "react";
import type { SceneData } from "./data/filmData";
import { FilmPlayer } from "./components/FilmPlayer";
import { SceneBreakdownView } from "./components/SceneBreakdownView";
import { PromptStudioView } from "./components/PromptStudioView";
import { CharacterBibleView } from "./components/CharacterBibleView";

type ActiveTab = "player" | "breakdown" | "prompts" | "characters";

const NAV_ITEMS: Array<{ id: ActiveTab; label: string }> = [
  { id: "player", label: "Кинозал" },
  { id: "breakdown", label: "Разбор сцен" },
  { id: "prompts", label: "Промпт-студия" },
  { id: "characters", label: "Персонажи" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("player");
  const [currentTime, setCurrentTime] = useState(0);
  const [selectedPromptSceneId, setSelectedPromptSceneId] = useState(1);

  const handlePlayScene = (scene: SceneData) => {
    setCurrentTime(scene.startTime);
    setActiveTab("player");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenPromptForScene = (sceneId: number) => {
    setSelectedPromptSceneId(sceneId);
    setActiveTab("prompts");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#07080B] text-[#F4F4F6]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-white/8 bg-[#07080B]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-8 px-5 sm:px-8">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => {
              setActiveTab("player");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="font-display-serif text-xl font-semibold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            Aincrad Chronicle
          </button>

          {/* Zone 2: Concise single-line text navigation links */}
          <nav
            aria-label="Основная навигация"
            className="hidden items-center gap-7 text-sm md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? "font-medium text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-sky-400" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action button */}
          <button
            type="button"
            onClick={() => {
              setActiveTab("player");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-[#041018] transition-colors hover:bg-sky-400 whitespace-nowrap shrink-0"
          >
            Смотреть фильм
          </button>
        </div>

        {/* Compact mobile nav row */}
        <div className="flex items-center gap-5 overflow-x-auto border-t border-white/6 px-5 py-2.5 text-xs md:hidden">
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`whitespace-nowrap shrink-0 ${
                  active ? "font-semibold text-sky-300" : "text-zinc-400"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </header>

      <main className="mx-auto max-w-[1380px] px-5 py-8 sm:px-8 sm:py-10">
        {activeTab === "player" && (
          <div className="space-y-8">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <p className="font-mono-num text-xs tracking-wider text-zinc-400">
                  Японское фэнтези MMORPG · 16:9 · 24 FPS · 10:30
                </p>
                <h1 className="font-display-serif mt-1 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  Хроники Айнкрада
                </h1>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-zinc-400 md:text-right">
                Кирито и Асуна проходят путь от 1-го до 100-го этажа — с русской озвучкой,
                субтитрами, оркестровым сопровождением и скрытой развязкой на 101-м этаже.
              </p>
            </div>

            <FilmPlayer
              currentTime={currentTime}
              onTimeChange={setCurrentTime}
              onOpenPromptForScene={handleOpenPromptForScene}
            />
          </div>
        )}

        {activeTab === "breakdown" && (
          <SceneBreakdownView
            onPlayScene={handlePlayScene}
            onOpenPromptForScene={handleOpenPromptForScene}
          />
        )}

        {activeTab === "prompts" && (
          <PromptStudioView
            selectedSceneId={selectedPromptSceneId}
            onSelectSceneId={setSelectedPromptSceneId}
            onPlayScene={handlePlayScene}
          />
        )}

        {activeTab === "characters" && <CharacterBibleView />}
      </main>

      <footer className="mt-12 border-t border-white/8 py-8">
        <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-3 px-5 text-xs text-zinc-500 sm:flex-row sm:items-center sm:px-8">
          <p>Aincrad Chronicle · Полнометражный интерактивный аниме-фильм (10:30)</p>
          <div className="flex items-center gap-4">
            <span>9 сцен</span>
            <span aria-hidden="true">·</span>
            <span>16:9 / 24 FPS</span>
            <span aria-hidden="true">·</span>
            <span>Русский дубляж и субтитры</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
