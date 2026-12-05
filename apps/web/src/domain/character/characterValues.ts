/** Small value normalisers shared by the v1 load path and the v2 save hydration. */
export const normalizeResourceValue = (value: number): number => {
  return Math.max(0, Math.floor(value));
};

export const normalizeHealthCurrentValue = (
  value: number,
  maxHealth: number,
): number => {
  if (!Number.isFinite(value)) return 0;
  const normalizedMaxHealth = Math.max(1, Math.floor(maxHealth));
  const deathThreshold = Math.floor(10 + normalizedMaxHealth / 2);
  return Math.max(
    -deathThreshold,
    Math.min(Math.floor(value), normalizedMaxHealth),
  );
};

export const normalizeNonNegativeValue = (value: number): number => {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, value);
};
