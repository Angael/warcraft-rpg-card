/**
 * v8 adds `resources.secondPool`: the current value of the pool beside the main one (Energia and Gniew at once).
 * Which characters have it, and whether a value typed by hand in the extra resource belongs there, follows from the
 * owned handbook entries, so hydration moves it (domain/character/secondPool.ts). This step only marks the format, so
 * that the API refuses an older tab that would drop the value.
 */
import { SAVE_VERSION, type SaveV7, type SaveV8 } from "../saveV2";

export const migrateV7ToV8 = (save: SaveV7 | SaveV8): SaveV8 =>
  save.schemaVersion === SAVE_VERSION
    ? save
    : { ...save, schemaVersion: SAVE_VERSION };
