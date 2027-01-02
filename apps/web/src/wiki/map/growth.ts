/** Shared placement rules for the tile painter. Neighbours must agree even across tile edges. */
import { chance } from "./ground";

// One rotated field per cell. Its half diagonal including the rim is under 0.62 widths.
export const plotCell = 7;
export function plotAt(column: number, row: number) {
  const luck = (salt: number) => chance(column, row, 400 + salt);
  const width = 2.6 + luck(1) * 1.6;
  const margin = width * 0.62;
  const center = (index: number, n: number) =>
    index * plotCell + margin + n * (plotCell - 2 * margin);
  return {
    x: center(column, luck(2)),
    y: center(row, luck(3)),
    width,
    shape: luck(4),
    roll: luck(5),
  };
}

/** The mask is RGBA at half map resolution. Include the crown and the foot. */
export function clearOfWays(
  mask: Uint8ClampedArray,
  stride: number,
  x: number,
  y: number,
  size: number,
) {
  for (
    let j = Math.floor((y - 1.3 * size) / 2);
    j <= Math.floor((y + 0.2 * size) / 2);
    j++
  )
    for (
      let i = Math.floor((x - 0.7 * size) / 2);
      i <= Math.floor((x + 0.7 * size) / 2);
      i++
    )
      if (mask[(j * stride + i) * 4 + 3]) return false;
  return true;
}
