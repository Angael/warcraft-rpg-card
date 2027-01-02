/**
 * Why: mountains and trees as an engraver would put them: each kind has a few different shapes, lit from the left and
 * hatched on the right, drawn once per size and stamped from then on.
 * Use in: mapPainter. Keep out: where they stand (ground, mapPainter); signs of places (mapSprites).
 */
import { chance } from "./ground";
import type { Ink } from "./mapSprites";

type Pen = OffscreenCanvasRenderingContext2D;
export type Rock = "rock" | "snow" | "ash" | "red";
export type Tree =
  | "oak"
  | "pine"
  | "dead"
  | "palm"
  | "gold"
  | "violet"
  | "linden"
  | "snowPine";

const VARIANTS = 9;
const cache = new Map<string, OffscreenCanvas>();
/** A picture of 2 x 2 glyph widths with the foot of the glyph at (1, 1.5). */
function stampOf(key: string, size: number, draw: (c: Pen) => void) {
  const id = `${key}:${size}`;
  let canvas = cache.get(id);
  if (canvas) return canvas;
  canvas = new OffscreenCanvas(size * 2, size * 2);
  const c = canvas.getContext("2d", { willReadFrequently: true })!;
  c.scale(size, size);
  c.translate(1, 1.5);
  c.lineJoin = c.lineCap = "round";
  draw(c);
  cache.set(id, canvas);
  return canvas;
}
/** `width` is in map units, `k` in device pixels per unit. */
export function stampAt(
  c: Pen,
  key: string,
  x: number,
  y: number,
  width: number,
  k: number,
  draw: (c: Pen) => void,
) {
  const size = Math.max(4, Math.ceil((width * k) / 6) * 6);
  c.drawImage(
    stampOf(key, size, draw),
    x - width,
    y - width * 1.5,
    width * 2,
    width * 2,
  );
}

export function putRock(
  c: Pen,
  ink: Ink,
  kind: Rock,
  x: number,
  y: number,
  width: number,
  k: number,
  luck: number,
) {
  const variant = Math.floor(luck * VARIANTS);
  stampAt(c, `${kind}${variant}`, x, y, width, k, (pen) =>
    rock(pen, ink, kind, variant),
  );
}
export function putTree(
  c: Pen,
  ink: Ink,
  kind: Tree,
  x: number,
  y: number,
  width: number,
  k: number,
  luck: number,
) {
  const variant = Math.floor(luck * 5);
  stampAt(c, `${kind}${variant}`, x, y, width, k, (pen) =>
    tree(pen, ink, kind, variant),
  );
}

/** A small field seen from above, each turned its own way. */
export function putPlot(
  c: Pen,
  ink: Ink,
  x: number,
  y: number,
  width: number,
  k: number,
  luck: number,
) {
  const variant = Math.floor(luck * 7);
  stampAt(c, `plot${variant}`, x, y, width, k, (pen) => {
    pen.translate(0, -0.3);
    pen.rotate((chance(variant, 1, 91) - 0.5) * 1.5);
    const half = 0.26 + chance(variant, 2, 91) * 0.1;
    pen.globalAlpha = 0.72;
    pen.fillStyle = variant % 3 ? ink.straw : ink.rock;
    pen.fillRect(-0.46, -half, 0.92, half * 2);
    pen.strokeStyle = ink.ink;
    pen.globalAlpha = 0.55;
    pen.lineWidth = 0.035;
    for (let i = 1; i < 6; i++) {
      const v = -half + (i * half) / 3;
      pen.beginPath();
      pen.moveTo(-0.4, v);
      pen.quadraticCurveTo(0, v + 0.03, 0.4, v);
      pen.stroke();
    }
    pen.globalAlpha = 0.85;
    pen.lineWidth = 0.045;
    pen.strokeRect(-0.46, -half, 0.92, half * 2);
  });
}

const ROCK_TONES: Record<Rock, [light: keyof Ink, body: keyof Ink]> = {
  rock: ["straw", "rock"],
  snow: ["paper", "snow"],
  ash: ["rock", "ash"],
  red: ["straw", "clay"],
};

/** A broken mass: a leaning summit with one or two shoulders, each with its own ridge running down to the front. */
function rock(c: Pen, ink: Ink, kind: Rock, variant: number) {
  const luck = (salt: number) => chance(variant * 7 + 3, salt, 71);
  const [light, body] = ROCK_TONES[kind];
  const lean = luck(1) * 0.3 - 0.15;
  const tall = 0.36 + luck(2) * 0.16;
  // The outline, left to right. Summits carry a ridge.
  const left = -0.26 - luck(3) * 0.08;
  const right = 0.25 + luck(4) * 0.08;
  const tops: [number, number][] = [
    [left, tall * (0.42 + luck(5) * 0.25)],
    [lean, tall],
    [right, tall * (0.34 + luck(6) * 0.32)],
  ];
  const edge: [number, number][] = [
    [-0.62, 0.0],
    [-0.5, 0.045],
    [-0.41, tops[0]![1] * 0.55],
    tops[0]!,
    [
      (left + lean) / 2 - 0.02,
      (tops[0]![1] + tall) / 2 - 0.06 - luck(7) * 0.05,
    ],
    [lean - 0.07, tall * 0.87],
    tops[1]!,
    [lean + 0.06, tall * 0.84],
    [(right + lean) / 2, tops[2]![1] * 0.9 + 0.02],
    tops[2]!,
    [0.4, tops[2]![1] * 0.5],
    [0.5, 0.05],
    [0.64, 0.005],
  ];
  const outline = new Path2D();
  edge.forEach(([x, y], i) => {
    if (!i) return outline.moveTo(x, -y);
    const [px, py] = edge[i - 1]!;
    // A little bulge per stretch makes stone of straight lines.
    const bulge = (chance(variant, i, 72) - 0.35) * 0.05;
    outline.quadraticCurveTo((px + x) / 2, -(py + y) / 2 - bulge, x, -y);
  });
  const mass = new Path2D(outline);
  mass.quadraticCurveTo(0.3, 0.1, 0.05, 0.085);
  mass.quadraticCurveTo(-0.3, 0.1, -0.62, 0);
  const wash = c.createLinearGradient(0, -tall, 0, 0.1);
  wash.addColorStop(0, ink[light]);
  wash.addColorStop(0.42, ink[body]);
  c.fillStyle = wash;
  c.fill(mass);
  c.save();
  c.clip(mass);
  for (const [i, [x, y]] of tops.entries()) {
    const main = i === 1;
    const foot = x + 0.13 + luck(10 + i) * 0.1;
    const knee = x + (luck(13 + i) - 0.3) * 0.08;
    const ridge = () => {
      c.beginPath();
      c.moveTo(x, -y);
      c.quadraticCurveTo(x - 0.03, -y * 0.78, knee + 0.02, -y * 0.62);
      c.quadraticCurveTo(knee + 0.1, -y * 0.42, foot - 0.05, -y * 0.26);
      c.quadraticCurveTo(foot, -y * 0.1, foot + 0.08, 0.06);
    };
    // The lit side.
    c.beginPath();
    c.moveTo(x, -y);
    c.quadraticCurveTo(x - 0.03, -y * 0.78, knee + 0.02, -y * 0.62);
    c.quadraticCurveTo(knee + 0.08, -y * 0.42, foot - 0.07, -y * 0.24);
    c.quadraticCurveTo(x - 0.02, -y * 0.3, x - 0.06, -y * 0.46);
    c.quadraticCurveTo(x - 0.13, -y * 0.6, x, -y);
    c.globalAlpha = 0.85;
    c.fillStyle = ink[light];
    c.fill();
    // The shaded side.
    ridge();
    c.lineTo(x + (main ? 0.42 : 0.3), 0.06);
    c.quadraticCurveTo(x + 0.2, -y * 0.5, x, -y);
    c.globalAlpha = 0.3;
    c.fillStyle = ink.ink;
    c.fill();
    c.strokeStyle = ink.ink;
    c.globalAlpha = 0.85;
    c.lineWidth = main ? 0.022 : 0.018;
    ridge();
    c.stroke();
    c.globalAlpha = 0.5;
    c.lineWidth = 0.011;
    for (let j = 1; j <= 4; j++) {
      const s = j * 0.042;
      c.beginPath();
      c.moveTo(x + s * 0.9, -y * (1 - s * 2.1));
      c.quadraticCurveTo(
        knee + s + 0.09,
        -y * 0.5 + s * 0.3,
        foot + s * 1.1,
        -y * 0.2,
      );
      c.stroke();
    }
    // Cracks on the light side.
    c.beginPath();
    c.moveTo(x - 0.05, -y * 0.72);
    c.quadraticCurveTo(x - 0.12, -y * 0.5, x - 0.11, -y * 0.3);
    c.moveTo(x - 0.12, -y * 0.5);
    c.lineTo(x - 0.19, -y * 0.24);
    c.stroke();
  }
  c.restore();
  c.strokeStyle = ink.ink;
  c.lineWidth = 0.024;
  c.globalAlpha = 0.92;
  c.stroke(outline);
  // Opaque above, so that it hides what stands behind; the very foot, with its shading, melts into the ground.
  const melt = c.createLinearGradient(0, -0.09, 0, 0.085);
  melt.addColorStop(0, "rgb(0 0 0 / 0)");
  melt.addColorStop(1, "rgb(0 0 0 / 1)");
  c.globalCompositeOperation = "destination-out";
  c.globalAlpha = 1;
  c.fillStyle = melt;
  c.fillRect(-1, -0.09, 2, 0.6);
  c.globalCompositeOperation = "source-over";
  // Long strokes at the foot tie neighbours into one range.
  c.lineWidth = 0.012;
  c.globalAlpha = 0.6;
  for (const [x, y, length] of [
    [-0.5, 0.03, -0.24],
    [-0.4, 0.07, -0.28],
    [0.48, 0.035, 0.26],
    [0.36, 0.075, 0.3],
  ] as const) {
    c.beginPath();
    c.moveTo(x, -y * 0.4);
    c.quadraticCurveTo(x + length * 0.5, y * 0.2, x + length, y);
    c.stroke();
  }
  // Fade the whole stamp, including ink and hatching, into the underlying relief.
  c.globalAlpha = 1;
  c.globalCompositeOperation = "destination-in";
  const fade = c.createLinearGradient(0, -0.14, 0, 0.07);
  fade.addColorStop(0, ink.ink);
  fade.addColorStop(1, "transparent");
  c.fillStyle = fade;
  c.fillRect(-1, -1.5, 2, 2);
}

const LEAVES: Record<Tree, keyof Ink> = {
  oak: "leaf",
  pine: "pine",
  dead: "ink",
  palm: "palm",
  gold: "autumn",
  violet: "magic",
  linden: "fresh",
  snowPine: "snow",
};
function tree(c: Pen, ink: Ink, kind: Tree, variant: number) {
  const luck = (salt: number) => chance(variant + 11, salt, 81);
  const fill = ink[LEAVES[kind]];
  c.strokeStyle = ink.ink;
  // Ground shadow to the right.
  c.globalAlpha = 0.2;
  c.fillStyle = ink.ink;
  c.beginPath();
  c.ellipse(0.13, 0, 0.42, 0.1, 0, 0, 7);
  c.fill();
  c.globalAlpha = 0.9;
  const trunk = (top: number, width: number) => {
    c.lineWidth = width;
    c.beginPath();
    c.moveTo(0, 0.02);
    c.lineTo(0, -top);
    c.stroke();
  };
  if (kind === "dead") {
    const lean = luck(1) * 0.2 - 0.1;
    const branch = (...points: number[]) => {
      c.beginPath();
      for (let i = 0; i < points.length; i += 2)
        c.lineTo(points[i]!, -points[i + 1]!);
      c.stroke();
    };
    c.lineWidth = 0.1;
    branch(0, 0, 0.02, 0.35, lean, 0.62);
    c.lineWidth = 0.055;
    branch(lean, 0.62, lean - 0.08, 0.95);
    branch(0.02, 0.38, 0.24, 0.62, 0.28, 0.86);
    branch(0.15, 0.53, 0.38, 0.6);
    branch(0.01, 0.48, -0.24, 0.68, -0.3, 0.9);
    branch(-0.15, 0.61, -0.36, 0.64);
    c.globalAlpha = 1;
    return;
  }
  if (kind === "pine" || kind === "snowPine") {
    trunk(0.3, 0.08);
    const tall = 1 + luck(2) * 0.25;
    const tiers = 4;
    const body = new Path2D();
    const half = (i: number) => 0.1 + (i / tiers) * 0.27;
    const level = (i: number) => -tall + ((tall - 0.14) * i) / tiers;
    body.moveTo(0, -tall);
    for (let i = 1; i <= tiers; i++) {
      body.lineTo(half(i), level(i));
      if (i < tiers) body.lineTo(half(i) * 0.5, level(i) - 0.02);
    }
    body.quadraticCurveTo(0, level(tiers) + 0.07, -half(tiers), level(tiers));
    for (let i = tiers; i >= 1; i--) {
      body.lineTo(-half(i), level(i));
      if (i > 1) body.lineTo(-half(i - 1) * 0.5, level(i - 1) - 0.02);
    }
    body.closePath();
    c.globalAlpha = 1;
    c.fillStyle = fill;
    c.fill(body);
    c.save();
    c.clip(body);
    c.globalAlpha = 0.3;
    c.fillStyle = ink.ink;
    c.fillRect(0.03, -2, 1, 3);
    c.globalAlpha = 0.28;
    c.fillStyle = ink.straw;
    c.fillRect(-1, -2, 0.86, 3);
    c.restore();
    c.globalAlpha = 0.85;
    c.lineWidth = 0.05;
    c.stroke(body);
    c.globalAlpha = 1;
    return;
  }
  if (kind === "palm") {
    c.lineWidth = 0.08;
    c.beginPath();
    c.moveTo(-0.06, 0);
    c.quadraticCurveTo(-0.08, -0.4, 0.05, -0.66);
    c.stroke();
    c.lineWidth = 0.045;
    for (const [x, y, bx, by] of [
      [-0.42, 0.5, -0.24, 0.84],
      [-0.3, 0.86, -0.12, 0.96],
      [0.38, 0.9, 0.22, 1],
      [0.5, 0.52, 0.36, 0.86],
      [0.16, 0.34, 0.24, 0.6],
    ] as const) {
      c.beginPath();
      c.moveTo(0.05, -0.68);
      c.quadraticCurveTo(bx, -by, x, -y);
      c.quadraticCurveTo(bx + 0.06, -by + 0.2, 0.05, -0.64);
      c.globalAlpha = 1;
      c.fillStyle = fill;
      c.fill();
      c.globalAlpha = 0.85;
      c.stroke();
    }
    c.globalAlpha = 1;
    return;
  }
  trunk(0.36, 0.11);
  // A crown of overlapping tufts.
  const crown = new Path2D();
  const lumps = 9;
  const ring = Array.from({ length: lumps }, (_, i) => {
    const angle = (i / lumps) * Math.PI * 2 + 0.3;
    const r = 0.3 + luck(20 + i) * 0.1;
    return [Math.cos(angle) * r * 1.18, -0.56 + Math.sin(angle) * r] as const;
  });
  ring.forEach(([x, y], i) => {
    const [nx, ny] = ring[(i + 1) % lumps]!;
    if (!i) crown.moveTo(x, y);
    const out = 1.42;
    crown.quadraticCurveTo(
      ((x + nx) / 2) * out,
      -0.56 + ((y + ny) / 2 + 0.56) * out,
      nx,
      ny,
    );
  });
  crown.closePath();
  c.globalAlpha = 1;
  c.fillStyle = fill;
  c.fill(crown);
  c.save();
  c.clip(crown);
  c.globalAlpha = 0.3;
  c.fillStyle = ink.ink;
  c.beginPath();
  c.ellipse(0.2, -0.36, 0.46, 0.34, -0.4, 0, 7);
  c.fill();
  c.globalAlpha = 0.42;
  c.fillStyle = ink.straw;
  c.beginPath();
  c.ellipse(-0.14, -0.72, 0.25, 0.17, -0.5, 0, 7);
  c.fill();
  c.restore();
  c.globalAlpha = 0.85;
  c.lineWidth = 0.05;
  c.stroke(crown);
  c.globalAlpha = 0.55;
  c.lineWidth = 0.035;
  c.beginPath();
  c.arc(-0.06, -0.52, 0.13, 0.3, 2.3);
  c.moveTo(0.27, -0.56);
  c.arc(0.16, -0.62, 0.12, 0.3, 2.3);
  c.stroke();
  c.globalAlpha = 1;
}
