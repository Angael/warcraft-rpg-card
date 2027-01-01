/**
 * v19 saves keep a charge of the handbook only as a resource the player made up. The rule's own takes it over by its
 * name when the save is opened (domain/abilities/charges › withCharges); one called just "Ładunki" says nothing about
 * whose it is, so a Sethrak's gets the name of theirs here. Used by migrateLegacySave.ts.
 */
import { SAVE_V20_VERSION, type SaveV19, type SaveV20 } from "../saveV2";

export const migrateV19ToV20 = (save: SaveV19): SaveV20 => ({
  ...save,
  schemaVersion: SAVE_V20_VERSION,
  resources: {
    ...save.resources,
    custom: (save.resources.custom ?? []).map((resource) =>
      save.raceId === "race:sethrakowie" &&
      /^ładunki$/i.test(resource.name.trim())
        ? { ...resource, name: "Napięcie" }
        : resource,
    ),
  },
});
