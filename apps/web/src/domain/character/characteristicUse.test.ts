import type { ClassId } from "@/types/enums";
import { describe, expect, it } from "vitest";
import { characteristicUse } from "./characteristicUse";
import {
  createCharacterFromWizardInput,
  recommendedCharacteristics,
} from "./creation";

const useOf = (classId: ClassId) =>
  characteristicUse(
    createCharacterFromWizardInput({
      characterName: "",
      raceId: "race:ludzie",
      originId: "",
      classId,
      pathId: "",
      baseCharacteristics: recommendedCharacteristics(classId),
      grantChoices: {},
      size: "Średni",
    }),
  );

describe("characteristicUse", () => {
  it("counts a priest's spells through UM", () => {
    const { um, uses, abilities } = useOf("class:kaplan");
    expect(um.from).toEqual(["SPT", "CHA"]);
    expect(um.names.length).toBeGreaterThan(abilities / 2);
    expect(uses.SPT.viaUm.length).toBeGreaterThan(0);
    // Each ability once: in a formula of its own, or only through UM.
    expect(uses.SPT.direct.filter((n) => uses.SPT.viaUm.includes(n))).toEqual(
      [],
    );
    expect(uses.STR).toEqual({ direct: [], viaUm: [] });
  });
  it("a warrior uses no UM, so nothing counts through it", () => {
    const { um, uses } = useOf("class:wojownik");
    expect(um.names).toEqual([]);
    expect(uses.SPT.viaUm).toEqual([]);
    expect(uses.WS.direct).toContain("Heroiczny cios");
  });
});
