import type { Character } from "@/types/character";
import type { ArmorPiece, Item, Weapon } from "@/types/schemas";
import { produce } from "immer";

export const addWeapon = (character: Character, weapon: Weapon): Character =>
  produce(character, (draft) => {
    draft.weapons.push(weapon);
  });

export const updateWeapon = (
  character: Character,
  index: number,
  weapon: Weapon,
): Character =>
  produce(character, (draft) => {
    draft.weapons[index] = weapon;
  });

export const removeWeapon = (character: Character, index: number): Character =>
  produce(character, (draft) => {
    draft.weapons.splice(index, 1);
    // Keep the attack picks on the same weapons; a removed pick falls back to the first fitting one.
    for (const kind of ["basicAttack", "basicShot"] as const) {
      const picked = draft.attackWeapons[kind];
      if (picked === undefined) continue;
      if (picked === index) delete draft.attackWeapons[kind];
      else if (picked > index) draft.attackWeapons[kind] = picked - 1;
    }
  });

/** Picks the weapon (index in `weapons`) a basic attack or shot uses. */
export const setAttackWeapon = (
  character: Character,
  kind: "basicAttack" | "basicShot",
  index: number,
): Character =>
  produce(character, (draft) => {
    draft.attackWeapons[kind] = index;
  });

export const addArmor = (character: Character, armor: ArmorPiece): Character =>
  produce(character, (draft) => {
    draft.equipment.armor.push(armor);
  });

export const updateArmor = (
  character: Character,
  index: number,
  armor: ArmorPiece,
): Character =>
  produce(character, (draft) => {
    draft.equipment.armor[index] = armor;
  });

export const removeArmor = (character: Character, index: number): Character =>
  produce(character, (draft) => {
    draft.equipment.armor.splice(index, 1);
  });

export const addItem = (character: Character, item: Item): Character =>
  produce(character, (draft) => {
    draft.equipment.items.push(item);
  });

export const updateItem = (
  character: Character,
  index: number,
  item: Item,
): Character =>
  produce(character, (draft) => {
    draft.equipment.items[index] = item;
  });

export const removeItem = (character: Character, index: number): Character =>
  produce(character, (draft) => {
    draft.equipment.items.splice(index, 1);
  });

export const updateCurrency = (
  character: Character,
  currency: Partial<{ gold: number; silver: number; copper: number }>,
): Character =>
  produce(character, (draft) => {
    Object.assign(draft.equipment.currency, currency);
  });

export const updateInventoryNotes = (
  character: Character,
  notes: string,
): Character =>
  produce(character, (draft) => {
    draft.equipment.inventoryNotes = notes;
  });
