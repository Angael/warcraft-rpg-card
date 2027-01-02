/**
 * Why: prints what people and water made of a surveyed region: hatched scarps, fields, graves, houses. Sizes are in map
 * units, so the drawing grows with the map like ink on paper.
 * Use in: mapPainter. Keep out: data (surveys), mountains and trees (glyphs).
 */
import type { Ink } from "./mapSprites";
import type { Mark, Survey } from "./survey";
import type { Line } from "./worldMap";

type Pen = OffscreenCanvasRenderingContext2D;

const wobble = (seed: number) => {
  const v = Math.sin(seed * 127.1) * 43758.5;
  return v - Math.floor(v);
};

function hatch(c: Pen, ink: Ink, bank: Line) {
  let length = 0;
  const total = (() => {
    let sum = 0;
    for (let i = 2; i < bank.length; i += 2)
      sum += Math.hypot(bank[i]! - bank[i - 2]!, bank[i + 1]! - bank[i - 1]!);
    return sum;
  })();
  const strokes = new Path2D();
  const shade = new Path2D();
  const foot: [number, number][] = [];
  let next = 0;
  const crest = new Path2D();
  crest.moveTo(bank[0]!, bank[1]!);
  for (let i = 2; i < bank.length; i += 2) {
    const [x, y] = [bank[i - 2]!, bank[i - 1]!];
    const [dx, dy] = [bank[i]! - x, bank[i + 1]! - y];
    const d = Math.hypot(dx, dy) || 1e-6;
    const [tx, ty] = [dx / d, dy / d];
    crest.lineTo(bank[i]!, bank[i + 1]!);
    for (; next < length + d; next += 0.36) {
      const at = next - length;
      const [u, v] = [x + tx * at, y + ty * at];
      // Shorter towards the ends of the scarp, never two alike.
      const taper = Math.min(1, Math.min(next, total - next) / 2 + 0.25);
      const reach = (1.15 + wobble(next + x) * 0.95) * taper;
      const [nx, ny] = [-ty, tx];
      const lean = 0.22 + wobble(next * 3) * 0.2;
      const [ex, ey] = [
        u + (nx + tx * lean) * reach,
        v + (ny + ty * lean) * reach,
      ];
      strokes.moveTo(u, v);
      strokes.quadraticCurveTo(
        u + nx * reach * 0.6,
        v + ny * reach * 0.6,
        ex,
        ey,
      );
      foot.push([ex, ey]);
    }
    length += d;
  }
  shade.addPath(crest);
  for (const [x, y] of foot.reverse()) shade.lineTo(x, y);
  c.globalAlpha = 0.16;
  c.fillStyle = ink.ink;
  c.fill(shade);
  c.strokeStyle = ink.ink;
  c.globalAlpha = 0.72;
  c.lineWidth = 0.085;
  c.stroke(strokes);
  c.globalAlpha = 0.85;
  c.lineWidth = 0.16;
  c.stroke(crest);
  c.globalAlpha = 1;
}

/** Each on a foot at (0, 0), about one and a half units wide. */
const MARKS: Record<Mark, (c: Pen, ink: Ink) => void> = {
  house: (c, ink) => house(c, ink, 1.35, 0.62),
  chapel: (c, ink) => {
    house(c, ink, 1.75, 0.9);
    c.fillStyle = ink.ink;
    c.fillRect(-0.26, -2.05, 0.52, 0.75);
    c.beginPath();
    c.moveTo(-0.38, -1.98);
    c.lineTo(0, -2.6);
    c.lineTo(0.38, -1.98);
    c.fill();
    c.fillRect(-0.05, -3.05, 0.1, 0.5);
    c.fillRect(-0.19, -2.9, 0.38, 0.1);
  },
  tower: (c, ink) => {
    c.fillStyle = ink.straw;
    const body = new Path2D(
      "M-.55 0L-.48-1.9L-.72-1.9L-.72-2.6L-.42-2.6L-.42-2.3L-.16-2.3L-.16-2.6L.16-2.6L.16-2.3L.42-2.3L.42-2.6L.72-2.6L.72-1.9L.48-1.9L.55 0Z",
    );
    c.fill(body);
    c.globalAlpha = 0.28;
    c.fillStyle = ink.ink;
    c.fillRect(0.08, -1.95, 0.42, 1.95);
    c.globalAlpha = 1;
    c.stroke(body);
    c.fillRect(-0.15, -0.6, 0.3, 0.6);
    c.fillRect(-0.09, -1.6, 0.18, 0.4);
  },
  portal: (c, ink) => {
    c.fillStyle = ink.straw;
    for (const side of [-1, 1]) {
      c.fillRect(side * 1.75 - 0.28, -1.5, 0.56, 1.5);
      c.strokeRect(side * 1.75 - 0.28, -1.5, 0.56, 1.5);
      c.fillStyle = ink.ink;
      c.fillRect(side * 1.75 - 0.42, -1.72, 0.84, 0.24);
      c.fillStyle = ink.straw;
    }
    const steps = new Path2D("M-1.3.25L-.75-.95L.75-.95L1.3.25Z");
    c.fill(steps);
    c.stroke(steps);
    for (const y of [-0.62, -0.32, -0.03]) {
      const half = 0.75 + ((y + 0.95) / 1.2) * 0.55;
      c.beginPath();
      c.moveTo(-half, y);
      c.lineTo(half, y);
      c.stroke();
    }
    c.beginPath();
    c.arc(0, -1.75, 1.02, 0, 7);
    c.fillStyle = ink.straw;
    c.fill();
    c.stroke();
    c.beginPath();
    c.arc(0, -1.75, 0.66, 0, 7);
    c.fillStyle = ink.leaf;
    c.fill();
    c.stroke();
  },
  cave: (c, ink) => {
    const mound = new Path2D(
      "M-1.3.1Q-1.15-.9-.7-1.15Q-.2-1.75.35-1.4Q1-1.1 1.3.1Z",
    );
    c.fillStyle = ink.rock;
    c.fill(mound);
    c.stroke(mound);
    c.fillStyle = ink.ink;
    c.fill(new Path2D("M-.5.1Q-.55-.9 0-.95Q.55-.9.5.1Z"));
    c.globalAlpha = 0.6;
    c.stroke(
      new Path2D("M-.75-.1Q-.85-.9-.45-1.2M.75-.1Q.85-.8.5-1.15M.95 0L.85-.5"),
    );
    c.globalAlpha = 1;
  },
  tent: (c, ink) => {
    const tent = new Path2D("M-.75 0L0-1.15L.75 0Z");
    c.fillStyle = ink.straw;
    c.fill(tent);
    c.stroke(tent);
    c.fillStyle = ink.ink;
    c.fill(new Path2D("M-.22 0L0-.75L.22 0Z"));
    c.stroke(new Path2D("M0-1.15L-.14-1.38M0-1.15L.14-1.38"));
  },
  cross: (c, ink) => {
    c.fillStyle = ink.ink;
    c.fillRect(-0.09, -1.15, 0.18, 1.15);
    c.fillRect(-0.36, -0.86, 0.72, 0.17);
    c.fillRect(-0.26, -0.1, 0.52, 0.14);
  },
  stone: (c, ink) => {
    const slab = new Path2D(
      "M-.32 0L-.32-.55Q-.3-.88 0-.88Q.3-.88.32-.55L.32 0Z",
    );
    c.fillStyle = ink.straw;
    c.fill(slab);
    c.stroke(slab);
    c.fillStyle = ink.ink;
    c.fillRect(-0.045, -0.68, 0.09, 0.42);
    c.fillRect(-0.15, -0.58, 0.3, 0.08);
  },
};

function house(c: Pen, ink: Ink, width: number, wall: number) {
  const half = width / 2;
  c.fillStyle = ink.straw;
  c.fillRect(-half * 0.78, -wall, width * 0.78, wall);
  c.globalAlpha = 0.25;
  c.fillStyle = ink.ink;
  c.fillRect(0.05, -wall, half * 0.72, wall);
  c.globalAlpha = 1;
  c.strokeRect(-half * 0.78, -wall, width * 0.78, wall);
  c.fillRect(-0.16, -wall * 0.72, 0.32, wall * 0.72);
  const roof = new Path2D();
  roof.moveTo(-half * 1.12, -wall * 0.88);
  roof.quadraticCurveTo(-half * 0.4, -wall - 0.2, 0, -wall - 0.72);
  roof.quadraticCurveTo(half * 0.4, -wall - 0.2, half * 1.12, -wall * 0.88);
  roof.closePath();
  c.fillStyle = ink.clay;
  c.fill(roof);
  c.stroke(roof);
}

export function paintScarps(c: Pen, ink: Ink, { banks }: Survey) {
  for (const bank of banks) hatch(c, ink, bank);
}

export function paintSettlements(c: Pen, ink: Ink, survey: Survey) {
  c.save();
  c.strokeStyle = ink.ink;
  for (const { x, y, w, h, turn } of survey.fields) {
    c.save();
    c.translate(x, y);
    c.rotate(turn);
    const plot = new Path2D();
    plot.rect(-w / 2, -h / 2, w, h);
    c.globalAlpha = 0.72;
    c.fillStyle = ink.straw;
    c.fill(plot);
    c.clip(plot);
    // Furrows, a little crooked.
    c.globalAlpha = 0.62;
    c.lineWidth = 0.13;
    c.beginPath();
    const rows = Math.max(3, Math.round(h / 0.42));
    for (let i = 1; i < rows; i++) {
      const v = -h / 2 + (i * h) / rows;
      c.moveTo(-w / 2 + wobble(i + x) * w * 0.1, v);
      c.quadraticCurveTo(
        0,
        v + (wobble(i * 5 + y) - 0.5) * 0.25,
        w / 2 - wobble(i * 3 + x) * w * 0.12,
        v,
      );
    }
    c.stroke();
    c.restore();
    c.save();
    c.translate(x, y);
    c.rotate(turn);
    c.globalAlpha = 0.85;
    c.lineWidth = 0.13;
    c.strokeRect(-w / 2, -h / 2, w, h);
    c.restore();
  }
  c.globalAlpha = 0.5;
  for (const [width, color] of [
    [0.3, ink.ink],
    [0.12, ink.rock],
  ] as const) {
    c.lineWidth = width;
    c.strokeStyle = color;
    for (const fence of survey.fences) {
      c.beginPath();
      for (let i = 0; i < fence.length; i += 2)
        c.lineTo(fence[i]!, fence[i + 1]!);
      c.stroke();
    }
  }
  c.globalAlpha = 1;
  c.strokeStyle = ink.ink;
  c.lineWidth = 0.1;
  for (const { kind, x, y } of [...survey.marks].sort((a, b) => a.y - b.y)) {
    c.save();
    c.translate(x, y + 0.5);
    MARKS[kind](c, ink);
    c.restore();
  }
  c.restore();
}
