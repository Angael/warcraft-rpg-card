/**
 * Why: talk to our API (`/api/characters`) for the signed-in user's cloud saves and cache the listing.
 * Admins also list, load, save and delete other players' characters through `/api/admin/*` (pass an owner id).
 * Use in: auth store, autosave (persistence/characterSync) and the character pickers.
 * Keep out: auth/session handling (useAuthStore) and the envelope format (domain/save/persist).
 */
import { normalizeStoredCharacterIdentity } from "@/domain/save/persist";
import { create } from "zustand";

/**
 * The start of a new character's cloud save key (see createCharacter). Only for picking a slug once: a character
 * keeps its slug when renamed, so never compare a slug with the slug of the current name.
 */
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

interface CloudCharacterListState {
  characters: CharacterMeta[];
  failedFor: string | null;
  isFetching: boolean;
  lastFetchedUserId: string | null;
  setCharacters: (characters: CharacterMeta[], userId: string | null) => void;
  setFetching: (isFetching: boolean) => void;
  clearCharacters: () => void;
}

export const useCloudCharacterListStore = create<CloudCharacterListState>(
  (set) => ({
    failedFor: null,
    characters: [],
    isFetching: false,
    lastFetchedUserId: null,
    setCharacters: (characters, userId) =>
      set({ characters, lastFetchedUserId: userId, failedFor: null }),
    setFetching: (isFetching) => set({ isFetching }),
    clearCharacters: () => {
      listRequest++;
      set({
        characters: [],
        isFetching: false,
        lastFetchedUserId: null,
        failedFor: null,
      });
    },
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

let listRequest = 0;

/** List the signed-in user's characters (metadata), newest first, and cache them for `userId`. */
export const fetchCharactersForUser = async (
  userId: string,
): Promise<CharacterMeta[]> => {
  const { setCharacters, setFetching } = useCloudCharacterListStore.getState();
  const request = ++listRequest;
  setFetching(true);
  try {
    const res = await fetch("/api/characters", {
      signal: AbortSignal.timeout(15000),
      credentials: "include",
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rows = (await res.json()) as CharacterMeta[];
    const metas = await Promise.all(rows.map(normalizeStoredCharacterIdentity));
    metas.sort((a, b) => b.savedAt.localeCompare(a.savedAt));
    if (request === listRequest) setCharacters(metas, userId);
    return metas;
  } catch (err) {
    console.error("[cloudCharacterRepository] Failed to list characters:", err);
    if (request === listRequest)
      useCloudCharacterListStore.setState({ failedFor: userId });
    return [];
  } finally {
    if (request === listRequest) setFetching(false);
  }
};

/** Load a single character envelope by slug (another player's with `ownerId`, admin only); null when missing. Throws on network failure. */
export const loadCharacter = async (
  slug: string,
  ownerId?: string | null,
): Promise<Record<string, unknown> | null> => {
  const res = await fetch(charUrl(slug, ownerId), {
    signal: AbortSignal.timeout(15000),
    credentials: "include",
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as Record<string, unknown>;
};

/** `outdated`: the cloud holds a newer save format, so this tab runs old code and must be refreshed. */
export type SaveResult = "saved" | "outdated" | "failed";

/** Save a character envelope under `slug` in the signed-in user's account, or in `ownerId`'s (admin only). */
export const saveCharacter = async (
  slug: string,
  envelope: Record<string, unknown>,
  ownerId?: string | null,
): Promise<SaveResult> => {
  try {
    const json = JSON.stringify(envelope);
    const headers = new Headers({ "Content-Type": "application/json" });
    let body: BodyInit = json;
    if (typeof CompressionStream !== "undefined") {
      const compressed = new Blob([json])
        .stream()
        .pipeThrough(new CompressionStream("gzip"));
      body = await new Response(compressed).arrayBuffer();
      headers.set("Content-Encoding", "gzip");
    }
    const res = await fetch(charUrl(slug, ownerId), {
      method: "PUT",
      signal: AbortSignal.timeout(15000),
      credentials: "include",
      headers,
      body,
    });
    if (res.status === 409) return "outdated";
    return res.ok ? "saved" : "failed";
  } catch (err) {
    console.error("[cloudCharacterRepository] Failed to save character:", err);
    return "failed";
  }
};

/** `base`, else `base_2`, `base_3`…: the first one not in `taken`. */
export const uniqueSlug = (base: string, taken: Iterable<string>): string => {
  const used = new Set(taken);
  if (!used.has(base)) return base;
  let n = 2;
  while (used.has(`${base}_${n}`)) n++;
  return `${base}_${n}`;
};

/**
 * First save of a new character: picks its slug from the name, free among `taken` (the cached list) and on the
 * server (`If-None-Match: *`, refused with 412 when the slug exists), so it never lands on another character.
 * The slug is the character's id from then on, whatever its name becomes.
 */
export const createCharacter = async (
  name: string,
  envelope: Record<string, unknown>,
  taken: Iterable<string> = useCloudCharacterListStore
    .getState()
    .characters.map((meta) => meta.slug),
): Promise<{ result: SaveResult; slug: string | null }> => {
  const tried = new Set(taken);
  const base = nameToSlug(name || "unnamed");
  for (let attempt = 0; attempt < 20; attempt++) {
    const slug = uniqueSlug(base, tried);
    tried.add(slug);
    try {
      const res = await fetch(charUrl(slug), {
        method: "PUT",
        signal: AbortSignal.timeout(15000),
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "If-None-Match": "*",
        },
        body: JSON.stringify(envelope),
      });
      if (res.status === 412) continue;
      if (res.status === 409) return { result: "outdated", slug: null };
      return res.ok
        ? { result: "saved", slug }
        : { result: "failed", slug: null };
    } catch (err) {
      console.error(
        "[cloudCharacterRepository] Failed to create character:",
        err,
      );
      return { result: "failed", slug: null };
    }
  }
  return { result: "failed", slug: null };
};

/** Only remove the listed save when the server confirms the deletion. */
export const deleteCharacter = async (slug: string): Promise<boolean> => {
  const { lastFetchedUserId } = useCloudCharacterListStore.getState();
  try {
    const res = await fetch(charUrl(slug), {
      method: "DELETE",
      credentials: "include",
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) return false;
    const store = useCloudCharacterListStore.getState();
    if (store.lastFetchedUserId !== lastFetchedUserId) return false;
    store.setCharacters(
      store.characters.filter((meta) => meta.slug !== slug),
      lastFetchedUserId,
    );
    if (store.isFetching && lastFetchedUserId)
      void fetchCharactersForUser(lastFetchedUserId);
    return true;
  } catch {
    return false;
  }
};

/** Admin only: delete a character from its owner's account. Throws on failure. */
export const deleteCharacterAsAdmin = async (
  slug: string,
  ownerId: string,
): Promise<void> => {
  const res = await fetch(charUrl(slug, ownerId), {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
};

/** What happened to one save sent to `/api/admin/import`. */
export interface AdminImportResult {
  ownerId: string;
  slug: string;
  status: "imported" | "skipped" | "outdated" | "invalid" | "no-owner";
}

/** Admin only: put saves from an export file into the given accounts; existing ones are kept unless `overwrite`. Throws on failure. */
export const importCharactersAsAdmin = async (
  characters: { ownerId: string; slug: string; save: unknown }[],
  overwrite: boolean,
): Promise<AdminImportResult[]> => {
  const res = await fetch("/api/admin/import", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ characters, overwrite }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return ((await res.json()) as { results: AdminImportResult[] }).results;
};
