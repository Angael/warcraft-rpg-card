/** Names, icons and list sections of the gear types. */
import { HelmetIcon, TrousersIcon } from "@/components/shared/armorIcons";
import type { ArmorSlot, GearItem, GearType } from "@/types/schemas";
import {
  Bomb,
  BowArrow,
  FlaskRound,
  Hand,
  Leaf,
  type LucideIcon,
  Package2,
  Shield,
  Shirt,
  Sword,
} from "lucide-react";

export const GEAR_TYPE_INFO: Record<
  GearType,
  { label: string; icon: LucideIcon }
> = {
  melee: { label: "Broń biała", icon: Sword },
  ranged: { label: "Broń dystansowa", icon: BowArrow },
  thrown: { label: "Broń rzucana", icon: Bomb },
  shield: { label: "Tarcza", icon: Shield },
  armor: { label: "Pancerz", icon: Shirt },
  potion: { label: "Mikstura", icon: FlaskRound },
  other: { label: "Inne", icon: Package2 },
};

export const ARMOR_SLOT_ICON: Record<ArmorSlot, LucideIcon> = {
  Głowa: HelmetIcon,
  Tułów: Shirt,
  Ręce: Hand,
  Nogi: TrousersIcon,
};

/** Armour shows its body part, a plant a leaf, everything else its type. */
export const gearIcon = ({
  type,
  slot,
  alchemyId,
}: Pick<GearItem, "type" | "slot" | "alchemyId">) =>
  gearGroup({ type, alchemyId }) === "ingredient"
    ? Leaf
    : type === "armor" && slot
      ? ARMOR_SLOT_ICON[slot]
      : GEAR_TYPE_INFO[type].icon;

/** Plants for brewing have a group of their own; potions of the handbook lie with the player's own ones. */
export type GearGroup = GearType | "ingredient";
export const gearGroup = ({
  type,
  alchemyId,
}: Pick<GearItem, "type" | "alchemyId">): GearGroup =>
  alchemyId?.startsWith("ingredient:") ? "ingredient" : type;

export type GearSection = { label: string; types: readonly GearGroup[] };

/** The two columns of the inventory: what one fights in, and the rest. */
export const COMBAT_SECTIONS: readonly GearSection[] = [
  { label: "Broń i tarcze", types: ["melee", "ranged", "thrown", "shield"] },
  { label: "Pancerz", types: ["armor"] },
];
export const OTHER_SECTIONS: readonly GearSection[] = [
  { label: "Inne", types: ["other"] },
  { label: "Mikstury", types: ["potion"] },
  { label: "Składniki", types: ["ingredient"] },
];
