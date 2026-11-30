import { describe, expect, it } from "vitest";
import { MOSAIC_GAP, partitionRows } from "./mosaicRows";

const height = (a: number[], w: number, r: number[]) =>
  (w - MOSAIC_GAP * (r.length - 1)) / r.reduce((s, i) => s + a[i], 0);

describe("partitionRows", () => {
  it("keeps one image in one row", () => {
    expect(partitionRows([0.6], 800, 150, 300)).toEqual([[0]]);
  });

  it("keeps order and uses every image once", () => {
    const rows = partitionRows(
      [0.62, 0.77, 1.3, 1.37, 0.52, 1.89],
      760,
      150,
      210,
    );
    expect(rows.flat()).toEqual([0, 1, 2, 3, 4, 5]);
  });

  it("uses one row when it stays tall enough", () => {
    expect(partitionRows([1, 1, 1], 900, 150, 300)).toEqual([[0, 1, 2]]);
  });

  it("splits rather than shrink a row below the minimum", () => {
    const a = [0.62, 0.77, 1.3, 1.37, 0.52, 1.89];
    const rows = partitionRows(a, 760, 150, 210);
    expect(rows.length).toBe(2);
    for (const r of rows) expect(height(a, 760, r)).toBeGreaterThanOrEqual(150);
  });

  it("falls back to the tallest lowest row when nothing fits", () => {
    // Two panoramas at a narrow width can never reach 200px; each gets its own row.
    expect(partitionRows([4, 4], 300, 200, 300)).toEqual([[0], [1]]);
  });
});
