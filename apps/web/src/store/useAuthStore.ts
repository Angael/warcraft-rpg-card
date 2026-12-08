/**
 * Why: keep auth state (our API's cookie session; Google sign-in is a full-page redirect through /api/auth/google/start), cloud character metadata, and the active in-memory character in sync.
 * Use in: auth lifecycle events where signing in should ignore local saves and signing out can restore them.
 * Keep out: character HTTP calls (cloudCharacterRepository).
 */
import { createDefaultLoadedCharacter } from "@/domain/save/persist";
import { useCharacterOwnerStore } from "@/store/characterOwnerStore";
import {
  useCharacterStore,
  waitForCharacterHydration,
} from "@/store/characterStore";
import {
  fetchCharactersForUser,
  useCloudCharacterListStore,
} from "@/store/cloudCharacterRepository";
import { openCloudCharacter } from "@/store/openCloudCharacter";
import {
  flushCloudSaves,
  forgetLastCloudCharacter,
  readLastCloudCharacter,
  setCloudUserId,
} from "@/store/persistence/characterSync";
import { create } from "zustand";

export interface AuthUser {
  id: string;
  email: string;
  name: string | null;
  picture: string | null;
  /** Can open and save every player's characters (`/admin`). */
  isAdmin?: boolean;
}

interface AuthState {
  user: AuthUser | null;
  /**
   * True while the initial auth state is being resolved, and after sign-in while the last opened cloud
   * character is being restored (so sheet routes wait instead of bouncing to the wizard).
   */
  isAuthLoading: boolean;
  /** The API answered: cloud saves and sign-in are available. False offline / without a backend. */
  cloudEnabled: boolean;
  signInWithGoogle: () => Promise<void>;
  /**
   * `saving`: the pending cloud save is being sent before signing out (#82).
   * `unsaved`: it failed, so signing out would lose the last edits: the player decides (SignOutUnsavedDialog).
   * `retrying`: `saving` again, asked from that dialog.
   */
  signOutState: "idle" | "saving" | "unsaved" | "retrying";
  /** Sends the pending save first; `force` signs out even when the last save failed. */
  signOut: (options?: { force?: boolean }) => Promise<void>;
  /** Stay signed in after a failed save. */
  cancelSignOut: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthLoading: true,
  cloudEnabled: false,
  signOutState: "idle",
  signInWithGoogle: async () => {
    // The page leaves for Google and comes back signed in; local state is already in localStorage.
    const back = location.pathname + location.search;
    location.assign(
      `/api/auth/google/start?return=${encodeURIComponent(back)}`,
    );
  },
  signOut: async ({ force = false } = {}) => {
    const state = get().signOutState;
    if (state === "saving" || state === "retrying") return;
    set({ signOutState: state === "unsaved" ? "retrying" : "saving" });
    // Signing out clears the user id, so a save still waiting in its debounce would never be sent.
    if (!force && !(await flushCloudSaves())) {
      set({ signOutState: "unsaved" });
      return;
    }
    forgetLastCloudCharacter();
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    }).catch(() => {});
    await applyUser(null);
    set({ signOutState: "idle" });
  },
  cancelSignOut: () => set({ signOutState: "idle" }),
}));

/** Sole place that switches the signed-in user and the character source with it. */
async function applyUser(user: AuthUser | null) {
  setCloudUserId(user?.id ?? null);
  useCharacterOwnerStore.setState({ owner: null });
  if (!user) {
    useCloudCharacterListStore.getState().clearCharacters();
    useAuthStore.setState({ user: null, isAuthLoading: true });
    await useCharacterStore.persist.rehydrate();
    useAuthStore.setState({ isAuthLoading: false });
    return;
  }
  useCharacterStore.setState({ character: createDefaultLoadedCharacter() });
  useAuthStore.setState({ user, isAuthLoading: true });
  void fetchCharactersForUser(user.id);
  void restoreLastCloudCharacter(user.id).finally(() => {
    if (useAuthStore.getState().user?.id === user.id) {
      useAuthStore.setState({ isAuthLoading: false });
    }
  });
}

async function resolveSession(): Promise<void> {
  try {
    const res = await fetch("/api/auth/me", { credentials: "include" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const { user } = (await res.json()) as { user: AuthUser | null };
    useAuthStore.setState({ cloudEnabled: true });
    if (user) {
      await waitForCharacterHydration();
      await applyUser(user);
    } else useAuthStore.setState({ isAuthLoading: false });
  } catch {
    // No API (offline, static preview): behave as signed out without cloud features; local saves keep working.
    useAuthStore.setState({ isAuthLoading: false, cloudEnabled: false });
  }
}

void resolveSession();

/** Reopen the cloud character the user had open before a refresh; forget it if it can't be loaded. */
async function restoreLastCloudCharacter(userId: string): Promise<void> {
  const last = readLastCloudCharacter(userId);
  if (!last) return;
  const { status } = await openCloudCharacter({
    userId,
    slug: last.slug,
    owner: last.owner,
    shouldApply: () => useAuthStore.getState().user?.id === userId,
  });
  // Only a save that cannot be opened is forgotten, not one another load or an edit got ahead of.
  if (status === "missing" || status === "invalid" || status === "unreachable")
    forgetLastCloudCharacter();
}
