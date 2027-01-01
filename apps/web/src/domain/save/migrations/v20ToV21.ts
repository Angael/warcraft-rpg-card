/**
 * v20 saves count plants and potions in two maps beside the inventory. They become items of `gear`, and so do items the
 * player typed in under the full name of a plant or potion; what they wrote about those stays as their note. An item
 * with a bonus switched on or linked to a reward is left alone, because an alchemy item has neither.
 * New rows get fixed ids: an unsaved character is migrated on every load. Used by migrateLegacySave.ts.
 */
import { alchemyItem } from "@/domain/alchemy/alchemyItems";
import { addAlchemy } from "@/domain/character/alchemyStock";
import {
  ALCHEMY_CATALOG,
  gearFromCatalog,
  namedItem,
} from "@/domain/character/gearCatalog";
import type { GearItem } from "@/types/schemas";
import { SAVE_VERSION, type SaveV20, type SaveV21 } from "../saveV2";

/** The note without the handbook text that the add field used to copy into it. */
const ownNotes = (notes: string, copied: string) =>
  copied && notes.endsWith(copied)
    ? notes.slice(0, -copied.length).trim()
    : notes;

const linked = (item: GearItem): GearItem => {
  if (
    (item.type !== "potion" && item.type !== "other") ||
    item.count <= 0 ||
    item.enabledBonuses?.length ||
    item.rewardId
  )
    return item;
  const found = namedItem(ALCHEMY_CATALOG, item);
  if (!found) return item;
  const { id, carriedBy } = item;
  const notes = ownNotes(item.notes, found.notes);
  return { ...gearFromCatalog(found, { ...item, notes }), id, carriedBy };
};

export const migrateV20ToV21 = (save: SaveV20): SaveV21 => {
  const {
    ingredientStockById = {},
    brewedPotionStockByRecipeId = {},
    ...alchemy
  } = save.alchemy;
  const { items: _mirror, ...equipment } = save.equipment;
  let gear = (save.gear ?? []).map(linked);
  for (const [alchemyId, stock] of [
    ...Object.entries(ingredientStockById),
    ...Object.entries(brewedPotionStockByRecipeId),
  ]) {
    const count = Math.floor(stock);
    if (count > 0 && alchemyItem(alchemyId))
      ({ gear } = addAlchemy(gear, {
        id: `stock:${alchemyId}`,
        alchemyId,
        count,
        notes: "",
      }));
  }
  return { ...save, schemaVersion: SAVE_VERSION, alchemy, equipment, gear };
};
