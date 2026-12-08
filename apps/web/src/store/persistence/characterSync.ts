/**
 * Why: keep the zustand character store aligned with the chosen persistence backend.
 * Use in: store hydration and autosave so auth state cleanly switches between local and cloud storage.
 * Save format (#35): every write is a v7 save (domain/save/persist.ts); a v1
 * save found in localStorage or a cloud document is migrated on load.
 * Older open tabs: a tab opened before the v2 deploy never re-reads storage
 * and keeps writing v1 to the same key / document. This file mirrors every
 * v2 write (localStorage `V2_MIRROR_KEY`, or a per-document cloud mirror),
 * so a later load sees "v1 record + newer v2 mirror", migrates the old tab's
 * v1 write (it holds the player's latest edit) and reports it as
 * `staleTabWrite`, keeping the replaced v2 save in `migration.replacedV2`.
 * The old tab can overwrite, but never silently, and the v2 data stays
 * recoverable. `meta.savedAt` orders the writes.
 * In the cloud the API also refuses (409) a save older in format than the
 * stored one; the player is then told to refresh the tab.
 * Cloud saves go one at a time (a slow older save cannot land after a newer
 * one); flushCloudSaves sends the pending edit, or retries a failed latest
 * save, and says whether it reached the cloud (sign-out, reload, opening
 * another character: #82).
 * Keep out: HTTP details (cloudCharacterRepository) and character mutation logic.
 */
import { trackSaveMigration } from "@/domain/save/migrationAnalytics";
import {
  CHARACTER_STORAGE_KEY,
  V2_MIRROR_KEY,
  createDefaultLoadedCharacter,
  loadCharacterFromStorage,
  saveCharacterToStorage,
  toPersistedCharacter,
  writeCloudMirror,
} from "@/domain/save/persist";
import {
  type CharacterOwner,
  useCharacterOwnerStore,
} from "@/store/characterOwnerStore";
import { nameToSlug, saveCharacter } from "@/store/cloudCharacterRepository";
import type { Character } from "@/types/character";
import { notifications } from "@mantine/notifications";
import debounce from "debounce";
import type { PersistStorage, StorageValue } from "zustand/middleware";

const IS_DEV_MODE = import.meta.env.DEV;

/**
 * True while a cloud load is in flight: the character it imports is not
 * uploaded straight back (it is already in the cloud). Edits made meanwhile
 * still queue normally, each with the owner it had when queued.
 */
let cloudLoadInProgress = false;

/** Settles when every cloud save started so far has; true when the latest one succeeded. */
let cloudSaves: Promise<boolean> = Promise.resolve(true);

/** The latest save started, and whether it failed: flushCloudSaves sends a failed one again. */
let latestSave: {
  character: Character;
  owner: CharacterOwner | null;
  failed: boolean;
} | null = null;

/** Id of the signed-in user (set by useAuthStore before it swaps the character); null = local saves. */
let cloudUserId: string | null = null;

export const setCloudUserId = (userId: string | null) => {
  // A failed save belongs to the previous user's account: never retry it in another one.
  if (userId !== cloudUserId) {
    latestSave = null;
    // Still in order behind the saves in flight, but their result is not the new user's.
    cloudSaves = cloudSaves.then(() => true);
  }
  cloudUserId = userId;
};

/** The signed-in user whose account cloud saves go to; null = local saves. */
export const getCloudUserId = () => cloudUserId;

const currentOwner = () => useCharacterOwnerStore.getState().owner;

const shouldUseLocalStorage = (): boolean => cloudUserId === null;

/**
 * A v1 cloud save migrated while its load was in flight (saves are held
 * back then): written back as v7 once the load ends.
 */
let migratedCloudWriteBack: {
  character: Character;
  owner: CharacterOwner | null;
} | null = null;

export const setCloudLoadInProgress = (value: boolean) => {
  // Save the pending edit of the character being replaced first (into its own owner's account).
  if (value) debouncedSaveToCloud.flush();
  cloudLoadInProgress = value;
  const pending = migratedCloudWriteBack;
  migratedCloudWriteBack = null;
  if (!value && pending) saveToCloud(pending.character, pending.owner);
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

/** localStorage key holding the last opened cloud character per user, restored after a page refresh. */
const LAST_CLOUD_CHARACTER_KEY = "wow-rpg-last-cloud-character";

/** Remember (or forget, for an uncreated character) which cloud character the signed-in user has open. */
const trackActiveCloudCharacter = (
  character: Character,
  owner: CharacterOwner | null,
) => {
  const uid = cloudUserId;
  if (!uid) return;
  try {
    if (character.isCreated) {
      const slug = nameToSlug(character.name || "unnamed");
      globalThis.localStorage?.setItem(
        LAST_CLOUD_CHARACTER_KEY,
        JSON.stringify({ uid, slug, owner }),
      );
    } else {
      globalThis.localStorage?.removeItem(LAST_CLOUD_CHARACTER_KEY);
    }
  } catch {
    // Storage unavailable: restore after refresh simply won't happen.
  }
};

/** The cloud character last opened by `uid` (slug, plus its owner when it was another player's), if any. */
export const readLastCloudCharacter = (
  uid: string,
): { slug: string; owner: CharacterOwner | null } | null => {
  try {
    const raw = globalThis.localStorage?.getItem(LAST_CLOUD_CHARACTER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      uid?: unknown;
      slug?: unknown;
      owner?: CharacterOwner | null;
    };
    if (parsed.uid !== uid || typeof parsed.slug !== "string") return null;
    const owner =
      parsed.owner && typeof parsed.owner.id === "string" ? parsed.owner : null;
    return { slug: parsed.slug, owner };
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

/** `owner` is captured when the save is queued, so a debounced save never lands in a different account. */
const saveToCloud = (
  character: Character,
  owner: CharacterOwner | null,
): void => {
  const userId = cloudUserId;
  if (!userId) return;
  trackActiveCloudCharacter(character, owner);
  const slug = nameToSlug(character.name || "unnamed");
  const envelope = toPersistedCharacter(character);
  const attempt = { character, owner, failed: false };
  latestSave = attempt;
  // One save at a time, so a slow older save cannot land after a newer one.
  const save = cloudSaves.then(() =>
    saveCharacter(
      slug,
      envelope as unknown as Record<string, unknown>,
      owner?.id,
    ),
  );
  cloudSaves = save.then((result) => result === "saved");
  void save.then((result) => {
    attempt.failed = result !== "saved";
    if (result === "saved") {
      // The mirror belongs to the document's account (another player's, for an admin).
      writeCloudMirror(owner?.id ?? userId, slug, envelope);
      return;
    }

    if (result === "outdated") {
      notifications.show({
        id: "outdated-app",
        color: "red",
        title: "Odśwież stronę",
        message:
          "Ta karta działa na starej wersji aplikacji, a postać w chmurze ma już nowszy format. Ostatnie zmiany nie zostały zapisane: zanotuj je, odśwież stronę i wprowadź ponownie.",
        autoClose: false,
      });
      return;
    }
    notifications.show({
      // One message for repeated failures (a retry, the next edit), not a stack of them.
      id: "cloud-save-failed",
      color: "red",
      title: "Błąd zapisu w chmurze",
      message: "Nie udało się zapisać postaci w chmurze. Sprawdź połączenie.",
      autoClose: 5000,
    });
  });
};

const debouncedSaveToCloud = debounce(
  (character: Character, owner: CharacterOwner | null) => {
    saveToCloud(character, owner);
  },
  6_000,
);

const FLUSH_TIMEOUT_MS = 10_000;

/**
 * Send the pending cloud edit now and wait for it, e.g. before a page reload or sign-out.
 * With nothing pending, a latest save that failed is sent again (a retry after a lost connection).
 * False when the latest save failed or takes too long, so unsaved edits may be lost.
 */
export const flushCloudSaves = (): Promise<boolean> => {
  const before = latestSave;
  debouncedSaveToCloud.flush();
  if (before?.failed && latestSave === before) {
    saveToCloud(before.character, before.owner);
  }
  return Promise.race([
    cloudSaves,
    new Promise<boolean>((resolve) =>
      setTimeout(() => resolve(false), FLUSH_TIMEOUT_MS),
    ),
  ]);
};

export const queueCharacterSync = (character: Character) => {
  if (!cloudUserId) return;
  debouncedSaveToCloud(character, currentOwner());
};

export const syncCharacterImmediately = (
  character: Character,
  options?: {
    syncCloud?: boolean;
    migrated?: boolean;
    owner?: CharacterOwner | null;
  },
) => {
  // A pending edit of the previous character still saves into its own account (owner captured at queue time).
  debouncedSaveToCloud.flush();
  const owner = options?.owner ?? null;
  useCharacterOwnerStore.setState({ owner });
  trackActiveCloudCharacter(character, owner);
  if (options?.migrated && cloudLoadInProgress) {
    migratedCloudWriteBack = { character, owner };
    return;
  }
  // A character a cloud load just imported is already in the cloud.
  if (options?.syncCloud && !cloudLoadInProgress) saveToCloud(character, owner);
};

type PersistedCharacterSlice = { character: Character };

export const characterStorePersistStorage: PersistStorage<PersistedCharacterSlice> =
  {
    getItem: () => {
      const character = shouldUseLocalStorage()
        ? loadCharacterFromStorage(undefined, (result) => {
            void trackSaveMigration(result, "local").catch(console.error);
          })
        : createDefaultLoadedCharacter();
      const wrap = (
        character: Character,
      ): StorageValue<PersistedCharacterSlice> => ({
        state: { character },
        version: 0,
      });
      return character instanceof Promise
        ? character.then(wrap)
        : wrap(character);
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
