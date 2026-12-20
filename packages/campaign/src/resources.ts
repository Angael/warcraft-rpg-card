/**
 * Validates GM resource edits and calculates turn, combat and rest renewal for saved characters.
 * Use in campaign resource updates. Maxima come from the sheet's save metadata.
 * `pendingXp` is the session XP the GM awarded and the player has not taken yet (`experience.sessionRawXP`, raw,
 * before the INT coefficient). The GM never sets it: the API adds an award to it (`parseXpAward`), and the player's
 * sheet turns it into experience.
 */
import type { CombatState } from "./combat.ts";

export const RESOURCE_FIELDS = [
  "health",
  "energy",
  "stamina",
  "other",
  "destinyPoints",
  "preparationPoints",
] as const;

/** Every field an edit of the GM can carry; `RESOURCE_FIELDS` are those the GM may set directly. */
export const EDIT_FIELDS = [...RESOURCE_FIELDS, "pendingXp"] as const;

export type ResourceField = (typeof EDIT_FIELDS)[number];
/** The owner receives the battle snapshot and pool edits under the same revision. */
export type ResourceEdit =
  | { field: ResourceField; value: number; rev: number }
  | { field: "battle"; value: CombatState; rev: number };
export type ResourceValues = Partial<Record<ResourceField, number>>;

export interface ResourceLimits {
  health: number;
  energy: number;
  stamina: number;
  preparationPoints: number;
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

interface SavedCharacter {
  resources: { health: number } & Partial<
    Record<Exclude<ResourceField, "other" | "pendingXp">, number>
  > & { other?: { current?: number }; energyName?: string };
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
  const { health, energy, stamina, preparationPoints } = limits;
  return isResourceLimit(health) &&
    isResourceLimit(energy) &&
    isResourceLimit(stamina) &&
    isResourceLimit(preparationPoints)
    ? { health, energy, stamina, preparationPoints }
    : null;
}

export function isRagePool(character: unknown): boolean {
  const name = (character as SavedCharacter | null)?.resources?.energyName;
  return typeof name === "string" && /gniew/i.test(name);
}

export function turnStartValues(
  character: unknown,
  limits: ResourceLimits | null,
  amount = 1,
): ResourceValues {
  const resources = (character as SavedCharacter | null)?.resources;
  if (!resources) return {};
  const current = resources.energy ?? 0;
  const energy = Math.min(
    current + amount,
    limits?.energy ?? Number.POSITIVE_INFINITY,
  );
  return energy > current ? { energy } : {};
}

export function fightEndValues(character: unknown): ResourceValues {
  const energy = (character as SavedCharacter | null)?.resources?.energy ?? 0;
  return isRagePool(character) && energy > 0 ? { energy: 0 } : {};
}

const TURNS_PER_MINUTE = 10;
const MINUTES_PER_HEALTH = 8 * 60;
export const MAX_TIME_MINUTES = 7 * 24 * 60;

export function parseTimePassed(
  body: unknown,
): { minutes: number; newDay: boolean } | null {
  const { minutes, newDay = false } = (body ?? {}) as {
    minutes?: unknown;
    newDay?: unknown;
  };
  return typeof minutes === "number" &&
    Number.isInteger(minutes) &&
    minutes >= 1 &&
    minutes <= MAX_TIME_MINUTES &&
    typeof newDay === "boolean"
    ? { minutes, newDay }
    : null;
}

export function timePassedValues(
  character: unknown,
  limits: ResourceLimits | null,
  { minutes, newDay }: { minutes: number; newDay: boolean },
): ResourceValues {
  const resources = (character as SavedCharacter | null)?.resources;
  if (!resources) return {};
  const rage = isRagePool(character);
  const values: ResourceValues = {};
  if (rage && (resources.energy ?? 0) !== 0) values.energy = 0;
  if (!limits) return values;

  const restore = (field: keyof ResourceLimits, amount: number) => {
    const current = resources[field] ?? 0;
    const next = Math.min(current + amount, limits[field]);
    if (next > current) values[field] = next;
  };
  if (!rage) restore("energy", minutes * TURNS_PER_MINUTE);
  restore("stamina", minutes);
  restore("health", Math.floor(minutes / MINUTES_PER_HEALTH));
  if (newDay && (resources.preparationPoints ?? 0) < limits.preparationPoints)
    values.preparationPoints = limits.preparationPoints;
  return values;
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
