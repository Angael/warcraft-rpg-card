import { createGear } from "@/domain/character/gear";
import { createDefaultCharacter } from "@/types/character";
import { expect, it } from "vitest";
import { parseStoredCharacterAsync } from "../persist";
import { SAVE_V14_VERSION, toSave } from "../saveV2";

it("keeps PU from play and leaves the shield packed", async () => {
  const extraPu = [{ id: "gm", pu: 2, reason: "" }];
  const shield = createGear({ name: "Pawęż", notes: "15% na Blok" });
  const v14 = {
    ...toSave({ ...createDefaultCharacter(), extraPu, gear: [shield] }),
    schemaVersion: SAVE_V14_VERSION,
  };
  const character = await parseStoredCharacterAsync({ character: v14 });
  expect(character?.extraPu).toEqual(extraPu);
  expect(character?.gear).toEqual([shield]);
});
