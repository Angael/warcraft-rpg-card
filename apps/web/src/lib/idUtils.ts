/**
 * Why: provide shared label normalization and ID/slug helpers.
 * Use in: catalog building, matching, and persisted ID generation.
 * Keep out: entity-specific business rules.
 */
export const normalizeLabel = (value: string): string =>
  value.trim().toLocaleLowerCase("pl-PL");

export const toEntityId = (value: string): string =>
  normalizeLabel(value)
    .replace(/[ą]/g, "a")
    .replace(/[ć]/g, "c")
    .replace(/[ę]/g, "e")
    .replace(/[ł]/g, "l")
    .replace(/[ń]/g, "n")
    .replace(/[ó]/g, "o")
    .replace(/[ś]/g, "s")
    .replace(/[ź]/g, "z")
    .replace(/[ż]/g, "z")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .replace(/_+/g, "_");
