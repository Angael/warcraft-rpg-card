/** No item in an older inventory is linked to a handbook reward by name. Used by migrateLegacySave.ts. */
import { SAVE_V17_VERSION, type SaveV16, type SaveV17 } from "../saveV2";

export const migrateV16ToV17 = (save: SaveV16): SaveV17 => ({
  ...save,
  schemaVersion: SAVE_V17_VERSION,
  gear: (save.gear ?? []).map(({ rewardId: _unconfirmed, ...item }) => item),
});
