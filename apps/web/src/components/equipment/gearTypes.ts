/** Names, icons and list sections of the gear types. */
import type { GearType } from "@/types/schemas";
import {
  Bomb,
  BowArrow,
  FlaskRound,
  Gem,
  type LucideIcon,
  Package2,
  Shield,
  Shirt,
  Sword,
  Tent,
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
  accessory: { label: "Ozdoba", icon: Gem },
  potion: { label: "Mikstura", icon: FlaskRound },
  supply: { label: "Zapasy", icon: Tent },
  other: { label: "Inne", icon: Package2 },
};

export const GEAR_SECTIONS: readonly {
  label: string;
  types: readonly GearType[];
}[] = [
  { label: "Broń i tarcze", types: ["melee", "ranged", "thrown", "shield"] },
  { label: "Pancerz", types: ["armor"] },
  { label: "Ozdoby", types: ["accessory"] },
  { label: "Mikstury", types: ["potion"] },
  { label: "Zapasy", types: ["supply"] },
  { label: "Inne", types: ["other"] },
];
