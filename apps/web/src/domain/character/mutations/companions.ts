/**
 * Changes to the character's mounts and summoned creatures. Used by the character store.
 * Keep out: stat blocks and rules (domain/companions).
 */
import type { Character } from "@/types/character";
import type { Companion } from "@/types/companions";
import { produce } from "immer";

export const addCompanion = (
  character: Character,
  ...companions: Companion[]
): Character =>
  produce(character, (draft) => {
    draft.companions.push(...companions);
  });

/** Hiding a mount also takes the rider off it. */
export const updateCompanion = (
  character: Character,
  id: string,
  change: Partial<Omit<Companion, "id" | "kind">>,
): Character =>
  produce(character, (draft) => {
    const companion = draft.companions.find((entry) => entry.id === id);
    if (!companion) return;
    Object.assign(companion, change);
    if (!companion.active && draft.riddenCompanionId === id)
      draft.riddenCompanionId = null;
  });

/** What it carried goes back to the backpack. */
export const removeCompanion = (character: Character, id: string): Character =>
  produce(character, (draft) => {
    draft.companions = draft.companions.filter((entry) => entry.id !== id);
    if (draft.riddenCompanionId === id) draft.riddenCompanionId = null;
    for (const item of draft.gear)
      if (item.carriedBy === id) item.carriedBy = undefined;
  });

/** Gets on a companion (a hidden one comes back), or off with null. */
export const rideCompanion = (
  character: Character,
  id: string | null,
): Character =>
  produce(character, (draft) => {
    const companion = draft.companions.find((entry) => entry.id === id);
    if (companion) companion.active = true;
    draft.riddenCompanionId = companion?.id ?? null;
  });
