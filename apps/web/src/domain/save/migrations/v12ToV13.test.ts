import { legacySaveOf } from "@/domain/save/__fixtures__/legacySave";
import { createDefaultCharacter } from "@/types/character";
import { describe, expect, it } from "vitest";
import { createAlchemyWithStock } from "../legacyInventory";
import { parseStoredCharacterAsync } from "../persist";
import {
  SAVE_V12_VERSION,
  SAVE_V13_VERSION,
  type SaveV12,
  toSave,
} from "../saveV2";
import { migrateV12ToV13 } from "./v12ToV13";

const rider = { ...createDefaultCharacter(), name: "Jeździec" };
const {
  companions: _companions,
  riddenCompanionId: _ridden,
  extraPu: _extraPu,
  ...shared
} = toSave(rider);
const v12: SaveV12 = {
  ...shared,
  schemaVersion: SAVE_V12_VERSION,
  alchemy: { ...createAlchemyWithStock(), ...shared.alchemy },
  equipment: { ...shared.equipment, items: [] },
};

describe("v12 to v13", () => {
  it("adds an empty companion list and changes nothing else", () => {
    expect(migrateV12ToV13(v12)).toEqual({
      ...v12,
      schemaVersion: SAVE_V13_VERSION,
      companions: [],
      riddenCompanionId: null,
    });
  });

  it("loads a stored v12 save", async () => {
    const character = await parseStoredCharacterAsync({ character: v12 });
    expect(character).toMatchObject({
      name: "Jeździec",
      companions: [],
      riddenCompanionId: null,
    });
  });

  it("keeps the companions of a preview save (version 10 in the shape of v7)", async () => {
    const horse = {
      id: "horse",
      kind: "mount",
      name: "Gallant",
      health: null,
      active: true,
      note: "",
    };
    const old = legacySaveOf(rider);
    const character = await parseStoredCharacterAsync({
      character: {
        ...old,
        schemaVersion: 10,
        resources: { ...old.resources, energy: 0, energyName: "Energia" },
        companions: [horse],
        riddenCompanionId: "horse",
      },
    });
    expect(character?.companions).toEqual([horse]);
    expect(character?.riddenCompanionId).toBe("horse");
  });
});
