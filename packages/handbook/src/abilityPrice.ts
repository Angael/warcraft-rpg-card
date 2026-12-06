/**
 * Why: one place for the PU price of a book ability. The handbook rule ("ZASADY WYKUPYWANIA
 * ZDOLNOŚCI"): Krąg I costs 1 PU, Krąg II 2 PU; a Krąg III price varies and is printed with each
 * ability, as is any other price ("[N PU]", "[Brak kosztu PU]" → `puCost`).
 * Use in: the generator's checks and the sheet's buy book (via the ability text index).
 */
export const CIRCLE_DEFAULT_PU: Readonly<Record<number, number>> = {
  1: 1,
  2: 2,
};

/** Printed `puCost`, else the circle's default; undefined when neither gives one (Krąg III unprinted). */
export const abilityPuPrice = (entry: {
  puCost?: number;
  circle?: number;
}): number | undefined =>
  entry.puCost ??
  (entry.circle !== undefined ? CIRCLE_DEFAULT_PU[entry.circle] : undefined);
