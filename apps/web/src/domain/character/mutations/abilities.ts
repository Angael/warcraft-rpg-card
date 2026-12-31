/** Player-owned abilities edited on the sheet. */
import { withAbilityNote } from "@/domain/abilities/editor";

import type { Character } from "@/types/character";
import type { Ability } from "@/types/schemas";
import { produce } from "immer";

export const addAbility = (character: Character, ability: Ability): Character =>
  produce(character, (draft) => {
    draft.abilities.abilities.push(ability);
  });

export const updateAbility = (
  character: Character,
  index: number,
  ability: Ability,
): Character =>
  produce(character, (draft) => {
    draft.abilities.abilities[index] = ability;
  });

/**
 * Sets the note of the ability at `index`. An ability the rules grant but
 * the save doesn't list yet (index < 0) is added as a granted entry holding
 * the note; an empty note on it adds nothing.
 */
export const setAbilityNote = (
  character: Character,
  index: number,
  abilityId: string | undefined,
  note: string,
): Character => {
  const stored = character.abilities.abilities[index];
  if (stored)
    return updateAbility(character, index, withAbilityNote(stored, note));
  if (!abilityId || !note.trim()) return character;
  return addAbility(
    character,
    withAbilityNote({ abilityId, bought: false, grantedBySourceIds: [] }, note),
  );
};

/** Says at which level the ability at `index` was bought: its "Awanse" count from there. */
export const setAbilityTakenAt = (
  character: Character,
  index: number,
  takenAtLevel: number,
): Character => {
  const stored = character.abilities.abilities[index];
  return stored
    ? updateAbility(character, index, { ...stored, takenAtLevel })
    : character;
};

/** Stars the ability at `index`, or takes the star off; index < 0 as in `setAbilityNote`. */
export const setAbilityFavorite = (
  character: Character,
  index: number,
  abilityId: string | undefined,
  favorite: boolean,
): Character => {
  const stored = character.abilities.abilities[index];
  if (stored) {
    const { favorite: _old, ...rest } = stored;
    return updateAbility(
      character,
      index,
      favorite ? { ...rest, favorite } : rest,
    );
  }
  if (!abilityId || !favorite) return character;
  return addAbility(character, {
    abilityId,
    bought: false,
    grantedBySourceIds: [],
    favorite,
  });
};

export const removeAbility = (character: Character, index: number): Character =>
  produce(character, (draft) => {
    draft.abilities.abilities.splice(index, 1);
  });
