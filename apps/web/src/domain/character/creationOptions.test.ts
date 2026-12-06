import type { LabeledFields } from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import { loadContent } from "../../../../../packages/handbook/scripts/load-content.ts";
import {
  classOptions,
  creationChoicesOf,
  defaultClassChoices,
  originOptionsOf,
  pathOptionsOf,
  raceOptions,
  startingSize,
} from "./creationOptions";

const FIELDS = new Map<string, LabeledFields | undefined>(
  loadContent().entries.map((entry) => [
    entry.id,
    "fields" in entry ? entry.fields : undefined,
  ]),
);

describe("creation options", () => {
  it("offers every handbook race, origin, class and path", () => {
    expect(raceOptions()).toHaveLength(40);
    expect(classOptions()).toHaveLength(11);
    expect(originOptionsOf("race:ludzie").map((origin) => origin.id)).toEqual([
      "origin:ludzie:krolestwo_stormwind",
      "origin:ludzie:krolestwo_kultiras",
      "origin:ludzie:upadle_krolestwa",
    ]);
    expect(pathOptionsOf("class:mnich").length).toBeGreaterThan(0);
  });

  it("lists the picks of a class and of a race's abilities", () => {
    expect(creationChoicesOf("class:paladyn").map((c) => c.key)).toEqual([
      "class:paladyn/characteristic",
      "class:paladyn/starter_ability",
    ]);
    expect(
      creationChoicesOf("race:trolle_zandalari").map((c) => c.key),
    ).toEqual(["ability:plemiona_trolli_trolle_zandalari:kraina_bogow/loa"]);
    expect(defaultClassChoices("class:lotr")).toEqual({
      "class:lotr/advanced_skill": "mistrzostwo_broni_bialej",
    });
  });

  it("reads the starting size from the race, or the origin when it names one", () => {
    const size = (raceId: string, originId = "") =>
      startingSize(FIELDS.get(raceId), FIELDS.get(originId));
    expect(size("race:ludzie")).toBe("Średni");
    expect(size("race:gnomy")).toBe("Mały");
    expect(size("race:draenei")).toBe("Duży");
    expect(size("race:aqir", "origin:aqir:nerubianie")).toBe("Duży");
    expect(size("race:aqir", "origin:aqir:mantydzi")).toBe("Średni");
  });
});
