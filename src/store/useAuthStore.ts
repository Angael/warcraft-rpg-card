/**
 * Why: keep auth state, cloud character metadata, and active in-memory character in sync.
 * Use in: auth lifecycle events where signing in should ignore local saves and signing out can restore them.
 * Keep out: Firestore document loading and character mutation helpers.
 */
import {
  createDefaultLoadedCharacter,
  loadCharacterFromStorage,
} from "@/domain/character/persistence";
import { auth, googleProvider, isFirebaseConfigured } from "@/lib/firebase";
import { useCharacterStore } from "@/store/characterStore";
import {
  fetchCharactersForUser,
  useFirestoreCharacterListStore,
} from "@/store/firestoreCharacterRepository";
import {
  type User,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  signInWithPopup,
} from "firebase/auth";
import { create } from "zustand";

interface AuthState {
  user: User | null;
  /** True while the initial auth state is being resolved. */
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
    } else {
      useCharacterStore.setState({ character: createDefaultLoadedCharacter() });
      void fetchCharactersForUser(user.uid);
    }
    useAuthStore.setState({ user, isAuthLoading: false });
  });
}
