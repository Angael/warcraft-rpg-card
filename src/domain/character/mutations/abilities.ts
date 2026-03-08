import { normalizeResourceValue } from "@/domain/character/persistence";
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
