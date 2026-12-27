/** A pre-stance save has no confirmed active stance, even when it owns one. */
import { SAVE_VERSION, type SaveV14, type SaveV15 } from "../saveV2";

export const migrateV14ToV15 = (save: SaveV14): SaveV15 => ({
  ...save,
  schemaVersion: SAVE_VERSION,
  activeStanceId: undefined,
});
