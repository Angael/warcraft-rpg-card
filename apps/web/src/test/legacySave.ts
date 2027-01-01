/** Gives a current save the inventory fields of saves before v12, for tests of the older migration steps. */
import { createAlchemyWithStock } from "@/domain/save/legacyInventory";
import type { SaveV11, SaveV21 } from "@/domain/save/saveV2";

export function withLegacyInventory({
  gear: _gear,
  equipment,
  alchemy,
  schemaVersion: _version,
  companions: _companions,
  riddenCompanionId: _ridden,
  extraPu: _extraPu,
  ...save
}: SaveV21): Omit<SaveV11, "schemaVersion"> {
  return {
    ...save,
    weapons: [],
    alchemy: { ...createAlchemyWithStock(), ...alchemy },
    equipment: { armor: [], inventoryNotes: "", items: [], ...equipment },
    bumBonusFromEquipment: 0,
  };
}
