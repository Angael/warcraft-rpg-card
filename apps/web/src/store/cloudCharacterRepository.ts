/**
 * Why: talk to our API (`/api/characters`) for the signed-in user's cloud saves and cache the listing.
 * Admins also list, load and save other players' characters through `/api/admin/*` (pass an owner id).
 * Use in: auth store, autosave (persistence/characterSync) and the character pickers.
 * Keep out: auth/session handling (useAuthStore) and the envelope format (domain/save/persist).
 */
import { normalizeStoredCharacterIdentity } from "@/domain/save/persist";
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
  schemaVersion?: number;
}

/**
 * `failed`: the listing could not be read, so `characters` says nothing about the account
 * (it is not an empty account: show an error with a retry, and assume any name may be taken).
 */
export type CloudListStatus = "idle" | "loading" | "ready" | "failed";

interface CloudCharacterListState {
  characters: CharacterMeta[];
  status: CloudListStatus;
  /** The user `status` and `characters` belong to. */
  lastFetchedUserId: string | null;
  setCharacters: (characters: CharacterMeta[], userId: string | null) => void;
  clearCharacters: () => void;
}

export const useCloudCharacterListStore = create<CloudCharacterListState>(
  (set) => ({
    characters: [],
    status: "idle",
    lastFetchedUserId: null,
    setCharacters: (characters, userId) =>
      set({ characters, lastFetchedUserId: userId }),
    clearCharacters: () =>
      set({ characters: [], status: "idle", lastFetchedUserId: null }),
  }),
);

/** Own save URL, or the admin URL of another player's save when `ownerId` is given. */
const charUrl = (slug: string, ownerId?: string | null) =>
  ownerId
    ? `/api/admin/users/${encodeURIComponent(ownerId)}/characters/${encodeURIComponent(slug)}`
    : `/api/characters/${encodeURIComponent(slug)}`;

/** A character in the admin listing: any player's save plus who owns it. */
export interface AdminCharacterMeta extends CharacterMeta {
  owner: { id: string; email: string; name: string | null };
}

/** Admin only: every player's characters, newest first. Throws on failure. */
export const fetchAllCharactersAsAdmin = async (): Promise<
  AdminCharacterMeta[]
> => {
  const res = await fetch("/api/admin/characters", { credentials: "include" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const metas = (await res.json()) as AdminCharacterMeta[];
  return Promise.all(metas.map(normalizeStoredCharacterIdentity));
};

/** Admin only: every player's full saves exactly as stored, as readable JSON text. Throws on failure. */
export const fetchCharactersExportAsAdmin = async (): Promise<string> => {
  const res = await fetch("/api/admin/export", { credentials: "include" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return JSON.stringify(await res.json(), null, 2);
};

/** List the signed-in user's characters (metadata), newest first, and cache them for `userId`. */
export const fetchCharactersForUser = async (
  userId: string,
): Promise<CharacterMeta[] | null> => {
  const store = useCloudCharacterListStore;
  // A retry keeps the characters already shown; another user's are dropped.
  store.setState((state) => ({
    status: "loading",
    characters: state.lastFetchedUserId === userId ? state.characters : [],
    lastFetchedUserId: userId,
  }));
  /** False once the user signed out or switched: the answer is not theirs any more. */
  const stillWanted = () => store.getState().lastFetchedUserId === userId;
  try {
    const res = await fetch("/api/characters", { credentials: "include" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rows = (await res.json()) as CharacterMeta[];
    const metas = await Promise.all(rows.map(normalizeStoredCharacterIdentity));
    metas.sort((a, b) => b.savedAt.localeCompare(a.savedAt));
    if (stillWanted()) store.setState({ characters: metas, status: "ready" });
    return metas;
  } catch (err) {
    console.error("[cloudCharacterRepository] Failed to list characters:", err);
    if (stillWanted()) store.setState({ status: "failed" });
    return null;
  }
};

/** Load a single character envelope by slug (another player's with `ownerId`, admin only); null when missing. Throws on network failure. */
export const loadCharacter = async (
  slug: string,
  ownerId?: string | null,
): Promise<Record<string, unknown> | null> => {
  const res = await fetch(charUrl(slug, ownerId), { credentials: "include" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as Record<string, unknown>;
};

/** `outdated`: the cloud holds a newer save format, so this tab runs old code and must be refreshed. */
export type SaveResult = "saved" | "outdated" | "failed";

/** Save a character envelope under `slug` in the signed-in user's account, or in `ownerId`'s (admin only). */
/** A save that hangs longer counts as failed, so the saves queued after it are not held up for good. */
const SAVE_TIMEOUT_MS = 15_000;

export const saveCharacter = async (
  slug: string,
  envelope: Record<string, unknown>,
  ownerId?: string | null,
): Promise<SaveResult> => {
  try {
    const res = await fetch(charUrl(slug, ownerId), {
      method: "PUT",
      credentials: "include",
      signal: AbortSignal.timeout(SAVE_TIMEOUT_MS),
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(envelope),
    });
    if (res.status === 409) return "outdated";
    return res.ok ? "saved" : "failed";
  } catch (err) {
    console.error("[cloudCharacterRepository] Failed to save character:", err);
    return "failed";
  }
};

/** Delete a character by slug (optimistic; restores the list on failure). True when it was deleted. */
export const deleteCharacter = async (slug: string): Promise<boolean> => {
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
    return true;
  } catch (err) {
    useCloudCharacterListStore.getState().setCharacters(previous, userId);
    console.error(
      "[cloudCharacterRepository] Failed to delete character:",
      err,
    );
    return false;
  }
};
