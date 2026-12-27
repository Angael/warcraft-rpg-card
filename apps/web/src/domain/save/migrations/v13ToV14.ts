/** Upgrade pre-equipment saves without guessing which weapons the player holds. */
import { SAVE_VERSION, type SaveV13, type SaveV14 } from "../saveV2";

export const migrateV13ToV14 = (save: SaveV13): SaveV14 => ({
  ...save,
  schemaVersion: SAVE_VERSION,
});
