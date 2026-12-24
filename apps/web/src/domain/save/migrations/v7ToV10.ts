/**
 * Adds the companion list to a v7 save. Used by migrateLegacySave.ts.
 * Notes about mounts in the backpack stay where the player wrote them.
 */
import { SAVE_VERSION, type SaveV7, type SaveV10 } from "../saveV2";

export const migrateV7ToV10 = (save: SaveV7 | SaveV10): SaveV10 =>
  save.schemaVersion === SAVE_VERSION
    ? save
    : {
        ...save,
        schemaVersion: SAVE_VERSION,
        companions: [],
        riddenCompanionId: null,
      };
