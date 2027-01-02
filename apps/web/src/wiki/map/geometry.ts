/**
 * Why: the few questions about lines and rings that the land, the painter and the tests all ask.
 * Use in: ground, cities, surveyPainter, worldMap. Keep out: anything that knows what a line stands for.
 */
import type { Line, Point } from "./worldMap";

/** Distance from a point to a line's nearest stretch; `side` is 1 on its right, -1 on its left, less past its ends. */
export function reach(line: Line, x: number, y: number, step: 2 | 3 = 2) {
  let best = Number.POSITIVE_INFINITY;
  let [side, along, index] = [0, 0, 0];
  for (let i = 0; i + step + 1 < line.length; i += step) {
    const [ax, ay] = [line[i]!, line[i + 1]!];
    const [dx, dy] = [line[i + step]! - ax, line[i + step + 1]! - ay];
    const length = dx * dx + dy * dy || 1e-6;
    const t = Math.min(
      1,
      Math.max(0, ((x - ax) * dx + (y - ay) * dy) / length),
    );
    const [px, py] = [x - ax - t * dx, y - ay - t * dy];
    const d = px * px + py * py;
    if (d >= best) continue;
    best = d;
    [along, index] = [t, i];
    side = (dx * (y - ay) - dy * (x - ax)) / Math.sqrt(length * d || 1e-6);
  }
  return { d: Math.sqrt(best), side, along, index };
}

/** Rings inside rings are holes. */
export function isInside({ x, y }: Point, rings: readonly Line[]) {
  let inside = false;
  for (const ring of rings)
    for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
      const [ax, ay, bx, by] = [ring[i]!, ring[i + 1]!, ring[j]!, ring[j + 1]!];
      if (ay > y !== by > y && x < ax + ((y - ay) / (by - ay)) * (bx - ax))
        inside = !inside;
    }
  return inside;
}

/** Where two lines cross, and which way the first one goes there. */
export function crossings(a: Line, b: Line) {
  const found: (Point & { angle: number })[] = [];
  for (let i = 0; i + 3 < a.length; i += 2)
    for (let j = 0; j + 3 < b.length; j += 2) {
      const [ax, ay, cx, cy] = [a[i]!, a[i + 1]!, b[j]!, b[j + 1]!];
      const [ux, uy] = [a[i + 2]! - ax, a[i + 3]! - ay];
      const [vx, vy] = [b[j + 2]! - cx, b[j + 3]! - cy];
      const turn = ux * vy - uy * vx;
      if (Math.abs(turn) < 1e-9) continue;
      const s = ((cx - ax) * vy - (cy - ay) * vx) / turn;
      const t = ((cx - ax) * uy - (cy - ay) * ux) / turn;
      if (s < 0 || s >= 1 || t < 0 || t >= 1) continue;
      found.push({
        x: ax + ux * s,
        y: ay + uy * s,
        angle: Math.atan2(uy, ux),
      });
    }
  return found;
}
