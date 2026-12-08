import { RESOURCE_VISUALS } from "@/components/shared/resourceVisuals";
import { parseStoredCharacterAsync } from "@/domain/save/persist";
import { expect, it } from "vitest";
import dalinarSave from "../domain/save/__fixtures__/v4-saves/dalinar.json";
import saliSave from "../domain/save/__fixtures__/v4-saves/sali.json";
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
