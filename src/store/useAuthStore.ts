import { auth, googleProvider, isFirebaseConfigured } from "@/lib/firebase";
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
    } else {
      void fetchCharactersForUser(user.uid);
    }
    useAuthStore.setState({ user, isAuthLoading: false });
  });
}
