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
 * Keep out: Firestore query details and character mutation logic.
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
import { auth, isFirebaseConfigured } from "@/lib/firebase";
import {
  nameToSlug,
  saveCharacter,
} from "@/store/firestoreCharacterRepository";
import { setUiSaveStatus } from "@/store/uiStore";
import type { Character } from "@/types/character";
import { notifications } from "@mantine/notifications";
import debounce from "debounce";
import type { PersistStorage, StorageValue } from "zustand/middleware";

const IS_DEV_MODE = import.meta.env.DEV;

/**
 * Prevent cloud autosave from overwriting a character while a Firestore load
 * is still in flight.
 */
let firestoreLoadInProgress = false;

const shouldUseLocalStorage = (): boolean =>
  !(isFirebaseConfigured && Boolean(auth?.currentUser?.uid));

export const setFirestoreLoadInProgress = (value: boolean) => {
  firestoreLoadInProgress = value;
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
  const uid = auth?.currentUser?.uid;
  if (!isFirebaseConfigured || !uid) return;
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

const saveToFirestore = (character: Character): void => {
  if (!isFirebaseConfigured) return;
  const uid = auth?.currentUser?.uid;
  if (!uid) return;
  trackActiveCloudCharacter(character);
  if (firestoreLoadInProgress) return;
  const slug = nameToSlug(character.name || "unnamed");
  const envelope = toPersistedCharacter(character);
  void saveCharacter(
    uid,
    slug,
    envelope as unknown as Record<string, unknown>,
  ).then((ok) => {
    if (ok) {
      writeCloudMirror(uid, slug, envelope);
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

const debouncedSaveToFirestore = debounce((character: Character) => {
  saveToFirestore(character);
}, 6_000);

export const queueCharacterSync = (character: Character) => {
  setUiSaveStatus("saving");
  if (
    !isFirebaseConfigured ||
    !auth?.currentUser?.uid ||
    firestoreLoadInProgress
  ) {
    settleSaveStatus();
    return;
  }
  debouncedSaveToFirestore(character);
};

export const syncCharacterImmediately = (
  character: Character,
  options?: { syncFirestore?: boolean },
) => {
  setUiSaveStatus("saving");
  trackActiveCloudCharacter(character);
  if (options?.syncFirestore) {
    saveToFirestore(character);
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
