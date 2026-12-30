/** Marks a v14 save as v15. Used by migrateLegacySave.ts. Never guesses which weapons the player holds. */
import { SAVE_V15_VERSION, type SaveV14, type SaveV15 } from "../saveV2";

export const migrateV14ToV15 = (save: SaveV14): SaveV15 => ({
  ...save,
  schemaVersion: SAVE_V15_VERSION,
});
