/**
 * Why: the arithmetic of looking at the map: where the camera may stand and how it travels from one view to another.
 * Use in: MapEngine. Keep out: the DOM and time (callers say how far along they are).
 */
import type { Box } from "./worldMap";

/** The middle of the view in map units and screen pixels per unit. */
export type View = { x: number; y: number; k: number };
export type Size = { width: number; height: number };

export const CLOSEST = 24;

/** The whole world in view. */
export const wholeScale = (frame: Size, world: Size) =>
  Math.min(frame.width / world.width, frame.height / world.height);

/** Keeps the world in the frame: no closer or further than allowed, no empty sea beyond its edge. */
export function keepInside(view: View, frame: Size, world: Size): View {
  const k = Math.min(CLOSEST, Math.max(wholeScale(frame, world), view.k));
  const along = (at: number, room: number, length: number) => {
    const half = room / k / 2;
    return half * 2 >= length
      ? length / 2
      : Math.min(length - half, Math.max(half, at));
  };
  return {
    k,
    x: along(view.x, frame.width, world.width),
    y: along(view.y, frame.height, world.height),
  };
}

export function viewOf(box: Box, frame: Size, world: Size): View {
  return keepInside(
    {
      x: (box.left + box.right) / 2,
      y: (box.top + box.bottom) / 2,
      k: Math.min(
        frame.width / (box.right - box.left),
        frame.height / (box.bottom - box.top),
      ),
    },
    frame,
    world,
  );
}

/**
 * The smoothest way between two views (van Wijk and Nuij, 2003): it rises over the map on a long way and hardly does
 * on a short one. `length` grows with the distance one perceives, so it makes a good duration.
 */
export function flight(from: View, to: View, frame: Size) {
  const rho = 1.35;
  const [w0, w1] = [frame.width / from.k, frame.width / to.k];
  const [dx, dy] = [to.x - from.x, to.y - from.y];
  const distance = Math.hypot(dx, dy);
  if (distance < 0.5) {
    const length = Math.abs(Math.log(w1 / w0)) / rho;
    return {
      length,
      at: (t: number): View => ({
        x: from.x + dx * t,
        y: from.y + dy * t,
        k: from.k * (to.k / from.k) ** t,
      }),
    };
  }
  const bend = (end: 0 | 1) => {
    const w = end ? w1 : w0;
    const b =
      (w1 ** 2 - w0 ** 2 + (end ? -1 : 1) * rho ** 4 * distance ** 2) /
      (2 * w * rho ** 2 * distance);
    return Math.log(Math.sqrt(b * b + 1) - b);
  };
  const [r0, r1] = [bend(0), bend(1)];
  const length = (r1 - r0) / rho;
  return {
    length,
    at: (t: number): View => {
      if (t >= 1) return to;
      const s = rho * t * length + r0;
      const done =
        (w0 / rho ** 2 / distance) *
        (Math.cosh(r0) * Math.tanh(s) - Math.sinh(r0));
      return {
        x: from.x + dx * done,
        y: from.y + dy * done,
        k: (from.k * Math.cosh(s)) / Math.cosh(r0),
      };
    },
  };
}

/** Screen coordinates are CSS pixels from the top left. Persist marks in world
 * units only, independent of pixel density, viewport and zoom. */
export function project(view: View, frame: Size, x: number, y: number) {
  return {
    x: (x - view.x) * view.k + frame.width / 2,
    y: (y - view.y) * view.k + frame.height / 2,
  };
}

export function unproject(view: View, frame: Size, x: number, y: number) {
  return {
    x: view.x + (x - frame.width / 2) / view.k,
    y: view.y + (y - frame.height / 2) / view.k,
  };
}
