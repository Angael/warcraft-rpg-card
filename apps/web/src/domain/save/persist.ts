/**
 * Why: read and write saves in every place they live (localStorage,
 * cloud, JSON export/import) during the v1 → v2 rollout (#35).
 * - Writes are always the latest version (v7): `{ meta: { savedAt, saveHash,
 *   schemaVersion: 7 }, character: SaveV7 }`. `character` keeps name/raceId/classId/
 *   characterImageUrl at the top, so the cloud character list reads it unchanged.
 * - Reads accept v7, v6, v5, v4, v3, v2 and v1 (schemaVersion missing or 1). A v3 record
 *   goes through ./migrations/v3ToV4.ts, a v2 record through v2ToV3 first. The v4,
 *   v5 and v6 steps finish the upgrade to v7. A v1 record is migrated (./migrateV1.ts, which ends with the same steps)
 *   and the report is stored in the save.
 * Older open tabs: a tab opened before the deploy keeps running v1 code and
 *   may still write a v1 save under the same localStorage key or cloud
 *   document (it never re-reads storage, so it can't load v2). Newer code
 *   writes a mirror of every v2 save next to it (localStorage
 *   `V2_MIRROR_KEY`, or `cloudMirrorKey(uid, slug)` for a cloud character).
 *   On load, a v1 record next to a v2 mirror means an older tab wrote after
 *   us: the v1 record is the player's latest edit, so it is migrated again,
 *   but the report gets a `staleTabWrite` item and the replaced v2 save is
 *   kept in `migration.replacedV2`. So an old tab's write is never silently
 *   taken for the whole truth, and v2-only data (modifiers added since)
 *   stays recoverable. Without a mirror (another device) a v1 record is
 *   just migrated (and reported) like a first migration.
 * Use in: the character store, characterSync, useAuthStore.
 * Keep out: Cloud API calls (store/cloudCharacterRepository.ts) and the
 *   save shape (./saveV2.ts).
 */
import {
  CHARACTER_SCHEMA_VERSION,
  type Character,
  createDefaultCharacter,
} from "@/types/character";
import type { MigrationReportItem } from "@/types/saveMigration";
import { migrateV1 } from "./migrateV1";
import { storedIdentityId } from "./migrations/identityId";
import { migrateV2ToV3 } from "./migrations/v2ToV3";
import { migrateV3ToV4 } from "./migrations/v3ToV4";
import { migrateV4ToV5 } from "./migrations/v4ToV5";
import { migrateV5ToV6 } from "./migrations/v5ToV6";
import { migrateV6ToV7 } from "./migrations/v6ToV7";
import {
  SAVE_VERSION,
  type SaveV7,
  characterFromSave,
  isSave,
  isSaveV2,
  isSaveV3,
  isSaveV4,
  isSaveV5,
  isSaveV6,
  toSave,
} from "./saveV2";
import { parseV1Character } from "./v1/persistence";

interface StoredCharacterIdentity {
  raceId?: string;
  classId?: string;
}

/** Normalizes identity metadata from cloud listings, which can include older saves. */
export const normalizeStoredCharacterIdentity = <
  T extends StoredCharacterIdentity,
>(
  summary: T,
): Omit<T, keyof StoredCharacterIdentity> & StoredCharacterIdentity => ({
  ...summary,
  raceId:
    typeof summary.raceId === "string"
      ? storedIdentityId("races", summary.raceId)
      : undefined,
  classId:
    typeof summary.classId === "string"
      ? storedIdentityId("classes", summary.classId)
      : undefined,
});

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
    schemaVersion: typeof SAVE_VERSION;
  };
  character: SaveV7;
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

/** The v7 envelope written everywhere. */
export const toPersistedCharacter = (
  character: Character,
  savedAt: string = new Date().toISOString(),
): PersistedCharacterEnvelope => {
  const save = toSave(character);
  return {
    meta: {
      savedAt,
      saveHash: hashPersistedSave(stableStringify({ savedAt, save })),
      schemaVersion: SAVE_VERSION,
    },
    character: save,
  };
};

const recordOf = (value: unknown): Record<string, unknown> | null => {
  if (!value || typeof value !== "object") return null;
  const candidate = value as { character?: unknown };
  if (candidate.character && typeof candidate.character === "object")
    return candidate.character as Record<string, unknown>;
  return value as Record<string, unknown>;
};

const savedAtOf = (value: unknown): string | undefined => {
  const meta = (value as { meta?: { savedAt?: unknown } } | null)?.meta;
  return typeof meta?.savedAt === "string" ? meta.savedAt : undefined;
};

/** Called once per v1 → v2 migration (analytics). */
export type OnMigrated = (character: Character) => void;

export interface ParseOptions {
  /** The v2 mirror for this save slot, if newer code wrote one. */
  mirror?: unknown;
  onMigrated?: OnMigrated;
  now?: string;
}

/** Reads a stored or imported save (v2, or v1 migrated); null when it isn't one. */
export const parseStoredCharacter = (
  value: unknown,
  options: ParseOptions = {},
): Character | null => {
  const record = recordOf(value);
  if (!record) return null;
  if (isSave(record)) return characterFromSave(record);
  const v3 = isSaveV2(record)
    ? migrateV2ToV3(record, options.now).save
    : record;
  const v4 = isSaveV3(v3) ? migrateV3ToV4(v3, options.now).save : v3;
  const v5 = isSaveV4(v4) ? migrateV4ToV5(v4, options.now).save : v4;
  const v6 = isSaveV5(v5) ? migrateV5ToV6(v5, options.now).save : v5;
  if (isSaveV6(v6))
    return characterFromSave(migrateV6ToV7(v6, options.now).save);
  const version = record.schemaVersion;
  if (
    version !== undefined &&
    !(typeof version === "number" && version < CHARACTER_SCHEMA_VERSION)
  ) {
    // A newer or unknown format: refuse rather than misread it.
    return null;
  }
  const v1 = parseV1Character(value);
  if (!v1) return null;

  const extra: MigrationReportItem[] = [];
  let replacedV2: unknown;
  const mirrorSave = recordOf(options.mirror);
  if (
    mirrorSave &&
    (isSave(mirrorSave) ||
      isSaveV6(mirrorSave) ||
      isSaveV5(mirrorSave) ||
      isSaveV4(mirrorSave) ||
      isSaveV3(mirrorSave) ||
      isSaveV2(mirrorSave))
  ) {
    // An older tab wrote v1 after this browser wrote v2.
    const { migration: _old, ...replaced } = mirrorSave;
    replacedV2 = replaced;
    extra.push({
      kind: "staleTabWrite",
      id: "save",
      oldValue: savedAtOf(options.mirror) ?? null,
      newValue: savedAtOf(value) ?? null,
      action: "flagged",
    });
  }
  const { character } = migrateV1(
    v1,
    structuredClone(record),
    options.now,
    extra,
    replacedV2,
  );
  options.onMigrated?.(character);
  return character;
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
  storage: Pick<Storage, "getItem"> | undefined = globalThis.localStorage,
  onMigrated?: OnMigrated,
): Character => {
  if (!storage) return createDefaultLoadedCharacter();
  try {
    const stored = storage.getItem(CHARACTER_STORAGE_KEY);
    if (!stored) return createDefaultLoadedCharacter();
    const parsed = parseStoredCharacter(JSON.parse(stored), {
      mirror: readJson(storage, V2_MIRROR_KEY),
      onMigrated,
    });
    if (parsed) return parsed;
    console.warn("Invalid stored character, using default");
    return createDefaultLoadedCharacter();
  } catch (error) {
    console.error("Error loading character from storage:", error);
    return createDefaultLoadedCharacter();
  }
};

export const saveCharacterToStorage = (
  character: Character,
  storage: Pick<Storage, "setItem"> | undefined = globalThis.localStorage,
): void => {
  if (!storage) return;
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
