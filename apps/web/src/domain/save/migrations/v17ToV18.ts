/** An older save knows of no used abilities: all of them are ready. Used by migrateLegacySave.ts. */
import { SAVE_V18_VERSION, type SaveV17, type SaveV18 } from "../saveV2";

export const migrateV17ToV18 = (save: SaveV17): SaveV18 => ({
  ...save,
  schemaVersion: SAVE_V18_VERSION,
});
