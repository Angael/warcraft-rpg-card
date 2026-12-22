/**
 * Why: the canvas half of the renewal moment (RenewalOverlay). Light pours into each renewed bar from the old
 * edge to the new one: a bright meniscus rides the fill's edge, the poured part glows behind it, and motes of
 * the pool's own colour lift off and fade. When it lands, a glint runs across the bar and its frame breathes out
 * once, and the bar keeps a quiet settled light (the poured part lit, its frame drawn) for as long as the moment
 * is on show: the scene has no end of its own, RenewalOverlay stops it (and fades the canvas) when the moment goes.
 * A drop (Gniew going out) is the quiet opposite: no light, the edge sheds a few cooling flecks that sink.
 * Reduced motion draws only the settled light, at once.
 * The bars stay real DOM (their fill moves by CSS, `--nudge-fill-dur`); the scene finds them each frame, so it
 * follows scrolling and drawers, and draws over them on a fixed, click-through canvas.
 * Use in: RenewalOverlay only. Keep out: what changed and why (renewal.ts) and React.
 */

type Rgb = readonly [number, number, number];

export interface SceneTarget {
  /** One per pool; a merged renewal re-aims the same key. */
  key: string;
  /** The element drawn over: a bar's track, or a counter's number. */
  element: HTMLElement;
  kind: "bar" | "points";
  /** Fill fractions 0..1. */
  from: number;
  to: number;
  /** Token of its colour, e.g. `--tone-info`. */
  toneVar: string;
  /** The player has seen it: its settled light fades while the others stay. */
  leaving?: boolean;
}

export interface RenewalScene {
  /** New aims for the bars (a merged renewal): each moves on from where it is now. */
  aim: (targets: SceneTarget[]) => void;
  stop: () => void;
}

/** How long the settled light takes to come in after a pour lands. */
const SETTLE_MS = 500;
/** How long one bar's light takes to go; the marks fade as long (renewalStore › RENEWAL_FADE_MS). */
const LEAVE_MS = 500;

/** How long a bar's fill takes to move; RenewalOverlay sets the same on the bars' CSS. */
export const FILL_MS = 1_100;
/** The fill's easing in CSS, matching `ease` below. */
export const FILL_EASE = "cubic-bezier(0.33, 1, 0.68, 1)";
const ease = (t: number) => 1 - (1 - t) ** 3;
/** No stagger: every bar's CSS fill starts at once, and the light must ride its edge. */
const STAGGER_MS = 0;
const LAND_MS = 900;

const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const rand = (min: number, max: number) => min + Math.random() * (max - min);
const rgba = ([r, g, b]: Rgb, a: number) =>
  `rgba(${r},${g},${b},${Math.max(0, Math.min(1, a))})`;
const mix = (a: Rgb, b: Rgb, k: number): Rgb => [
  a[0] + (b[0] - a[0]) * k,
  a[1] + (b[1] - a[1]) * k,
  a[2] + (b[2] - a[2]) * k,
];
const WHITE: Rgb = [255, 255, 255];
const ASH: Rgb = [128, 116, 100];

/** A CSS colour (any syntax) as RGB, through a 1×1 canvas. */
const colourReader = () => {
  const pixel = document
    .createElement("canvas")
    .getContext("2d", { willReadFrequently: true });
  const probe = document.createElement("span");
  probe.style.display = "none";
  document.body.append(probe);
  const cache = new Map<string, Rgb>();
  return {
    read: (cssVar: string): Rgb => {
      const known = cache.get(cssVar);
      if (known) return known;
      probe.style.color = `var(${cssVar})`;
      const css = getComputedStyle(probe).color;
      let rgb: Rgb = [200, 120, 40];
      if (pixel) {
        pixel.clearRect(0, 0, 1, 1);
        pixel.fillStyle = css;
        pixel.fillRect(0, 0, 1, 1);
        const [r = 0, g = 0, b = 0] = pixel.getImageData(0, 0, 1, 1).data;
        rgb = [r, g, b];
      }
      cache.set(cssVar, rgb);
      return rgb;
    },
    dispose: () => probe.remove(),
  };
};

/** A soft round glow of one colour, drawn scaled (cheaper than shadows). */
const glowSprite = (colour: Rgb, core: Rgb) => {
  const size = 64;
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = size;
  const ctx = sprite.getContext("2d");
  if (!ctx) return sprite;
  const half = size / 2;
  const g = ctx.createRadialGradient(half, half, 0, half, half, half);
  // A bright core and a tint that thins out: light, not a dot with a rim.
  g.addColorStop(0, rgba(core, 1));
  g.addColorStop(0.16, rgba(core, 0.85));
  g.addColorStop(0.34, rgba(mix(colour, WHITE, 0.35), 0.45));
  g.addColorStop(0.62, rgba(colour, 0.12));
  g.addColorStop(1, rgba(colour, 0));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return sprite;
};

interface Run {
  target: SceneTarget;
  /** Fill fraction the current run starts from. */
  from: number;
  start: number;
  /** Motes owed by distance poured, so a big gain lifts more of them than +1. */
  owed: number;
  /** The edge drawn last frame. */
  lastEdge: number;
  landed: boolean;
  leavingAt: number | null;
}
interface Mote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  size: number;
  sprite: HTMLCanvasElement;
  /** Ash sinks and does not glow. */
  ash: boolean;
}

export function startRenewalScene(
  canvas: HTMLCanvasElement,
  { targets, reduced }: { targets: SceneTarget[]; reduced: boolean },
): RenewalScene {
  const ctx = canvas.getContext("2d");
  const colours = colourReader();
  const sprites = new Map<string, HTMLCanvasElement>();
  const spriteOf = (rgb: Rgb, core: Rgb) => {
    const key = `${rgb}|${core}`;
    let sprite = sprites.get(key);
    if (!sprite) {
      sprite = glowSprite(rgb, core);
      sprites.set(key, sprite);
    }
    return sprite;
  };
  // A dark page gets light that adds up; parchment gets ink-and-gilt that covers.
  const page = colours.read("--text");
  const onDark = page[0] + page[1] + page[2] > 3 * 160;

  /** Where the bars were when the settled state was last drawn: a still page needs no redraw. */
  let drawnAt = "";
  let dpr = 1;
  let width = 0;
  let height = 0;
  const fit = () => {
    drawnAt = "";
    dpr = Math.min(2, window.devicePixelRatio || 1);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  };
  fit();
  window.addEventListener("resize", fit);

  const runs = new Map<string, Run>();
  const motes: Mote[] = [];
  let frame = 0;
  let stopped = false;
  const now = () => performance.now();

  /** Where a run's edge is at `t`, as a fill fraction. */
  const edgeOf = (run: Run, t: number) =>
    run.from +
    (run.target.to - run.from) * ease(clamp01((t - run.start) / FILL_MS));

  const aim = (next: SceneTarget[]) => {
    const t = now();
    let order = 0;
    for (const target of next) {
      const run = runs.get(target.key);
      if (run && run.target.to === target.to) {
        run.target = target;
        run.leavingAt = target.leaving ? (run.leavingAt ?? t) : null;
        continue;
      }
      runs.set(target.key, {
        target,
        from: run ? edgeOf(run, t) : target.from,
        start: run ? t : t + order * STAGGER_MS,
        owed: 0,
        lastEdge: run ? edgeOf(run, t) : target.from,
        landed: false,
        leavingAt: null,
      });
      order += 1;
    }
  };
  aim(targets);
  const endsAt = () =>
    Math.max(...[...runs.values()].map((run) => run.start + FILL_MS + LAND_MS));
  /** How much of a bar's settled light is left. */
  const lightLeft = ({ leavingAt }: Run, t: number) =>
    leavingAt === null ? 1 : 1 - clamp01((t - leavingAt) / LEAVE_MS);
  const isFading = (t: number) =>
    [...runs.values()].some(
      ({ leavingAt }) => leavingAt !== null && t < leavingAt + LEAVE_MS + 100,
    );

  const emit = (x: number, y: number, colour: Rgb, rising: boolean) => {
    const sprite = rising ? spriteOf(colour, mix(colour, WHITE, 0.75)) : null;
    motes.push({
      x: x + rand(-2, 2),
      y: y + rand(-3, 3),
      vx: rand(-14, 14),
      vy: rising ? -rand(30, 64) : rand(14, 34),
      age: 0,
      life: rising ? rand(0.55, 1.1) : rand(0.7, 1.1),
      size: rising ? rand(7, 13) : rand(1.4, 2.4),
      sprite: sprite ?? spriteOf(ASH, ASH),
      ash: !rising,
    });
  };

  const roundRect = (x: number, y: number, w: number, h: number, r: number) => {
    if (!ctx) return;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, Math.min(r, h / 2));
  };

  /** What stays after the pour: the poured part lit, a hairline on the new edge, the frame drawn. */
  const drawSettled = (
    run: Run,
    box: DOMRect,
    radius: number,
    alpha: number,
  ) => {
    if (!ctx) return;
    const { target } = run;
    const colour = colours.read(target.toneVar);
    const bright = mix(colour, WHITE, 0.82);
    const origin = box.left + box.width * target.from;
    const to = box.left + box.width * target.to;
    ctx.save();
    roundRect(box.left, box.top, box.width, box.height, radius);
    ctx.clip();
    ctx.fillStyle = rgba(bright, 0.42 * alpha);
    ctx.fillRect(origin, box.top, to - origin, box.height);
    ctx.fillStyle = rgba(WHITE, 0.95 * alpha);
    ctx.fillRect(to - 1.5, box.top, 2, box.height);
    ctx.restore();
    ctx.strokeStyle = rgba(colour, 0.7 * alpha);
    ctx.lineWidth = 1.5;
    roundRect(
      box.left - 2,
      box.top - 2,
      box.width + 4,
      box.height + 4,
      radius + 2,
    );
    ctx.stroke();
  };

  const drawBar = (run: Run, box: DOMRect, t: number, dt: number) => {
    if (!ctx) return;
    const { target } = run;
    const colour = colours.read(target.toneVar);
    const bright = mix(colour, WHITE, 0.82);
    const rising = target.to > run.from;
    const k = clamp01((t - run.start) / FILL_MS);
    const edgeFrac = edgeOf(run, t);
    const edge = box.left + box.width * edgeFrac;
    const origin = box.left + box.width * run.from;
    const radius =
      Number.parseFloat(getComputedStyle(target.element).borderRadius) || 8;

    if (rising) {
      const settle = reduced
        ? 1
        : clamp01((t - run.start - FILL_MS) / SETTLE_MS);
      if (settle > 0) drawSettled(run, box, radius, settle * lightLeft(run, t));
    }
    if (reduced) return;
    if (t < run.start) return;

    if (!rising) {
      // Quiet: the edge sheds a few flecks that cool and sink.
      run.owed += Math.abs(edgeFrac - run.lastEdge) * 18;
      run.lastEdge = edgeFrac;
      while (run.owed >= 1 && k < 1) {
        run.owed -= 1;
        emit(edge, box.top + rand(0.2, 0.8) * box.height, ASH, false);
      }
      return;
    }

    const light = Math.sin(Math.PI * clamp01(k * 1.15)) ** 0.7;
    ctx.save();
    roundRect(box.left, box.top, box.width, box.height, radius);
    ctx.clip();
    // The poured part: light thickening towards the edge, like a comet's tail.
    if (edge - origin > 0.5) {
      const tail = ctx.createLinearGradient(origin, 0, edge, 0);
      tail.addColorStop(0, rgba(bright, 0));
      tail.addColorStop(0.7, rgba(bright, 0.28 * light));
      tail.addColorStop(1, rgba(WHITE, 0.62 * light));
      ctx.fillStyle = tail;
      ctx.fillRect(origin, box.top, edge - origin, box.height);
    }
    // The meniscus: a hard bright line on the edge, softer around it.
    if (k < 1) {
      ctx.fillStyle = rgba(WHITE, 0.95 * light);
      ctx.fillRect(edge - 1.5, box.top, 2.5, box.height);
    }
    // The glint after landing: a slanted band of light runs over the whole fill.
    const land = clamp01((t - run.start - FILL_MS * 0.82) / 620);
    if (land > 0 && land < 1) {
      const filled = box.width * target.to;
      const band = Math.max(18, box.height * 1.3);
      const x = box.left - band + (filled + band * 2) * ease(land);
      const glint = ctx.createLinearGradient(x - band, 0, x + band, 0);
      glint.addColorStop(0, rgba(WHITE, 0));
      glint.addColorStop(0.5, rgba(WHITE, 0.55 * (1 - land * 0.6)));
      glint.addColorStop(1, rgba(WHITE, 0));
      ctx.fillStyle = glint;
      ctx.beginPath();
      ctx.moveTo(x - band, box.bottom);
      ctx.lineTo(x - band * 0.4, box.top);
      ctx.lineTo(x + band, box.top);
      ctx.lineTo(x + band * 0.4, box.bottom);
      ctx.closePath();
      ctx.save();
      ctx.beginPath();
      ctx.rect(box.left, box.top, filled, box.height);
      ctx.clip();
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();

    // Halo around the edge (outside the clip, so it spills onto the page a little).
    if (k < 1) {
      ctx.save();
      if (onDark) ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = 0.3 * light;
      const size = box.height * 1.7;
      ctx.drawImage(
        spriteOf(colour, bright),
        edge - size / 2,
        box.top + box.height / 2 - size / 2,
        size,
        size,
      );
      ctx.restore();
      // Motes: owed by distance poured, lifted off the edge.
      // A +1 still lifts a few; a full refill lifts a plume.
      run.owed += Math.abs(edgeFrac - run.lastEdge) * 22 + dt * 4;
      run.lastEdge = edgeFrac;
      while (run.owed >= 1) {
        run.owed -= 1;
        emit(
          edge - rand(0, 10),
          box.top + rand(0, 0.3) * box.height,
          colour,
          true,
        );
      }
    }
    // The frame breathes out once when the pour lands.
    const breath = clamp01((t - run.start - FILL_MS * 0.9) / LAND_MS);
    if (breath > 0 && breath < 1) {
      const grow = ease(breath) * 5;
      ctx.strokeStyle = rgba(colour, 0.55 * (1 - breath));
      ctx.lineWidth = 1.5;
      roundRect(
        box.left - grow,
        box.top - grow,
        box.width + grow * 2,
        box.height + grow * 2,
        radius + grow,
      );
      ctx.stroke();
    }
  };

  const drawPoints = (run: Run, box: DOMRect, t: number) => {
    if (!ctx) return;
    const rising = run.target.to > run.from;
    if (!rising) return;
    const colour = colours.read(run.target.toneVar);
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const settle = reduced ? 1 : clamp01((t - run.start - FILL_MS) / SETTLE_MS);
    if (settle > 0) {
      ctx.strokeStyle = rgba(colour, 0.7 * settle * lightLeft(run, t));
      ctx.lineWidth = 1.5;
      roundRect(box.left - 3, box.top - 3, box.width + 6, box.height + 6, 8);
      ctx.stroke();
    }
    if (reduced) return;
    const k = clamp01((t - run.start) / (FILL_MS + 300));
    if (k <= 0 || k >= 1) return;
    const swell = Math.sin(Math.PI * k);
    ctx.save();
    if (onDark) ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = 0.4 * swell;
    const size = Math.max(box.width, box.height) * 1.25;
    ctx.drawImage(
      spriteOf(colour, mix(colour, WHITE, 0.82)),
      x - size / 2,
      y - size / 2,
      size,
      size,
    );
    ctx.restore();
    if (!run.landed && k > 0.15) {
      run.landed = true;
      for (let i = 0; i < 6; i++)
        emit(x + rand(-box.width / 3, box.width / 3), y, colour, true);
    }
  };

  let last = now();
  const tick = () => {
    if (stopped) return;
    frame = requestAnimationFrame(tick);
    if (!ctx) return;
    const t = now();
    const dt = Math.min(0.05, (t - last) / 1000);
    last = t;
    if (
      (reduced || t > endsAt() + SETTLE_MS) &&
      !motes.length &&
      !isFading(t)
    ) {
      const at = [...runs.values()]
        .map((run) => {
          const box = run.target.element.getBoundingClientRect();
          return `${box.left},${box.top},${box.width},${box.height}`;
        })
        .join("|");
      if (at === drawnAt) return;
      drawnAt = at;
    } else drawnAt = "";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, width, height);

    for (const run of runs.values()) {
      const box = run.target.element.getBoundingClientRect();
      // Not on screen (a closed drawer, scrolled away): nothing to draw on.
      if (!box.width || box.bottom < 0 || box.top > height) continue;
      if (run.target.kind === "bar") drawBar(run, box, t, dt);
      else drawPoints(run, box, t);
    }

    for (let i = motes.length - 1; i >= 0; i--) {
      const m = motes[i] as Mote;
      m.age += dt;
      if (m.age >= m.life) {
        motes.splice(i, 1);
        continue;
      }
      m.vx *= 1 - dt * 1.5;
      m.x += (m.vx + Math.sin(m.age * 7 + m.y) * 6) * dt;
      m.y += m.vy * dt;
      const fade = Math.min(1, m.age / 0.12) * (1 - m.age / m.life);
      ctx.save();
      if (m.ash) {
        ctx.globalAlpha = 0.55 * fade;
        ctx.fillStyle = rgba(ASH, 1);
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.size * (1 - m.age / m.life / 2), 0, Math.PI * 2);
        ctx.fill();
      } else {
        if (onDark) ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = 0.9 * fade;
        const s = m.size * (1 - 0.5 * (m.age / m.life));
        ctx.drawImage(m.sprite, m.x - s / 2, m.y - s / 2, s, s);
      }
      ctx.restore();
    }
  };

  const stop = () => {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", fit);
    colours.dispose();
  };
  frame = requestAnimationFrame(tick);

  return { aim, stop };
}
