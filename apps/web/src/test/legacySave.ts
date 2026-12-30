/** Gives a current save the inventory fields of saves before v12, for tests of the older migration steps. */
import type { SaveV11, SaveV19 } from "@/domain/save/saveV2";

export function withLegacyInventory({
  gear: _gear,
  equipment,
  schemaVersion: _version,
  companions: _companions,
  riddenCompanionId: _ridden,
  extraPu: _extraPu,
  ...save
}: SaveV19): Omit<SaveV11, "schemaVersion"> {
  return {
    ...save,
    weapons: [],
    equipment: { armor: [], inventoryNotes: "", ...equipment },
    bumBonusFromEquipment: 0,
  };
}
