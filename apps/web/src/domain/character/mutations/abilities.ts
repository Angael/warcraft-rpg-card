import { withAbilityNote } from "@/domain/abilities/editor";
import { normalizeResourceValue } from "@/domain/character/characterValues";
import type { Character } from "@/types/character";
import type { Ability, PermanentBonus } from "@/types/schemas";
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

export const removeAbility = (character: Character, index: number): Character =>
  produce(character, (draft) => {
    draft.abilities.abilities.splice(index, 1);
  });

export const addPermanentBonus = (
  character: Character,
  bonus: PermanentBonus,
): Character =>
  produce(character, (draft) => {
    draft.abilities.permanentBonuses.push(bonus);
  });

export const updatePermanentBonus = (
  character: Character,
  index: number,
  bonus: PermanentBonus,
): Character =>
  produce(character, (draft) => {
    draft.abilities.permanentBonuses[index] = bonus;
  });

export const removePermanentBonus = (
  character: Character,
  index: number,
): Character =>
  produce(character, (draft) => {
    draft.abilities.permanentBonuses.splice(index, 1);
  });

export const updateBumBonusFromEquipment = (
  character: Character,
  value: number,
): Character =>
  produce(character, (draft) => {
    draft.abilities.bumBonusFromEquipment = normalizeResourceValue(value);
  });
