/**
 * Adds the companion list to a v12 save. Used by migrateLegacySave.ts.
 * Notes about mounts in the backpack stay where the player wrote them. Previews of companions (#127) already had
 * the list in an older version; it is kept.
 */
import { SAVE_V13_VERSION, type SaveV12, type SaveV13 } from "../saveV2";

export const migrateV12ToV13 = (
  save: SaveV12 & Partial<Pick<SaveV13, "companions" | "riddenCompanionId">>,
): SaveV13 => ({
  ...save,
  schemaVersion: SAVE_V13_VERSION,
  companions: save.companions ?? [],
  riddenCompanionId: save.riddenCompanionId ?? null,
});
