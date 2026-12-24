import { MAX_SHAPE_POINTS } from "@wrpg/campaign";
import { describe, expect, it } from "vitest";
import {
  keepOnPicture,
  lengthSpot,
  movePoints,
  pairsOf,
  smoothPath,
  thinStroke,
  toPicture,
} from "./ink";

const size = { width: 400, height: 200 };

describe("toPicture", () => {
  // The same corner of the picture (its top left) after every quarter turn.
  it.each([
    [0, 10, 20],
    [1, 110, 20],
    [2, 210, 120],
    [3, 10, 220],
  ])("finds the top left corner turned %i times", (turns, x, y) => {
    const isSideways = turns % 2 === 1;
    const box = {
      left: 10,
      top: 20,
      width: isSideways ? 100 : 200,
      height: isSideways ? 200 : 100,
    };
    const [px, py] = toPicture({ clientX: x, clientY: y }, box, size, turns);
    expect(px).toBeCloseTo(0);
    expect(py).toBeCloseTo(0);
  });
});

it("keeps a stroke that runs off the picture on its edge", () => {
  expect(keepOnPicture([-30, 250], size)).toEqual([0, 200]);
});

it("moves a shape only as far as the picture goes", () => {
  expect(movePoints([10, 10, 60, 40], [500, -100], size)).toEqual([
    350, 0, 400, 30,
  ]);
});

describe("thinStroke", () => {
  it("drops what does not change the line and keeps its corners", () => {
    expect(thinStroke([0, 0, 5, 0.1, 10, 0, 10, 10], 1)).toEqual([
      0, 0, 10, 0, 10, 10,
    ]);
  });
  it("never saves more points than one shape may have", () => {
    const scribble = Array.from({ length: 6000 }, (_, i) =>
      i % 2 ? Math.sin(i) * 100 : i,
    );
    const kept = thinStroke(scribble, 0.1);
    expect(kept.length / 2).toBeLessThanOrEqual(MAX_SHAPE_POINTS);
    expect(kept.slice(0, 2)).toEqual(scribble.slice(0, 2));
    expect(kept.slice(-2)).toEqual(scribble.slice(-2));
  });
  it("keeps a dot", () => {
    expect(thinStroke([5, 5, 5, 5], 1)).toEqual([5, 5, 5, 5]);
  });
});

it("a smooth stroke starts and ends where the pen did", () => {
  const d = smoothPath([0, 0, 10, 10, 20, 0, 30, 10]);
  expect(d).toMatch(/^M0 0Q/);
  expect(d).toMatch(/30 10$/);
});

it("writes a length whole on the picture, also for a line along its edge", () => {
  const { x, y } = lengthSpot([0, 0, 0, 200], "100 km · ~3,5 dnia", size);
  expect(x).toBeGreaterThan(20);
  expect(y).toBeGreaterThan(0);
  expect(pairsOf([x, y])).toHaveLength(1);
});
