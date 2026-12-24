/** Changes to what the character owns: the gear list, its switched-on bonuses and money. */
import {
  remapBonuses,
  switchableBonuses,
} from "@/domain/character/gearEffects";
import type { Character } from "@/types/character";
import type { Currency, GearItem } from "@/types/schemas";
import { produce } from "immer";

/** Puts an item at `index`, or at the end. */
export const addGear = (
  character: Character,
  item: GearItem,
  index = character.gear.length,
): Character => ({
  ...character,
  gear: [
    ...character.gear.slice(0, index),
    item,
    ...character.gear.slice(index),
  ],
});

/**
 * Changes an item. A new description keeps the bonuses whose target did not change;
 * `caret` tells which of two equal lines was edited.
 */
export const updateGear = (
  character: Character,
  id: string,
  change: Partial<Omit<GearItem, "id" | "enabledBonuses">>,
  caret?: number,
): Character => ({
  ...character,
  gear: character.gear.map((item) =>
    item.id === id
      ? {
          ...item,
          ...change,
          enabledBonuses: remapBonuses(
            item.notes,
            change.notes ?? item.notes,
            item.enabledBonuses,
            caret,
          ),
        }
      : item,
  ),
});

export const removeGear = (character: Character, id: string): Character => ({
  ...character,
  gear: character.gear.filter((item) => item.id !== id),
});

/** Switches the bonus that starts at `start` in the item's description. */
export const setGearBonus = (
  character: Character,
  id: string,
  start: number,
  enabled: boolean,
): Character => ({
  ...character,
  gear: character.gear.map((item) => {
    if (
      item.id !== id ||
      !switchableBonuses(item.notes).some((bonus) => bonus.start === start)
    )
      return item;
    const others = (item.enabledBonuses ?? []).filter((at) => at !== start);
    return {
      ...item,
      enabledBonuses: enabled
        ? [...others, start].sort((a, b) => a - b)
        : others,
    };
  }),
});

export const updateCurrency = (
  character: Character,
  currency: Partial<Currency>,
): Character =>
  produce(character, (draft) => {
    Object.assign(draft.equipment.currency, currency);
  });
