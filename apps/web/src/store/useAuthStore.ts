/**
 * Why: keep auth state (our API's cookie session, signed in with Google), cloud character metadata, and the
 * active in-memory character in sync.
 * Use in: auth lifecycle events where signing in should ignore local saves and signing out can restore them.
 * Keep out: Google token plumbing (lib/googleSignIn) and character HTTP calls (cloudCharacterRepository).
 */
import {
  createDefaultLoadedCharacter,
  loadCharacterFromStorage,
} from "@/domain/character/persistence";
import {
  type GoogleToken,
  isCloudConfigured,
  requestGoogleIdToken,
  takeRedirectedGoogleToken,
} from "@/lib/googleSignIn";
import { useCharacterStore } from "@/store/characterStore";
import {
  fetchCharactersForUser,
  loadCharacter,
  useCloudCharacterListStore,
} from "@/store/cloudCharacterRepository";
import {
  forgetLastCloudCharacter,
  readLastCloudCharacterSlug,
  setCloudLoadInProgress,
  setCloudUserId,
} from "@/store/persistence/characterSync";
import { create } from "zustand";

export interface AuthUser {
  id: string;
  email: string;
  name: string | null;
  picture: string | null;
}

interface AuthState {
  user: AuthUser | null;
  /**
   * True while the initial auth state is being resolved, and after sign-in while the last opened cloud
   * character is being restored (so sheet routes wait instead of bouncing to the wizard).
   */
  isAuthLoading: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

export const useAuthStore = create<AuthState>(() => ({
  user: null,
  isAuthLoading: isCloudConfigured,
  signInWithGoogle: async () => {
    if (!isCloudConfigured) return;
    const token = await requestGoogleIdToken();
    if (token) await exchangeGoogleToken(token);
  },
  signOut: async () => {
    forgetLastCloudCharacter();
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    }).catch(() => {});
    applyUser(null);
  },
}));

/** Sole place that switches the signed-in user and the character source with it. */
function applyUser(user: AuthUser | null) {
  setCloudUserId(user?.id ?? null);
  if (!user) {
    useCloudCharacterListStore.getState().clearCharacters();
    useCharacterStore.setState({ character: loadCharacterFromStorage() });
    useAuthStore.setState({ user: null, isAuthLoading: false });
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

async function exchangeGoogleToken(token: GoogleToken): Promise<void> {
  try {
    const res = await fetch("/api/auth/google", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(token),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const { user } = (await res.json()) as { user: AuthUser };
    applyUser(user);
  } catch (err) {
    console.error("[auth] Google sign-in failed:", err);
    useAuthStore.setState({ isAuthLoading: false });
  }
}

async function resolveSession(): Promise<void> {
  const redirected = takeRedirectedGoogleToken();
  if (redirected) {
    await exchangeGoogleToken(redirected);
    return;
  }
  try {
    const res = await fetch("/api/auth/me", { credentials: "include" });
    const { user } = res.ok
      ? ((await res.json()) as { user: AuthUser | null })
      : { user: null };
    if (user) applyUser(user);
    else useAuthStore.setState({ isAuthLoading: false });
  } catch {
    // API unreachable: behave as signed out (local saves keep working).
    useAuthStore.setState({ isAuthLoading: false });
  }
}

if (isCloudConfigured) void resolveSession();

/** Reopen the cloud character the user had open before a refresh; forget it if it can't be loaded. */
async function restoreLastCloudCharacter(userId: string): Promise<void> {
  const slug = readLastCloudCharacterSlug(userId);
  if (!slug) return;
  setCloudLoadInProgress(true);
  try {
    const raw = await loadCharacter(slug);
    if (useAuthStore.getState().user?.id !== userId) return;
    const ok =
      raw !== null &&
      useCharacterStore.getState().importJSON(JSON.stringify(raw)).success;
    if (!ok) forgetLastCloudCharacter();
  } catch {
    forgetLastCloudCharacter();
  } finally {
    setCloudLoadInProgress(false);
  }
}
