/**
 * Why: keep the zustand character store aligned with the chosen persistence backend.
 * Use in: store hydration and autosave so auth state cleanly switches between local and cloud storage.
 * Keep out: Firestore query details and character mutation logic.
 */
import {
  CHARACTER_STORAGE_KEY,
  createDefaultLoadedCharacter,
  loadCharacterFromStorage,
  saveCharacterToStorage,
  toPersistedCharacter,
} from "@/domain/character/persistence";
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

const saveToFirestore = (character: Character): void => {
  if (!isFirebaseConfigured || firestoreLoadInProgress) return;
  const uid = auth?.currentUser?.uid;
  if (!uid) return;
  const slug = nameToSlug(character.name || "unnamed");
  void saveCharacter(
    uid,
    slug,
    toPersistedCharacter(character) as unknown as Record<string, unknown>,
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
