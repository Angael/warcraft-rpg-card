/** Initializes independent battle state before a v7 save is hydrated. */
import { EMPTY_COMBAT } from "@wrpg/campaign";
import { SAVE_VERSION, type SaveV7, type SaveV8 } from "../saveV2";

export const migrateV7ToV8 = (save: SaveV7 | SaveV8): { save: SaveV8 } => ({
  save:
    save.schemaVersion === SAVE_VERSION
      ? save
      : {
          ...save,
          schemaVersion: SAVE_VERSION,
          battle: structuredClone(EMPTY_COMBAT),
        },
});
