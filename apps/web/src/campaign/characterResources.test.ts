import { parseStoredCharacterAsync } from "@/domain/save/persist";
import { describe, expect, it } from "vitest";
import dalinarSave from "../domain/save/__fixtures__/v4-saves/dalinar.json";
import saliSave from "../domain/save/__fixtures__/v4-saves/sali.json";
import { combatResources, resourceEdit } from "./characterResources";
import { withResourceValues } from "./resourceValues";

const load = async (character: object) => {
  const parsed = await parseStoredCharacterAsync({ character, meta: {} });
  if (!parsed) throw new Error("Fixture does not parse");
  return parsed;
};

describe("resourceEdit", () => {
  it("gives every resource the typed current and maximum", async () => {
    const sali = await load(saliSave);
    expect(combatResources(sali).map(({ key }) => key)).toEqual([
      "health",
      "energy",
      "stamina",
      "other",
    ]);
    for (const resource of combatResources(sali)) {
      const next = { current: 3, max: resource.max + 2 };
      const edited = withResourceValues(
        sali,
        resourceEdit(sali, resource, next),
      );
      expect(
        combatResources(edited).find(({ key }) => key === resource.key),
      ).toMatchObject(next);
    }
  });

  it("sends only the current value when the maximum stays", async () => {
    const sali = await load(saliSave);
    const [health] = combatResources(sali);
    expect(
      health && resourceEdit(sali, health, { current: 1, max: health.max }),
    ).toEqual({ health: 1 });
  });

  it("fixes the maximum of a class resource, not of the player's own one", async () => {
    const extra = async (save: object) =>
      combatResources(await load(save)).find(({ key }) => key === "other");
    expect(await extra(dalinarSave)).toMatchObject({
      label: "Triumf",
      fixedMax: true,
    });
    expect(await extra(saliSave)).toMatchObject({
      label: "Ładunki",
      fixedMax: false,
    });
  });
});
