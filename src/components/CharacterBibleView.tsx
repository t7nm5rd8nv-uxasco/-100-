import { useState } from "react";
import { Check, Copy } from "lucide-react";
import {
  CHARACTER_PROFILES,
  GLOBAL_STYLE_PREFIX,
  GLOBAL_NEGATIVE_PROMPT,
} from "../data/filmData";

export function CharacterBibleView() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  return (
    <div className="space-y-10">
      <div className="max-w-3xl">
        <p className="font-mono-num text-xs tracking-wider text-sky-300">
          Character Consistency Bible
        </p>
        <h2 className="font-display-serif mt-2 text-4xl font-semibold tracking-tight text-white">
          Единый стиль и внешность героев
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
          Зафиксированные токены внешности, пропорций, цветовых кодов и костюмов
          для Кирито, Асуны, гильдий и загадочной фигуры 101-го этажа — чтобы персонажи
          оставались узнаваемыми на протяжении всех 10:30 фильма.
        </p>
      </div>

      {/* Global Style Anchor */}
      <div className="grid grid-cols-1 gap-4 rounded-xl border border-white/10 bg-[#0D1017] p-5 lg:grid-cols-2">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-xs font-semibold text-zinc-200">Global Style Prefix</h3>
            <button
              type="button"
              onClick={() => handleCopy("global-style", GLOBAL_STYLE_PREFIX)}
              className="inline-flex items-center gap-1 text-xs text-sky-300 hover:text-sky-200"
            >
              {copiedId === "global-style" ? (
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
          <p className="rounded-lg bg-[#07090E] p-3 font-mono text-[11px] leading-relaxed text-zinc-300">
            {GLOBAL_STYLE_PREFIX}
          </p>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-xs font-semibold text-zinc-200">Global Negative Guard</h3>
            <button
              type="button"
              onClick={() => handleCopy("global-neg", GLOBAL_NEGATIVE_PROMPT)}
              className="inline-flex items-center gap-1 text-xs text-zinc-300 hover:text-white"
            >
              {copiedId === "global-neg" ? (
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
          <p className="rounded-lg bg-[#07090E] p-3 font-mono text-[11px] leading-relaxed text-zinc-400">
            {GLOBAL_NEGATIVE_PROMPT}
          </p>
        </div>
      </div>

      {/* Character Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {CHARACTER_PROFILES.map((char) => (
          <article
            key={char.id}
            className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0D1017]"
          >
            <div className="relative h-60 w-full overflow-hidden bg-black">
              <img
                src={char.imageUrl}
                alt={`${char.nameRu} — референс внешности`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
                style={{ objectPosition: char.cropPosition }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1017] via-[#0D1017]/20 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5">
                <p className="text-xs text-zinc-300">{char.role}</p>
                <h3 className="font-display-serif text-3xl font-semibold text-white">
                  {char.nameRu}
                  <span className="ml-2 font-sans text-sm font-normal text-zinc-400">
                    {char.name}
                  </span>
                </h3>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-5 p-5">
              <div className="space-y-4">
                <p className="text-sm leading-relaxed text-zinc-300">{char.summary}</p>

                <div className="grid grid-cols-4 gap-2">
                  {char.colorPalette.map((swatch) => (
                    <div key={swatch.hex} className="space-y-1">
                      <div
                        className="h-3 w-full rounded-sm border border-white/10"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <p className="truncate text-[10px] text-zinc-300">{swatch.name}</p>
                      <p className="font-mono-num text-[10px] text-zinc-500">{swatch.hex}</p>
                    </div>
                  ))}
                </div>

                <div>
                  <p className="text-xs font-semibold text-zinc-200">Фиксированные черты</p>
                  <ul className="mt-1.5 space-y-1 text-xs text-zinc-400">
                    {char.physicalAnchors.map((item) => (
                      <li key={item}>— {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 border-t border-white/8 pt-3 text-xs text-zinc-400">
                  <p>
                    <strong className="text-zinc-200">Костюм: </strong>
                    {char.wardrobeSpec}
                  </p>
                  <p>
                    <strong className="text-zinc-200">Оружие: </strong>
                    {char.weaponSpec}
                  </p>
                  <p>
                    <strong className="text-zinc-200">Озвучка: </strong>
                    {char.voiceProfile}
                  </p>
                </div>
              </div>

              <div className="border-t border-white/8 pt-4">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-sky-300">
                    Consistency Prompt Token
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(char.id, char.consistencyToken)}
                    className="inline-flex items-center gap-1 text-xs text-sky-300 hover:text-sky-200"
                  >
                    {copiedId === char.id ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Скопировано
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Копировать токен
                      </>
                    )}
                  </button>
                </div>
                <p className="rounded-lg bg-[#07090E] p-3 font-mono text-[11px] leading-relaxed text-zinc-300">
                  {char.consistencyToken}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
