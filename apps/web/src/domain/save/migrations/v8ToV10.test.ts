/** Checks that v10 tells Triumf and Moc Runiczna from the player's own resource, for the pure step and the shared load path. */
import { legacySaveOf } from "@/domain/save/__fixtures__/legacySave";
import { bothPools } from "@/test/bothPools";
import { createDefaultCharacter } from "@/types/character";
import { expect, it } from "vitest";
import { parseStoredCharacterAsync } from "../persist";
import { SAVE_V8_VERSION, SAVE_VERSION, type SaveV8 } from "../saveV2";
import { migrateV8ToV10 } from "./v8ToV10";

const WARRIOR = bothPools("pathOption:wojownik:rycerz:1:swiety_wojownik");
const KNIGHT = {
  ...createDefaultCharacter(),
  classId: "class:paladyn",
  abilities: {
    ...createDefaultCharacter().abilities,
    abilities: [
      { abilityId: "ability:czarna_ksiega_smierci:moc_runiczna", bought: true },
    ],
  },
};
const MAGE = { ...createDefaultCharacter(), classId: "class:mag" };

const v8 = (
  character: typeof WARRIOR,
  other: SaveV8["resources"]["other"],
): SaveV8 => {
  const {
    energy,
    energyName: _name,
    ...rest
  } = legacySaveOf(character).resources;
  return {
    ...legacySaveOf(character),
    schemaVersion: SAVE_V8_VERSION,
    resources: { ...rest, energy, other },
  };
};

it.each([
  ["Triumf of a warrior", WARRIOR, { name: "Triumf", current: 1 }, "triumph"],
  [
    "a shortened name",
    KNIGHT,
    { name: "MR", current: 1, max: 6 },
    "runicPower",
  ],
] as const)("%s gets its own field", async (_, character, other, key) => {
  const old = v8(character, other);
  const save = migrateV8ToV10(old);
  expect(save.schemaVersion).toBe(SAVE_VERSION);
  expect(save.resources).toMatchObject({ [key]: 1, custom: [] });
  expect(save.resources).not.toHaveProperty("other");
  const loaded = await parseStoredCharacterAsync({ character: old });
  expect(loaded?.resources[key]?.current).toBe(1);
});

it("a resource of the player's own stays theirs and gives Triumf back", async () => {
  const other = { name: "Determinacja", current: 3, max: 7 };
  const loaded = await parseStoredCharacterAsync({
    character: v8(WARRIOR, other),
  });
  expect(loaded?.resources.custom).toEqual([{ id: "1", ...other }]);
  // The old save had lost its value, so it starts full.
  const triumph = loaded?.resources.triumph;
  expect(triumph?.max).toBeGreaterThan(0);
  expect(triumph?.current).toBe(triumph?.max);
});

it("a name the character has no ability for is the player's own, and an empty slot is nothing", () => {
  const typed = { name: "Triumf", current: 1, max: 3 };
  expect(migrateV8ToV10(v8(MAGE, typed)).resources).toMatchObject({
    custom: [{ id: "1", ...typed }],
  });
  const empty = migrateV8ToV10(v8(MAGE, { name: "", current: 0, max: 0 }));
  expect(empty.resources.custom).toEqual([]);
});

it("an old bonus to the class resource's maximum counts for Triumf", () => {
  const save = v8(WARRIOR, { name: "Triumf", current: 1 });
  const bonus = {
    id: "v1:legacy-grant:resourceMax:classResource",
    target: { kind: "resourceMax", resource: "classResource" },
    amount: 1,
    source: "v1:legacy-grant",
    label: "",
    temporary: false,
    freeFromGm: true,
  } as unknown as SaveV8["modifiers"][number];
  expect(
    migrateV8ToV10({ ...save, modifiers: [bonus] }).modifiers[0]?.target,
  ).toEqual({ kind: "resourceMax", resource: "triumph" });
});

it("quests marked by hand lift the Herbalizm counter to their target, and never lower it", () => {
  const quest = (tier: string) =>
    `ability:ksiega_tajemnic_alchemicznych:zielarz_${tier}`;
  const alchemyOf = (spent: number, ...completedQuestIds: string[]) => {
    const save = v8(MAGE, { name: "", current: 0, max: 0 });
    return migrateV8ToV10({
      ...save,
      alchemy: {
        ...save.alchemy,
        completedQuestIds,
        herbalismPrepSpentTotal: spent,
      },
    }).alchemy;
  };
  expect(alchemyOf(4, quest("adept"), quest("ekspert"))).toMatchObject({
    herbalismPrepSpentTotal: 20,
  });
  expect(alchemyOf(33, quest("adept")).herbalismPrepSpentTotal).toBe(33);
  expect(alchemyOf(7)).not.toHaveProperty("completedQuestIds");
});
