/** An older save knows of no used abilities: all of them are ready. Used by migrateLegacySave.ts. */
import { SAVE_V19_VERSION, type SaveV18, type SaveV19 } from "../saveV2";

export const migrateV18ToV19 = (save: SaveV18): SaveV19 => ({
  ...save,
  schemaVersion: SAVE_V19_VERSION,
});
