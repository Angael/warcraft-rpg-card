/**
 * Why: keep auth state, cloud character metadata, and active in-memory character in sync.
 * Use in: auth lifecycle events where signing in should ignore local saves and signing out can restore them.
 * Keep out: Firestore document loading and character mutation helpers.
 */
import {
  createDefaultLoadedCharacter,
  loadCharacterFromStorage,
} from "@/domain/save/persist";
import { auth, googleProvider, isFirebaseConfigured } from "@/lib/firebase";
import { useCharacterStore } from "@/store/characterStore";
import {
  fetchCharactersForUser,
  loadCharacter,
  useFirestoreCharacterListStore,
} from "@/store/firestoreCharacterRepository";
import {
  cloudMirrorFor,
  forgetLastCloudCharacter,
  readLastCloudCharacterSlug,
  setFirestoreLoadInProgress,
} from "@/store/persistence/characterSync";
import {
  type User,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  signInWithPopup,
} from "firebase/auth";
import { create } from "zustand";

interface AuthState {
  user: User | null;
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
  isAuthLoading: isFirebaseConfigured,
  signInWithGoogle: async () => {
    if (!auth || !googleProvider) return;
    await signInWithPopup(auth, googleProvider);
  },
  signOut: async () => {
    if (!auth) return;
    forgetLastCloudCharacter();
    await firebaseSignOut(auth);
    useFirestoreCharacterListStore.getState().clearCharacters();
  },
}));

// Subscribe to Firebase auth state and keep the store in sync.
if (auth) {
  onAuthStateChanged(auth, (user) => {
    if (!user) {
      useFirestoreCharacterListStore.getState().clearCharacters();
      useCharacterStore.setState({ character: loadCharacterFromStorage() });
      useAuthStore.setState({ user, isAuthLoading: false });
      return;
    }
    useCharacterStore.setState({ character: createDefaultLoadedCharacter() });
    useAuthStore.setState({ user, isAuthLoading: true });
    void fetchCharactersForUser(user.uid);
    void restoreLastCloudCharacter(user.uid).finally(() => {
      if (useAuthStore.getState().user?.uid === user.uid) {
        useAuthStore.setState({ isAuthLoading: false });
      }
    });
  });
}

/** Reopen the cloud character the user had open before a refresh; forget it if it can't be loaded. */
async function restoreLastCloudCharacter(uid: string): Promise<void> {
  const slug = readLastCloudCharacterSlug(uid);
  if (!slug) return;
  setFirestoreLoadInProgress(true);
  try {
    const raw = await loadCharacter(uid, slug);
    if (auth?.currentUser?.uid !== uid) return;
    const ok =
      raw !== null &&
      useCharacterStore.getState().importJSON(JSON.stringify(raw), {
        source: "cloud",
        mirror: cloudMirrorFor(uid, slug),
      }).success;
    if (!ok) forgetLastCloudCharacter();
  } catch {
    forgetLastCloudCharacter();
  } finally {
    setFirestoreLoadInProgress(false);
  }
}
