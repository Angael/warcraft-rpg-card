/** No item in an older inventory is linked to a handbook reward by name. Used by migrateLegacySave.ts. */
import { SAVE_V18_VERSION, type SaveV17, type SaveV18 } from "../saveV2";

export const migrateV17ToV18 = (save: SaveV17): SaveV18 => ({
  ...save,
  schemaVersion: SAVE_V18_VERSION,
  gear: (save.gear ?? []).map(({ rewardId: _unconfirmed, ...item }) => item),
});
