/**
 * Adds the list of PU from play to a v13 save. Used by migrateLegacySave.ts.
 * The API can write the GM's award into a v13 save before its player opens it; it is kept.
 */
import { SAVE_V14_VERSION, type SaveV13, type SaveV14 } from "../saveV2";

export const migrateV13ToV14 = (
  save: SaveV13 & Partial<Pick<SaveV14, "extraPu">>,
): SaveV14 => ({
  ...save,
  schemaVersion: SAVE_V14_VERSION,
  extraPu: save.extraPu ?? [],
});
