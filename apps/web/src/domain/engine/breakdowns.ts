/** Per-source numeric totals shared by sheet derivation and combat breakdowns. */
export interface Contribution {
  sourceId: string;
  amount: number;
}

export interface Breakdown {
  total: number;
  parts: Contribution[];
}

export const emptyBreakdown = (): Breakdown => ({ total: 0, parts: [] });

export const addPart = (
  target: Breakdown,
  sourceId: string,
  amount: number | undefined,
) => {
  if (!amount) return;
  target.total += amount;
  const existing = target.parts.find((part) => part.sourceId === sourceId);
  if (existing) existing.amount += amount;
  else target.parts.push({ sourceId, amount });
};
