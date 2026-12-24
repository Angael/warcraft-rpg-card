/** Checks that v8 keeps Gniew apart from Energia, for the pure step and the shared load path. */
import { legacySaveOf } from "@/domain/save/__fixtures__/legacySave";
import { createDefaultCharacter } from "@/types/character";
import { expect, it } from "vitest";
import { parseStoredCharacterAsync } from "../persist";
import { SAVE_V7_VERSION, SAVE_V8_VERSION, type SaveV7 } from "../saveV2";
import { migrateV7ToV8 } from "./v7ToV8";

const v7 = (classId: string, energyName: string): SaveV7 => {
  const save = legacySaveOf({ ...createDefaultCharacter(), classId });
  return {
    ...save,
    schemaVersion: SAVE_V7_VERSION,
    resources: { ...save.resources, energy: 4, energyName },
    modifiers: [
      {
        id: "gm:resourceMax:energy",
        target: { kind: "resourceMax", resource: "energy" },
        amount: 2,
        source: "gm",
        label: "Bonus od MG",
        temporary: false,
        freeFromGm: true,
      },
    ],
  };
};

it.each([
  ["class:wojownik", "Gniew", "rage", "energy"],
  ["class:mag", "Energia", "energy", "rage"],
] as const)("%s keeps its %s in `%s`", async (classId, name, pool, other) => {
  const old = v7(classId, name);
  const save = migrateV7ToV8(old);
  expect(save.schemaVersion).toBe(SAVE_V8_VERSION);
  expect(save.resources).toMatchObject({ [pool]: 4 });
  expect(save.resources).not.toHaveProperty(other);
  expect(save.resources).not.toHaveProperty("energyName");
  expect(save.modifiers[0]?.target).toEqual({
    kind: "resourceMax",
    resource: pool,
  });

  const loaded = await parseStoredCharacterAsync({ character: old });
  expect(loaded?.resources[pool]?.current).toBe(4);
  expect(loaded?.resources[other]).toBeUndefined();
});

it("an owned Zielarz quest stays paid: v7 gave its reward done or not", () => {
  const adept = "ability:ksiega_tajemnic_alchemicznych:zielarz_adept";
  const save = migrateV7ToV8({
    ...v7("class:mag", "Energia"),
    abilities: [{ abilityId: adept, bought: true }],
  });
  expect(save.alchemy.completedQuestIds).toEqual([adept]);
});
