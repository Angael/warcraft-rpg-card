import { db } from "@/lib/firebase";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  setDoc,
} from "firebase/firestore";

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

/** List all saved characters (metadata) for the given uid, sorted newest first. */
export const listCharacters = async (uid: string): Promise<CharacterMeta[]> => {
  if (!db) return [];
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

/** Load a single character envelope by slug. */
export const loadCharacter = async (
  uid: string,
  slug: string,
): Promise<Record<string, unknown> | null> => {
  if (!db) return null;
  try {
    const { getDoc } = await import("firebase/firestore");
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
): Promise<void> => {
  if (!db) return;
  try {
    await setDoc(
      doc(db, CHARACTERS_COLLECTION, uid, CHARS_SUBCOLLECTION, slug),
      envelope,
    );
  } catch (err) {
    console.error(
      "[firestoreCharacterRepository] Failed to save character:",
      err,
    );
  }
};

/** Delete a character document by slug. */
export const deleteCharacter = async (
  uid: string,
  slug: string,
): Promise<void> => {
  if (!db) return;
  try {
    await deleteDoc(
      doc(db, CHARACTERS_COLLECTION, uid, CHARS_SUBCOLLECTION, slug),
    );
  } catch (err) {
    console.error(
      "[firestoreCharacterRepository] Failed to delete character:",
      err,
    );
  }
};
