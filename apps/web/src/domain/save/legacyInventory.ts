/** How older saves kept the inventory: before v12 (and not v9) in many places, before v21 with alchemy beside it. For the save readers and migrations. */
import {
  type CharacterAlchemyState,
  createDefaultCharacterAlchemyState,
} from "@/types/alchemy";
import type { Currency, Equipment } from "@/types/schemas";

/** Copy of one alchemy stock entry. */
export interface Item {
  name: string;
  quantity: number;
  weight: number;
  description: string;
}

export type EquipmentWithMirror = Equipment & { items: Item[] };

export type AlchemyWithStock = CharacterAlchemyState & {
  ingredientStockById: Record<string, number>;
  brewedPotionStockByRecipeId: Record<string, number>;
};

export const createAlchemyWithStock = (): AlchemyWithStock => ({
  ...createDefaultCharacterAlchemyState(),
  ingredientStockById: {},
  brewedPotionStockByRecipeId: {},
});

export interface LegacyWeapon {
  name: string;
  type: "melee" | "ranged" | "thrown" | "other";
  damage: string;
  hitModifier: number;
  count: number;
  weight: number;
  notes: string;
}

export interface LegacyArmorPiece {
  slot: string;
  name: string;
  armorValue: number;
  weight: number;
  notes: string;
}

export interface LegacyInventory {
  weapons: LegacyWeapon[];
  equipment: {
    armor: LegacyArmorPiece[];
    /** The whole backpack as one text. */
    inventoryNotes: string;
    items: Item[];
    currency: Currency;
    encumbrance: number;
  };
  /** UM bonus typed in by hand. */
  bumBonusFromEquipment: number;
}
