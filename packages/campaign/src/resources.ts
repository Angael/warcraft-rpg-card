/**
 * Validates GM resource edits and applies them to saved inputs without deriving character rules.
 * Only current values: a character's maxima come from its sheet, never from the GM.
 */
export const RESOURCE_FIELDS = [
  "health",
  "energy",
  "stamina",
  "other",
  "destinyPoints",
] as const;

export type ResourceField = (typeof RESOURCE_FIELDS)[number];
export interface ResourceEdit {
  field: ResourceField;
  value: number;
  rev: number;
}
export type ResourceValues = Partial<Record<ResourceField, number>>;

const fields: ReadonlySet<string> = new Set(RESOURCE_FIELDS);

export function parseResourceValues(body: unknown): ResourceValues | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const entries = Object.entries(body);
  if (!entries.length) return null;
  const values: ResourceValues = {};
  for (const [key, value] of entries) {
    if (!fields.has(key)) return null;
    const field = key as ResourceField;
    const min = field === "health" ? -99_999 : 0;
    if (
      typeof value !== "number" ||
      !Number.isInteger(value) ||
      value < min ||
      value > 99_999
    )
      return null;
    values[field] = value;
  }
  return values;
}

/** Missing or invalid revision metadata is treated as an unseen edit. */
export function readGmRevision(envelope: unknown): number {
  const rev = (envelope as { meta?: { gmRev?: unknown } } | null)?.meta?.gmRev;
  return typeof rev === "number" && Number.isSafeInteger(rev) && rev > 0
    ? rev
    : 0;
}

interface SavedCharacter {
  resources: { health: number } & Partial<
    Record<Exclude<ResourceField, "other">, number>
  > & { other?: { current?: number } };
}

export function canEditResources(
  character: unknown,
): character is SavedCharacter {
  return (
    typeof (character as Partial<SavedCharacter> | null)?.resources?.health ===
    "number"
  );
}

export function applyResourceValues(
  character: SavedCharacter,
  { other, ...values }: ResourceValues,
): SavedCharacter {
  return {
    ...character,
    resources: {
      ...character.resources,
      ...values,
      ...(other === undefined
        ? {}
        : { other: { ...character.resources.other, current: other } }),
    },
  };
}
