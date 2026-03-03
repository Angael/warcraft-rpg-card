import { auth, googleProvider, isFirebaseConfigured } from "@/lib/firebase";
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
  },
}));

// Subscribe to Firebase auth state and keep the store in sync.
if (auth) {
  onAuthStateChanged(auth, (user) => {
    useAuthStore.setState({ user, isAuthLoading: false });
  });
}
