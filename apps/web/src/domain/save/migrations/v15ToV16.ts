/** No item in an older inventory is linked to a handbook reward by name. */
import { SAVE_VERSION, type SaveV15, type SaveV16 } from "../saveV2";

export const migrateV15ToV16 = (save: SaveV15): SaveV16 => ({
  ...save,
  schemaVersion: SAVE_VERSION,
  gear: (save.gear ?? []).map(({ rewardId: _unconfirmed, ...item }) => item),
});
