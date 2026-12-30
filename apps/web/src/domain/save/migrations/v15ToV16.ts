/** A pre-stance save has no confirmed active stance, even when it owns one. Used by migrateLegacySave.ts. */
import { SAVE_V16_VERSION, type SaveV15, type SaveV16 } from "../saveV2";

export const migrateV15ToV16 = (save: SaveV15): SaveV16 => ({
  ...save,
  schemaVersion: SAVE_V16_VERSION,
  activeStanceId: undefined,
});
