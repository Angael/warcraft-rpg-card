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
