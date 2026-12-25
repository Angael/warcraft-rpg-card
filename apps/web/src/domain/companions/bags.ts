/**
 * Why: a mount's saddlebags. Items stay in the character's one gear list and only say who carries them
 * (`GearItem.carriedBy`), so moving one is a single change; this file groups them and compares them with the capacity.
 * Use in: the inventory, the packing dialog and the companion card.
 * Keep out: moving items (character/mutations/equipment.ts) and what carried items stop giving (character/gear.ts).
 */
import { gearLoad } from "@/domain/character/gear";
import type { FormulaValues } from "@/lib/formula";
import type { Companion, CompanionBonus } from "@/types/companions";
import type { GearItem } from "@/types/schemas";
import { companionView, statNumber } from "./companionStats";

export interface Bag {
  companionId: string;
  /** Name of the mount. */
  name: string;
  /** Udźwig; null for a creature without one that still holds something. */
  capacity: number | null;
  load: number;
  /** Over the capacity by this much; 0 when it fits. */
  over: number;
  items: GearItem[];
  /** With the character, so things can be put in. */
  along: boolean;
}

/** Bags of the companions that can carry something, and of those that do although they no longer could. */
export const companionBags = (
  companions: readonly Companion[],
  gear: readonly GearItem[],
  values: FormulaValues | null,
  bonuses: readonly CompanionBonus[] = [],
): Bag[] =>
  companions.flatMap((companion): Bag[] => {
    const { name, block } = companionView(companion, bonuses);
    const capacity = statNumber(block.stats.capacity, values);
    const items = gear.filter(({ carriedBy }) => carriedBy === companion.id);
    const along = companion.active && capacity !== null;
    if (!along && !items.length) return [];
    const load = gearLoad(items);
    return [
      {
        companionId: companion.id,
        name,
        capacity,
        load,
        over: Math.max(0, Math.round((load - (capacity ?? 0)) * 10) / 10),
        items,
        along,
      },
    ];
  });
