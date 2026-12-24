import { useEffect, useRef } from "react";
import type { SceneData } from "../data/filmData";

interface CanvasSceneRendererProps {
  scene: SceneData;
  sceneOffset: number;
  isPlaying: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  tint: string;
}

const BIOMES = [
  { name: "Этаж 15 · Каньон", skyTop: "#3B151D", skyBot: "#C25D3A", mt1: "#5A2424", mt2: "#2A1215", accent: "#FB923C" },
  { name: "Этаж 28 · Ледник", skyTop: "#0D2442", skyBot: "#73B9E6", mt1: "#2A5885", mt2: "#122B4A", accent: "#38BDF8" },
  { name: "Этаж 42 · Сумеречный лес", skyTop: "#1F1436", skyBot: "#7C4D87", mt1: "#3D2459", mt2: "#1B112B", accent: "#C084FC" },
  { name: "Этаж 58 · Руины", skyTop: "#0E2B2E", skyBot: "#489993", mt1: "#1D5658", mt2: "#0B2427", accent: "#2DD4BF" },
  { name: "Этаж 74 · Вулкан", skyTop: "#1A0D0E", skyBot: "#B43718", mt1: "#4B140C", mt2: "#1C0807", accent: "#F97316" },
  { name: "Этаж 89 · Облачный мост", skyTop: "#1B3B6B", skyBot: "#A2C9F2", mt1: "#3B6291", mt2: "#1D3252", accent: "#93C5FD" },
  { name: "Этаж 100 · Золотой рассвет", skyTop: "#2B213A", skyBot: "#F4BD63", mt1: "#8C5B32", mt2: "#33221D", accent: "#FBBF24" },
];

export function CanvasSceneRenderer({
  scene,
  sceneOffset,
  isPlaying,
}: CanvasSceneRendererProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<Record<string, HTMLImageElement>>({});
  const stateRef = useRef({ scene, sceneOffset, isPlaying });
  const particlesRef = useRef<Particle[]>([]);
  const animClockRef = useRef(0);

  stateRef.current = { scene, sceneOffset, isPlaying };

  // Preload all unique scene keyframes once for zero-flicker transitions.
  useEffect(() => {
    const urls = [
      "/src/assets/images/scene1_aincrad_plaza_1798129434433.jpg",
      "/src/assets/images/scene4_dungeon_boss_1798129435794.jpg",
      "/src/assets/images/scene6_floor22_lakehouse_1798129434875.jpg",
      "/src/assets/images/scene7_sunset_proposal_1798129436407.jpg",
      "/src/assets/images/scene8_wedding_ceremony_1798129438144.jpg",
      "/src/assets/images/scene9_floor101_reveal_1798129438024.jpg",
    ];
    for (const url of urls) {
      if (!imagesRef.current[url]) {
        const img = new Image();
        img.src = url;
        imagesRef.current[url] = img;
      }
    }
  }, []);

  // Re-seed atmospheric particles when switching scenes.
  useEffect(() => {
    const count = scene.id === 8 ? 55 : scene.id === 4 || scene.id === 9 ? 46 : 38;
    const list: Particle[] = [];
    for (let i = 0; i < count; i++) {
      let tint = "rgba(255,244,214,0.8)";
      let vy = -0.015 - Math.random() * 0.03;
      let vx = (Math.random() - 0.5) * 0.03;
      if (scene.id === 4) {
        tint = Math.random() > 0.3 ? "rgba(251,146,60,0.9)" : "rgba(56,189,248,0.9)";
        vy = -0.06 - Math.random() * 0.09;
      } else if (scene.id === 8) {
        tint = Math.random() > 0.4 ? "rgba(255,220,230,0.9)" : "rgba(255,250,240,0.9)";
        vy = 0.04 + Math.random() * 0.05;
        vx = -0.025 + Math.random() * 0.05;
      } else if (scene.id === 9) {
        tint = Math.random() > 0.2 ? "rgba(239,68,68,0.9)" : "rgba(255,140,120,0.8)";
        vy = -0.04 - Math.random() * 0.08;
        vx = 0.03 + Math.random() * 0.05;
      } else if (scene.id === 6 || scene.id === 3) {
        tint = scene.id === 3 ? "rgba(110,231,183,0.75)" : "rgba(254,240,138,0.8)";
        vy = -0.01 + Math.random() * 0.02;
        vx = 0.02 + Math.random() * 0.03;
      } else if (scene.id === 7) {
        tint = "rgba(253,186,116,0.85)";
        vy = -0.018 - Math.random() * 0.025;
      } else if (scene.id === 2) {
        tint = "rgba(250,204,21,0.8)";
        vy = -0.02 - Math.random() * 0.03;
      }
      list.push({
        x: Math.random(),
        y: Math.random(),
        vx,
        vy,
        size: 1.5 + Math.random() * 3.8,
        alpha: 0.35 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        tint,
      });
    }
    particlesRef.current = list;
  }, [scene.id]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let lastTs = performance.now();

    const drawCoverImage = (
      img: HTMLImageElement,
      w: number,
      h: number,
      zoom: number,
      panX: number,
      panY: number,
      shakeX = 0,
      shakeY = 0
    ) => {
      if (!img.complete || img.naturalWidth === 0) {
        const fallback = ctx.createLinearGradient(0, 0, w, h);
        fallback.addColorStop(0, "#101622");
        fallback.addColorStop(1, "#090B10");
        ctx.fillStyle = fallback;
        ctx.fillRect(0, 0, w, h);
        return;
      }
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const boxAspect = w / h;
      let drawW = w;
      let drawH = h;
      if (imgAspect > boxAspect) {
        drawH = h * zoom;
        drawW = drawH * imgAspect;
      } else {
        drawW = w * zoom;
        drawH = drawW / imgAspect;
      }
      const offsetX = (w - drawW) * (0.5 + panX) + shakeX;
      const offsetY = (h - drawH) * (0.5 + panY) + shakeY;
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    };

    const drawSwordSlash = (
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      cx: number,
      cy: number,
      color: string,
      alpha: number,
      width: number
    ) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.strokeStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 22;
      ctx.lineWidth = width;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(cx, cy, x2, y2);
      ctx.stroke();

      ctx.strokeStyle = "#FFFFFF";
      ctx.shadowBlur = 6;
      ctx.lineWidth = Math.max(1.5, width * 0.35);
      ctx.stroke();
      ctx.restore();
    };

    const drawMarketScene = (w: number, h: number, offset: number, t: number) => {
      // Warm sunlit Aincrad sky
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.72);
      sky.addColorStop(0, "#1D4E89");
      sky.addColorStop(0.55, "#74B0D8");
      sky.addColorStop(1, "#F3D39C");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Distant floating citadel spires
      const drift = (offset * 4) % 120;
      ctx.fillStyle = "rgba(232, 224, 204, 0.45)";
      for (let i = 0; i < 6; i++) {
        const bx = i * 240 - drift * 0.25 + 60;
        const bh = 150 + (i % 3) * 55;
        ctx.fillRect(bx, h * 0.56 - bh, 52, bh);
        ctx.beginPath();
        ctx.moveTo(bx - 6, h * 0.56 - bh);
        ctx.lineTo(bx + 26, h * 0.56 - bh - 55);
        ctx.lineTo(bx + 58, h * 0.56 - bh);
        ctx.closePath();
        ctx.fill();
      }

      // Warm plaza stone ground with perspective lines
      const ground = ctx.createLinearGradient(0, h * 0.62, 0, h);
      ground.addColorStop(0, "#BFA682");
      ground.addColorStop(0.45, "#7B6855");
      ground.addColorStop(1, "#2A2421");
      ctx.fillStyle = ground;
      ctx.fillRect(0, h * 0.62, w, h * 0.38);

      ctx.strokeStyle = "rgba(255, 240, 210, 0.14)";
      ctx.lineWidth = 1.5;
      for (let i = -8; i <= 8; i++) {
        ctx.beginPath();
        ctx.moveTo(w * 0.5 + i * 28, h * 0.62);
        ctx.lineTo(w * 0.5 + i * 165, h);
        ctx.stroke();
      }

      // Side medieval half-timbered guild stalls scrolling smoothly
      const camX = Math.sin(offset * 0.12) * 35;
      const drawStall = (x: number, y: number, sw: number, sh: number, stripeColor: string) => {
        // Timber body
        ctx.fillStyle = "#3E2C23";
        ctx.fillRect(x, y, sw, sh);
        ctx.fillStyle = "#221814";
        ctx.fillRect(x + sw * 0.1, y + sh * 0.25, sw * 0.8, sh * 0.45);
        // Striped canvas awning
        const stripes = 6;
        const stripeW = (sw + 24) / stripes;
        for (let s = 0; s < stripes; s++) {
          ctx.fillStyle = s % 2 === 0 ? stripeColor : "#F4ECE1";
          ctx.beginPath();
          ctx.moveTo(x - 12 + s * stripeW, y - 10);
          ctx.lineTo(x - 12 + (s + 1) * stripeW, y - 10);
          ctx.lineTo(x - 18 + (s + 1) * stripeW, y + 26);
          ctx.lineTo(x - 18 + s * stripeW, y + 26);
          ctx.closePath();
          ctx.fill();
        }
        // Counter ledge & potions
        ctx.fillStyle = "#7D5635";
        ctx.fillRect(x - 6, y + sh * 0.62, sw + 12, 16);
        const potionColors = ["#EF4444", "#38BDF8", "#34D399"];
        for (let p = 0; p < 3; p++) {
          ctx.fillStyle = potionColors[p];
          ctx.beginPath();
          ctx.arc(x + 28 + p * 28, y + sh * 0.58, 7, 0, Math.PI * 2);
          ctx.fill();
        }
        // Hanging warm lantern
        const sway = Math.sin(t * 2 + x * 0.02) * 3;
        ctx.fillStyle = "#F59E0B";
        ctx.shadowColor = "#F59E0B";
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.arc(x + sw * 0.5 + sway, y + 36, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      };

      drawStall(w * 0.04 + camX * 0.6, h * 0.36, w * 0.22, h * 0.36, "#9B2C2C");
      drawStall(w * 0.31 + camX * 0.5, h * 0.42, w * 0.16, h * 0.26, "#D97706");
      drawStall(w * 0.72 + camX * 0.6, h * 0.36, w * 0.22, h * 0.36, "#1E40AF");

      // Distant walking player silhouettes
      for (let i = 0; i < 8; i++) {
        const px = ((i * 190 + offset * (14 + (i % 3) * 6)) % (w + 120)) - 60;
        const py = h * 0.64 + (i % 2) * 20;
        const bob = Math.abs(Math.sin(t * 3 + i)) * 3;
        ctx.fillStyle = "rgba(22, 24, 34, 0.58)";
        ctx.beginPath();
        ctx.arc(px, py - 38 - bob, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(px - 8, py - 30 - bob, 16, 30);
      }

      // Kirito & Asuna hero silhouettes in foreground conversing by the stall
      const heroBaseY = h * 0.88;
      // Kirito silhouette
      ctx.save();
      ctx.translate(w * 0.29 + camX * 0.25, heroBaseY);
      ctx.fillStyle = "#11151E";
      ctx.beginPath();
      ctx.moveTo(-26, 0);
      ctx.lineTo(-18, -125);
      ctx.lineTo(18, -125);
      ctx.lineTo(28, 0);
      ctx.closePath();
      ctx.fill();
      // Black hair & head
      ctx.fillStyle = "#141822";
      ctx.beginPath();
      ctx.arc(0, -148, 22, 0, Math.PI * 2);
      ctx.fill();
      // Coat silver rim highlight
      ctx.strokeStyle = "rgba(180,210,255,0.45)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(18, -125);
      ctx.lineTo(26, -2);
      ctx.stroke();
      ctx.restore();

      // Asuna silhouette
      ctx.save();
      ctx.translate(w * 0.4 + camX * 0.25, heroBaseY + 6);
      // Long flowing chestnut hair
      const hairWave = Math.sin(t * 2.2) * 6;
      ctx.fillStyle = "#6E3B25";
      ctx.beginPath();
      ctx.moveTo(-18, -155);
      ctx.quadraticCurveTo(32 + hairWave, -95, 18 + hairWave, -26);
      ctx.lineTo(-10, -32);
      ctx.closePath();
      ctx.fill();
      // White & crimson tunic
      ctx.fillStyle = "#E8E1D9";
      ctx.beginPath();
      ctx.moveTo(-22, -6);
      ctx.lineTo(-15, -122);
      ctx.lineTo(15, -122);
      ctx.lineTo(23, -6);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#9F1D2B";
      ctx.fillRect(-13, -108, 26, 26);
      ctx.fillRect(-18, -64, 36, 16);
      ctx.fillStyle = "#8C5234";
      ctx.beginPath();
      ctx.arc(0, -142, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Diagonal warm sunlight shaft
      const ray = ctx.createLinearGradient(w * 0.15, 0, w * 0.65, h);
      ray.addColorStop(0, "rgba(255, 224, 150, 0.24)");
      ray.addColorStop(1, "rgba(255, 224, 150, 0)");
      ctx.fillStyle = ray;
      ctx.beginPath();
      ctx.moveTo(w * 0.08, 0);
      ctx.lineTo(w * 0.34, 0);
      ctx.lineTo(w * 0.72, h);
      ctx.lineTo(w * 0.42, h);
      ctx.closePath();
      ctx.fill();
    };

    const drawForestScene = (w: number, h: number, offset: number, t: number) => {
      // Emerald forest sky
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#0A221C");
      bg.addColorStop(0.55, "#1A4D3E");
      bg.addColorStop(1, "#0B1916");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // God rays piercing canopy
      for (let i = 0; i < 4; i++) {
        const rx = w * (0.12 + i * 0.24) + Math.sin(t * 0.5 + i) * 18;
        const grad = ctx.createLinearGradient(rx, 0, rx + 120, h);
        grad.addColorStop(0, "rgba(110, 231, 183, 0.22)");
        grad.addColorStop(1, "rgba(110, 231, 183, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(rx, 0);
        ctx.lineTo(rx + 90, 0);
        ctx.lineTo(rx + 260, h);
        ctx.lineTo(rx + 120, h);
        ctx.closePath();
        ctx.fill();
      }

      // Parallax forest trunks (far + mid)
      const speed = offset * 115;
      ctx.fillStyle = "#0F2F27";
      for (let i = 0; i < 12; i++) {
        const tx = ((i * 150 - speed * 0.4) % (w + 180) + w + 180) % (w + 180) - 90;
        ctx.fillRect(tx, 0, 26 + (i % 3) * 8, h);
      }

      ctx.fillStyle = "#0A1E19";
      for (let i = 0; i < 7; i++) {
        const tx = ((i * 260 - speed * 0.9) % (w + 260) + w + 260) % (w + 260) - 130;
        ctx.fillRect(tx, 0, 44 + (i % 2) * 16, h);
      }

      // Mossy forest floor
      const floor = ctx.createLinearGradient(0, h * 0.72, 0, h);
      floor.addColorStop(0, "#14382E");
      floor.addColorStop(1, "#07110E");
      ctx.fillStyle = floor;
      ctx.fillRect(0, h * 0.72, w, h * 0.28);

      // Wave monster progression inside Scene 3 (Wolves -> Goblins -> Giant Spider)
      const phase = offset < 20 ? 0 : offset < 40 ? 1 : 2;
      const monsterX = w * 0.68 + Math.sin(t * 3.8) * 35;
      const monsterY = h * 0.64 + Math.cos(t * 5) * 12;

      ctx.save();
      ctx.fillStyle = "#0D1017";
      if (phase === 0) {
        // Leaping shadow wolves
        for (let k = 0; k < 2; k++) {
          const wx = monsterX + k * 72 - 30;
          const wy = monsterY - Math.abs(Math.sin(t * 4.5 + k)) * 45;
          ctx.beginPath();
          ctx.ellipse(wx, wy, 48, 22, -0.15, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(wx - 42, wy - 8);
          ctx.lineTo(wx - 66, wy - 24);
          ctx.lineTo(wx - 34, wy - 22);
          ctx.fill();
          // Glowing red eyes
          ctx.fillStyle = "#EF4444";
          ctx.beginPath();
          ctx.arc(wx - 48, wy - 10, 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#0D1017";
        }
      } else if (phase === 1) {
        // Goblin raiders
        for (let k = 0; k < 2; k++) {
          const gx = monsterX + k * 82 - 40;
          const gy = h * 0.76 - Math.abs(Math.sin(t * 6 + k)) * 18;
          ctx.fillStyle = "#1D3B2A";
          ctx.beginPath();
          ctx.arc(gx, gy - 68, 20, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillRect(gx - 22, gy - 48, 44, 52);
          ctx.fillStyle = "#FACC15";
          ctx.beginPath();
          ctx.arc(gx - 8, gy - 70, 3.5, 0, Math.PI * 2);
          ctx.arc(gx + 5, gy - 70, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Giant hanging spider boss of forest
        const sy = h * 0.48 + Math.sin(t * 2.5) * 18;
        ctx.strokeStyle = "#141923";
        ctx.lineWidth = 7;
        for (let leg = 0; leg < 4; leg++) {
          const spread = (leg - 1.5) * 32;
          ctx.beginPath();
          ctx.moveTo(monsterX, sy);
          ctx.quadraticCurveTo(monsterX - 75, sy - 50 + spread, monsterX - 115, sy + 65 + spread * 0.5);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(monsterX, sy);
          ctx.quadraticCurveTo(monsterX + 75, sy - 50 + spread, monsterX + 115, sy + 65 + spread * 0.5);
          ctx.stroke();
        }
        ctx.fillStyle = "#0F121A";
        ctx.beginPath();
        ctx.ellipse(monsterX, sy, 68, 48, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#F43F5E";
        for (let e = -1; e <= 1; e++) {
          ctx.beginPath();
          ctx.arc(monsterX - 24 + e * 14, sy + 6, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      // Dynamic twin heroes lunging left-center
      const dashX = w * 0.34 + Math.sin(t * 3.1) * 42;
      const dashY = h * 0.72 - Math.abs(Math.sin(t * 4)) * 24;
      // Kirito silhouette
      ctx.save();
      ctx.translate(dashX, dashY);
      ctx.rotate(0.24);
      ctx.fillStyle = "#0D1119";
      ctx.fillRect(-14, -75, 28, 75);
      ctx.beginPath();
      ctx.arc(0, -90, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Asuna silhouette
      ctx.save();
      ctx.translate(dashX - 72, dashY - 26);
      ctx.rotate(0.32);
      ctx.fillStyle = "#E8E1D9";
      ctx.fillRect(-11, -68, 22, 68);
      ctx.fillStyle = "#9F1D2B";
      ctx.fillRect(-11, -55, 22, 18);
      ctx.fillStyle = "#8B4D31";
      ctx.beginPath();
      ctx.arc(0, -82, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Periodic animated anime sword slashes
      const slashCycle = (t * 1.45) % 1;
      if (slashCycle < 0.45) {
        const a = Math.sin((slashCycle / 0.45) * Math.PI);
        drawSwordSlash(
          w * 0.25,
          h * 0.28,
          w * 0.82,
          h * 0.76,
          w * 0.56,
          h * 0.34,
          "#38BDF8",
          a,
          12 * a
        );
      }
      const roseCycle = (t * 1.45 + 0.5) % 1;
      if (roseCycle < 0.42) {
        const a = Math.sin((roseCycle / 0.42) * Math.PI);
        drawSwordSlash(
          w * 0.18,
          h * 0.66,
          w * 0.86,
          h * 0.34,
          w * 0.5,
          h * 0.62,
          "#FB7185",
          a,
          9 * a
        );
      }
    };

    const drawMontageScene = (w: number, h: number, offset: number, t: number) => {
      const biomeDur = 90 / BIOMES.length;
      const idx = Math.min(BIOMES.length - 1, Math.floor(offset / biomeDur));
      const localProgress = (offset % biomeDur) / biomeDur;
      const biome = BIOMES[idx];

      // Sky gradient
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, biome.skyTop);
      sky.addColorStop(1, biome.skyBot);
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Sun / horizon glow orb
      const sunY = h * (0.58 - localProgress * 0.08);
      const sunGrad = ctx.createRadialGradient(w * 0.52, sunY, 12, w * 0.52, sunY, w * 0.38);
      sunGrad.addColorStop(0, "rgba(255, 250, 230, 0.75)");
      sunGrad.addColorStop(0.35, biome.accent + "55");
      sunGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, w, h);

      // Sweeping mountain ridge layers
      const shift = offset * 55;
      const drawRidge = (baseY: number, amp: number, color: string, rate: number) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let x = 0; x <= w + 60; x += 60) {
          const y = baseY - Math.abs(Math.sin((x + shift * rate) * 0.006)) * amp;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fill();
      };
      drawRidge(h * 0.72, 165, biome.mt1, 0.45);
      drawRidge(h * 0.85, 110, biome.mt2, 1.0);

      // Kinetic speed lines radiating outward during ascension
      ctx.save();
      ctx.strokeStyle = "rgba(255,255,255,0.22)";
      ctx.lineWidth = 2;
      for (let i = 0; i < 18; i++) {
        const ang = (i / 18) * Math.PI * 2 + t * 0.15;
        const r1 = 180 + ((t * 420 + i * 90) % 260);
        const r2 = r1 + 95;
        ctx.beginPath();
        ctx.moveTo(w * 0.5 + Math.cos(ang) * r1, h * 0.5 + Math.sin(ang) * r1);
        ctx.lineTo(w * 0.5 + Math.cos(ang) * r2, h * 0.5 + Math.sin(ang) * r2);
        ctx.stroke();
      }
      ctx.restore();

      // Expanding golden level-up halo rings
      const ringProg = (t * 0.9) % 1;
      ctx.save();
      ctx.strokeStyle = biome.accent;
      ctx.globalAlpha = 1 - ringProg;
      ctx.lineWidth = 5 * (1 - ringProg);
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.58, 70 + ringProg * 320, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Twin advancing silhouettes in heroic posture
      ctx.save();
      ctx.translate(w * 0.46, h * 0.82);
      ctx.fillStyle = "#0A0C12";
      ctx.fillRect(-16, -98, 32, 98);
      ctx.beginPath();
      ctx.arc(0, -116, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(w * 0.54, h * 0.83);
      ctx.fillStyle = "#F4EEE6";
      ctx.fillRect(-14, -92, 28, 92);
      ctx.fillStyle = "#9F1D2B";
      ctx.fillRect(-14, -76, 28, 22);
      ctx.fillStyle = "#8C5234";
      ctx.beginPath();
      ctx.arc(0, -110, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Diagonal blade flash wipe at biome boundary
      if (localProgress < 0.08 && idx > 0) {
        const flash = 1 - localProgress / 0.08;
        drawSwordSlash(0, h * 0.95, w, h * 0.05, w * 0.48, h * 0.5, biome.accent, flash, 28 * flash);
        ctx.fillStyle = `rgba(255,255,255,${flash * 0.42})`;
        ctx.fillRect(0, 0, w, h);
      }
    };

    const drawParticles = (w: number, h: number, dt: number) => {
      for (const p of particlesRef.current) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.y < -0.05) p.y = 1.05;
        if (p.y > 1.05) p.y = -0.05;
        if (p.x < -0.05) p.x = 1.05;
        if (p.x > 1.05) p.x = -0.05;
        const pulse = 0.72 + Math.sin(animClockRef.current * 2.4 + p.phase) * 0.28;
        ctx.save();
        ctx.globalAlpha = p.alpha * pulse;
        ctx.fillStyle = p.tint;
        ctx.shadowColor = p.tint;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const drawLightning = (w: number, h: number, t: number) => {
      const cycle = t % 4.5;
      if (cycle > 0.22) return;
      const alpha = 1 - cycle / 0.22;
      ctx.save();
      ctx.strokeStyle = `rgba(255, 110, 120, ${alpha})`;
      ctx.shadowColor = "#EF4444";
      ctx.shadowBlur = 24;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      let lx = w * 0.22;
      let ly = 0;
      ctx.moveTo(lx, ly);
      for (let i = 0; i < 6; i++) {
        lx += (i % 2 === 0 ? 1 : -1) * 28;
        ly += h * 0.1;
        ctx.lineTo(lx, ly);
      }
      ctx.stroke();

      ctx.fillStyle = `rgba(239,68,68,${alpha * 0.18})`;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    };

    const renderFrame = (ts: number) => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      const { scene: active, sceneOffset: offset, isPlaying: playing } = stateRef.current;

      if (playing) {
        animClockRef.current += dt;
      } else {
        // Gentle subtle idle ambient breath so paused stills feel alive without jumping time
        animClockRef.current += dt * 0.15;
      }
      const t = animClockRef.current;

      const w = canvas.width;
      const h = canvas.height;
      const norm = Math.max(0, Math.min(1, offset / active.duration));

      ctx.clearRect(0, 0, w, h);

      if (active.renderMode === "canvas_market") {
        drawMarketScene(w, h, offset, t);
      } else if (active.renderMode === "canvas_forest") {
        drawForestScene(w, h, offset, t);
      } else if (active.renderMode === "canvas_montage") {
        drawMontageScene(w, h, offset, t);
      } else if (active.imageUrl) {
        const img = imagesRef.current[active.imageUrl];
        let zoom = 1.05;
        let panX = 0;
        let panY = 0;
        let shakeX = 0;
        let shakeY = 0;

        if (active.id === 1) {
          // Scene 1: Aerial glide settling gently toward Kirito & Asuna
          zoom = 1.18 - norm * 0.13;
          panX = -0.06 + norm * 0.08;
          panY = -0.05 + norm * 0.06;
        } else if (active.id === 4) {
          // Scene 4: Intense boss combat orbit + micro shake during clash
          zoom = 1.08 + Math.sin(norm * Math.PI) * 0.1;
          panX = Math.sin(offset * 0.35) * 0.035;
          panY = Math.cos(offset * 0.25) * 0.02;
          if (offset >= 36 && offset <= 58 && playing) {
            shakeX = Math.sin(t * 52) * 5;
            shakeY = Math.cos(t * 46) * 4;
          }
        } else if (active.id === 6) {
          // Scene 6: Serene lateral drift revealing cabin & lake
          zoom = 1.09 + norm * 0.06;
          panX = -0.05 + norm * 0.09;
          panY = 0.01 - norm * 0.02;
        } else if (active.id === 7) {
          // Scene 7: Tender slow push-in on ring & emotional gaze
          zoom = 1.02 + norm * 0.14;
          panX = norm * 0.03;
          panY = -norm * 0.02;
        } else if (active.id === 8) {
          // Scene 8: Symmetrical cathedral rise
          zoom = 1.14 - norm * 0.09;
          panX = 0;
          panY = 0.03 - norm * 0.05;
        } else if (active.id === 9) {
          // Scene 9: Pull back to giant eclipse tower, then zoom up toward eyes
          zoom = offset < 28 ? 1.16 - (offset / 28) * 0.11 : 1.05 + ((offset - 28) / 20) * 0.18;
          panY = offset < 28 ? 0.03 : -0.06 * Math.min(1, (offset - 28) / 14);
        }

        drawCoverImage(img, w, h, zoom, panX, panY, shakeX, shakeY);

        // Scene-specific living VFX overlays on top of keyframes
        if (active.id === 4) {
          // Periodic clash arcs & sparks
          const slashCycle = (t * 0.9) % 1;
          if (slashCycle < 0.35 && offset < 58) {
            const a = Math.sin((slashCycle / 0.35) * Math.PI);
            drawSwordSlash(w * 0.22, h * 0.38, w * 0.66, h * 0.62, w * 0.44, h * 0.45, "#FB7185", a * 0.8, 7);
          }
          // Golden chest glow after defeat (offset >= 58)
          if (offset >= 58) {
            const chestGlow = ctx.createRadialGradient(w * 0.5, h * 0.62, 10, w * 0.5, h * 0.62, w * 0.42);
            chestGlow.addColorStop(0, "rgba(251, 191, 36, 0.38)");
            chestGlow.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = chestGlow;
            ctx.fillRect(0, 0, w, h);
          }
        } else if (active.id === 9) {
          drawLightning(w, h, t);
          // Flashing subtle crimson vignette
          const pulse = 0.16 + Math.sin(t * 4.2) * 0.11;
          const warn = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.2, w * 0.5, h * 0.5, w * 0.7);
          warn.addColorStop(0, "rgba(0,0,0,0)");
          warn.addColorStop(1, `rgba(220,38,38,${pulse})`);
          ctx.fillStyle = warn;
          ctx.fillRect(0, 0, w, h);
        }
      }

      // Subtle atmospheric particles across every scene
      drawParticles(w, h, playing ? dt : dt * 0.15);

      // Gentle cinematic vignette
      const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.3, w * 0.5, h * 0.5, w * 0.72);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, "rgba(0,0,0,0.42)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);

      // Smooth fade-in on scene opening (0.6s) and final cut to black in Scene 9 (offset >= 42)
      if (offset < 0.7) {
        const fade = 1 - offset / 0.7;
        ctx.fillStyle = `rgba(5, 6, 9, ${Math.max(0, fade)})`;
        ctx.fillRect(0, 0, w, h);
      }
      if (active.id === 9 && offset >= 41) {
        const endFade = Math.min(1, (offset - 41) / 2.2);
        ctx.fillStyle = `rgba(0, 0, 0, ${endFade})`;
        ctx.fillRect(0, 0, w, h);
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={1280}
      height={720}
      className="h-full w-full object-cover"
      aria-label={scene.imageAlt}
    />
  );
}
