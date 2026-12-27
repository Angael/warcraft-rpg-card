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
 * Identity: the open character's cloud slug is picked once, at its first cloud save, and kept here (and in
 * characterOwnerStore) whatever the character is renamed to; it is never derived from the name.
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
import {
  type SaveResult,
  createCharacter,
  fetchCharactersForUser,
  saveCharacter,
} from "@/store/cloudCharacterRepository";
import type { Character } from "@/types/character";
import { showToast } from "@/ui";
import debounce from "debounce";
import type { PersistStorage, StorageValue } from "zustand/middleware";

const IS_DEV_MODE = import.meta.env.DEV;

/**
 * Serialize opens and defer GM updates. Player edits still autosave to the
 * current identity and invalidate the pending download.
 */
let cloudLoadInProgress = false;
let gmRev = 0;
const cloudLoadListeners = new Set<() => void>();

export const isCloudLoadInProgress = () => cloudLoadInProgress;
export const subscribeCloudLoad = (listener: () => void) => {
  cloudLoadListeners.add(listener);
  return () => {
    cloudLoadListeners.delete(listener);
  };
};
export const getGmRevision = () => gmRev;
export const setGmRevision = (rev: number) => {
  gmRev = rev;
};

/** Id of the signed-in user (set by useAuthStore before it swaps the character); null = local saves. */
let cloudUserId: string | null = null;

export const setCloudUserId = (userId: string | null) => {
  if (cloudUserId !== userId) {
    debouncedSaveToCloud.clear();
    retrySave = null;
    cloudSaves = Promise.resolve(true);
    cloudSavePending = false;
  }
  cloudUserId = userId;
};

// Refuse a late download as soon as logout starts, even before the cookie is cleared.
let signingOut = false;
export const setSigningOut = (value: boolean) => {
  signingOut = value;
};
export const isCloudUser = (id: string) => !signingOut && cloudUserId === id;

const currentOwner = () => useCharacterOwnerStore.getState().owner;

/**
 * The cloud save of the open character. A new object per opened character, captured with every queued save, so
 * a slug picked by the first save of one character never goes to another. `slug` is null until that first save.
 */
interface CloudIdentity {
  slug: string | null;
}
let identity: CloudIdentity = { slug: null };

/** The open character's cloud slug (null: not in the cloud yet). Its id: never derive it from the name. */
export const openCloudSlug = () => identity.slug;

const setIdentity = (slug: string | null, owner: CharacterOwner | null) => {
  identity = { slug };
  useCharacterOwnerStore.setState({ owner, slug });
};

/** A signed-in user switch drops the open character's identity with it. */
export const resetCloudIdentity = () => setIdentity(null, null);

const shouldUseLocalStorage = (): boolean => cloudUserId === null;

/**
 * Write a migrated cloud document back once the open finishes.
 */
let migratedCloudWriteBack: {
  character: Character;
  owner: CharacterOwner | null;
  identity: CloudIdentity;
  gmRev: number;
} | null = null;

export const setCloudLoadInProgress = (value: boolean) => {
  const changed = cloudLoadInProgress !== value;
  cloudLoadInProgress = value;
  const pending = migratedCloudWriteBack;
  migratedCloudWriteBack = null;
  if (!value && pending)
    saveToCloud(
      pending.character,
      pending.owner,
      pending.identity,
      pending.gmRev,
    );
  if (changed) for (const listener of cloudLoadListeners) listener();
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

/** Restore this tab only. The old localStorage value may belong to a different tab, so never fall back to it. */
const LAST_CLOUD_CHARACTER_KEY = "wow-rpg-last-cloud-character";

/** Remember (or forget, for an uncreated character) which cloud character the signed-in user has open. */
const trackActiveCloudCharacter = (
  character: Character,
  owner: CharacterOwner | null,
  slug: string | null,
) => {
  const uid = cloudUserId;
  if (!uid) return;
  try {
    // Not in the cloud yet (its first save remembers it) or still in the wizard: nothing to reopen.
    if (character.isCreated && slug) {
      globalThis.sessionStorage?.setItem(
        LAST_CLOUD_CHARACTER_KEY,
        JSON.stringify({ uid, slug, owner }),
      );
    } else {
      globalThis.sessionStorage?.removeItem(LAST_CLOUD_CHARACTER_KEY);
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
    const raw = globalThis.sessionStorage?.getItem(LAST_CLOUD_CHARACTER_KEY);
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
    globalThis.sessionStorage?.removeItem(LAST_CLOUD_CHARACTER_KEY);
  } catch {
    // ignore
  }
};

/** Settles when every cloud save started so far has; true when the latest one succeeded. */
let cloudSaves: Promise<boolean> = Promise.resolve(true);
let cloudSavePending = false;
let retrySave: (() => void) | null = null;

/**
 * `owner` and `target` (the character's cloud identity) are captured when the save is queued, so a debounced
 * save never lands in a different account or on another character. The first save of a character not in the
 * cloud yet picks its slug (createCharacter) and keeps it in `target`; later saves, renamed or not, go there.
 * A character still in the wizard is not saved to the cloud.
 */
const saveToCloud = (
  character: Character,
  owner: CharacterOwner | null,
  target: CloudIdentity,
  revision: number,
): void => {
  const userId = cloudUserId;
  if (!userId) return;
  trackActiveCloudCharacter(character, owner, target.slug);
  retrySave = null;
  if (!target.slug && !character.isCreated) return;
  const envelope = toPersistedCharacter(character);
  const withRevision = {
    ...envelope,
    meta: {
      ...envelope.meta,
      ...(revision > 0 ? { gmRev: revision } : {}),
    },
  };
  let slug = target.slug;
  const send = async (): Promise<SaveResult> => {
    if (userId !== cloudUserId) return "failed";
    // An earlier queued save may have created it meanwhile.
    slug = target.slug;
    if (slug) return saveCharacter(slug, withRevision, owner?.id);
    const created = await createCharacter(character.name, withRevision);
    if (created.slug && userId === cloudUserId) {
      slug = target.slug = created.slug;
      if (identity === target) {
        useCharacterOwnerStore.setState({ slug });
        trackActiveCloudCharacter(character, owner, slug);
      }
      void fetchCharactersForUser(userId);
    }
    return created.result;
  };
  // Send older snapshots first, even when a load or an explicit flush starts a save.
  const save = cloudSavePending ? cloudSaves.then(send) : send();
  cloudSavePending = true;
  const settled = save.then((result) => result === "saved");
  cloudSaves = settled;
  void save.then((result) => {
    if (userId !== cloudUserId) return;
    if (cloudSaves === settled) {
      cloudSavePending = false;
      if (result !== "saved" && identity === target)
        retrySave = () => saveToCloud(character, owner, target, revision);
    }
    if (result === "saved" && slug) {
      // The mirror belongs to the document's account (another player's, for an admin).
      writeCloudMirror(owner?.id ?? userId, slug, envelope);
      return;
    }

    if (result === "outdated") {
      showToast({
        id: "outdated-app",
        tone: "danger",
        title: "Odśwież stronę",
        message:
          "Ta karta działa na starej wersji aplikacji, a postać w chmurze ma już nowszy format. Ostatnie zmiany nie zostały zapisane: zanotuj je, odśwież stronę i wprowadź ponownie.",
        autoClose: false,
      });
      return;
    }
    showToast({
      tone: "danger",
      title: "Błąd zapisu w chmurze",
      message: "Nie udało się zapisać postaci w chmurze. Sprawdź połączenie.",
    });
  });
};

const debouncedSaveToCloud = debounce(
  (
    character: Character,
    owner: CharacterOwner | null,
    target: CloudIdentity,
    revision: number,
  ) => {
    saveToCloud(character, owner, target, revision);
  },
  6_000,
);

const FLUSH_TIMEOUT_MS = 10_000;

/**
 * Send the pending cloud edit now and wait for it, e.g. before a page reload.
 * False when the latest save failed or takes too long, so unsaved edits may be lost.
 */
export const flushCloudSaves = (): Promise<boolean> => {
  debouncedSaveToCloud.flush();
  retrySave?.();
  return Promise.race([
    cloudSaves,
    new Promise<boolean>((resolve) =>
      setTimeout(() => resolve(false), FLUSH_TIMEOUT_MS),
    ),
  ]);
};

/** While others watch the character (a campaign), an edit reaches the cloud this soon, not after the debounce. */
const LIVE_SAVE_MS = 1_000;
let liveSync = false;
let liveSave: ReturnType<typeof setTimeout> | null = null;

export const setLiveCharacterSync = (value: boolean) => {
  liveSync = value;
};

export const queueCharacterSync = (character: Character) => {
  if (!cloudUserId) {
    return;
  }
  debouncedSaveToCloud(character, currentOwner(), identity, gmRev);
  if (!liveSync) return;
  liveSave ??= setTimeout(() => {
    // One save at a time, so a slow older one cannot land after a newer one.
    void cloudSaves.then(() => {
      liveSave = null;
      debouncedSaveToCloud.flush();
    });
  }, LIVE_SAVE_MS);
};

export const syncCharacterImmediately = (
  character: Character,
  options?: {
    syncCloud?: boolean;
    migrated?: boolean;
    gmRev?: number;
    owner?: CharacterOwner | null;
    /** The cloud save it was opened from; none = a new character (wizard, reset, file import). */
    slug?: string | null;
  },
) => {
  // A pending edit of the previous character still saves into its own account and save (captured at queue time).
  debouncedSaveToCloud.flush();
  gmRev = options?.gmRev ?? 0;
  const owner = options?.owner ?? null;
  setIdentity(options?.slug ?? null, owner);
  trackActiveCloudCharacter(character, owner, identity.slug);
  if (options?.migrated && cloudLoadInProgress) {
    migratedCloudWriteBack = { character, owner, identity, gmRev };
    return;
  }
  if (options?.syncCloud) {
    saveToCloud(character, owner, identity, gmRev);
    return;
  }
};

/**
 * Save the open character to the cloud now (its first save picks its slug) and wait. The slug, or null when it
 * could not be saved. For flows that need it in the cloud at once (joining a campaign).
 */
export const saveOpenCharacterNow = async (
  character: Character,
): Promise<string | null> => {
  debouncedSaveToCloud.flush();
  const target = identity;
  if (!target.slug) saveToCloud(character, currentOwner(), target, gmRev);
  const saved = await cloudSaves;
  return saved || target.slug ? target.slug : null;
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

/** The cloud mirror of a document, for importJSON (see the header). */
export const cloudMirrorFor = (uid: string, slug: string): unknown =>
  readCloudMirror(uid, slug);
