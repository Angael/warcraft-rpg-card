import { createDefaultCharacter } from "@/types/character";
import { expect, it } from "vitest";
import { parseStoredCharacterAsync } from "../persist";
import { SAVE_V13_VERSION, toSave } from "../saveV2";

const { extraPu: _extraPu, ...shared } = toSave(createDefaultCharacter());
const v13 = { ...shared, schemaVersion: SAVE_V13_VERSION };

it("adds an empty list of PU from play", async () => {
  const character = await parseStoredCharacterAsync({ character: v13 });
  expect(character?.extraPu).toEqual([]);
});

it("keeps PU the GM gave before the player opened the sheet", async () => {
  const extraPu = [{ id: "gm", pu: 2, reason: "" }];
  const character = await parseStoredCharacterAsync({
    character: { ...v13, extraPu },
  });
  expect(character?.extraPu).toEqual(extraPu);
});
