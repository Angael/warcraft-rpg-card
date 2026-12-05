/**
 * Why: keep the zustand character store aligned with the chosen persistence backend.
 * Use in: store hydration and autosave so auth state cleanly switches between local and cloud storage.
 * Save format (#35): every write is a v2 save (domain/save/persist.ts); a v1
 * save found in localStorage or a cloud document is migrated on load.
 * Older open tabs: a tab opened before the v2 deploy never re-reads storage
 * and keeps writing v1 to the same key / document. This file mirrors every
 * v2 write (localStorage `V2_MIRROR_KEY`, or a per-document cloud mirror),
 * so a later load sees "v1 record + newer v2 mirror", migrates the old tab's
 * v1 write (it holds the player's latest edit) and reports it as
 * `staleTabWrite`, keeping the replaced v2 save in `migration.replacedV2`.
 * The old tab can overwrite, but never silently, and the v2 data stays
 * recoverable. `meta.savedAt` orders the writes.
 * Keep out: HTTP details (cloudCharacterRepository) and character mutation logic.
 */
import { trackSaveMigration } from "@/domain/save/migrationAnalytics";
import {
  CHARACTER_STORAGE_KEY,
  V2_MIRROR_KEY,
  createDefaultLoadedCharacter,
  loadCharacterFromStorage,
  readCloudMirror,
  saveCharacterToStorage,
  toPersistedCharacter,
  writeCloudMirror,
} from "@/domain/save/persist";
import { nameToSlug, saveCharacter } from "@/store/cloudCharacterRepository";
import { setUiSaveStatus } from "@/store/uiStore";
import type { Character } from "@/types/character";
import { notifications } from "@mantine/notifications";
import debounce from "debounce";
import type { PersistStorage, StorageValue } from "zustand/middleware";

const IS_DEV_MODE = import.meta.env.DEV;

/**
 * Prevent cloud autosave from overwriting a character while a cloud load
 * is still in flight.
 */
let cloudLoadInProgress = false;

/** Id of the signed-in user (set by useAuthStore before it swaps the character); null = local saves. */
let cloudUserId: string | null = null;

export const setCloudUserId = (userId: string | null) => {
  cloudUserId = userId;
};

const shouldUseLocalStorage = (): boolean => cloudUserId === null;

/**
 * A v1 cloud save migrated while its load was in flight (saves are held
 * back then): written back as v2 once the load ends, so the next open reads
 * v2 instead of migrating (and reporting) the same v1 save again.
 */
let migratedCloudWriteBack: Character | null = null;

export const setCloudLoadInProgress = (value: boolean) => {
  cloudLoadInProgress = value;
  const pending = migratedCloudWriteBack;
  migratedCloudWriteBack = null;
  if (!value && pending) saveToCloud(pending);
};

const saveToStorage = (character: Character) => {
  if (!shouldUseLocalStorage()) return;

  if (IS_DEV_MODE) {
    console.log(
      "[characterStore] Persist payload",
      toPersistedCharacter(character).character,
    );
  }
  saveCharacterToStorage(character);
};

const settleSaveStatus = () => {
  setUiSaveStatus("saved");
  setTimeout(() => setUiSaveStatus("idle"), 1500);
};

/** localStorage key holding the last opened cloud character per user, restored after a page refresh. */
const LAST_CLOUD_CHARACTER_KEY = "wow-rpg-last-cloud-character";

/** Remember (or forget, for an uncreated character) which cloud character the signed-in user has open. */
const trackActiveCloudCharacter = (character: Character) => {
  const uid = cloudUserId;
  if (!uid) return;
  try {
    if (character.isCreated) {
      const slug = nameToSlug(character.name || "unnamed");
      globalThis.localStorage?.setItem(
        LAST_CLOUD_CHARACTER_KEY,
        JSON.stringify({ uid, slug }),
      );
    } else {
      globalThis.localStorage?.removeItem(LAST_CLOUD_CHARACTER_KEY);
    }
  } catch {
    // Storage unavailable: restore after refresh simply won't happen.
  }
};

/** Slug of the cloud character last opened by `uid`, if any. */
export const readLastCloudCharacterSlug = (uid: string): string | null => {
  try {
    const raw = globalThis.localStorage?.getItem(LAST_CLOUD_CHARACTER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { uid?: unknown; slug?: unknown };
    return parsed.uid === uid && typeof parsed.slug === "string"
      ? parsed.slug
      : null;
  } catch {
    return null;
  }
};

export const forgetLastCloudCharacter = () => {
  try {
    globalThis.localStorage?.removeItem(LAST_CLOUD_CHARACTER_KEY);
  } catch {
    // ignore
  }
};

const saveToCloud = (character: Character): void => {
  const userId = cloudUserId;
  if (!userId) return;
  trackActiveCloudCharacter(character);
  if (cloudLoadInProgress) return;
  const slug = nameToSlug(character.name || "unnamed");
  const envelope = toPersistedCharacter(character);
  void saveCharacter(slug, envelope as unknown as Record<string, unknown>).then(
    (ok) => {
      if (ok) {
        writeCloudMirror(userId, slug, envelope);
        settleSaveStatus();
        return;
      }

      setUiSaveStatus("idle");
      notifications.show({
        color: "red",
        title: "Błąd zapisu w chmurze",
        message: "Nie udało się zapisać postaci w chmurze. Sprawdź połączenie.",
        autoClose: 5000,
      });
    },
  );
};

const debouncedSaveToCloud = debounce((character: Character) => {
  saveToCloud(character);
}, 6_000);

export const queueCharacterSync = (character: Character) => {
  setUiSaveStatus("saving");
  if (!cloudUserId || cloudLoadInProgress) {
    settleSaveStatus();
    return;
  }
  debouncedSaveToCloud(character);
};

export const syncCharacterImmediately = (
  character: Character,
  options?: { syncCloud?: boolean; migrated?: boolean },
) => {
  setUiSaveStatus("saving");
  trackActiveCloudCharacter(character);
  if (options?.migrated && cloudLoadInProgress) {
    migratedCloudWriteBack = character;
    settleSaveStatus();
    return;
  }
  if (options?.syncCloud) {
    saveToCloud(character);
    return;
  }
  settleSaveStatus();
};

type PersistedCharacterSlice = { character: Character };

export const characterStorePersistStorage: PersistStorage<PersistedCharacterSlice> =
  {
    getItem: (_name): StorageValue<PersistedCharacterSlice> => {
      let migrated: Character | undefined;
      const character = shouldUseLocalStorage()
        ? loadCharacterFromStorage(globalThis.localStorage, (result) => {
            migrated = result;
            trackSaveMigration(result, "local");
          })
        : createDefaultLoadedCharacter();
      // Write a migrated save back at once, so the next load reads v2 instead
      // of migrating (and reporting) the same v1 save again.
      if (migrated) saveToStorage(migrated);

      return {
        state: { character },
        version: 0,
      };
    },
    setItem: (_name, value) => {
      saveToStorage(value.state.character);
    },
    removeItem: (_name) => {
      if (!shouldUseLocalStorage()) return;
      globalThis.localStorage?.removeItem(CHARACTER_STORAGE_KEY);
      globalThis.localStorage?.removeItem(V2_MIRROR_KEY);
    },
  };

/** The cloud mirror of a document, for importJSON (see the header). */
export const cloudMirrorFor = (uid: string, slug: string): unknown =>
  readCloudMirror(uid, slug);
