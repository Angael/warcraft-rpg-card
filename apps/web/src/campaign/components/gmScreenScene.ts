/**
 * Why: the canvas behind the GM's screen (GmScreen): a few embers of the XP award drifting up, and a burst of sparks
 * where a creature is added, hidden or shown. It is furniture, not a show: few particles, half the frame rate, and
 * nothing drawn while the screen is folded or the tab is hidden.
 * Use in: GmScreen only. Keep out: React, and the sparks' look (emberParts).
 */
import { TAU, glowSprite, rand, readPalette } from "./emberParts";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  size: number;
  tone: number;
  phase: number;
  /** A spark of a burst: slows down and is not replaced when it dies. */
  spark: boolean;
}

export interface GmScreenScene {
  /** Sparks along a box of the page (a row). */
  burst: (box: DOMRect) => void;
  stop: () => void;
}

const FRAME_MS = 1000 / 32;

export function startGmScreenScene(canvas: HTMLCanvasElement): GmScreenScene {
  const ctx = canvas.getContext("2d");
  const sprites = readPalette(canvas.parentElement ?? document.body).map(
    glowSprite,
  );
  let particles: Particle[] = [];
  let width = 0;
  let height = 0;
  let frame = 0;
  let last = 0;

  const ember = (anywhere: boolean): Particle => ({
    x: rand(0, width),
    y: anywhere ? rand(0, height) : height + rand(0, 20),
    vx: rand(-5, 5),
    vy: -rand(12, 34),
    age: anywhere ? rand(0, 5) : 0,
    life: rand(8, 15),
    size: rand(4, 11),
    tone: Math.floor(rand(1, 4)),
    phase: rand(0, TAU),
    spark: false,
  });

  const fit = () => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    const wanted = Math.round(Math.min(26, (width * height) / 22_000));
    const embers = particles.filter((p) => !p.spark).slice(0, wanted);
    particles = [
      ...particles.filter((p) => p.spark),
      ...embers,
      ...Array.from({ length: wanted - embers.length }, () => ember(true)),
    ];
  };

  const draw = (now: number) => {
    frame = requestAnimationFrame(draw);
    const passed = now - last;
    if (!ctx || passed < FRAME_MS) return;
    last = now;
    const dt = Math.min(0.1, passed / 1000);
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = "lighter";
    particles = particles.flatMap((p) => {
      p.age += dt;
      if (p.age > p.life || p.y < -20) return p.spark ? [] : [ember(false)];
      if (p.spark) {
        p.vx *= 1 - 2.2 * dt;
        p.vy = p.vy * (1 - 2.2 * dt) - 16 * dt;
      }
      p.x += (p.vx + (p.spark ? 0 : Math.sin(p.age + p.phase) * 7)) * dt;
      p.y += p.vy * dt;
      const way = p.age / p.life;
      const sprite = sprites[p.tone];
      ctx.globalAlpha = p.spark
        ? (1 - way) ** 1.5
        : Math.sin(Math.min(1, way) * Math.PI) *
          (0.45 + 0.2 * Math.sin(p.age * 3 + p.phase));
      if (sprite)
        ctx.drawImage(
          sprite,
          p.x - p.size / 2,
          p.y - p.size / 2,
          p.size,
          p.size,
        );
      return [p];
    });
  };

  const onVisibility = () => {
    cancelAnimationFrame(frame);
    if (!document.hidden) frame = requestAnimationFrame(draw);
  };
  const observer = new ResizeObserver(fit);
  observer.observe(canvas);
  document.addEventListener("visibilitychange", onVisibility);
  fit();
  onVisibility();

  return {
    burst: (box) => {
      const own = canvas.getBoundingClientRect();
      for (let i = 0; i < 44; i++) {
        const top = i % 2 === 0;
        particles.push({
          x: rand(box.left, box.right) - own.left,
          y: (top ? box.top : box.bottom) - own.top,
          vx: rand(-60, 60),
          vy: top ? -rand(20, 110) : rand(10, 60),
          age: 0,
          life: rand(0.5, 1.3),
          size: rand(5, 13),
          tone: Math.floor(rand(0, 3)),
          phase: 0,
          spark: true,
        });
      }
    },
    stop: () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    },
  };
}
