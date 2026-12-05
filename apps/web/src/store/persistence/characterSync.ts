/**
 * Why: keep the zustand character store aligned with the chosen persistence backend.
 * Use in: store hydration and autosave so auth state cleanly switches between local and cloud storage.
 * Keep out: HTTP details (cloudCharacterRepository) and character mutation logic.
 */
import {
  CHARACTER_STORAGE_KEY,
  createDefaultLoadedCharacter,
  loadCharacterFromStorage,
  saveCharacterToStorage,
  toPersistedCharacter,
} from "@/domain/character/persistence";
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

export const setCloudLoadInProgress = (value: boolean) => {
  // Save the pending edit of the character being replaced first (into its own owner's account).
  if (value) debouncedSaveToCloud.flush();
  cloudLoadInProgress = value;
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
  if (!cloudUserId) return;
  trackActiveCloudCharacter(character, owner);
  if (cloudLoadInProgress) return;
  const slug = nameToSlug(character.name || "unnamed");
  void saveCharacter(
    slug,
    toPersistedCharacter(character) as unknown as Record<string, unknown>,
    owner?.id,
  ).then((ok) => {
    if (ok) {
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
  options?: { syncCloud?: boolean },
) => {
  setUiSaveStatus("saving");
  // A pending edit of the previous character still saves into its own account (owner captured at queue time).
  debouncedSaveToCloud.flush();
  const owner = stagedOwner;
  stagedOwner = null;
  useCharacterOwnerStore.setState({ owner });
  trackActiveCloudCharacter(character, owner);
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
      const character = shouldUseLocalStorage()
        ? loadCharacterFromStorage()
        : createDefaultLoadedCharacter();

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
    },
  };
