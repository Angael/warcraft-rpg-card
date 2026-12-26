/**
 * v9 (#116) and v8–v11 (#104) were both made from v7: the first has the item list, the others the resources and quests.
 * A v9 save goes through the resource steps with an empty old inventory, and keeps its own items.
 */
import {
  SAVE_V7_VERSION,
  SAVE_V12_VERSION,
  type SaveV9,
  type SaveV12,
} from "../saveV2";
import { migrateV7ToV8 } from "./v7ToV8";
import { migrateV8ToV10 } from "./v8ToV10";
import { migrateV10ToV11 } from "./v10ToV11";

export const migrateV9ToV12 = (save: SaveV9): SaveV12 => {
  const { gear, equipment, ...shared } = save;
  const {
    weapons: _weapons,
    equipment: _equipment,
    bumBonusFromEquipment: _um,
    ...upgraded
  } = migrateV10ToV11(
    migrateV8ToV10(
      migrateV7ToV8({
        ...shared,
        schemaVersion: SAVE_V7_VERSION,
        weapons: [],
        equipment: { ...equipment, armor: [], inventoryNotes: "" },
        bumBonusFromEquipment: 0,
      }),
    ),
  );
  return { ...upgraded, schemaVersion: SAVE_V12_VERSION, gear, equipment };
};
