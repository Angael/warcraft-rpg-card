/** How saves before v12 (and not v9) kept the inventory. Types only, for the save readers and migrations. */
import type { Currency, Item } from "@/types/schemas";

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
