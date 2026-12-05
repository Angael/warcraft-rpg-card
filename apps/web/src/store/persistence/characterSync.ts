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
import {
  type CharacterOwner,
  useCharacterOwnerStore,
} from "@/store/characterOwnerStore";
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

/**
 * Owner for the next whole-character replace (import/creation/reset). Every replace resets the owner to this
 * (normally null = own account), so opening any other character can never keep saving into another player's account.
 */
let stagedOwner: CharacterOwner | null = null;

/** Admin: the next loaded character belongs to `owner`; its autosaves go to their account. */
export const stageCharacterOwner = (owner: CharacterOwner | null) => {
  stagedOwner = owner;
};

const currentOwner = () => useCharacterOwnerStore.getState().owner;

const shouldUseLocalStorage = (): boolean => cloudUserId === null;

/**
 * A v1 cloud save migrated while its load was in flight (saves are held
 * back then): written back as v2 once the load ends, so the next open reads
 * v2 instead of migrating (and reporting) the same v1 save again.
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

const settleSaveStatus = () => {
  setUiSaveStatus("saved");
  setTimeout(() => setUiSaveStatus("idle"), 1500);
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
  if (cloudLoadInProgress) return;
  const slug = nameToSlug(character.name || "unnamed");
  const envelope = toPersistedCharacter(character);
  void saveCharacter(
    slug,
    envelope as unknown as Record<string, unknown>,
    owner?.id,
  ).then((ok) => {
    if (ok) {
      // The mirror belongs to the document's account (another player's, for an admin).
      writeCloudMirror(owner?.id ?? userId, slug, envelope);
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
  });
};

const debouncedSaveToCloud = debounce(
  (character: Character, owner: CharacterOwner | null) => {
    saveToCloud(character, owner);
  },
  6_000,
);

export const queueCharacterSync = (character: Character) => {
  setUiSaveStatus("saving");
  if (!cloudUserId || cloudLoadInProgress) {
    settleSaveStatus();
    return;
  }
  debouncedSaveToCloud(character, currentOwner());
};

export const syncCharacterImmediately = (
  character: Character,
  options?: { syncCloud?: boolean; migrated?: boolean },
) => {
  setUiSaveStatus("saving");
  // A pending edit of the previous character still saves into its own account (owner captured at queue time).
  debouncedSaveToCloud.flush();
  const owner = stagedOwner;
  stagedOwner = null;
  useCharacterOwnerStore.setState({ owner });
  trackActiveCloudCharacter(character, owner);
  if (options?.migrated && cloudLoadInProgress) {
    migratedCloudWriteBack = { character, owner };
    settleSaveStatus();
    return;
  }
  if (options?.syncCloud) {
    saveToCloud(character, owner);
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
