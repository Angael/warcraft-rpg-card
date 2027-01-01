/** A pre-stance save has no confirmed active stance, even when it owns one. Used by migrateLegacySave.ts. */
import { SAVE_V17_VERSION, type SaveV16, type SaveV17 } from "../saveV2";

export const migrateV16ToV17 = (save: SaveV16): SaveV17 => ({
  ...save,
  schemaVersion: SAVE_V17_VERSION,
  activeStanceId: undefined,
});
