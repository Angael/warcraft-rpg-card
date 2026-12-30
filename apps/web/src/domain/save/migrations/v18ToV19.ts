/**
 * v18 saves keep a charge of the handbook only as a resource the player made up. The rule's own takes it over by its
 * name when the save is opened (domain/abilities/charges › withCharges); one called just "Ładunki" says nothing about
 * whose it is, so a Sethrak's gets the name of theirs here. Used by migrateLegacySave.ts.
 */
import { SAVE_VERSION, type SaveV18, type SaveV19 } from "../saveV2";

export const migrateV18ToV19 = (save: SaveV18): SaveV19 => ({
  ...save,
  schemaVersion: SAVE_VERSION,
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
