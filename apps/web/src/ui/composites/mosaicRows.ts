/**
 * Why: the row layout behind `ImageMosaic`, kept pure so it can be unit-tested and simulated over real
 * image sets. Use in: ImageMosaic only.
 */

/** Gap between tiles and around the stage edge, px. */
export const MOSAIC_GAP = 6;
const GAP = MOSAIC_GAP;

/**
 * Splits images (in order) into rows. Each row is stretched to `width`, which fixes its height. Picks the
 * fewest rows in which no row is lower than `min` (fewer rows = less vertical space), and among those the
 * one whose rows come closest to `max` (bigger pictures). Rows taller than `max` are capped and centered.
 * If no layout keeps every row above `min`, takes the one with the tallest lowest row.
 */
export function partitionRows(
  aspects: readonly number[],
  width: number,
  min: number,
  max: number,
): number[][] {
  const n = aspects.length;
  if (n <= 1) return [aspects.map((_, i) => i)];
  const limit = Math.min(n, 10);
  const rowHeight = (r: number[]) =>
    (width - GAP * (r.length - 1)) / r.reduce((a, i) => a + aspects[i], 0);
  let best: number[][] = [];
  let bestKey: [number, number, number] = [1, 0, 0];
  // Exhaustive over the n-1 possible breaks: 2^(n-1) layouts, trivial for a few images.
  for (let mask = 0; mask < 1 << (limit - 1); mask++) {
    const rows: number[][] = [[0]];
    for (let i = 1; i < limit; i++) {
      if (mask & (1 << (i - 1))) rows.push([]);
      rows[rows.length - 1].push(i);
    }
    const heights = rows.map(rowHeight);
    const lowest = Math.min(...heights);
    // Shortfall from max, plus a little for capped width left empty; ratio-based so sizes compare fairly.
    const cost = heights.reduce(
      (a, h) =>
        a +
        Math.log(max / Math.min(h, max)) ** 2 +
        0.2 * Math.log(Math.max(h, max) / max) ** 2,
      0,
    );
    // Sort key: feasible first, then fewer rows, then lower cost; infeasible ones by tallest lowest row.
    const key: [number, number, number] =
      lowest >= min ? [0, rows.length, cost] : [1, -lowest, 0];
    if (
      !best.length ||
      key[0] < bestKey[0] ||
      (key[0] === bestKey[0] &&
        (key[1] < bestKey[1] || (key[1] === bestKey[1] && key[2] < bestKey[2])))
    ) {
      best = rows;
      bestKey = key;
    }
  }
  if (limit < n) best.push(aspects.slice(limit).map((_, i) => limit + i));
  return best;
}
