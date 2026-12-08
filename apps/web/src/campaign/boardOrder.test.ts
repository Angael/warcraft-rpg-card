import type { Participant } from "@wrpg/campaign";
import { describe, expect, it } from "vitest";
import {
  BENCH_EDGE,
  beforeByInitiative,
  nearestSlot,
  placeOver,
  slotTop,
} from "./boardOrder";

describe("placeOver", () => {
  const column = ["a", "b", BENCH_EDGE, "x", "y"];
  it("reorders inside a list", () => {
    expect(placeOver(column, "b", "a")).toEqual({
      to: "table",
      beforeId: "a",
      position: 1,
      count: 2,
    });
    expect(placeOver(column, "x", "y")).toEqual({
      to: "bench",
      beforeId: null,
      position: 2,
      count: 2,
    });
  });
  it("changes the list at the title of the bench", () => {
    expect(placeOver(column, "a", BENCH_EDGE)).toEqual({
      to: "bench",
      beforeId: "x",
      position: 1,
      count: 3,
    });
    expect(placeOver(column, "y", BENCH_EDGE)).toEqual({
      to: "table",
      beforeId: null,
      position: 3,
      count: 3,
    });
    expect(placeOver(column, "y", "b")).toMatchObject({
      to: "table",
      beforeId: "b",
    });
  });
  it("reaches an empty bench and an empty table", () => {
    expect(placeOver(["a", BENCH_EDGE], "a", BENCH_EDGE)).toMatchObject({
      to: "bench",
      beforeId: null,
    });
    expect(placeOver([BENCH_EDGE, "x"], "x", BENCH_EDGE)).toMatchObject({
      to: "table",
      beforeId: null,
    });
  });
  it("is null when the row is gone", () => {
    expect(placeOver(column, "gone", "a")).toBeNull();
  });
});

describe("nearestSlot", () => {
  // Heights 60, 180 and 60 with gaps of 10.
  const boxes = [
    { top: 0, height: 60 },
    { top: 70, height: 180 },
    { top: 260, height: 60 },
  ];
  it("knows where the slot opens among rows of different heights", () => {
    expect(slotTop(boxes, 0, 1)).toBe(190);
    expect(slotTop(boxes, 1, 0)).toBe(0);
    expect(slotTop(boxes, 1, 2)).toBe(140);
  });
  it("switches half way to the next slot and only once", () => {
    const seen = Array.from({ length: 400 }, (_, top) =>
      nearestSlot(boxes, 0, top, 3),
    );
    expect(seen.indexOf(1)).toBe(96);
    expect(seen).toEqual([...seen].sort((a, b) => a - b));
  });
  it("does not leave the allowed items", () => {
    expect(nearestSlot(boxes, 0, 1000, 2)).toBe(1);
  });
});

describe("beforeByInitiative", () => {
  const someone = (
    id: string,
    initiative: number | null,
    kind: Participant["kind"] = "enemy",
  ): Participant => ({
    id,
    kind,
    initiative,
    inCombat: true,
    statuses: [],
    ended: [],
  });
  const table = [
    someone("sali", 18, "character"),
    someone("ghul", 12),
    someone("zhaara", 7, "character"),
    someone("wilk", null),
  ];
  it.each([
    [20, "sali"],
    [18, "ghul"],
    [12, "zhaara"],
    [3, "wilk"],
    [null, null],
  ])("initiative %s plays before %s", (initiative, before) => {
    expect(beforeByInitiative(table, someone("new", initiative))).toBe(before);
  });
});
