/**
 * Validates GM resource edits and reads and writes the resources of saved characters.
 * Use in campaign resource updates. Maxima come from the sheet's save metadata. What a turn or a rest renews is in
 * renewal.ts.
 * `pendingXp` is the session XP the GM awarded and the player has not taken yet (`experience.sessionRawXP`, raw,
 * before the INT coefficient). The GM never sets it: the API adds an award to it (`parseXpAward`), and the player's
 * sheet turns it into experience.
 */
export const RESOURCE_FIELDS = [
  "health",
  "energy",
  "secondPool",
  "stamina",
  "other",
  "destinyPoints",
  "preparationPoints",
] as const;

/** Every field an edit of the GM can carry; `RESOURCE_FIELDS` are those the GM may set directly. */
export const EDIT_FIELDS = [...RESOURCE_FIELDS, "pendingXp"] as const;

export type ResourceField = (typeof EDIT_FIELDS)[number];
export interface ResourceEdit {
  field: ResourceField;
  value: number;
  rev: number;
}
export type ResourceValues = Partial<Record<ResourceField, number>>;

export interface ResourceLimits {
  health: number;
  energy: number;
  stamina: number;
  preparationPoints: number;
  /** Energia beside Gniew or Gniew beside Energia; absent when the character has one of them. */
  secondPool?: number;
  /** Absent in saves older than these. */
  destinyPoints?: number;
  /** The class resource; a player's own extra resource keeps its maximum in the save. */
  other?: number;
}

const fields: ReadonlySet<string> = new Set(RESOURCE_FIELDS);

export const MAX_XP_AWARD = 9_999;

export interface XpAward {
  /** Raw session XP, before each character's INT coefficient. */
  xp: number;
  participantIds: string[];
}

export function parseXpAward(body: unknown): XpAward | null {
  const { xp, participantIds } = (body ?? {}) as Partial<
    Record<keyof XpAward, unknown>
  >;
  if (
    typeof xp !== "number" ||
    !Number.isInteger(xp) ||
    xp < 1 ||
    xp > MAX_XP_AWARD ||
    !Array.isArray(participantIds) ||
    !participantIds.length ||
    participantIds.length > 50 ||
    !participantIds.every((id) => typeof id === "string")
  )
    return null;
  return { xp, participantIds: [...new Set(participantIds as string[])] };
}

/** XP the GM awarded that waits in the save. */
export function pendingXpOf(character: unknown): number {
  const xp = (character as SavedCharacter | null)?.experience?.sessionRawXP;
  return typeof xp === "number" && Number.isFinite(xp) && xp > 0 ? xp : 0;
}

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

export interface SavedCharacter {
  resources: { health: number } & Partial<
    Record<Exclude<ResourceField, "other" | "pendingXp">, number>
  > & {
      other?: { name?: string; current?: number; max?: number };
      energyName?: string;
    };
  experience?: { sessionRawXP?: number };
}

function isResourceLimit(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

export function readResourceLimits(envelope: unknown): ResourceLimits | null {
  const limits = (
    envelope as {
      meta?: { limits?: Partial<Record<keyof ResourceLimits, unknown>> };
    } | null
  )?.meta?.limits;
  if (!limits) return null;
  const {
    health,
    energy,
    secondPool,
    stamina,
    preparationPoints,
    destinyPoints,
    other,
  } = limits;
  return isResourceLimit(health) &&
    isResourceLimit(energy) &&
    isResourceLimit(stamina) &&
    isResourceLimit(preparationPoints)
    ? {
        health,
        energy,
        stamina,
        preparationPoints,
        ...(isResourceLimit(secondPool) ? { secondPool } : {}),
        ...(isResourceLimit(destinyPoints) ? { destinyPoints } : {}),
        ...(isResourceLimit(other) ? { other } : {}),
      }
    : null;
}

/** Handbook entries the character owns that change its renewal, as its sheet last saved them. */
export function readRenewalIds(envelope: unknown): string[] {
  const ids = (envelope as { meta?: { renewalIds?: unknown } } | null)?.meta
    ?.renewalIds;
  return Array.isArray(ids)
    ? ids.filter((id): id is string => typeof id === "string")
    : [];
}

export const isRageName = (name: string): boolean => /gniew/i.test(name);

/** Whether the main pool is Gniew. The second pool, if the save has one, is then Energia, and the other way round. */
export function isRagePool(character: unknown): boolean {
  const name = (character as SavedCharacter | null)?.resources?.energyName;
  return typeof name === "string" && isRageName(name);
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
  { other, pendingXp, ...values }: ResourceValues,
): SavedCharacter {
  return {
    ...character,
    ...(pendingXp === undefined
      ? {}
      : {
          experience: { ...character.experience, sessionRawXP: pendingXp },
        }),
    resources: {
      ...character.resources,
      ...values,
      ...(other === undefined
        ? {}
        : { other: { ...character.resources.other, current: other } }),
    },
  };
}
