import { RESOURCE_VISUALS } from "@/components/shared/resourceVisuals";
import {
  parseStoredCharacterAsync,
  toPersistedCharacter,
} from "@/domain/save/persist";
import {
  fightEndValues,
  readResourceLimits,
  turnStartValues,
} from "@wrpg/campaign";
import { expect, it } from "vitest";
import dalinarSave from "../domain/save/__fixtures__/v4-saves/dalinar.json";
import saliSave from "../domain/save/__fixtures__/v4-saves/sali.json";
/** Checks the resource values shared by the sheet and campaign API against saved characters. */
import zhaaraSave from "../domain/save/__fixtures__/v4-saves/zhaara.json";
import { combatResources } from "./characterResources";
import { withResourceValues } from "./resourceValues";

const load = async (character: object) => {
  const parsed = await parseStoredCharacterAsync({ character, meta: {} });
  if (!parsed) throw new Error("Fixture does not parse");
  return parsed;
};

it("edits the current value of every resource and leaves its maximum", async () => {
  const sali = await load(saliSave);
  const resources = combatResources(sali);
  expect(resources.map(({ key }) => key)).toEqual([
    "health",
    "energy",
    "stamina",
    "other",
  ]);
  for (const { key, max } of resources) {
    const edited = withResourceValues(sali, { [key]: 1 });
    expect(
      combatResources(edited).find((resource) => resource.key === key),
    ).toMatchObject({ current: 1, max });
  }
});

it("looks like the bars on the sheet", async () => {
  const extra = combatResources(await load(dalinarSave)).find(
    ({ key }) => key === "other",
  );
  expect(extra).toMatchObject({ label: "Triumf", ...RESOURCE_VISUALS.other });
});

it.each([
  ["Dalinar", dalinarSave, "Gniew"],
  ["Sali", saliSave, "Energia"],
  ["Zhaara", zhaaraSave, "Energia"],
] as const)("renews %s once up to the sheet maximum", async (_, save, pool) => {
  const character = await load(save);
  const max = combatResources(character).find((r) => r.key === "energy")?.max;
  if (!max) throw new Error("Missing energy maximum");
  const envelope = toPersistedCharacter(
    withResourceValues(character, { energy: max - 1 }),
  );
  const limits = readResourceLimits(envelope);
  expect(limits?.energy).toBe(max);
  expect(envelope.character.resources.energyName).toBe(pool);
  expect(turnStartValues(envelope.character, limits)).toEqual({ energy: max });
  const full = toPersistedCharacter(
    withResourceValues(character, { energy: max }),
  ).character;
  expect(turnStartValues(full, limits)).toEqual({});
  expect(fightEndValues(full)).toEqual(pool === "Gniew" ? { energy: 0 } : {});
});
