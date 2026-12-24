/**
 * Why: which cloud save the open character is: whose account (`owner`, set when an admin opens another player's
 * character; `null` = the signed-in user's own or a local one) and its `slug`, the character's id in the cloud
 * and in campaigns. The slug is picked once, at the first cloud save, and stays when the character is renamed;
 * `null` = not in the cloud yet. Autosave (persistence/characterSync) owns both; the shell shows a banner while
 * `owner` is set.
 * Use in: anything that asks "is this cloud character / campaign member the open one?" (read `slug`, never
 * derive it from the name). Set only by characterSync.
 * Keep out: HTTP calls (cloudCharacterRepository).
 */
import { create } from "zustand";

export interface CharacterOwner {
  id: string;
  email: string;
  name: string | null;
}

export const useCharacterOwnerStore = create<{
  owner: CharacterOwner | null;
  slug: string | null;
}>(() => ({ owner: null, slug: null }));

export const ownerLabel = (owner: CharacterOwner) => owner.name || owner.email;
