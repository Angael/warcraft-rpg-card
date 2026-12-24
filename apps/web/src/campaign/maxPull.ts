/**
 * Why: how far a pull to the right goes in points of health, when a creature has none yet and there is no scale to read
 * it on. Slow at first, so a rat's 7 is as easy as a dragon's 500, then faster and in rounder numbers.
 * Use in: MaxPull. Keep out: pointers and React.
 */
export const MAX_PULLED = 2_000;

const roundTo = (value: number) => (value < 40 ? 1 : value < 200 ? 5 : 10);

/** Pixels to the right → maximum health; 0 = nothing set. */
export const maxFromPull = (px: number): number => {
  if (px <= 0) return 0;
  const raw = px * 0.14 + (px * px) / 1_500;
  const step = roundTo(raw);
  return Math.min(MAX_PULLED, Math.round(raw / step) * step);
};
