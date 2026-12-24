import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FileCode2,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Subtitles,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  SCENES,
  TOTAL_DURATION_SECONDS,
  formatTimecode,
  getActiveDialogue,
  getSceneAtTime,
  type DialogueLine,
  type SceneData,
} from "../data/filmData";
import { FilmAudioEngine } from "../audio/filmAudioEngine";
import { CanvasSceneRenderer } from "./CanvasSceneRenderer";
import { FilmHudOverlays } from "./FilmHudOverlays";

type VoiceMode = "ai" | "browser" | "off";

interface FilmPlayerProps {
  currentTime: number;
  onTimeChange: (nextSec: number) => void;
  onOpenPromptForScene: (sceneId: number) => void;
}

const SPEEDS = [1, 1.5, 2, 4];

const SPEAKER_COLOR: Record<DialogueLine["speaker"], string> = {
  kirito: "text-sky-300",
  asuna: "text-rose-300",
  system: "text-amber-300",
  narrator: "text-zinc-300",
};

export function FilmPlayer({
  currentTime,
  onTimeChange,
  onOpenPromptForScene,
}: FilmPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedIndex, setSpeedIndex] = useState(0);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [showHud, setShowHud] = useState(true);
  const [muted, setMuted] = useState(false);
  const [voiceMode, setVoiceMode] = useState<VoiceMode>("ai");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [speakingActive, setSpeakingActive] = useState(false);
  const [ttsNotice, setTtsNotice] = useState<string | null>(null);

  const playerShellRef = useRef<HTMLDivElement | null>(null);
  const audioEngineRef = useRef<FilmAudioEngine | null>(null);
  const activeVoiceAudioRef = useRef<HTMLAudioElement | null>(null);
  const voiceCacheRef = useRef<Map<string, string>>(new Map());
  const inflightRef = useRef<Set<string>>(new Set());
  const lastDialogueIdRef = useRef<string | null>(null);
  const lastSfxKeyRef = useRef<Set<string>>(new Set());
  const lastSceneIdRef = useRef<number>(1);
  const timeRef = useRef(currentTime);
  timeRef.current = currentTime;

  const playbackSpeed = SPEEDS[speedIndex];
  const scene = getSceneAtTime(currentTime);
  const sceneOffset = Math.max(0, currentTime - scene.startTime);
  const activeDialogue = getActiveDialogue(scene, sceneOffset);

  // Lazily initialize Web Audio engine
  useEffect(() => {
    const engine = new FilmAudioEngine();
    audioEngineRef.current = engine;
    return () => {
      engine.dispose();
      audioEngineRef.current = null;
    };
  }, []);

  // Stop any playing voiceover cleanly
  const stopVoice = useCallback(() => {
    if (activeVoiceAudioRef.current) {
      activeVoiceAudioRef.current.pause();
      activeVoiceAudioRef.current.currentTime = 0;
      activeVoiceAudioRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingActive(false);
  }, []);

  const speakWithBrowser = useCallback(
    (line: DialogueLine) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      if (muted || voiceMode === "off") return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(line.text);
      utter.lang = "ru-RU";
      utter.rate = Math.min(1.6, playbackSpeed === 4 ? 1.5 : playbackSpeed * 0.96);
      utter.pitch =
        line.speaker === "asuna" ? 1.18 : line.speaker === "kirito" ? 0.92 : 0.85;
      const voices = window.speechSynthesis.getVoices();
      const ruVoices = voices.filter((v) => v.lang.toLowerCase().startsWith("ru"));
      if (ruVoices.length > 0) {
        if (line.speaker === "asuna") {
          utter.voice =
            ruVoices.find((v) => /female|alena|irina|milena|katya|svetlana/i.test(v.name)) ||
            ruVoices[0];
        } else {
          utter.voice =
            ruVoices.find((v) => /male|pavel|yuri|dmitry|boris/i.test(v.name)) ||
            ruVoices[0];
        }
      }
      utter.onstart = () => setSpeakingActive(true);
      utter.onend = () => setSpeakingActive(false);
      utter.onerror = () => setSpeakingActive(false);
      window.speechSynthesis.speak(utter);
    },
    [muted, playbackSpeed, voiceMode]
  );

  const fetchAiVoiceUrl = useCallback(async (line: DialogueLine): Promise<string | null> => {
    const cached = voiceCacheRef.current.get(line.id);
    if (cached) return cached;
    if (inflightRef.current.has(line.id)) return null;

    inflightRef.current.add(line.id);
    try {
      const resp = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: line.text,
          speaker: line.speaker,
          style: line.voiceStyle,
        }),
      });
      if (!resp.ok) {
        return null;
      }
      const data = (await resp.json()) as { audioBase64?: string; mimeType?: string };
      if (!data.audioBase64) return null;
      const url = `data:${data.mimeType || "audio/wav"};base64,${data.audioBase64}`;
      voiceCacheRef.current.set(line.id, url);
      return url;
    } catch {
      return null;
    } finally {
      inflightRef.current.delete(line.id);
    }
  }, []);

  const triggerDialogueVoice = useCallback(
    async (line: DialogueLine) => {
      if (muted || voiceMode === "off") return;
      stopVoice();

      if (voiceMode === "browser") {
        speakWithBrowser(line);
        return;
      }

      // AI voice mode via /api/tts with seamless browser SpeechSynthesis fallback
      const url = await fetchAiVoiceUrl(line);
      if (lastDialogueIdRef.current !== line.id) return; // line changed while loading
      if (!url) {
        setTtsNotice("Используется локальный русский голос браузера");
        speakWithBrowser(line);
        return;
      }
      setTtsNotice(null);
      const audio = new Audio(url);
      audio.playbackRate = Math.min(2.0, playbackSpeed);
      audio.volume = muted ? 0 : 0.95;
      audio.onplay = () => setSpeakingActive(true);
      audio.onended = () => setSpeakingActive(false);
      audio.onerror = () => {
        setSpeakingActive(false);
        speakWithBrowser(line);
      };
      activeVoiceAudioRef.current = audio;
      audio.play().catch(() => {
        speakWithBrowser(line);
      });
    },
    [fetchAiVoiceUrl, muted, playbackSpeed, speakWithBrowser, stopVoice, voiceMode]
  );

  // Sync orchestral music mood & play/pause state
  useEffect(() => {
    const engine = audioEngineRef.current;
    if (!engine) return;
    engine.setMuted(muted);
    if (isPlaying) {
      engine.startMusic(scene.mood);
    } else {
      engine.stopMusic();
      stopVoice();
    }
  }, [isPlaying, muted, scene.mood, stopVoice]);

  // Reset SFX log when changing scene
  useEffect(() => {
    if (lastSceneIdRef.current !== scene.id) {
      lastSceneIdRef.current = scene.id;
      lastSfxKeyRef.current.clear();
      lastDialogueIdRef.current = null;
      audioEngineRef.current?.setMood(scene.mood);
    }
  }, [scene.id, scene.mood]);

  // Advance film clock accurately
  useEffect(() => {
    if (!isPlaying) return;
    let lastTs = performance.now();
    let rafId = 0;

    const tick = (ts: number) => {
      const dt = Math.min(0.1, (ts - lastTs) / 1000);
      lastTs = ts;
      const next = timeRef.current + dt * playbackSpeed;
      if (next >= TOTAL_DURATION_SECONDS) {
        onTimeChange(TOTAL_DURATION_SECONDS);
        setIsPlaying(false);
        stopVoice();
        return;
      }
      onTimeChange(next);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, onTimeChange, playbackSpeed, stopVoice]);

  // Fire dialogue voiceovers & prefetch next line
  useEffect(() => {
    if (!isPlaying) return;
    if (activeDialogue && activeDialogue.id !== lastDialogueIdRef.current) {
      lastDialogueIdRef.current = activeDialogue.id;
      void triggerDialogueVoice(activeDialogue);

      // Prefetch next dialogue clip for seamless playback
      if (voiceMode === "ai") {
        const idx = scene.dialogue.findIndex((d) => d.id === activeDialogue.id);
        const nextLine = scene.dialogue[idx + 1];
        if (nextLine) {
          void fetchAiVoiceUrl(nextLine);
        }
      }
    } else if (!activeDialogue && lastDialogueIdRef.current) {
      lastDialogueIdRef.current = null;
      setSpeakingActive(false);
    }
  }, [activeDialogue, fetchAiVoiceUrl, isPlaying, scene.dialogue, triggerDialogueVoice, voiceMode]);

  // Fire scene SFX cues smoothly as playhead passes them
  useEffect(() => {
    if (!isPlaying) return;
    for (const evt of scene.sfxEvents) {
      const key = `${scene.id}-${evt.offset}-${evt.type}`;
      if (
        sceneOffset >= evt.offset &&
        sceneOffset <= evt.offset + 1.2 &&
        !lastSfxKeyRef.current.has(key)
      ) {
        lastSfxKeyRef.current.add(key);
        audioEngineRef.current?.playSfx(evt.type);
      }
    }
  }, [isPlaying, scene.id, scene.sfxEvents, sceneOffset]);

  // Fullscreen event listener
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const seekTo = useCallback(
    (sec: number) => {
      const clamped = Math.max(0, Math.min(TOTAL_DURATION_SECONDS, sec));
      lastSfxKeyRef.current.clear();
      lastDialogueIdRef.current = null;
      stopVoice();
      onTimeChange(clamped);
    },
    [onTimeChange, stopVoice]
  );

  const togglePlay = useCallback(() => {
    audioEngineRef.current?.unlock();
    if (currentTime >= TOTAL_DURATION_SECONDS) {
      seekTo(0);
    }
    setIsPlaying((prev) => !prev);
  }, [currentTime, seekTo]);

  const jumpScene = useCallback(
    (target: SceneData) => {
      seekTo(target.startTime);
      if (!isPlaying) {
        audioEngineRef.current?.unlock();
      }
    },
    [isPlaying, seekTo]
  );

  const goPrevScene = useCallback(() => {
    const prevIdx = Math.max(0, scene.id - 2);
    jumpScene(SCENES[prevIdx]);
  }, [jumpScene, scene.id]);

  const goNextScene = useCallback(() => {
    const nextIdx = Math.min(SCENES.length - 1, scene.id);
    jumpScene(SCENES[nextIdx]);
  }, [jumpScene, scene.id]);

  const toggleFullscreen = useCallback(() => {
    const el = playerShellRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  // Keyboard shortcuts for cinema screening feel
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (e.code === "Space") {
        e.preventDefault();
        togglePlay();
      } else if (e.code === "ArrowRight") {
        seekTo(currentTime + 10);
      } else if (e.code === "ArrowLeft") {
        seekTo(currentTime - 10);
      } else if (e.key.toLowerCase() === "m") {
        setMuted((m) => !m);
      } else if (e.key.toLowerCase() === "f") {
        toggleFullscreen();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [currentTime, seekTo, toggleFullscreen, togglePlay]);

  const progressPct = (currentTime / TOTAL_DURATION_SECONDS) * 100;

  return (
    <div className="space-y-6">
      {/* Main 16:9 Cinema Frame */}
      <div
        ref={playerShellRef}
        className="overflow-hidden rounded-xl border border-white/10 bg-[#050609] shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
      >
        <div
          className="relative aspect-video w-full bg-black select-none"
          onClick={togglePlay}
        >
          <CanvasSceneRenderer
            scene={scene}
            sceneOffset={sceneOffset}
            isPlaying={isPlaying}
          />

          <FilmHudOverlays
            scene={scene}
            sceneOffset={sceneOffset}
            visible={showHud}
          />

          {/* Quiet top-left scene identification scrim */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/55 to-transparent" />
          <div className="pointer-events-none absolute left-4 top-3.5 hidden items-center gap-2 text-xs text-white/80 sm:flex">
            <span className="font-mono-num font-medium text-sky-300">
              Сцена {scene.code}
            </span>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <span>{scene.titleRu}</span>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <span className="font-mono-num text-white/60">{scene.levelRange}</span>
          </div>

          {/* Center Play Overlay when paused & not on ending black card */}
          {!isPlaying && !(scene.id === 9 && sceneOffset >= 42.5) && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition-opacity">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  togglePlay();
                }}
                aria-label={currentTime > 0 ? "Продолжить просмотр" : "Начать просмотр"}
                className="flex h-20 w-20 items-center justify-center rounded-full border border-white/30 bg-black/55 text-white backdrop-blur-md transition-transform duration-200 hover:scale-105 hover:bg-sky-500/80"
              >
                <Play className="ml-1 h-8 w-8 fill-white" />
              </button>
            </div>
          )}

          {/* Measured bottom scrim + Russian Subtitles + active speaker waveform */}
          {showSubtitles && activeDialogue && !(scene.id === 9 && sceneOffset >= 42.5) && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-6 pb-5 pt-16 text-center">
              <div className="mx-auto max-w-3xl">
                <div className="mb-1 flex items-center justify-center gap-2">
                  <span
                    className={`font-mono-num text-[11px] font-semibold tracking-wider ${SPEAKER_COLOR[activeDialogue.speaker]}`}
                  >
                    {activeDialogue.speakerLabel}
                  </span>
                  {isPlaying && speakingActive && (
                    <span className="inline-flex items-end gap-[2px] h-3" aria-hidden="true">
                      <span className="w-[2px] h-2 bg-white/80 animate-pulse" />
                      <span className="w-[2px] h-3 bg-white/95 animate-pulse" />
                      <span className="w-[2px] h-1.5 bg-white/75 animate-pulse" />
                    </span>
                  )}
                </div>
                <p className="text-sm font-medium leading-relaxed text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] sm:text-lg">
                  «{activeDialogue.text}»
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Transport & Timeline Control Bar */}
        <div className="border-t border-white/8 bg-[#0C0F16] px-4 py-3.5 sm:px-5">
          {/* Scrubber with chapter marker ticks */}
          <div className="relative mb-3 pt-1">
            <div className="relative flex items-center">
              <div className="pointer-events-none absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-sky-400"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              {SCENES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  title={`${s.code}. ${s.titleRu} (${s.timeLabel})`}
                  onClick={() => jumpScene(s)}
                  className="absolute top-1/2 z-10 h-3 w-[3px] -translate-y-1/2 bg-black/80 transition-colors hover:bg-amber-300"
                  style={{ left: `${(s.startTime / TOTAL_DURATION_SECONDS) * 100}%` }}
                  aria-label={`Перейти к сцене ${s.code}: ${s.titleRu}`}
                />
              ))}
              <input
                type="range"
                min={0}
                max={TOTAL_DURATION_SECONDS}
                step={0.5}
                value={currentTime}
                onChange={(e) => seekTo(Number(e.target.value))}
                aria-label="Таймлайн фильма"
                className="cinema-slider relative z-20 w-full"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Left playback controls */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-500 text-[#041018] transition-colors hover:bg-sky-400"
                aria-label={isPlaying ? "Пауза" : "Воспроизвести"}
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4 fill-current" />
                ) : (
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                )}
              </button>

              <button
                type="button"
                onClick={goPrevScene}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-300 transition-colors hover:bg-white/8 hover:text-white"
                aria-label="Предыдущая сцена"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={goNextScene}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-300 transition-colors hover:bg-white/8 hover:text-white"
                aria-label="Следующая сцена"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => seekTo(0)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/8 hover:text-white"
                aria-label="С начала"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>

              <div className="ml-1.5 flex items-center gap-1.5 font-mono-num text-xs text-zinc-300">
                <span className="text-white">{formatTimecode(currentTime)}</span>
                <span className="text-zinc-600">/</span>
                <span className="text-zinc-400">{formatTimecode(TOTAL_DURATION_SECONDS)}</span>
              </div>
            </div>

            {/* Right audio, voice, subtitle, HUD, speed, fullscreen controls */}
            <div className="flex flex-wrap items-center gap-1.5">
              {/* Voice Mode segmented selector */}
              <div className="flex items-center rounded-lg bg-white/[0.04] p-0.5 text-[11px]">
                {(
                  [
                    { id: "ai", label: "AI голос" },
                    { id: "browser", label: "Браузер" },
                    { id: "off", label: "Без речи" },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => {
                      setVoiceMode(mode.id);
                      setTtsNotice(null);
                      stopVoice();
                    }}
                    className={`rounded-md px-2.5 py-1 whitespace-nowrap shrink-0 transition-colors ${
                      voiceMode === mode.id
                        ? "bg-white/14 font-medium text-white"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setSpeedIndex((i) => (i + 1) % SPEEDS.length)}
                className="font-mono-num rounded-lg px-2.5 py-1.5 text-xs text-zinc-300 transition-colors hover:bg-white/8 hover:text-white whitespace-nowrap shrink-0"
                title="Скорость воспроизведения"
              >
                {playbackSpeed}×
              </button>

              <button
                type="button"
                onClick={() => setShowSubtitles((s) => !s)}
                className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
                  showSubtitles
                    ? "bg-white/10 text-sky-300"
                    : "text-zinc-500 hover:bg-white/8 hover:text-white"
                }`}
                aria-label="Субтитры"
                title="Показать / скрыть субтитры"
              >
                <Subtitles className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setShowHud((h) => !h)}
                className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
                  showHud
                    ? "bg-white/10 text-sky-300"
                    : "text-zinc-500 hover:bg-white/8 hover:text-white"
                }`}
                aria-label="Игровой интерфейс"
                title="Показать / скрыть RPG-интерфейс"
              >
                {showHud ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              </button>

              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-300 transition-colors hover:bg-white/8 hover:text-white"
                aria-label={muted ? "Включить звук" : "Выключить звук"}
              >
                {muted ? <VolumeX className="h-4 w-4 text-zinc-500" /> : <Volume2 className="h-4 w-4" />}
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-300 transition-colors hover:bg-white/8 hover:text-white"
                aria-label={isFullscreen ? "Выйти из полного экрана" : "Полный экран"}
              >
                {isFullscreen ? (
                  <Minimize2 className="h-4 w-4" />
                ) : (
                  <Maximize2 className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {ttsNotice && (
            <p className="mt-2 text-[11px] text-amber-200/80">{ttsNotice}</p>
          )}
        </div>
      </div>

      {/* Active Scene Director Note Strip */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/8 pb-6 md:flex-row md:items-end">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
            <span className="font-mono-num text-sky-300">Сцена {scene.code} / 09</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">{scene.timeLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{scene.locationRu}</span>
          </div>
          <h2 className="font-display-serif mt-1.5 text-3xl font-semibold tracking-tight text-white">
            {scene.titleRu}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
            {scene.summaryRu}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenPromptForScene(scene.id)}
          className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
        >
          <FileCode2 className="h-3.5 w-3.5 text-sky-300" />
          Промпт этой сцены
        </button>
      </div>

      {/* 9-Scene Interactive Chapter Index */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-white">Эпизоды фильма (10:30)</h3>
          <span className="text-xs text-zinc-500">
            Клавиши: Space · ←/→ · M · F
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SCENES.map((item) => {
            const active = item.id === scene.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpScene(item)}
                className={`group flex flex-col justify-between rounded-lg border p-3.5 text-left transition-colors ${
                  active
                    ? "border-sky-400/50 bg-sky-500/[0.08]"
                    : "border-white/8 bg-[#0D1017] hover:border-white/20 hover:bg-[#121620]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span
                      className={`font-mono-num ${
                        active ? "text-sky-300" : "text-zinc-400"
                      }`}
                    >
                      {item.code}. {item.timeLabel}
                    </span>
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.accentHex }} />
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-white">
                    {item.titleRu}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400 line-clamp-2">
                    {item.titleEn}
                  </p>
                </div>
                <div className="mt-2.5 flex items-center gap-2 text-[11px] text-zinc-500">
                  <span>{item.levelRange}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
