// Upgrade v7 on load. Earlier previews of the backpack switch saved its source offset in a modifier ID.
import { SAVE_VERSION, type SaveV7, type SaveV8 } from "../saveV2";
export function migrateV7ToV8(save: SaveV7): SaveV8 {
  const offsets: number[] = [];
  const modifiers = (save.modifiers ?? []).filter((m) => {
    if (m.source !== "equipment" || !/^backpack:\d+$/.test(m.id)) return true;
    offsets.push(Number(m.id.slice("backpack:".length)));
    return false;
  });
  return {
    ...save,
    schemaVersion: SAVE_VERSION,
    modifiers,
    equipment: offsets.length
      ? { ...save.equipment, enabledBonuses: offsets }
      : save.equipment,
  };
}
