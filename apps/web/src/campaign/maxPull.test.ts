import { expect, test } from "vitest";
import { MAX_PULLED, maxFromPull } from "./maxPull";

test("a pull never goes back, starts slowly and reaches a dragon", () => {
  const seen = Array.from({ length: 1_200 }, (_, px) => maxFromPull(px));
  expect(seen).toEqual([...seen].sort((a, b) => a - b));
  // Every small number can be hit.
  for (let max = 1; max < 40; max++) expect(seen).toContain(max);
  expect(maxFromPull(-50)).toBe(0);
  expect(maxFromPull(100)).toBeLessThan(25);
  expect(maxFromPull(800)).toBeGreaterThan(400);
  expect(maxFromPull(100_000)).toBe(MAX_PULLED);
});
