/**
 * Why: keep auth state (our API's cookie session; Google sign-in is a full-page redirect through /api/auth/google/start), cloud character metadata, and the active in-memory character in sync.
 * Use in: auth lifecycle events where signing in should ignore local saves and signing out can restore them.
 * Keep out: character HTTP calls (cloudCharacterRepository).
 */
import { clearSoloTurns } from "@/campaign/renewal/soloStore";
import { createDefaultLoadedCharacter } from "@/domain/save/persist";
import {
  useCharacterStore,
  waitForCharacterHydration,
} from "@/store/characterStore";
import {
  type CharacterMeta,
  fetchCharactersForUser,
  useCloudCharacterListStore,
} from "@/store/cloudCharacterRepository";
import { openCloudCharacter } from "@/store/openCloudCharacter";
import {
  flushCloudSaves,
  forgetLastCloudCharacter,
  readLastCloudCharacter,
  resetCloudIdentity,
  setCloudUserId,
  setSigningOut,
} from "@/store/persistence/characterSync";
import { showToast } from "@/ui";
import { create } from "zustand";

export interface AuthUser {
  id: string;
  email: string;
  name: string | null;
  picture: string | null;
  /** Can open and save every player's characters (`/admin`). */
  isAdmin?: boolean;
  mcpEnabled?: boolean;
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
  signOut: () => Promise<void>;
}

const JUST_SIGNED_IN = "wrpg:justSignedIn";
const markSigningIn = () => {
  try {
    sessionStorage.setItem(JUST_SIGNED_IN, "1");
  } catch {}
};
/** True once after coming back from Google sign-in, for a brief "signed in" confirmation. */
export const takeJustSignedIn = (): boolean => {
  try {
    const value = sessionStorage.getItem(JUST_SIGNED_IN);
    sessionStorage.removeItem(JUST_SIGNED_IN);
    return value === "1";
  } catch {
    return false;
  }
};

export const useAuthStore = create<AuthState>(() => ({
  user: null,
  isAuthLoading: true,
  cloudEnabled: false,
  signInWithGoogle: async () => {
    // The page leaves for Google and comes back signed in; local state is already in localStorage.
    const back = location.pathname + location.search;
    markSigningIn();
    location.assign(
      `/api/auth/google/start?return=${encodeURIComponent(back)}`,
    );
  },
  signOut: async () => {
    if (useAuthStore.getState().isAuthLoading) return;
    setSigningOut(true);
    useAuthStore.setState({ isAuthLoading: true });
    try {
      if (!(await flushCloudSaves())) {
        showToast({
          tone: "danger",
          title: "Nie wylogowano",
          message:
            "Nie udało się zapisać ostatnich zmian. Sprawdź połączenie i spróbuj ponownie.",
        });
        return;
      }
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
        signal: AbortSignal.timeout(10000),
      });
      if (!response.ok) throw new Error("logout");
      forgetLastCloudCharacter();
      await applyUser(null);
    } catch {
      showToast({
        tone: "danger",
        title: "Nie udało się wylogować",
        message: "Sprawdź połączenie i spróbuj ponownie.",
      });
    } finally {
      setSigningOut(false);
      useAuthStore.setState({ isAuthLoading: false });
    }
  },
}));

/** Sole place that switches the signed-in user and the character source with it. */
async function applyUser(user: AuthUser | null) {
  setCloudUserId(user?.id ?? null);
  resetCloudIdentity();
  clearSoloTurns();
  if (!user) {
    useCloudCharacterListStore.getState().clearCharacters();
    useAuthStore.setState({ user: null, isAuthLoading: true });
    await useCharacterStore.persist.rehydrate();
    useAuthStore.setState({ isAuthLoading: false });
    return;
  }
  useCharacterStore.setState({ character: createDefaultLoadedCharacter() });
  useAuthStore.setState({ user, isAuthLoading: true });
  const listed = fetchCharactersForUser(user.id);
  void restoreCloudCharacter(user.id, listed).finally(() => {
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

/**
 * Reopen the cloud character the user had open before a refresh; forget it if it can't be loaded. On a new device
 * there is none to reopen: a player with a single character gets that one, there is nothing to choose.
 */
async function restoreCloudCharacter(
  userId: string,
  listed: Promise<CharacterMeta[]>,
): Promise<void> {
  const shouldApply = () =>
    useAuthStore.getState().user?.id === userId &&
    !useCharacterStore.getState().character.isCreated;
  const last = readLastCloudCharacter(userId);
  if (last) {
    const { status } = await openCloudCharacter({
      userId,
      slug: last.slug,
      owner: last.owner,
      shouldApply: () => useAuthStore.getState().user?.id === userId,
    });
    if (status !== "opened" && status !== "cancelled")
      forgetLastCloudCharacter();
    return;
  }
  // The wizard is making another one.
  if (location.pathname === "/create") return;
  const [only, ...others] = await listed;
  if (only && !others.length && shouldApply())
    await openCloudCharacter({ userId, slug: only.slug, shouldApply });
}
