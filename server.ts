import express from "express";
import dotenv from "dotenv";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "256kb" }));

// Dedicated module-scope client for Gemini 3.8 TTS (requires v1beta).
const hasApiKey = Boolean(process.env.GEMINI_API_KEY);
const audioAi = hasApiKey
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      apiVersion: "v1beta",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    })
  : null;

interface CachedClip {
  audioBase64: string;
  mimeType: string;
  createdAt: number;
}

const ttsCache = new Map<string, CachedClip>();
const MAX_CACHE_ENTRIES = 80;

const VOICE_MAP: Record<string, { voice: string; defaultStyle: string }> = {
  kirito: {
    voice: "Charon",
    defaultStyle:
      "Young resolute male anime protagonist speaking Russian, calm determined baritone, emotional cinematic delivery",
  },
  asuna: {
    voice: "Kore",
    defaultStyle:
      "Young warm graceful female anime heroine speaking Russian, sincere expressive soprano, gentle courage",
  },
  system: {
    voice: "Fenrir",
    defaultStyle:
      "Deep calm authoritative virtual-world system announcer speaking Russian, crisp neutral dramatic pacing",
  },
  narrator: {
    voice: "Puck",
    defaultStyle:
      "Cinematic Russian trailer narrator, evocative measured pacing, restrained dramatic weight",
  },
};

function pruneCache() {
  if (ttsCache.size <= MAX_CACHE_ENTRIES) return;
  const oldestKey = ttsCache.keys().next().value;
  if (oldestKey) {
    ttsCache.delete(oldestKey);
  }
}

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    ttsAvailable: Boolean(audioAi),
  });
});

app.post("/api/tts", async (req, res) => {
  try {
    const rawText = typeof req.body?.text === "string" ? req.body.text.trim() : "";
    const rawSpeaker = typeof req.body?.speaker === "string" ? req.body.speaker.toLowerCase() : "narrator";
    const rawStyle = typeof req.body?.style === "string" ? req.body.style.trim() : "";

    if (!rawText) {
      res.status(400).json({ error: "Text is required" });
      return;
    }

    if (rawText.length > 600) {
      res.status(400).json({ error: "Text exceeds maximum length" });
      return;
    }

    if (!audioAi) {
      res.status(503).json({
        error: "Gemini API key is not configured for AI voiceover",
        fallback: "browser",
      });
      return;
    }

    const voiceProfile = VOICE_MAP[rawSpeaker] ?? VOICE_MAP.narrator;
    const style = (rawStyle || voiceProfile.defaultStyle).slice(0, 220);
    const cacheKey = `${voiceProfile.voice}::${style}::${rawText}`;

    const cached = ttsCache.get(cacheKey);
    if (cached) {
      res.json({
        audioBase64: cached.audioBase64,
        mimeType: cached.mimeType,
        voice: voiceProfile.voice,
        cached: true,
      });
      return;
    }

    const interaction = await audioAi.interactions.create({
      model: "gemini-3.8-flash-lite-tts",
      input: [
        {
          type: "text",
          text: rawText,
          annotations: [
            {
              type: "speech_metadata",
              style,
            },
          ],
        },
      ],
      response_format: { type: "audio" },
      generation_config: {
        speech_config: [
          {
            language: "ru-RU",
            voice: voiceProfile.voice,
          },
        ],
      },
      store: false,
    });

    const audio = interaction.output_audio;
    if (!audio?.data) {
      res.status(502).json({
        error: "No audio returned by TTS model",
        fallback: "browser",
      });
      return;
    }

    const clip: CachedClip = {
      audioBase64: audio.data,
      mimeType: audio.mime_type || "audio/wav",
      createdAt: Date.now(),
    };
    ttsCache.set(cacheKey, clip);
    pruneCache();

    res.json({
      audioBase64: clip.audioBase64,
      mimeType: clip.mimeType,
      voice: voiceProfile.voice,
      cached: false,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to synthesize speech";
    res.status(502).json({
      error: message,
      fallback: "browser",
    });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === "production";
  const distDir = path.resolve(__dirname, "dist");

  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Aincrad Chronicle server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
