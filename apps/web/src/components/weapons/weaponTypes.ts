import type { Weapon } from "@/types/schemas";

export const WEAPON_TYPE_LABELS: Record<Weapon["type"], string> = {
  melee: "Wręcz",
  ranged: "Dystansowa",
  thrown: "Rzucana",
  other: "Inna",
};
