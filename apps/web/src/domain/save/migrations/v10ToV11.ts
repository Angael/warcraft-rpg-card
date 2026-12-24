/** Upgrade custom resources on load. Missing style choices use the default gem and slate. */
import type { SaveV10, SaveV11 } from "../saveV2";
export const migrateV10ToV11 = (save: SaveV10): SaveV11 => ({
  ...save,
  schemaVersion: 11,
});
