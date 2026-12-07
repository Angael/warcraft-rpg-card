/**
 * Why: provide shared label normalization.
 * Use in: matching names from old saves (domain/save/v1).
 * Keep out: entity-specific business rules.
 */
export const normalizeLabel = (value: string): string =>
  value.trim().toLocaleLowerCase("pl-PL");
