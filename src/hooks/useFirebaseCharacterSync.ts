import { loadCharacterFromFirestore } from "@/store/authStore";
import { useCharacterStore } from "@/store/characterStore";
import type { User } from "firebase/auth";
import { useEffect, useRef } from "react";

/**
 * Synchronises the character store with Firebase Firestore.
 * - On sign-in: attempts to load the user's saved character from Firestore.
 *   If found and valid, it replaces the current in-memory character.
 * - On sign-out: no action; the local character (localStorage) remains active.
 */
export function useFirebaseCharacterSync(user: User | null) {
  const importJSON = useCharacterStore((state) => state.importJSON);
  // Track which user we already loaded so we don't reload on re-renders.
  const loadedForUid = useRef<string | null>(null);

  useEffect(() => {
    if (!user) {
      loadedForUid.current = null;
      return;
    }
    if (loadedForUid.current === user.uid) return;

    loadedForUid.current = user.uid;

    let cancelled = false;
    loadCharacterFromFirestore(user.uid).then((rawEnvelope) => {
      if (cancelled) return;
      if (!rawEnvelope) return; // No Firestore save yet — keep local character.

      try {
        const json = JSON.stringify(rawEnvelope);
        importJSON(json);
      } catch (err) {
        console.error(
          "[useFirebaseCharacterSync] Failed to parse Firestore character:",
          err,
        );
      }
    });

    return () => {
      cancelled = true;
    };
  }, [user, importJSON]);
}
