import { createDefaultCharacter } from "@/types/character";
import { describe, expect, it } from "vitest";
import { parseStoredCharacterAsync } from "../persist";
import { SAVE_V7_VERSION, SAVE_VERSION, type SaveV7, toSave } from "../saveV2";
import { migrateV7ToV10 } from "./v7ToV10";

const {
  companions: _companions,
  riddenCompanionId: _ridden,
  ...shared
} = toSave({ ...createDefaultCharacter(), name: "Jeździec" });
const v7: SaveV7 = { ...shared, schemaVersion: SAVE_V7_VERSION };

describe("v7 to v10", () => {
  it("adds an empty companion list and changes nothing else", () => {
    const save = migrateV7ToV10(v7);
    expect(save).toEqual({
      ...v7,
      schemaVersion: SAVE_VERSION,
      companions: [],
      riddenCompanionId: null,
    });
    expect(migrateV7ToV10(save)).toBe(save);
  });

  it("loads a stored v7 save", async () => {
    const character = await parseStoredCharacterAsync({ character: v7 });
    expect(character).toMatchObject({
      name: "Jeździec",
      companions: [],
      riddenCompanionId: null,
    });
  });
});
