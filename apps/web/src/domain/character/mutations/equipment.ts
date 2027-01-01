import { createGear } from "@/domain/character/gear";
/** Changes to what the character owns: the gear list, its switched-on bonuses and money. */
import {
  remapBonuses,
  switchableBonuses,
} from "@/domain/character/gearEffects";
import { createId } from "@/lib/createId";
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
 * `caret` tells which of two equal lines was edited. What the handbook says of a plant or potion cannot change.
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
      ? item.alchemyId
        ? createGear({ ...item, ...change, alchemyId: item.alchemyId })
        : {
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

/** Everything the player sees of an item: two that match are one stack. */
const stackKey = ({ id: _id, count: _count, ...item }: GearItem) =>
  JSON.stringify(
    Object.entries({
      ...item,
      enabledBonuses: item.enabledBonuses?.length
        ? item.enabledBonuses
        : undefined,
      typePicked: undefined,
    })
      .filter(([, value]) => value !== undefined && value !== false)
      .sort(([a], [b]) => a.localeCompare(b)),
  );

/**
 * Puts items in a companion's bags, or in the backpack (`to` null). `count` moves only that many of each stack.
 * An item that is already there takes the moved pieces, so packing one by one does not make copies.
 */
export const moveGear = (
  character: Character,
  ids: readonly string[],
  to: string | null,
  count?: number,
): Character => {
  const target = to ?? undefined;
  let { gear } = character;
  for (const id of ids) {
    const item = gear.find((entry) => entry.id === id);
    if (!item || item.carriedBy === target) continue;
    const { carriedBy: _from, ...rest } = item;
    const part = count !== undefined && count < item.count ? count : item.count;
    const moved: GearItem = {
      ...rest,
      count: part,
      ...(target ? { carriedBy: target } : {}),
      ...(target && item.inUse ? { inUse: undefined } : {}),
      // Packed armour is taken off, and comes back unworn.
      ...(target && item.type === "armor" ? { stowed: true } : {}),
    };
    const twin = gear.find((entry) => stackKey(entry) === stackKey(moved));
    const left = part < item.count;
    if (!twin && left) moved.id = createId();
    gear = gear.flatMap((entry) => {
      if (entry === twin) return [{ ...entry, count: entry.count + part }];
      if (entry !== item) return [entry];
      return [
        ...(left ? [{ ...item, count: item.count - part }] : []),
        ...(twin ? [] : [moved]),
      ];
    });
  }
  return { ...character, gear };
};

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
