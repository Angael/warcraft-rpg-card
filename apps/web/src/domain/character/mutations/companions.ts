/**
 * Changes to the character's mounts and summoned creatures. Used by the character store.
 * Keep out: stat blocks and rules (domain/companions).
 */
import { createId } from "@/lib/createId";
import type { Character } from "@/types/character";
import type { Companion, CompanionBonus } from "@/types/companions";
import { produce } from "immer";

export const addCompanion = (
  character: Character,
  companion: Companion,
): Character =>
  produce(character, (draft) => {
    draft.companions.push(companion);
  });

/** Sending a mount away or losing it also takes the rider off it. */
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

/** Another one like it: healthy, without notes, with the same bonuses of its own. */
export const duplicateCompanion = (
  character: Character,
  id: string,
): Character =>
  produce(character, (draft) => {
    const companion = character.companions.find((entry) => entry.id === id);
    if (!companion) return;
    const copyId = createId();
    draft.companions.push({
      ...structuredClone(companion),
      id: copyId,
      health: null,
      note: "",
    });
    for (const bonus of character.companionBonuses)
      if ("companionId" in bonus.scope && bonus.scope.companionId === id)
        draft.companionBonuses.push({
          ...structuredClone(bonus),
          id: createId(),
          scope: { companionId: copyId },
        });
  });

/** Adds a bonus, or replaces the one with its id. */
export const saveCompanionBonus = (
  character: Character,
  bonus: CompanionBonus,
): Character =>
  produce(character, (draft) => {
    const at = draft.companionBonuses.findIndex(({ id }) => id === bonus.id);
    if (at < 0) draft.companionBonuses.push(bonus);
    else draft.companionBonuses[at] = bonus;
  });

export const removeCompanionBonus = (
  character: Character,
  id: string,
): Character =>
  produce(character, (draft) => {
    draft.companionBonuses = draft.companionBonuses.filter(
      (bonus) => bonus.id !== id,
    );
  });

/** What it carried goes back to the backpack; its own bonuses go with it. */
export const removeCompanion = (character: Character, id: string): Character =>
  produce(character, (draft) => {
    draft.companions = draft.companions.filter((entry) => entry.id !== id);
    if (draft.riddenCompanionId === id) draft.riddenCompanionId = null;
    draft.companionBonuses = draft.companionBonuses.filter(
      ({ scope }) => !("companionId" in scope && scope.companionId === id),
    );
    for (const item of draft.gear)
      if (item.carriedBy === id) item.carriedBy = undefined;
  });

/** Gets on a companion (taking it out of the stable), or off with null. */
export const rideCompanion = (
  character: Character,
  id: string | null,
): Character =>
  produce(character, (draft) => {
    const companion = draft.companions.find((entry) => entry.id === id);
    if (companion) companion.active = true;
    draft.riddenCompanionId = companion?.id ?? null;
  });
