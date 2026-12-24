/**
 * Why: the geometry of drawing over a picture. Ink (strokes, arrow heads, lettering) is sized by the picture, not by the
 * screen, so a drawing looks the same on it whatever the zoom, the device or the page: the GM's page, the full-screen
 * viewer, a thumbnail. Also where a pointer is on a zoomed and turned picture, and thinning of hand-drawn strokes.
 * Use in: DrawingLayer and what is placed next to the drawing. Keep out: React, and lengths on a map (packages/campaign).
 */
import { MAX_SHAPE_POINTS } from "@wrpg/campaign";

export type Spot = [number, number];
type Size = { width: number; height: number };

/** In thousandths of the picture's longer side. */
export const INK = { stroke: 4, halo: 8, head: 20, letters: 30, length: 24 };

/** How many picture pixels one thousandth of the longer side is. */
export const inkUnit = ({ width, height }: Size) =>
  Math.max(width, height, 1) / 1000;

const round = (value: number) => Math.round(value * 10) / 10;
const within = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), Math.max(min, max));

export const pairsOf = (points: readonly number[]) => {
  const list: Spot[] = [];
  for (let i = 0; i + 1 < points.length; i += 2)
    list.push([points[i] as number, points[i + 1] as number]);
  return list;
};

/** From the screen to picture pixels, given the box the (quarter-)turned picture takes on screen. */
export const toPicture = (
  at: { clientX: number; clientY: number },
  box: { left: number; top: number; width: number; height: number },
  { width, height }: Size,
  quarterTurns: number,
): Spot => {
  const right = (at.clientX - box.left) / (box.width || 1);
  const down = (at.clientY - box.top) / (box.height || 1);
  const turned: Spot[] = [
    [right, down],
    [down, 1 - right],
    [1 - right, 1 - down],
    [1 - down, right],
  ];
  const [x, y] = turned[((quarterTurns % 4) + 4) % 4] as Spot;
  return [x * width, y * height];
};

/** A stroke that runs off the picture goes on along its edge. */
export const keepOnPicture = ([x, y]: Spot, { width, height }: Size): Spot => [
  round(within(x, 0, width)),
  round(within(y, 0, height)),
];

/** Moves a whole shape, but never off the picture. */
export const movePoints = (
  points: readonly number[],
  [dx, dy]: Spot,
  { width, height }: Size,
) => {
  const xs = points.filter((_, i) => i % 2 === 0);
  const ys = points.filter((_, i) => i % 2 === 1);
  const x = within(dx, -Math.min(...xs), width - Math.max(...xs));
  const y = within(dy, -Math.min(...ys), height - Math.max(...ys));
  return points.map((value, i) => round(value + (i % 2 ? y : x)));
};

const distanceToSegment = ([x, y]: Spot, [ax, ay]: Spot, [bx, by]: Spot) => {
  const dx = bx - ax;
  const dy = by - ay;
  const t = within(
    ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1),
    0,
    1,
  );
  return Math.hypot(x - ax - t * dx, y - ay - t * dy);
};

/** Drops the points that change the line by less than `tolerance` (Ramer–Douglas–Peucker). */
const thin = (points: Spot[], tolerance: number) => {
  const kept = new Set([0, points.length - 1]);
  const spans: [number, number][] = [[0, points.length - 1]];
  for (let span = spans.pop(); span; span = spans.pop()) {
    const [from, to] = span;
    let far = 0;
    let at = -1;
    for (let i = from + 1; i < to; i++) {
      const off = distanceToSegment(
        points[i] as Spot,
        points[from] as Spot,
        points[to] as Spot,
      );
      if (off > far) {
        far = off;
        at = i;
      }
    }
    if (at < 0 || far <= tolerance) continue;
    kept.add(at);
    spans.push([from, at], [at, to]);
  }
  return points.filter((_, i) => kept.has(i));
};

/** A pen stroke as it is saved: no visible change, and never more points than one shape may have. */
export const thinStroke = (points: readonly number[], tolerance: number) => {
  let list = pairsOf(points);
  let step = tolerance;
  do {
    list = thin(list, step);
    step *= 1.6;
  } while (list.length > MAX_SHAPE_POINTS);
  return list.flat();
};

export const straightPath = (points: readonly number[]) =>
  pairsOf(points)
    .map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`)
    .join("");

/** A pen stroke: curves through the middles of its legs, so it has no corners. */
export const smoothPath = (points: readonly number[]) => {
  const list = pairsOf(points);
  if (list.length < 3) return straightPath(points);
  const [first] = list as [Spot];
  let d = `M${first[0]} ${first[1]}`;
  for (let i = 1; i < list.length - 1; i++) {
    const [x, y] = list[i] as Spot;
    const [nx, ny] = list[i + 1] as Spot;
    const isLast = i === list.length - 2;
    d += `Q${x} ${y} ${isLast ? nx : round((x + nx) / 2)} ${isLast ? ny : round((y + ny) / 2)}`;
  }
  return d;
};

/** Where a line's length is written: beside the middle of its longest leg, whole on the picture. */
export const lengthSpot = (
  points: readonly number[],
  label: string,
  size: Size,
) => {
  const unit = inkUnit(size);
  const list = pairsOf(points);
  let best = -1;
  let spot: Spot = [0, 0];
  for (let i = 1; i < list.length; i++) {
    const [ax, ay] = list[i - 1] as Spot;
    const [bx, by] = list[i] as Spot;
    const length = Math.hypot(bx - ax, by - ay);
    if (length <= best) continue;
    best = length;
    const nx = (ay - by) / (length || 1);
    const ny = (bx - ax) / (length || 1);
    const side = ny > 0 ? -1 : 1;
    // A steep line needs more room: the words lie across it.
    const half = label.length * INK.length * 0.27 * unit;
    const off = INK.length * unit + Math.abs(nx) * half;
    spot = [(ax + bx) / 2 + nx * side * off, (ay + by) / 2 + ny * side * off];
  }
  const half = label.length * INK.length * 0.28 * unit;
  return {
    x: within(spot[0], half, size.width - half),
    y: within(spot[1], INK.length * unit, size.height - INK.length * unit),
  };
};
