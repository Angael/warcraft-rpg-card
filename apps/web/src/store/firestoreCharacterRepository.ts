import { db } from "@/lib/firebase";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
} from "firebase/firestore";
import { create } from "zustand";

// Firestore path: characters/{uid}/chars/{nameSlug}
const CHARACTERS_COLLECTION = "characters";
const CHARS_SUBCOLLECTION = "chars";

/** Converts a character name to a stable Firestore document key. */
export const nameToSlug = (name: string): string =>
  name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "_")
    .replace(/[^a-z0-9_\-\u00C0-\u024F]/g, "")
    .slice(0, 64) || "unnamed";

/** Metadata shape returned when listing all characters. */
export interface CharacterMeta {
  slug: string;
  name: string;
  savedAt: string;
  raceId?: string;
  classId?: string;
  characterImageUrl?: string;
}

interface FirestoreCharacterListState {
  characters: CharacterMeta[];
  isFetching: boolean;
  lastFetchedUid: string | null;
  setCharacters: (characters: CharacterMeta[], uid: string | null) => void;
  setFetching: (isFetching: boolean) => void;
  clearCharacters: () => void;
}

export const useFirestoreCharacterListStore =
  create<FirestoreCharacterListState>((set) => ({
    characters: [],
    isFetching: false,
    lastFetchedUid: null,
    setCharacters: (characters, uid) =>
      set({ characters, lastFetchedUid: uid }),
    setFetching: (isFetching) => set({ isFetching }),
    clearCharacters: () =>
      set({ characters: [], isFetching: false, lastFetchedUid: null }),
  }));

/** Read all saved character metadata for the given uid, sorted newest first. */
export const readCharacterMetasForUser = async (
  uid: string,
): Promise<CharacterMeta[]> => {
  if (!db) {
    return [];
  }
  try {
    const snap = await getDocs(
      collection(db, CHARACTERS_COLLECTION, uid, CHARS_SUBCOLLECTION),
    );
    const metas: CharacterMeta[] = [];
    for (const d of snap.docs) {
      const data = d.data() as Record<string, unknown>;
      const meta = data.meta as Record<string, unknown> | undefined;
      const char = data.character as Record<string, unknown> | undefined;
      metas.push({
        slug: d.id,
        name: (char?.name as string) || d.id,
        savedAt: (meta?.savedAt as string) || "",
        raceId: char?.raceId as string | undefined,
        classId: char?.classId as string | undefined,
        characterImageUrl: char?.characterImageUrl as string | undefined,
      });
    }
    return metas.sort((a, b) => b.savedAt.localeCompare(a.savedAt));
  } catch (err) {
    console.error(
      "[firestoreCharacterRepository] Failed to list characters:",
      err,
    );
    return [];
  }
};

/** List all saved characters (metadata) for the given uid, sorted newest first. */
export const fetchCharactersForUser = async (
  uid: string,
): Promise<CharacterMeta[]> => {
  const { setCharacters, setFetching } =
    useFirestoreCharacterListStore.getState();
  setFetching(true);
  try {
    const metas = await readCharacterMetasForUser(uid);
    setCharacters(metas, uid);
    return metas;
  } finally {
    setFetching(false);
  }
};

/** Load a single character envelope by slug. */
export const loadCharacter = async (
  uid: string,
  slug: string,
): Promise<Record<string, unknown> | null> => {
  if (!db) return null;
  try {
    const snap = await getDoc(
      doc(db, CHARACTERS_COLLECTION, uid, CHARS_SUBCOLLECTION, slug),
    );
    if (!snap.exists()) return null;
    return snap.data() as Record<string, unknown>;
  } catch (err) {
    console.error(
      "[firestoreCharacterRepository] Failed to load character:",
      err,
    );
    return null;
  }
};

/** Save a character envelope under characters/{uid}/chars/{slug}. */
export const saveCharacter = async (
  uid: string,
  slug: string,
  envelope: Record<string, unknown>,
): Promise<boolean> => {
  if (!db) return false;
  try {
    await setDoc(
      doc(db, CHARACTERS_COLLECTION, uid, CHARS_SUBCOLLECTION, slug),
      envelope,
    );
    return true;
  } catch (err) {
    console.error(
      "[firestoreCharacterRepository] Failed to save character:",
      err,
    );
    return false;
  }
};

/** Delete a character document by slug. */
export const deleteCharacter = async (
  uid: string,
  slug: string,
): Promise<void> => {
  const store = useFirestoreCharacterListStore.getState();
  const previous = store.characters;
  store.setCharacters(
    previous.filter((character) => character.slug !== slug),
    uid,
  );
  if (!db) return;
  try {
    await deleteDoc(
      doc(db, CHARACTERS_COLLECTION, uid, CHARS_SUBCOLLECTION, slug),
    );
  } catch (err) {
    useFirestoreCharacterListStore.getState().setCharacters(previous, uid);
    console.error(
      "[firestoreCharacterRepository] Failed to delete character:",
      err,
    );
  }
};
