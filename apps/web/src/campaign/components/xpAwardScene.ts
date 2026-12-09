/**
 * Why: the canvas half of the XP award moment (XpAward). Embers rise from the dark, sparks of the award spiral
 * into a rune ring around the level number and fill it; every level reached bursts it (shockwave, rays, sparks),
 * then the ring idles until the player takes the XP and it flares out.
 * The ring's place comes from an element of the page (`ring()`), so text and button stay real DOM; the scene only
 * reports back through callbacks (shown XP, a new level, settled).
 * Use in: XpAward only. Keep out: XP maths (domain/character/pendingXp) and React.
 */
import type { XpGain } from "@/domain/character/pendingXp";

type Rgb = readonly [number, number, number];

export interface XpSceneOptions {
  gain: XpGain;
  /** The box the ring is drawn around (the level number's frame). */
  ring: () => DOMRect | null;
  /** Without motion: the ring at its end, no particles, settled at once. */
  reduced: boolean;
  /** XP counted so far, for the counter. */
  onProgress: (shown: number) => void;
  /** The level the ring just reached. */
  onLevel: (level: number) => void;
  /** Counting is over: the button can come. */
  onSettled: () => void;
}

export interface XpScene {
  /** The player took it: the ring flares and everything rises away; `done` after it. */
  release: (done: () => void) => void;
  stop: () => void;
}

/** The accent ramp, light to deep, as the tokens give it now (theme-aware). */
const readPalette = (host: HTMLElement): Rgb[] => {
  const probe = document.createElement("span");
  host.append(probe);
  const pixel = document.createElement("canvas").getContext("2d", {
    willReadFrequently: true,
  });
  const colours = ["--accent-1", "--accent-3", "--accent-5", "--accent-7"].map(
    (name, index): Rgb => {
      probe.style.color = `var(${name})`;
      const css = getComputedStyle(probe).color;
      if (!pixel) return FALLBACK[index] as Rgb;
      pixel.clearRect(0, 0, 1, 1);
      pixel.fillStyle = css;
      pixel.fillRect(0, 0, 1, 1);
      const [r = 0, g = 0, b = 0] = pixel.getImageData(0, 0, 1, 1).data;
      return [r, g, b];
    },
  );
  probe.remove();
  return colours;
};
const FALLBACK: Rgb[] = [
  [255, 236, 210],
  [255, 190, 120],
  [245, 140, 50],
  [200, 95, 20],
];

const rgba = ([r, g, b]: Rgb, a: number) => `rgba(${r},${g},${b},${a})`;

/** A soft round glow of one colour, drawn scaled for every particle (cheaper than shadows). */
const glowSprite = (colour: Rgb) => {
  const size = 64;
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = size;
  const ctx = sprite.getContext("2d");
  if (!ctx) return sprite;
  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  gradient.addColorStop(0, rgba([255, 255, 255], 1));
  gradient.addColorStop(0.18, rgba(colour, 0.95));
  gradient.addColorStop(0.45, rgba(colour, 0.28));
  gradient.addColorStop(1, rgba(colour, 0));
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return sprite;
};

const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const rand = (min: number, max: number) => min + Math.random() * (max - min);
const TAU = Math.PI * 2;
const TOP = -Math.PI / 2;

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  size: number;
  tone: number;
  phase: number;
}
interface Mote {
  start: number;
  flight: number;
  angle: number;
  turn: number;
  from: number;
  size: number;
  arrived: boolean;
}
interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  size: number;
  tone: number;
}
interface Wave {
  born: number;
  strength: number;
}

/** Fraction of the ring filled and the level shown, at a point of the whole way (0..1). */
const ringAt = (gain: XpGain, way: number) => {
  const startFrac = gain.fromNeeded ? gain.fromXP / gain.fromNeeded : 1;
  const endFrac = gain.toNeeded ? gain.toXP / gain.toNeeded : 1;
  const levels = gain.toLevel - gain.fromLevel;
  // In "laps": each level reached is one full ring.
  const total =
    levels > 0 ? 1 - startFrac + (levels - 1) + endFrac : endFrac - startFrac;
  const at = startFrac + total * way;
  if (levels === 0) return { frac: at, level: gain.fromLevel };
  const lap = Math.min(levels, Math.floor(at + 1e-9));
  return { frac: way >= 1 ? endFrac : at - lap, level: gain.fromLevel + lap };
};

export function startXpScene(
  canvas: HTMLCanvasElement,
  options: XpSceneOptions,
): XpScene {
  const ctx = canvas.getContext("2d");
  const { gain, reduced } = options;
  const palette = readPalette(canvas.parentElement ?? document.body);
  const sprites = palette.map(glowSprite);
  const [pale, light, mid, deep] = palette as [Rgb, Rgb, Rgb, Rgb];
  const levels = gain.toLevel - gain.fromLevel;

  let dpr = 1;
  let width = 0;
  let height = 0;
  const fit = () => {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  };
  fit();
  window.addEventListener("resize", fit);

  // Timeline (ms from the start).
  const GATHER_FROM = 450;
  const FILL_FROM = 1000;
  const FILL_FOR = Math.min(4200, 1500 + 750 * Math.max(0, levels));
  const SETTLE_AT = FILL_FROM + FILL_FOR + 250;

  const embers: Ember[] = [];
  const sparks: Spark[] = [];
  const waves: Wave[] = [];
  const motes: Mote[] = Array.from(
    { length: Math.min(70, 22 + Math.round(gain.raw / 2)) },
    () => ({
      start: GATHER_FROM + rand(0, FILL_FOR * 0.75),
      flight: rand(650, 1000),
      angle: rand(0, TAU),
      turn: rand(1.2, 2.4) * (Math.random() < 0.5 ? -1 : 1),
      from: rand(0.55, 0.85),
      size: rand(5, 9),
      arrived: false,
    }),
  );

  let level = gain.fromLevel;
  let settled = false;
  let flash = 0;
  /** How bright the rays stand: a level reached keeps them lit. */
  let rays = 0;
  let pulse = 0;
  let releasing: { at: number; done: () => void } | null = null;
  let frame = 0;
  let start = 0;
  let last = 0;

  const centre = () => {
    const box = options.ring();
    if (!box)
      return { x: width / 2, y: height / 2, r: Math.min(width, height) * 0.18 };
    return {
      x: box.left + box.width / 2,
      y: box.top + box.height / 2,
      r: box.width / 2,
    };
  };

  const burst = (x: number, y: number, r: number, count: number) => {
    for (let i = 0; i < count; i++) {
      const angle = rand(0, TAU);
      const speed = rand(120, 520) * (r / 120);
      sparks.push({
        x: x + Math.cos(angle) * r,
        y: y + Math.sin(angle) * r,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        age: 0,
        life: rand(0.6, 1.4),
        size: rand(1.5, 3.2),
        tone: Math.floor(rand(0, 3)),
      });
    }
  };

  const spawnEmber = (fromBottom: boolean) => {
    embers.push({
      x: rand(0, width),
      y: fromBottom ? height + rand(0, 40) : rand(0, height),
      vx: rand(-12, 12),
      vy: -rand(40, 120),
      age: 0,
      life: rand(5, 9),
      size: rand(1, 2.8),
      tone: Math.floor(rand(0, 4)),
      phase: rand(0, TAU),
    });
  };
  if (!reduced) for (let i = 0; i < 18; i++) spawnEmber(false);

  const drawGlow = (
    tone: number,
    x: number,
    y: number,
    size: number,
    alpha: number,
  ) => {
    if (!ctx || alpha <= 0) return;
    ctx.globalAlpha = Math.min(1, alpha);
    const sprite = sprites[tone] ?? sprites[0];
    if (sprite) ctx.drawImage(sprite, x - size / 2, y - size / 2, size, size);
  };

  /** Uneven rays, as light through a torn sky: each its own width and reach, two sets turning apart. */
  const RAYS = Array.from({ length: 22 }, (_, i) => ({
    angle: (i / 22) * TAU + rand(-0.12, 0.12),
    spread: rand(0.012, 0.055),
    reach: rand(0.28, 0.6),
    set: i % 2,
    phase: rand(0, TAU),
  }));
  const drawRays = (x: number, y: number, r: number, t: number) => {
    if (!ctx || rays <= 0.01) return;
    const far = Math.hypot(width, height);
    for (const ray of RAYS) {
      const turn = t * (ray.set ? 0.00005 : -0.00003);
      const angle = ray.angle + turn;
      const flicker = 0.75 + 0.25 * Math.sin(t * 0.0011 + ray.phase);
      const length = far * ray.reach * (0.6 + 0.4 * rays);
      const gradient = ctx.createRadialGradient(x, y, r * 0.95, x, y, length);
      gradient.addColorStop(0, rgba(light, 0.3 * rays * flicker));
      gradient.addColorStop(0.4, rgba(mid, 0.1 * rays * flicker));
      gradient.addColorStop(1, rgba(mid, 0));
      ctx.globalAlpha = 1;
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.arc(x, y, length, angle - ray.spread, angle + ray.spread);
      ctx.closePath();
      ctx.fill();
    }
  };

  const drawRing = (
    x: number,
    y: number,
    r: number,
    t: number,
    frac: number,
    appear: number,
    fade: number,
  ) => {
    if (!ctx) return;
    const grow = easeOut(appear);
    const breathe = 1 + 0.012 * Math.sin(t * 0.002) + pulse * 0.03;
    const rr = r * (0.86 + 0.14 * grow) * breathe;
    ctx.save();
    ctx.globalAlpha = grow * fade;

    // Dark well behind the number.
    const well = ctx.createRadialGradient(x, y, 0, x, y, rr * 1.05);
    well.addColorStop(0, rgba(deep, 0.32));
    well.addColorStop(1, rgba(deep, 0));
    ctx.fillStyle = well;
    ctx.beginPath();
    ctx.arc(x, y, rr * 1.05, 0, TAU);
    ctx.fill();

    // Outer rune band: ticks turning slowly, every fourth a long one, and four diamonds turning the other way.
    const band = rr * 1.2;
    const turn = t * 0.00012;
    ctx.strokeStyle = rgba(light, 0.4);
    ctx.lineWidth = Math.max(1, r * 0.012);
    ctx.beginPath();
    for (let i = 0; i < 60; i++) {
      const a = turn + (i / 60) * TAU;
      const long = i % 5 === 0;
      const inner = band - (long ? r * 0.07 : r * 0.035);
      ctx.moveTo(x + Math.cos(a) * inner, y + Math.sin(a) * inner);
      ctx.lineTo(x + Math.cos(a) * band, y + Math.sin(a) * band);
    }
    ctx.stroke();
    ctx.strokeStyle = rgba(light, 0.22);
    ctx.beginPath();
    ctx.arc(x, y, band + r * 0.035, 0, TAU);
    ctx.stroke();
    ctx.fillStyle = rgba(pale, 0.85);
    for (let i = 0; i < 4; i++) {
      const a = -turn * 2 + (i / 4) * TAU;
      const dx = x + Math.cos(a) * (band + r * 0.035);
      const dy = y + Math.sin(a) * (band + r * 0.035);
      const s = r * 0.035;
      ctx.beginPath();
      ctx.moveTo(dx, dy - s);
      ctx.lineTo(dx + s * 0.7, dy);
      ctx.lineTo(dx, dy + s);
      ctx.lineTo(dx - s * 0.7, dy);
      ctx.closePath();
      ctx.fill();
    }

    // Track and fill.
    const width_ = r * 0.075;
    ctx.lineCap = "round";
    ctx.lineWidth = width_;
    ctx.strokeStyle = rgba(deep, 0.28);
    ctx.beginPath();
    ctx.arc(x, y, rr, 0, TAU);
    ctx.stroke();
    if (frac > 0.002) {
      const end = TOP + TAU * Math.min(1, frac);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineWidth = width_ * 2.4;
      ctx.strokeStyle = rgba(mid, 0.18 + pulse * 0.2);
      ctx.beginPath();
      ctx.arc(x, y, rr, TOP, end);
      ctx.stroke();
      ctx.lineWidth = width_;
      const gradient = ctx.createConicGradient(TOP, x, y);
      gradient.addColorStop(0, rgba(mid, 1));
      gradient.addColorStop(Math.max(0.01, Math.min(1, frac)), rgba(pale, 1));
      gradient.addColorStop(1, rgba(pale, 1));
      ctx.strokeStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, rr, TOP, end);
      ctx.stroke();
      ctx.restore();
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      drawGlow(
        0,
        x + Math.cos(end) * rr,
        y + Math.sin(end) * rr,
        r * (0.42 + pulse * 0.3),
        grow * fade,
      );
    }
    ctx.restore();
  };

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    if (!ctx) return;
    if (!start) start = last = now;
    const t = now - start;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const { x, y, r } = centre();

    // Counting.
    const way = reduced ? 1 : easeInOut(clamp01((t - FILL_FROM) / FILL_FOR));
    const ring = ringAt(gain, way);
    options.onProgress(Math.round(gain.gained * way * 10) / 10);
    if (ring.level !== level) {
      level = ring.level;
      options.onLevel(level);
      if (!reduced) {
        flash = 1;
        rays = 1;
        pulse = 1;
        waves.push({ born: t, strength: 1 }, { born: t + 120, strength: 0.6 });
        burst(x, y, r, 140);
      }
    }
    if (!settled && (reduced || t >= SETTLE_AT)) {
      settled = true;
      options.onSettled();
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, width, height);

    const release = releasing ? clamp01((now - releasing.at) / 650) : 0;
    const appear = reduced ? 1 : clamp01(t / 700);
    // Rays only come with a level reached, and stay lit, softer, after it.
    const idleRays = level > gain.fromLevel ? 0.55 : 0;
    rays = reduced
      ? idleRays
      : rays + (idleRays - rays) * Math.min(1, dt * 1.2);
    flash = Math.max(0, flash - dt * 2.2);
    pulse = Math.max(0, pulse - dt * 1.6);

    ctx.globalCompositeOperation = "lighter";
    drawRays(x, y, r, t);

    // Embers: always rising, faster when let go.
    if (!reduced) {
      const rate = (releasing ? 0 : settled ? 14 : 26) * dt;
      for (
        let i = 0;
        i < Math.floor(rate) + (Math.random() < rate % 1 ? 1 : 0);
        i++
      )
        spawnEmber(true);
    }
    for (let i = embers.length - 1; i >= 0; i--) {
      const e = embers[i] as Ember;
      e.age += dt;
      const lift = releasing ? 1 + release * 8 : 1;
      e.x += (e.vx + Math.sin(e.phase + e.age * 1.6) * 14) * dt;
      e.y += e.vy * dt * lift;
      const fade = Math.min(1, e.age / 0.6, (e.life - e.age) / 1.2);
      if (fade <= 0 || e.y < -20) {
        embers.splice(i, 1);
        continue;
      }
      drawGlow(e.tone, e.x, e.y, e.size * 7, fade * 0.6 * (1 - release * 0.6));
    }

    // Motes: spiral in from around the ring and feed it.
    for (const m of motes) {
      if (reduced || m.arrived || t < m.start) continue;
      const k = clamp01((t - m.start) / m.flight);
      const reach = Math.max(width, height) * m.from;
      const dist = r + (reach - r) * (1 - easeInOut(k));
      const angle = m.angle + m.turn * (1 - k) * (1 - k);
      const mx = x + Math.cos(angle) * dist;
      const my = y + Math.sin(angle) * dist;
      // A short tail along the way it came.
      const back = clamp01(k - 0.05);
      const bd = r + (reach - r) * (1 - easeInOut(back));
      const ba = m.angle + m.turn * (1 - back) * (1 - back);
      ctx.globalAlpha = 0.5 * k;
      ctx.strokeStyle = rgba(light, 1);
      ctx.lineWidth = m.size * 0.35;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(ba) * bd, y + Math.sin(ba) * bd);
      ctx.lineTo(mx, my);
      ctx.stroke();
      drawGlow(1, mx, my, m.size * 6, 0.35 + 0.65 * k);
      if (k >= 1) {
        m.arrived = true;
        pulse = Math.min(1, pulse + 0.18);
        for (let i = 0; i < 4; i++) {
          const a = angle + rand(-0.8, 0.8);
          const speed = rand(40, 140);
          sparks.push({
            x: mx,
            y: my,
            vx: Math.cos(a) * speed,
            vy: Math.sin(a) * speed,
            age: 0,
            life: rand(0.3, 0.6),
            size: rand(1, 2),
            tone: 0,
          });
        }
      }
    }

    // Shockwaves.
    for (let i = waves.length - 1; i >= 0; i--) {
      const w = waves[i] as Wave;
      const k = (t - w.born) / 900;
      if (k < 0) continue;
      if (k >= 1) {
        waves.splice(i, 1);
        continue;
      }
      const radius = r * (1 + easeOut(k) * 3.2);
      ctx.globalAlpha = (1 - k) * 0.7 * w.strength;
      ctx.strokeStyle = rgba(light, 1);
      ctx.lineWidth = r * 0.06 * (1 - k) + 1;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, TAU);
      ctx.stroke();
    }

    // Sparks: streaks along their speed, slowing and falling a little.
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i] as Spark;
      s.age += dt;
      if (s.age >= s.life) {
        sparks.splice(i, 1);
        continue;
      }
      const drag = 1 - dt * 2.2;
      s.vx *= drag;
      s.vy = s.vy * drag + 160 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      const fade = 1 - s.age / s.life;
      ctx.globalAlpha = fade;
      ctx.strokeStyle = rgba(s.tone === 0 ? pale : light, 1);
      ctx.lineWidth = s.size;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - s.vx * 0.04, s.y - s.vy * 0.04);
      ctx.stroke();
      drawGlow(s.tone, s.x, s.y, s.size * 7, fade * 0.8);
    }

    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    drawRing(x, y, r * (1 + release * 0.5), t, ring.frac, appear, 1 - release);

    // The flash of a level: the whole screen warms for a moment.
    const glow = flash + release * 0.6;
    if (glow > 0.01) {
      ctx.globalCompositeOperation = "lighter";
      const g = ctx.createRadialGradient(
        x,
        y,
        0,
        x,
        y,
        Math.max(width, height) * 0.7,
      );
      g.addColorStop(0, rgba(pale, 0.55 * glow));
      g.addColorStop(0.35, rgba(mid, 0.18 * glow));
      g.addColorStop(1, rgba(deep, 0));
      ctx.globalAlpha = 1;
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);
    }

    if (releasing && release >= 1) {
      const { done } = releasing;
      releasing = null;
      stop();
      done();
    }
  };

  const stop = () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", fit);
  };
  frame = requestAnimationFrame(tick);

  return {
    release: (done) => {
      if (reduced) {
        stop();
        done();
        return;
      }
      if (releasing) return;
      const { x, y, r } = centre();
      burst(x, y, r, 90);
      waves.push({ born: performance.now() - start, strength: 0.8 });
      releasing = { at: performance.now(), done };
    },
    stop,
  };
}
