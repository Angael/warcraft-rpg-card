/**
 * How a companion looks the moment it joins the character: full Życie, shown, without a name of its own.
 * Used by the companions tab (picked from the handbook or invented) and by summoning from an ability's text.
 * Keep out: its numbers (companionStats.ts) and saving it (the character store).
 */
import { createId } from "@/lib/createId";
import type { Companion, CompanionKind } from "@/types/companions";
import { createCompanionBlock } from "./companionStats";
import { type CatalogCreature, HEAVIEST_ARMORS } from "./creatureCatalog";

/** The player decides what their own mount can wear, so it may be anything. */
const ownBlock = (kind: CompanionKind) => ({
  ...createCompanionBlock(),
  ...(kind === "mount"
    ? { stats: { heaviestArmor: HEAVIEST_ARMORS.at(-1) } }
    : {}),
});

/** Without a creature it is the player's own one, with an empty stat block. */
export const newCompanion = (
  kind: CompanionKind,
  creature?: CatalogCreature,
): Companion => ({
  id: createId(),
  kind,
  ...(creature ? { creatureId: creature.id } : { block: ownBlock(kind) }),
  name: "",
  health: null,
  active: true,
  note: "",
});
