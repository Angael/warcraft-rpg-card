import { auth, db, googleProvider, isFirebaseConfigured } from "@/lib/firebase";
import {
  type User,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  signInWithPopup,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { create } from "zustand";

// Firestore collection name for character saves
const CHARACTERS_COLLECTION = "characters";

/** Load raw envelope from Firestore for the given uid. Returns null if not found. */
export const loadCharacterFromFirestore = async (
  uid: string,
): Promise<Record<string, unknown> | null> => {
  if (!db) return null;
  try {
    const snap = await getDoc(doc(db, CHARACTERS_COLLECTION, uid));
    if (!snap.exists()) return null;
    return snap.data() as Record<string, unknown>;
  } catch (err) {
    console.error("[authStore] Failed to load character from Firestore:", err);
    return null;
  }
};

/** Save envelope to Firestore for the given uid. */
export const saveCharacterToFirestore = async (
  uid: string,
  envelope: Record<string, unknown>,
): Promise<void> => {
  if (!db) return;
  try {
    await setDoc(doc(db, CHARACTERS_COLLECTION, uid), envelope);
  } catch (err) {
    console.error("[authStore] Failed to save character to Firestore:", err);
  }
};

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
