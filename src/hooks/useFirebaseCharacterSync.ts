import { isFirebaseConfigured } from "@/lib/firebase";
import { setFirestoreLoadInProgress } from "@/store/characterStore";
import type { User } from "firebase/auth";
import { useEffect, useRef } from "react";

/**
 * Resets the firestoreLoadInProgress flag when the user signs out.
 * Sign-in no longer auto-loads a character — the user must explicitly
 * select one from the cloud list in CharacterSelectTile.
 */
export function useFirebaseCharacterSync(user: User | null) {
  const prevUidRef = useRef<string | null>(null);

  useEffect(() => {
    if (!isFirebaseConfigured) return;
    if (!user) {
      prevUidRef.current = null;
      setFirestoreLoadInProgress(false);
    } else {
      prevUidRef.current = user.uid;
    }
  }, [user]);
}
