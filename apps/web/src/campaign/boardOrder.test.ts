import { describe, expect, it } from "vitest";
import { nearestSlot, stepPlace } from "./boardOrder";

describe("nearestSlot", () => {
  it("switches half way to the next place and only once", () => {
    const seen = Array.from({ length: 400 }, (_, top) =>
      nearestSlot([0, 70, 260], top),
    );
    expect(seen.indexOf(1)).toBe(36);
    expect(seen.indexOf(2)).toBe(166);
    expect(seen).toEqual([...seen].sort((a, b) => a - b));
  });
  it("stays inside the list", () => {
    expect(nearestSlot([6, 80], -500)).toBe(0);
    expect(nearestSlot([6, 80], 5000)).toBe(1);
    expect(nearestSlot([6], 300)).toBe(0);
  });
});

describe("stepPlace", () => {
  const others = { table: 2, bench: 1 };
  it("moves inside a list", () => {
    expect(stepPlace({ to: "table", index: 0 }, 1, others, true)).toEqual({
      to: "table",
      index: 1,
    });
  });
  it("goes behind the screen and back", () => {
    expect(stepPlace({ to: "table", index: 2 }, 1, others, true)).toEqual({
      to: "bench",
      index: 0,
    });
    expect(stepPlace({ to: "bench", index: 0 }, -1, others, true)).toEqual({
      to: "table",
      index: 2,
    });
  });
  it("stops at both ends, and a player's character at the end of the table", () => {
    expect(stepPlace({ to: "table", index: 0 }, -1, others, true)).toBeNull();
    expect(stepPlace({ to: "bench", index: 1 }, 1, others, true)).toBeNull();
    expect(stepPlace({ to: "table", index: 2 }, 1, others, false)).toBeNull();
  });
});
