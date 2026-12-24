import { ArrowUpRight, Play } from "lucide-react";
import { SCENES, type SceneData } from "../data/filmData";

interface SceneBreakdownViewProps {
  onPlayScene: (scene: SceneData) => void;
  onOpenPromptForScene: (sceneId: number) => void;
}

export function SceneBreakdownView({
  onPlayScene,
  onOpenPromptForScene,
}: SceneBreakdownViewProps) {
  return (
    <div className="space-y-10">
      <div className="max-w-3xl">
        <p className="font-mono-num text-xs tracking-wider text-sky-300">
          01 — 09 · 10:30 · 24 FPS · 16:9
        </p>
        <h2 className="font-display-serif mt-2 text-4xl font-semibold tracking-tight text-white">
          Режиссёрский разбор сценария
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
          Полная покадровая структура всех 9 сцен: оригинальные реплики на русском языке,
          движение камеры, цветовые палитры, световые схемы и RPG-прогрессия от 1 до 101 этажа.
        </p>
      </div>

      <div className="divide-y divide-white/8">
        {SCENES.map((scene) => (
          <article
            key={scene.id}
            className="grid grid-cols-1 gap-8 py-9 first:pt-2 lg:grid-cols-12"
          >
            {/* Visual keyframe or gradient style board */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0D1017]">
                {scene.imageUrl ? (
                  <img
                    src={scene.imageUrl}
                    alt={scene.imageAlt}
                    referrerPolicy="no-referrer"
                    className="aspect-video w-full object-cover"
                  />
                ) : (
                  <div
                    className="flex aspect-video w-full flex-col justify-between p-5"
                    style={{
                      background: `linear-gradient(135deg, ${scene.swatches[1]?.hex || "#111827"} 0%, ${scene.swatches[0]?.hex || "#1F2937"} 65%, ${scene.swatches[2]?.hex || "#38BDF8"}44 100%)`,
                    }}
                  >
                    <p className="font-mono-num text-[11px] text-white/80">
                      Анимированная Canvas-сцена · {scene.timeLabel}
                    </p>
                    <div>
                      <p className="font-display-serif text-2xl font-semibold text-white">
                        {scene.titleRu}
                      </p>
                      <p className="mt-1 text-xs text-white/75">{scene.locationRu}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Color grading swatches */}
              <div className="mt-3 grid grid-cols-4 gap-2">
                {scene.swatches.map((swatch) => (
                  <div key={swatch.hex} className="space-y-1">
                    <div
                      className="h-2.5 w-full rounded-sm border border-white/10"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <p className="truncate text-[10px] text-zinc-400">{swatch.name}</p>
                    <p className="font-mono-num text-[10px] text-zinc-500">{swatch.hex}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Editorial breakdown & Russian dialogue */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-7">
              <div className="space-y-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                    <span className="font-mono-num text-sky-300">Сцена {scene.code}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-num">{scene.timeLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{scene.levelRange}</span>
                  </div>
                  <h3 className="font-display-serif mt-1.5 text-2xl font-semibold text-white sm:text-3xl">
                    {scene.titleRu}
                    <span className="ml-2.5 font-sans text-sm font-normal text-zinc-500">
                      {scene.titleEn}
                    </span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {scene.summaryEn}
                  </p>
                </div>

                {/* Camera & Grading Specs */}
                <div className="grid grid-cols-1 gap-4 border-y border-white/8 py-4 text-xs sm:grid-cols-2">
                  <div>
                    <p className="font-medium text-zinc-400">Color Grading</p>
                    <p className="mt-1 leading-relaxed text-zinc-300">
                      {scene.colorGradeNotes}
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-zinc-400">Lighting & Style</p>
                    <p className="mt-1 leading-relaxed text-zinc-300">
                      {scene.lightingNotes}
                    </p>
                  </div>
                </div>

                {/* Verbatim Russian Dialogue */}
                <div className="space-y-2">
                  <p className="text-xs font-medium text-zinc-400">Диалоги (RU)</p>
                  <div className="space-y-2">
                    {scene.dialogue.map((line) => (
                      <div key={line.id} className="text-xs leading-relaxed text-zinc-300">
                        <span className="font-medium text-white">{line.speakerLabel}: </span>
                        <span>«{line.text}»</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onPlayScene(scene)}
                  className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-[#041018] transition-colors hover:bg-sky-400 whitespace-nowrap shrink-0"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Смотреть сцену
                </button>
                <button
                  type="button"
                  onClick={() => onOpenPromptForScene(scene.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/8 hover:text-white whitespace-nowrap shrink-0"
                >
                  Промпты для AI-видео
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
