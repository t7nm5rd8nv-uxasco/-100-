import { useMemo, useState } from "react";
import { Check, Copy, Download, Play } from "lucide-react";
import {
  GLOBAL_NEGATIVE_PROMPT,
  GLOBAL_STYLE_PREFIX,
  SCENES,
  buildMarkdownProductionBible,
  getScenePromptForPlatform,
  type PromptPlatform,
  type SceneData,
} from "../data/filmData";

interface PromptStudioViewProps {
  selectedSceneId: number;
  onSelectSceneId: (id: number) => void;
  onPlayScene: (scene: SceneData) => void;
}

const PLATFORMS: Array<{ id: PromptPlatform; label: string; note: string }> = [
  { id: "universal", label: "Universal / Veo", note: "Balanced cinema framing & motion clarity" },
  { id: "runway", label: "Runway Gen-3", note: "Explicit camera dolly/tilt directives" },
  { id: "kling", label: "Kling 1.6", note: "Hair/cloth physics & anime motion weight" },
  { id: "sora", label: "Sora", note: "Continuous unbroken shot choreography" },
];

export function PromptStudioView({
  selectedSceneId,
  onSelectSceneId,
  onPlayScene,
}: PromptStudioViewProps) {
  const [platform, setPlatform] = useState<PromptPlatform>("universal");
  const [lockConsistency, setLockConsistency] = useState(true);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const scene = useMemo(
    () => SCENES.find((s) => s.id === selectedSceneId) ?? SCENES[0],
    [selectedSceneId]
  );

  const compiledMaster = useMemo(
    () => getScenePromptForPlatform(scene, platform, lockConsistency),
    [lockConsistency, platform, scene]
  );

  const copyText = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const downloadFile = (filename: string, content: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const exportMarkdown = () => {
    downloadFile(
      "aincrad-chronicle-prompt-bible.md",
      buildMarkdownProductionBible(),
      "text/markdown;charset=utf-8"
    );
  };

  const exportJson = () => {
    const payload = {
      title: "Aincrad Chronicle",
      format: "16:9 · 24fps · 10:30",
      globalStylePrefix: GLOBAL_STYLE_PREFIX,
      globalNegativePrompt: GLOBAL_NEGATIVE_PROMPT,
      scenes: SCENES.map((s) => ({
        id: s.id,
        code: s.code,
        titleRu: s.titleRu,
        titleEn: s.titleEn,
        timeLabel: s.timeLabel,
        levelRange: s.levelRange,
        styleGuide: s.styleGuide,
        lightingNotes: s.lightingNotes,
        colorGradeNotes: s.colorGradeNotes,
        swatches: s.swatches,
        masterPrompt: getScenePromptForPlatform(s, platform, lockConsistency),
        negativePrompt: s.negativePrompt,
        shots: s.shots,
        dialogue: s.dialogue,
      })),
    };
    downloadFile(
      "aincrad-chronicle-prompt-bible.json",
      JSON.stringify(payload, null, 2),
      "application/json;charset=utf-8"
    );
  };

  return (
    <div className="space-y-8">
      {/* Header & Exports */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/8 pb-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="font-mono-num text-xs tracking-wider text-sky-300">
            AI Video Prompt Studio · 16:9 · 24 FPS
          </p>
          <h2 className="font-display-serif mt-2 text-4xl font-semibold tracking-tight text-white">
            Промпты и движение камеры
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Готовые мастер-промпты, векторы камеры, фокусные расстояния и цветокоррекция
            с фиксированными токенами внешности Кирито и Асуны для каждой из 9 сцен.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={exportMarkdown}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" />
            Экспорт Markdown
          </button>
          <button
            type="button"
            onClick={exportJson}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" />
            Экспорт JSON
          </button>
        </div>
      </div>

      {/* Platform Selector + Consistency Toggle */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-white/[0.04] p-1">
          {PLATFORMS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPlatform(p.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                platform === p.id
                  ? "bg-sky-500 text-[#041018]"
                  : "text-zinc-300 hover:bg-white/6 hover:text-white"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setLockConsistency((c) => !c)}
          className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            lockConsistency
              ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-200"
              : "border-white/12 bg-white/[0.03] text-zinc-400"
          }`}
        >
          <span>{lockConsistency ? "✓ Внешность зафиксирована" : "Без токенов внешности"}</span>
        </button>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Scene Picker */}
        <aside className="space-y-1.5 lg:col-span-4">
          {SCENES.map((item) => {
            const active = item.id === scene.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSceneId(item.id)}
                className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left transition-colors ${
                  active
                    ? "border-sky-400/50 bg-sky-500/[0.09] text-white"
                    : "border-transparent bg-[#0D1017] text-zinc-300 hover:border-white/12 hover:bg-[#121620]"
                }`}
              >
                <div className="min-w-0 pr-3">
                  <p className="font-mono-num text-[11px] text-zinc-400">
                    {item.code} · {item.timeLabel}
                  </p>
                  <p className="truncate text-sm font-medium text-white">
                    {item.titleRu}
                  </p>
                </div>
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.accentHex }}
                />
              </button>
            );
          })}
        </aside>

        {/* Right Detailed Prompt Sheet */}
        <section className="space-y-6 lg:col-span-8">
          <div className="rounded-xl border border-white/10 bg-[#0D1017] p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/8 pb-4">
              <div>
                <p className="font-mono-num text-xs text-sky-300">
                  Сцена {scene.code} · {scene.timeLabel} · {scene.levelRange}
                </p>
                <h3 className="font-display-serif mt-1 text-3xl font-semibold text-white">
                  {scene.titleRu}
                </h3>
                <p className="mt-1 text-xs text-zinc-400">
                  {PLATFORMS.find((p) => p.id === platform)?.note}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onPlayScene(scene)}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-3.5 py-2 text-xs font-semibold text-[#041018] transition-colors hover:bg-sky-400 whitespace-nowrap shrink-0"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Открыть в плеере
              </button>
            </div>

            {/* Master AI Video Prompt */}
            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between">
                <h4 className="text-xs font-semibold text-zinc-300">Master Video Prompt</h4>
                <button
                  type="button"
                  onClick={() => copyText("master", compiledMaster)}
                  className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs text-sky-300 transition-colors hover:bg-sky-500/10"
                >
                  {copiedKey === "master" ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Скопировано
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Копировать
                    </>
                  )}
                </button>
              </div>
              <pre className="whitespace-pre-wrap rounded-lg border border-white/8 bg-[#07090E] p-4 font-mono text-xs leading-relaxed text-zinc-200">
                {compiledMaster}
              </pre>
            </div>

            {/* Negative Prompt */}
            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between">
                <h4 className="text-xs font-semibold text-zinc-300">Negative Prompt</h4>
                <button
                  type="button"
                  onClick={() => copyText("neg", scene.negativePrompt)}
                  className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs text-zinc-300 transition-colors hover:bg-white/8"
                >
                  {copiedKey === "neg" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-300" />
                      Скопировано
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Копировать
                    </>
                  )}
                </button>
              </div>
              <p className="rounded-lg border border-white/8 bg-[#07090E] p-3.5 font-mono text-[11px] leading-relaxed text-zinc-400">
                {scene.negativePrompt}
              </p>
            </div>

            {/* Style Guide & Swatches */}
            <div className="mt-6 grid grid-cols-1 gap-5 border-t border-white/8 pt-5 sm:grid-cols-2">
              <div>
                <h4 className="text-xs font-semibold text-zinc-300">Style Guide</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {scene.styleGuide}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-zinc-300">Color Grade Palette</h4>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {scene.swatches.map((sw) => (
                    <div
                      key={sw.hex}
                      className="flex items-center gap-2 rounded-md bg-white/[0.03] px-2.5 py-1.5"
                    >
                      <span
                        className="h-4 w-4 shrink-0 rounded-sm border border-white/15"
                        style={{ backgroundColor: sw.hex }}
                      />
                      <div className="min-w-0">
                        <p className="truncate text-[11px] text-zinc-200">{sw.name}</p>
                        <p className="font-mono-num text-[10px] text-zinc-500">{sw.hex}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Shot-by-Shot Camera & Movement Breakdown */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white">
              Покадровый план камеры ({scene.shots.length} шота)
            </h4>
            {scene.shots.map((shot) => (
              <div
                key={shot.id}
                className="rounded-xl border border-white/8 bg-[#0D1017] p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono-num text-[11px] text-sky-300">
                      {shot.timeRange} · {shot.lens}
                    </p>
                    <h5 className="text-base font-semibold text-white">{shot.label}</h5>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        shot.id,
                        `${shot.aiPrompt} [Camera: ${shot.angle}, ${shot.lens}, ${shot.movement}] [Motion: ${shot.motionVector}]`
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/12 px-2.5 py-1 text-xs text-zinc-300 transition-colors hover:bg-white/8 hover:text-white"
                  >
                    {copiedKey === shot.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-300" />
                        Скопировано
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Копировать шот
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-400">
                  <span>
                    <strong className="text-zinc-200">Угол:</strong> {shot.angle}
                  </span>
                  <span>
                    <strong className="text-zinc-200">Движение:</strong> {shot.movement}
                  </span>
                  <span>
                    <strong className="text-zinc-200">Вектор:</strong> {shot.motionVector}
                  </span>
                </div>
                <p className="mt-3 rounded-lg bg-[#07090E] p-3 font-mono text-[11px] leading-relaxed text-zinc-300">
                  {shot.aiPrompt}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
