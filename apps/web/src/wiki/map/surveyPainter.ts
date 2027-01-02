/**
 * Why: prints what people and water made of a surveyed region: hatched scarps, fields, bridges, houses. Sizes are in map
 * units, so the drawing grows with the map like ink on paper.
 * Use in: mapPainter. Keep out: data (surveys), the signs themselves (marks), cities (cityPainter), mountains and trees
 * (glyphs).
 */
import {
  cityStamps,
  paintCityWalls,
  paintPaving,
  paintQuays,
} from "./cityPainter";
import { crossings } from "./geometry";
import type { Ink } from "./mapSprites";
import { MARKS } from "./marks";
import { type Mark, SURVEYS, type Survey } from "./survey";
import type { Line } from "./worldMap";

type Pen = OffscreenCanvasRenderingContext2D;
/** What a region has up close, and the full plans of its cities: these show from further away. */
type Shown = { land: boolean; city: boolean };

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

export function paintScarps(c: Pen, ink: Ink, { banks }: Survey) {
  for (const bank of banks) hatch(c, ink, bank);
}

type Field = Survey["fields"][number];
/** What grows in a field, clipped to it. The middle of the field is at (0, 0). */
const CROPS: Record<Field["crop"], (c: Pen, ink: Ink, field: Field) => void> = {
  grain: (c, ink, { x, y, w, h }) => {
    c.globalAlpha = 0.72;
    c.fillStyle = ink.straw;
    c.fillRect(-w / 2, -h / 2, w, h);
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
  },
  vines: (c, ink, field) => {
    bed(c, ink, field, ink.sand);
    planted(field, 0.72, 0.36, (x, y, luck) => {
      c.globalAlpha = 1;
      c.fillStyle = luck < 0.5 ? ink.fresh : ink.leaf;
      c.lineWidth = 0.05;
      c.beginPath();
      c.ellipse(x, y, 0.23, 0.19 + luck * 0.05, 0, 0, 7);
      c.fill();
      c.globalAlpha = 0.8;
      c.stroke();
    });
  },
  pumpkins: (c, ink, field) => {
    bed(c, ink, field, ink.fresh);
    planted(field, 0.74, 0.62, (x, y, luck) => {
      c.globalAlpha = 0.9;
      c.strokeStyle = ink.pine;
      c.lineWidth = 0.12;
      c.beginPath();
      c.moveTo(x - 0.4, y + 0.06);
      c.quadraticCurveTo(x, y - 0.2 + luck * 0.3, x + 0.36, y + 0.1);
      c.stroke();
      c.strokeStyle = ink.ink;
      if (luck < 0.1) return;
      const r = 0.19 + luck * 0.08;
      c.globalAlpha = 1;
      c.fillStyle = ink.pumpkin;
      c.lineWidth = 0.055;
      c.beginPath();
      c.ellipse(x, y, r * 1.18, r, 0, 0, 7);
      c.fill();
      c.stroke();
      c.beginPath();
      c.ellipse(x, y, r * 0.45, r, 0, 0, 7);
      c.moveTo(x, y - r);
      c.lineTo(x + 0.06, y - r - 0.12);
      c.stroke();
    });
  },
};
function bed(c: Pen, ink: Ink, { w, h }: Field, color: string) {
  c.globalAlpha = 0.72;
  c.fillStyle = color;
  c.fillRect(-w / 2, -h / 2, w, h);
  c.strokeStyle = ink.ink;
}
/** In rows, each plant a little off. */
function planted(
  { x, y, w, h }: Field,
  row: number,
  gap: number,
  plant: (x: number, y: number, luck: number) => void,
) {
  const rows = Math.max(1, Math.round((h - 0.3) / row));
  const count = Math.max(1, Math.round((w - 0.3) / gap));
  for (let i = 0; i < rows; i++)
    for (let j = 0; j < count; j++) {
      const luck = (salt: number) => wobble(i * 7.3 + j * 3.1 + x + y + salt);
      plant(
        ((j + 0.5) / count - 0.5) * (w - 0.3) + (luck(1) - 0.5) * gap * 0.3,
        ((i + 0.5) / rows - 0.5) * (h - 0.3) + (luck(2) - 0.5) * row * 0.18,
        luck(3),
      );
    }
}

const spans = new WeakMap<Survey, ReturnType<typeof bridgesOf>>();
/**
 * Wherever a way of the survey crosses running water, a neighbour's too: the river along a border belongs to one of the
 * two. A bridge over a canal goes away with the plan of its city.
 */
export function bridgesOf({ roads, trails, cities, box }: Survey) {
  const rivers = SURVEYS.filter(
    (other) =>
      other.box.left < box.right &&
      other.box.right > box.left &&
      other.box.top < box.bottom &&
      other.box.bottom > box.top,
  ).flatMap((other) => other.rivers);
  const streets = new Set(cities.flatMap((city) => city.streets));
  const ways = [
    ...roads.map((line) => ({ line, width: 0.92, isStreet: false })),
    ...trails.map((line) => ({
      line,
      width: 0.58,
      isStreet: streets.has(line),
    })),
  ];
  return ways.flatMap(({ line, width, isStreet }) =>
    rivers.flatMap((river) =>
      crossings(line, river.line).map((at) => ({
        ...at,
        width,
        length: river.width + 0.8,
        isCity: isStreet || river.isCity,
      })),
    ),
  );
}
export function paintBridges(c: Pen, ink: Ink, survey: Survey, shown: Shown) {
  let bridges = spans.get(survey);
  if (!bridges) {
    bridges = [
      ...bridgesOf(survey),
      ...survey.decks.map((deck) => ({ ...deck, isCity: false })),
    ];
    spans.set(survey, bridges);
  }
  for (const { x, y, angle, width, length, isCity } of bridges) {
    if (!(isCity ? shown.city : shown.land)) continue;
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.fillStyle = ink.ink;
    c.globalAlpha = 0.25;
    c.fillRect(-length / 2, -width / 2 + 0.16, length, width);
    c.globalAlpha = 1;
    c.fillStyle = ink.straw;
    c.fillRect(-length / 2, -width / 2, length, width);
    c.strokeStyle = ink.ink;
    c.lineWidth = 0.05;
    c.globalAlpha = 0.5;
    c.beginPath();
    for (let at = -length / 2 + 0.22; at < length / 2; at += 0.24) {
      c.moveTo(at, -width / 2);
      c.lineTo(at, width / 2);
    }
    c.stroke();
    c.globalAlpha = 1;
    c.lineWidth = 0.15;
    c.beginPath();
    for (const side of [-1, 1]) {
      c.moveTo(-length / 2, (side * width) / 2);
      c.lineTo(length / 2, (side * width) / 2);
    }
    c.stroke();
    c.restore();
  }
}

/** Under the water and the roads. */
export const paintGrounds = paintPaving;
export { paintCitySketch } from "./cityPainter";

/** Ships lie on the sea, past the edge of the land: they are drawn with the quays. */
const AFLOAT = new Set<Mark>(["ship"]);
export function paintAfloat(c: Pen, ink: Ink, survey: Survey, shown: Shown) {
  if (shown.city) paintQuays(c, ink, survey);
  paintMarks(
    c,
    ink,
    survey.marks.filter(
      ({ kind, isCity }) =>
        AFLOAT.has(kind) && (isCity ? shown.city : shown.land),
    ),
  );
}
const stampsOf = (c: Pen, ink: Ink, marks: Survey["marks"]) =>
  marks.map(({ kind, x, y }) => ({
    x,
    y,
    draw: () => {
      c.save();
      c.strokeStyle = ink.ink;
      c.lineWidth = 0.1;
      c.lineJoin = c.lineCap = "round";
      c.translate(x, y + 0.5);
      MARKS[kind](c, ink);
      c.restore();
    },
  }));
function paintMarks(c: Pen, ink: Ink, marks: Survey["marks"]) {
  for (const { draw } of stampsOf(c, ink, marks)) draw();
}

/** `box` is the part of the map on this sheet, `pixels` device pixels per map unit. */
export function paintSettlements(
  c: Pen,
  ink: Ink,
  survey: Survey,
  box: readonly [number, number, number, number],
  pixels: number,
  shown: Shown,
) {
  c.save();
  c.strokeStyle = ink.ink;
  for (const field of shown.land ? survey.fields : []) {
    const { x, y, w, h, turn } = field;
    c.save();
    c.translate(x, y);
    c.rotate(turn);
    c.save();
    const plot = new Path2D();
    plot.rect(-w / 2, -h / 2, w, h);
    c.clip(plot);
    CROPS[field.crop](c, ink, field);
    c.restore();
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
    for (const fence of shown.land ? survey.fences : []) {
      c.beginPath();
      for (let i = 0; i < fence.length; i += 2)
        c.lineTo(fence[i]!, fence[i + 1]!);
      c.stroke();
    }
  }
  c.restore();
  c.save();
  if (shown.city) paintCityWalls(c, ink, survey);
  const standing = [
    ...stampsOf(
      c,
      ink,
      survey.marks.filter(
        ({ kind, isCity }) =>
          !AFLOAT.has(kind) && (isCity ? shown.city : shown.land),
      ),
    ),
    ...(shown.city ? cityStamps(c, ink, survey, pixels) : []),
  ]
    .filter(
      ({ x, y }) =>
        x > box[0] - 4 && x < box[2] + 4 && y > box[1] - 4 && y < box[3] + 6,
    )
    .sort((a, b) => a.y - b.y);
  for (const { draw } of standing) draw();
  c.restore();
}
