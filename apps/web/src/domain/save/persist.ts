/**
 * Reads and writes character saves in localStorage, the cloud and JSON files.
 * The envelope carries what the API needs to count campaign renewal: resource limits and the owned renewal rules.
 * parseStoredCharacter reads v20 synchronously. needsStoredCharacterMigration
 * identifies older records, which parseStoredCharacterAsync upgrades on demand.
 * loadCharacterFromStorage returns a promise only when a migration is needed.
 * Mirrors preserve the previous save when an older tab overwrites it with v1.
 */
import { type Character, createDefaultCharacter } from "@/types/character";
import type { ResourceLimits } from "@wrpg/campaign";
import { renewalIdsOf } from "./ownedEntries";
import {
  SAVE_VERSION,
  type SaveV21,
  characterFromSave,
  isSave,
  toSave,
} from "./saveV2";
import { recordOf } from "./storedCharacterRecord";

interface StoredCharacterIdentity {
  raceId?: string;
  classId?: string;
  schemaVersion?: number;
}

/** Older cloud listing rows may still use unqualified v1 identity IDs. */
export const normalizeStoredCharacterIdentity = async <
  T extends StoredCharacterIdentity,
>(
  summary: T,
): Promise<
  Omit<T, keyof StoredCharacterIdentity> & StoredCharacterIdentity
> => {
  const raceId =
    typeof summary.raceId === "string" ? summary.raceId : undefined;
  const classId =
    typeof summary.classId === "string" ? summary.classId : undefined;
  const hasLegacyId = [raceId, classId].some((id) => id && !id.includes(":"));
  if (!hasLegacyId || (summary.schemaVersion ?? 1) >= SAVE_VERSION) {
    return { ...summary, raceId, classId };
  }
  const { storedIdentityId } = await import("./migrations/identityId");
  return {
    ...summary,
    raceId:
      raceId === undefined ? undefined : storedIdentityId("races", raceId),
    classId:
      classId === undefined ? undefined : storedIdentityId("classes", classId),
  };
};

export const CHARACTER_STORAGE_KEY = "wow-rpg-character";
/** The last v2 save this browser wrote (older tabs don't know this key). */
export const V2_MIRROR_KEY = "wow-rpg-character:v2-mirror";
/** Mirror of the last v2 save written to a cloud document. */
export const cloudMirrorKey = (uid: string, slug: string) =>
  `wow-rpg-cloud-v2:${uid}:${slug}`;

export interface PersistedCharacterEnvelope {
  meta: {
    savedAt: string;
    saveHash: string;
    gmRev?: number;
    limits?: ResourceLimits;
    /** Owned handbook entries that change what the character regains (ownedEntries.ts). */
    renewalIds?: string[];
    schemaVersion: typeof SAVE_VERSION;
  };
  character: SaveV21;
}

const stableStringify = (value: unknown): string => {
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map((entry) => stableStringify(entry)).join(",")}]`;
  }
  const entries = Object.entries(value as Record<string, unknown>)
    .filter(([, entryValue]) => entryValue !== undefined)
    .sort(([left], [right]) => left.localeCompare(right));
  return `{${entries
    .map(
      ([key, entryValue]) =>
        `${JSON.stringify(key)}:${stableStringify(entryValue)}`,
    )
    .join(",")}}`;
};

const hashPersistedSave = (serialized: string): string => {
  let hash = 0x811c9dc5;
  for (let index = 0; index < serialized.length; index += 1) {
    hash ^= serialized.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return `fnv1a-${(hash >>> 0).toString(16).padStart(8, "0")}`;
};

/** The current envelope written everywhere. */
export const toPersistedCharacter = (
  character: Character,
  savedAt: string = new Date().toISOString(),
): PersistedCharacterEnvelope => {
  const all = toSave(character);
  // A plant or potion taken down to 0 stays on screen only so that a slip can be undone.
  const gear = all.gear.filter((item) => !item.alchemyId || item.count > 0);
  const save = { ...all, gear };
  const {
    health,
    energy,
    rage,
    stamina,
    maxPreparationPoints,
    maxDestinyPoints,
    triumph,
    runicPower,
  } = character.resources;
  return {
    meta: {
      savedAt,
      saveHash: hashPersistedSave(stableStringify({ savedAt, save })),
      schemaVersion: SAVE_VERSION,
      limits: {
        health: health.max,
        ...(energy ? { energy: energy.max } : {}),
        ...(rage ? { rage: rage.max } : {}),
        stamina: stamina.max,
        preparationPoints: maxPreparationPoints,
        destinyPoints: maxDestinyPoints,
        ...(triumph ? { triumph: triumph.max } : {}),
        ...(runicPower ? { runicPower: runicPower.max } : {}),
      },
      renewalIds: renewalIdsOf(character),
    },
    character: save,
  };
};

/** Called once per v1 → v2 migration (analytics). */
export type OnMigrated = (character: Character) => void;

export interface ParseOptions {
  /** The v2 mirror for this save slot, if newer code wrote one. */
  mirror?: unknown;
  onMigrated?: OnMigrated;
  now?: string;
}

/** Reads a current-version save synchronously, or returns null. */
export const parseStoredCharacter = (value: unknown): Character | null => {
  const record = recordOf(value);
  return isSave(record) ? characterFromSave(record) : null;
};

/** A save from before the renewal rules were counted: the API sees none of them until it is written again. */
export const needsRenewalIds = (value: unknown): boolean => {
  const meta = (value as { meta?: { renewalIds?: unknown } } | null)?.meta;
  return !Array.isArray(meta?.renewalIds);
};

/** Unversioned character records predate schemaVersion and are treated as v1. */
export const needsStoredCharacterMigration = (value: unknown): boolean => {
  const record = recordOf(value);
  if (!record) return false;
  const { schemaVersion } = record;
  return schemaVersion === undefined
    ? typeof record.name === "string"
    : typeof schemaVersion === "number" && schemaVersion < SAVE_VERSION;
};

export const parseStoredCharacterAsync = async (
  value: unknown,
  options: ParseOptions = {},
): Promise<Character | null> => {
  if (!needsStoredCharacterMigration(value)) return parseStoredCharacter(value);
  const { migrateLegacySave } = await import("./migrateLegacySave");
  const result = migrateLegacySave(value, options);
  if (result?.migratedV1) options.onMigrated?.(result.character);
  return result?.character ?? null;
};

export const createDefaultLoadedCharacter = (): Character =>
  characterFromSave(toSave(createDefaultCharacter()));

const readJson = (storage: Pick<Storage, "getItem">, key: string): unknown => {
  const raw = storage.getItem(key);
  if (!raw) return undefined;
  try {
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
};

export const loadCharacterFromStorage = (
  storage:
    | (Pick<Storage, "getItem"> & Partial<Pick<Storage, "setItem">>)
    | undefined = undefined,
  onMigrated?: OnMigrated,
): Character | Promise<Character> => {
  const useDefaultIfInvalid = (character: Character | null): Character => {
    if (character) return character;
    console.warn("Invalid stored character, using default");
    return createDefaultLoadedCharacter();
  };
  const recover = (error: unknown): Character => {
    console.error("Error loading character from storage:", error);
    return createDefaultLoadedCharacter();
  };

  try {
    const target = storage ?? globalThis.localStorage;
    if (!target) return createDefaultLoadedCharacter();
    const stored = target.getItem(CHARACTER_STORAGE_KEY);
    if (!stored) return createDefaultLoadedCharacter();
    const value: unknown = JSON.parse(stored);
    if (!needsStoredCharacterMigration(value)) {
      return useDefaultIfInvalid(parseStoredCharacter(value));
    }
    let migratedV1 = false;
    return parseStoredCharacterAsync(value, {
      mirror: readJson(target, V2_MIRROR_KEY),
      onMigrated: () => {
        migratedV1 = true;
      },
    })
      .then((character) => {
        // Another tab may have replaced this save while the chunk was loading.
        if (target.getItem(CHARACTER_STORAGE_KEY) !== stored) {
          return loadCharacterFromStorage(target, onMigrated);
        }
        if (character) {
          if (migratedV1) onMigrated?.(character);
          saveCharacterToStorage(character, target);
        }
        return useDefaultIfInvalid(character);
      })
      .catch(recover);
  } catch (error) {
    return recover(error);
  }
};

export const saveCharacterToStorage = (
  character: Character,
  storage:
    | Partial<Pick<Storage, "setItem">>
    | undefined = globalThis.localStorage,
): void => {
  if (!storage?.setItem) return;
  try {
    const serialized = JSON.stringify(toPersistedCharacter(character));
    storage.setItem(CHARACTER_STORAGE_KEY, serialized);
    storage.setItem(V2_MIRROR_KEY, serialized);
  } catch (error) {
    console.error("Error saving character to storage:", error);
  }
};

/** Remembers the v2 envelope just written to a cloud document (see the header). */
export const writeCloudMirror = (
  uid: string,
  slug: string,
  envelope: PersistedCharacterEnvelope,
  storage: Pick<Storage, "setItem"> | undefined = globalThis.localStorage,
) => {
  try {
    storage?.setItem(cloudMirrorKey(uid, slug), JSON.stringify(envelope));
  } catch {
    // Storage full or blocked: stale-tab detection is skipped for this save.
  }
};

export const readCloudMirror = (
  uid: string,
  slug: string,
  storage: Pick<Storage, "getItem"> | undefined = globalThis.localStorage,
): unknown => {
  try {
    return storage ? readJson(storage, cloudMirrorKey(uid, slug)) : undefined;
  } catch {
    return undefined;
  }
};

export const serializeCharacterForExport = (character: Character): string =>
  JSON.stringify(toPersistedCharacter(character), null, 2);
