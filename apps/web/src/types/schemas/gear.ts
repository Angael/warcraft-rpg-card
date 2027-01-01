import type { GearRewardId } from "@wrpg/handbook";
/** One thing the character owns. The inventory is a single list of these. */
export const GEAR_TYPES = [
  "melee",
  "ranged",
  "thrown",
  "shield",
  "armor",
  "potion",
  "other",
] as const;
export type GearType = (typeof GEAR_TYPES)[number];

export const ARMOR_SLOTS = ["Głowa", "Tułów", "Ręce", "Nogi"] as const;
export type ArmorSlot = (typeof ARMOR_SLOTS)[number];

export interface GearItem {
  id: string;
  /**
   * A plant (`ingredient:…`) or potion (`recipe:…`) of the handbook. Its name, type and weight come from there
   * (domain/alchemy/alchemyItems.ts); the player has only the count, the note and where it lies.
   */
  alchemyId?: string;
  name: string;
  type: GearType;
  /** The player chose the type, so a new name must not change it. */
  typePicked?: boolean;
  count: number;
  /** Weight of one piece, in load units (j). */
  weight: number;
  /** Description. Bonuses written in it can be switched on. */
  notes: string;
  /** Where each switched-on bonus starts in `notes`. The bonus itself is read from the text. */
  enabledBonuses?: number[];
  /** Weapons: the damage roll, e.g. "1d6+1/20 STR". */
  damage?: string;
  /** A non-armour item the player is using, as opposed to carrying it. */
  inUse?: boolean;
  rewardId?: GearRewardId;
  magical?: boolean;
  /** Enchanted specifically via Księga Zaklinania. */
  enchanted?: boolean;
  blockChance?: number;
  weaponKind?: "staff" | "hammer" | "other";
  twoHanded?: boolean;
  armorKind?: "cloth" | "leather" | "light" | "plate";
  /** Armour only. */
  slot?: ArmorSlot;
  armorValue?: number;
  /** Armour in the backpack instead of on the character: its armour value does not count. */
  stowed?: boolean;
  /** The companion whose bags hold it; absent when the character carries it. */
  carriedBy?: string;
}
