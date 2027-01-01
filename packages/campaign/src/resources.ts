/**
 * Validates GM resource edits and reads and writes the resources of saved characters.
 * Use in campaign resource updates. Maxima come from the sheet's save metadata. What a turn or a rest renews is in
 * renewal.ts.
 * `pendingXp` is the session XP the GM awarded and the player has not taken yet (`experience.sessionRawXP`, raw,
 * before the INT coefficient). The GM never sets it: the API adds an award to it (`parseXpAward`), and the player's
 * sheet turns it into experience.
 * `gmPu` is all the PU the GM has given the character: one entry of the save's `extraPu`, set as a total, 0 takes it back.
 * Resources the rules know (Triumf, Moc Runiczna…) have a field of their own; those the player made up are a list, and
 * an edit names one of them by its id (`custom:<id>`). Życie of a mount or a summoned creature is edited the same way
 * (`companion:<id>`).
 */
/** Built-in pools stored on the sheet as a current value and a maximum, in sidebar order. */
export const TRACKED_RESOURCE_KEYS = [
  "health",
  "energy",
  "rage",
  "stamina",
  "triumph",
  "runicPower",
] as const;
export type TrackedResourceKey = (typeof TRACKED_RESOURCE_KEYS)[number];

export const RESOURCE_FIELDS = [
  ...TRACKED_RESOURCE_KEYS,
  "destinyPoints",
  "preparationPoints",
  "gmPu",
] as const;

/** Every field an edit of the GM can carry; `RESOURCE_FIELDS` are those the GM may set directly. */
export const EDIT_FIELDS = [...RESOURCE_FIELDS, "pendingXp"] as const;

/** A resource the player made up, by its id in the save. */
export type CustomField = `custom:${string}`;
export const customField = (id: string): CustomField => `custom:${id}`;
/** The id of a player's own resource, or undefined for a field the rules know. */
export const customIdOf = (field: string): string | undefined =>
  /^custom:([\w-]{1,64})$/.exec(field)?.[1];

/** Życie of one of the character's companions, by its id in the save. */
export type CompanionField = `companion:${string}`;
export const companionField = (id: string): CompanionField => `companion:${id}`;
/** The companion's id, or undefined for any other field. */
export const companionIdOf = (field: string): string | undefined =>
  /^companion:([\w-]{1,64})$/.exec(field)?.[1];

export type KnownField = (typeof EDIT_FIELDS)[number];
export type ResourceField = KnownField | CustomField | CompanionField;
export interface ResourceEdit {
  field: ResourceField;
  value: number;
  rev: number;
  /** A turn gain can be replayed over a pending spend if the previous edit of this pool was seen. */
  gain?: { after: number; amount: number };
}
export type ResourceValues = Partial<Record<ResourceField, number>>;

export interface ResourceLimits {
  health: number;
  stamina: number;
  preparationPoints: number;
  /** Energia and Gniew: each only when the character has it. */
  energy?: number;
  rage?: number;
  /** Absent in saves older than these. */
  destinyPoints?: number;
  /** Class resources, each only when the character has it. A player's own ones keep their maximum in the save. */
  triumph?: number;
  runicPower?: number;
}

const fields: ReadonlySet<string> = new Set(RESOURCE_FIELDS);

/** PU from play, on top of those from the level and the handbook's grants. */
export interface ExtraPu {
  /** Fixed for what can be there once: the GM's award, a potion that works once in a life. */
  id: string;
  pu: number;
  /** The player's words; empty when the id says it. */
  reason: string;
}
export const MAX_EXTRA_PU = 99;
export const GM_PU_ID = "gm";

export const gmPuOf = (entries: readonly ExtraPu[] | undefined): number =>
  entries?.find(({ id }) => id === GM_PU_ID)?.pu ?? 0;

/** The list with the GM's total set; the entry keeps its place, and 0 removes it. */
export function withGmPu(entries: readonly ExtraPu[], pu: number): ExtraPu[] {
  if (!pu) return entries.filter(({ id }) => id !== GM_PU_ID);
  const entry: ExtraPu = { id: GM_PU_ID, pu, reason: "" };
  return entries.some(({ id }) => id === GM_PU_ID)
    ? entries.map((old) => (old.id === GM_PU_ID ? entry : old))
    : [...entries, entry];
}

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
    if (!fields.has(key) && !customIdOf(key) && !companionIdOf(key))
      return null;
    const field = key as ResourceField;
    const min = field === "health" ? -99_999 : 0;
    if (
      typeof value !== "number" ||
      !Number.isInteger(value) ||
      value < min ||
      value > (field === "gmPu" ? MAX_EXTRA_PU : 99_999)
    )
      return null;
    values[field] = value;
  }
  return values;
}

/** The edited fields with their values, known ones and a player's own. */
export const editedFields = (
  values: ResourceValues,
): [ResourceField, number][] =>
  Object.entries(values).filter(
    (entry): entry is [ResourceField, number] => entry[1] !== undefined,
  );

/** Missing or invalid revision metadata is treated as an unseen edit. */
export function readGmRevision(envelope: unknown): number {
  const rev = (envelope as { meta?: { gmRev?: unknown } } | null)?.meta?.gmRev;
  return typeof rev === "number" && Number.isSafeInteger(rev) && rev > 0
    ? rev
    : 0;
}

/** A resource the player made up: the app keeps its numbers and knows no rule about it. */
export interface CustomResource {
  id: string;
  name: string;
  current: number;
  max: number;
}

export interface SavedCharacter {
  schemaVersion?: number;
  activeStanceId?: string;
  resources: { health: number } & Partial<
    Record<Exclude<KnownField, "pendingXp" | "gmPu">, number>
  > & { custom?: CustomResource[] };
  experience?: { sessionRawXP?: number };
  extraPu?: ExtraPu[];
  /** `health`: null means full. */
  companions?: { id: string; health: number | null }[];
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
    rage,
    stamina,
    preparationPoints,
    destinyPoints,
    triumph,
    runicPower,
  } = limits;
  return isResourceLimit(health) &&
    isResourceLimit(stamina) &&
    isResourceLimit(preparationPoints)
    ? {
        health,
        stamina,
        preparationPoints,
        ...(isResourceLimit(energy) ? { energy } : {}),
        ...(isResourceLimit(rage) ? { rage } : {}),
        ...(isResourceLimit(destinyPoints) ? { destinyPoints } : {}),
        ...(isResourceLimit(triumph) ? { triumph } : {}),
        ...(isResourceLimit(runicPower) ? { runicPower } : {}),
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
  { pendingXp, gmPu, ...values }: ResourceValues,
): SavedCharacter {
  const known = Object.fromEntries(
    Object.entries(values).filter(
      ([field]) => !customIdOf(field) && !companionIdOf(field),
    ),
  );
  const { custom } = character.resources;
  const { companions } = character;
  return {
    ...character,
    ...(companions
      ? {
          companions: companions.map((companion) => ({
            ...companion,
            health: values[companionField(companion.id)] ?? companion.health,
          })),
        }
      : {}),
    ...(pendingXp === undefined
      ? {}
      : {
          experience: { ...character.experience, sessionRawXP: pendingXp },
        }),
    ...(gmPu === undefined
      ? {}
      : { extraPu: withGmPu(character.extraPu ?? [], gmPu) }),
    resources: {
      ...character.resources,
      ...known,
      ...(custom
        ? {
            custom: custom.map((resource) => ({
              ...resource,
              current: values[customField(resource.id)] ?? resource.current,
            })),
          }
        : {}),
    },
  };
}
