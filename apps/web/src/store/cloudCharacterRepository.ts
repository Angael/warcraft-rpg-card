/**
 * Why: talk to our API (`/api/characters`) for the signed-in user's cloud saves and cache the listing.
 * Use in: auth store, autosave (persistence/characterSync) and the character pickers.
 * Keep out: auth/session handling (useAuthStore) and the envelope format (domain/character/persistence).
 */
import { create } from "zustand";

/** Converts a character name to a stable cloud save key. Persisted: never change the output for a name. */
export const nameToSlug = (name: string): string =>
  name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "_")
    .replace(/[^a-z0-9_\-À-ɏ]/g, "")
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

interface CloudCharacterListState {
  characters: CharacterMeta[];
  isFetching: boolean;
  lastFetchedUserId: string | null;
  setCharacters: (characters: CharacterMeta[], userId: string | null) => void;
  setFetching: (isFetching: boolean) => void;
  clearCharacters: () => void;
}

export const useCloudCharacterListStore = create<CloudCharacterListState>(
  (set) => ({
    characters: [],
    isFetching: false,
    lastFetchedUserId: null,
    setCharacters: (characters, userId) =>
      set({ characters, lastFetchedUserId: userId }),
    setFetching: (isFetching) => set({ isFetching }),
    clearCharacters: () =>
      set({ characters: [], isFetching: false, lastFetchedUserId: null }),
  }),
);

const charUrl = (slug: string) => `/api/characters/${encodeURIComponent(slug)}`;

/** List the signed-in user's characters (metadata), newest first, and cache them for `userId`. */
export const fetchCharactersForUser = async (
  userId: string,
): Promise<CharacterMeta[]> => {
  const { setCharacters, setFetching } = useCloudCharacterListStore.getState();
  setFetching(true);
  try {
    const res = await fetch("/api/characters", { credentials: "include" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const metas = (await res.json()) as CharacterMeta[];
    metas.sort((a, b) => b.savedAt.localeCompare(a.savedAt));
    setCharacters(metas, userId);
    return metas;
  } catch (err) {
    console.error("[cloudCharacterRepository] Failed to list characters:", err);
    setCharacters([], userId);
    return [];
  } finally {
    setFetching(false);
  }
};

/** Load a single character envelope by slug; null when missing. Throws on network failure. */
export const loadCharacter = async (
  slug: string,
): Promise<Record<string, unknown> | null> => {
  const res = await fetch(charUrl(slug), { credentials: "include" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as Record<string, unknown>;
};

/** Save a character envelope under the signed-in user's `slug`. */
export const saveCharacter = async (
  slug: string,
  envelope: Record<string, unknown>,
): Promise<boolean> => {
  try {
    const res = await fetch(charUrl(slug), {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(envelope),
    });
    return res.ok;
  } catch (err) {
    console.error("[cloudCharacterRepository] Failed to save character:", err);
    return false;
  }
};

/** Delete a character by slug (optimistic; restores the list on failure). */
export const deleteCharacter = async (slug: string): Promise<void> => {
  const store = useCloudCharacterListStore.getState();
  const previous = store.characters;
  const userId = store.lastFetchedUserId;
  store.setCharacters(
    previous.filter((character) => character.slug !== slug),
    userId,
  );
  try {
    const res = await fetch(charUrl(slug), {
      method: "DELETE",
      credentials: "include",
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
  } catch (err) {
    useCloudCharacterListStore.getState().setCharacters(previous, userId);
    console.error(
      "[cloudCharacterRepository] Failed to delete character:",
      err,
    );
  }
};
