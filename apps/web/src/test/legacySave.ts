/** Gives a current save the inventory fields of saves before v9, for tests of the older migration steps. */
import type { SaveV7, SaveV9 } from "@/domain/save/saveV2";

export function withLegacyInventory({
  gear: _gear,
  equipment,
  schemaVersion: _version,
  ...save
}: SaveV9): Omit<SaveV7, "schemaVersion"> {
  return {
    ...save,
    weapons: [],
    equipment: { armor: [], inventoryNotes: "", ...equipment },
    bumBonusFromEquipment: 0,
  };
}
