/**
 * Why: Polish has three count forms; every "2 tury" / "5 tur" picks its word here.
 * Use in: any counted noun or verb shown to the player.
 */

/** The form for `n`: 1 → one, 2–4 (not 12–14) and fractions → few, else many. */
export const plural = (n: number, one: string, few: string, many: string) => {
  if (!Number.isInteger(n)) return few;
  if (n === 1) return one;
  const units = n % 10;
  const tens = n % 100;
  return units >= 2 && units <= 4 && (tens < 12 || tens > 14) ? few : many;
};
