import type { MusicMood } from "../data/filmData";

type SfxType =
  | "chime"
  | "coin"
  | "slash"
  | "impact"
  | "levelup"
  | "chest"
  | "ring"
  | "alarm"
  | "thunder";

const MOOD_SCALES: Record<
  MusicMood,
  { notes: number[]; tempoMs: number; gain: number; wave: OscillatorType; bass: number; pulse: boolean }
> = {
  wonder: {
    notes: [293.66, 369.99, 440.0, 587.33, 659.25, 587.33, 440.0, 369.99], // D major harp
    tempoMs: 650,
    gain: 0.045,
    wave: "triangle",
    bass: 146.83,
    pulse: false,
  },
  market: {
    notes: [392.0, 440.0, 493.88, 587.33, 493.88, 392.0, 329.63, 440.0], // G major playful
    tempoMs: 420,
    gain: 0.04,
    wave: "triangle",
    bass: 196.0,
    pulse: true,
  },
  hunt: {
    notes: [329.63, 392.0, 493.88, 329.63, 523.25, 493.88, 392.0, 293.66], // E minor drive
    tempoMs: 260,
    gain: 0.045,
    wave: "sawtooth",
    bass: 164.81,
    pulse: true,
  },
  boss: {
    notes: [293.66, 293.66, 349.23, 277.18, 293.66, 440.0, 311.13, 293.66], // D minor dramatic
    tempoMs: 240,
    gain: 0.055,
    wave: "sawtooth",
    bass: 73.42,
    pulse: true,
  },
  montage: {
    notes: [329.63, 440.0, 523.25, 659.25, 587.33, 659.25, 783.99, 659.25], // Heroic rising
    tempoMs: 280,
    gain: 0.048,
    wave: "triangle",
    bass: 130.81,
    pulse: true,
  },
  pastoral: {
    notes: [349.23, 440.0, 523.25, 659.25, 523.25, 440.0, 392.0, 349.23], // F major warm
    tempoMs: 780,
    gain: 0.04,
    wave: "sine",
    bass: 174.61,
    pulse: false,
  },
  proposal: {
    notes: [233.08, 293.66, 349.23, 440.0, 523.25, 440.0, 349.23, 293.66], // Bb major tender
    tempoMs: 850,
    gain: 0.046,
    wave: "sine",
    bass: 116.54,
    pulse: false,
  },
  wedding: {
    notes: [261.63, 329.63, 392.0, 523.25, 659.25, 587.33, 523.25, 392.0], // C major cathedral
    tempoMs: 680,
    gain: 0.048,
    wave: "triangle",
    bass: 130.81,
    pulse: false,
  },
  cliffhanger: {
    notes: [130.81, 138.59, 130.81, 123.47, 130.81, 155.56, 138.59, 130.81], // C minor ominous dissonance
    tempoMs: 720,
    gain: 0.055,
    wave: "sawtooth",
    bass: 65.41,
    pulse: true,
  },
};

export class FilmAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private stepTimer: number | null = null;
  private stepIndex = 0;
  private currentMood: MusicMood = "wonder";
  private isPlaying = false;
  private volume = 0.7;
  private muted = false;

  public unlock() {
    if (typeof window === "undefined") return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();

      this.musicGain.gain.value = 0.8;
      this.sfxGain.gain.value = 0.9;
      this.masterGain.gain.value = this.muted ? 0 : this.volume;

      this.musicGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.muted ? 0 : this.volume,
        this.ctx.currentTime,
        0.05
      );
    }
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.muted ? 0 : this.volume,
        this.ctx.currentTime,
        0.05
      );
    }
  }

  public setMood(mood: MusicMood) {
    if (this.currentMood === mood) return;
    this.currentMood = mood;
    this.stepIndex = 0;
    if (this.isPlaying) {
      this.restartSequencer();
    }
  }

  public startMusic(mood: MusicMood) {
    this.unlock();
    this.currentMood = mood;
    if (this.isPlaying) {
      this.restartSequencer();
      return;
    }
    this.isPlaying = true;
    this.restartSequencer();
  }

  public stopMusic() {
    this.isPlaying = false;
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
  }

  private restartSequencer() {
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
    const cfg = MOOD_SCALES[this.currentMood];
    this.playStep(cfg);
    this.stepTimer = window.setInterval(() => {
      if (!this.isPlaying) return;
      this.playStep(MOOD_SCALES[this.currentMood]);
    }, cfg.tempoMs);
  }

  private playStep(cfg: (typeof MOOD_SCALES)[MusicMood]) {
    if (!this.ctx || !this.musicGain || this.muted) return;
    const now = this.ctx.currentTime;
    const note = cfg.notes[this.stepIndex % cfg.notes.length];

    // Melody / arpeggio voice filtered warmly
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = cfg.wave;
    osc.frequency.setValueAtTime(note, now);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(
      cfg.wave === "sawtooth" ? 900 : 1800,
      now
    );

    const dur = (cfg.tempoMs / 1000) * 1.35;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(cfg.gain, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);
    osc.start(now);
    osc.stop(now + dur + 0.05);

    // Warm string/bass drone every 4 steps
    if (this.stepIndex % 4 === 0) {
      const bassOsc = this.ctx.createOscillator();
      const bassGain = this.ctx.createGain();
      const bassFilter = this.ctx.createBiquadFilter();

      bassOsc.type = this.currentMood === "cliffhanger" ? "sawtooth" : "sine";
      bassOsc.frequency.setValueAtTime(cfg.bass, now);
      bassFilter.type = "lowpass";
      bassFilter.frequency.setValueAtTime(280, now);

      const bDur = (cfg.tempoMs / 1000) * 4.1;
      bassGain.gain.setValueAtTime(0.0001, now);
      bassGain.gain.exponentialRampToValueAtTime(cfg.gain * 1.25, now + 0.12);
      bassGain.gain.exponentialRampToValueAtTime(0.0001, now + bDur);

      bassOsc.connect(bassFilter);
      bassFilter.connect(bassGain);
      bassGain.connect(this.musicGain);
      bassOsc.start(now);
      bassOsc.stop(now + bDur + 0.08);
    }

    // Subtle rhythmic pulse on combat/market scenes
    if (cfg.pulse && this.stepIndex % 2 === 0) {
      const kick = this.ctx.createOscillator();
      const kGain = this.ctx.createGain();
      kick.type = "sine";
      kick.frequency.setValueAtTime(this.currentMood === "boss" ? 115 : 95, now);
      kick.frequency.exponentialRampToValueAtTime(34, now + 0.11);
      kGain.gain.setValueAtTime(0.06, now);
      kGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
      kick.connect(kGain);
      kGain.connect(this.musicGain);
      kick.start(now);
      kick.stop(now + 0.14);
    }

    this.stepIndex += 1;
  }

  public playSfx(type: SfxType) {
    this.unlock();
    if (!this.ctx || !this.sfxGain || this.muted) return;
    const now = this.ctx.currentTime;

    switch (type) {
      case "chime": {
        this.playTone(1046.5, now, 0.28, "sine", 0.08);
        this.playTone(1318.5, now + 0.06, 0.35, "sine", 0.07);
        break;
      }
      case "coin": {
        this.playTone(1568, now, 0.12, "sine", 0.09);
        this.playTone(2093, now + 0.07, 0.24, "sine", 0.08);
        break;
      }
      case "slash": {
        this.playNoiseBurst(0.16, 1800, 0.11);
        this.playTone(920, now, 0.12, "triangle", 0.06, 220);
        break;
      }
      case "impact": {
        this.playNoiseBurst(0.24, 340, 0.16);
        this.playTone(135, now, 0.24, "sawtooth", 0.11, 38);
        break;
      }
      case "levelup": {
        const chord = [523.25, 659.25, 783.99, 1046.5];
        chord.forEach((freq, i) => {
          this.playTone(freq, now + i * 0.065, 0.45, "triangle", 0.08);
        });
        break;
      }
      case "chest": {
        const notes = [392.0, 523.25, 659.25, 783.99, 1046.5];
        notes.forEach((freq, i) => {
          this.playTone(freq, now + i * 0.08, 0.55, "sine", 0.09);
        });
        break;
      }
      case "ring": {
        this.playTone(1760, now, 0.65, "sine", 0.08);
        this.playTone(2637, now + 0.09, 0.75, "sine", 0.06);
        break;
      }
      case "alarm": {
        this.playTone(580, now, 0.18, "sawtooth", 0.08, 410);
        this.playTone(580, now + 0.24, 0.18, "sawtooth", 0.08, 410);
        break;
      }
      case "thunder": {
        this.playNoiseBurst(0.65, 220, 0.15);
        break;
      }
    }
  }

  private playTone(
    freq: number,
    startTime: number,
    duration: number,
    type: OscillatorType,
    volume: number,
    slideTo?: number
  ) {
    if (!this.ctx || !this.sfxGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, startTime + duration);
    }
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  private playNoiseBurst(duration: number, cutoffHz: number, volume: number) {
    if (!this.ctx || !this.sfxGain) return;
    const bufferSize = Math.floor(this.ctx.sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(cutoffHz, this.ctx.currentTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(volume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    noise.start();
  }

  public dispose() {
    this.stopMusic();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}
