/**
 * Why: whose cloud account the open character belongs to when an admin opens another player's character.
 * `null` = the signed-in user's own (or local) character. Autosave (persistence/characterSync) writes to this
 * owner's account; the shell shows a banner while it is set.
 * Use in: characterSync (save target), the admin page (open) and the banner.
 * Keep out: HTTP calls (cloudCharacterRepository).
 */
import { create } from "zustand";

export interface CharacterOwner {
  id: string;
  email: string;
  name: string | null;
}

export const useCharacterOwnerStore = create<{ owner: CharacterOwner | null }>(
  () => ({ owner: null }),
);

export const ownerLabel = (owner: CharacterOwner) => owner.name || owner.email;
