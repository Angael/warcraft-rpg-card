import { expect, it } from "vitest";
import { readDistance, roundDistance } from "./scale";

it.each([
  [0.5, "50 km", 100],
  [0.03, "2 km", 66.7],
  [0.004, "0,2 km", 50],
  [13, "1000 km", 76.9],
])("a bar for %d km a pixel says %s", (perPixel, label, width) => {
  const bar = roundDistance(perPixel, "km", 100);
  expect(bar.label.replace(/\s/g, " ")).toBe(label);
  expect(bar.width).toBeCloseTo(width, 0);
});

it("reads a typed distance", () => {
  expect(readDistance("12,5")).toBe(12.5);
  expect(readDistance("1 200")).toBe(1200);
  for (const text of ["", "0", "-3", "dużo"])
    expect(readDistance(text)).toBeNull();
});
