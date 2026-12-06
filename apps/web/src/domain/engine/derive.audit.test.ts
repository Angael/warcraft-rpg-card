/**
 * Engine tests for the rule fixes from the audit of the three real characters (#35, PR #44):
 * book-wide ability chance bonuses (`schoolChance`), a destiny point from an ability, the class
 * resource maximum (Triumf) and the class free basic PU as a handbook grant.
 */
import { ABILITY_SCHOOLS_BY_ID } from "@/data/abilities/classes/schools";
import { calculateClassBUM, calculateUM } from "@/lib/calculations";
import { type FormulaValues, resolveFormulas } from "@/lib/formula";
import { calculatePuPools } from "@/lib/puSpending";
import { ADVANCED_SHORTCUT_NAMES } from "@/lib/shortcutText";
import {
  getSkillBonusForRank,
  getSkillReferenceByName,
} from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";
import { isClassId } from "@/types/enums";
import { describe, expect, it } from "vitest";
import dalinarV1 from "../character/__fixtures__/v1-saves/dalinar.json";
import saliV1 from "../character/__fixtures__/v1-saves/sali.json";
import zhaaraV1 from "../character/__fixtures__/v1-saves/zhaara.json";
import { parseV1Character } from "../character/persistence";
import dalinarV2 from "../save/__fixtures__/v2-saves/dalinar.json";
import saliV2 from "../save/__fixtures__/v2-saves/sali.json";
import zhaaraV2 from "../save/__fixtures__/v2-saves/zhaara.json";
import { migrateV2ToV3 } from "../save/migrations/v2ToV3";
import { migrateV3ToV4 } from "../save/migrations/v3ToV4";
import { characterFromSave } from "../save/saveV2";
import type { SaveV2 } from "../save/saveV2";
import { derive } from "./derive";
import { collectHandbookGrants } from "./handbookGrants";
import { mapV1Id } from "./idMap/idMap";
import { inputsFromCharacter } from "./inputs";

// The fixtures are production v2 saves (v1 ids): through the v2→v3→v4 steps first.
const fromSave = (save: unknown): Character =>
  characterFromSave(migrateV3ToV4(migrateV2ToV3(save as SaveV2).save).save);
const deriveSave = (save: unknown) =>
  derive(inputsFromCharacter(fromSave(save)).inputs);

/** What FormulaText's useFormulaValues gives for a character (characteristics, MBB/MBS/SM, UM). */
const formulaValues = (character: Character): FormulaValues => {
  const derived = derive(inputsFromCharacter(character).inputs);
  const values: FormulaValues = {};
  for (const [stat, value] of Object.entries(derived.characteristics))
    values[stat as keyof FormulaValues] = value.total;
  const bonus = (name: string) => {
    const reference = getSkillReferenceByName(name);
    return reference
      ? getSkillBonusForRank(
          reference,
          derived.skills[reference.key]?.rank ?? 0,
        )
      : 0;
  };
  values.MBB = bonus(ADVANCED_SHORTCUT_NAMES.MBB);
  values.SM = bonus(ADVANCED_SHORTCUT_NAMES.SM);
  if (isClassId(character.classId)) {
    const bum = calculateClassBUM(
      character.classId,
      values.SPT!,
      values.CHA!,
      values.STA!,
      values.INT!,
    );
    values.UM =
      Math.round(
        calculateUM(
          bum,
          derived.skills[
            getSkillReferenceByName(ADVANCED_SHORTCUT_NAMES.SM)?.key ?? ""
          ]?.rank ?? 0,
          character.abilities.bumBonusFromEquipment || 0,
        ) * 10,
      ) / 10;
  }
  return values;
};

/** The card's "Szansa:" value for a v1 school ability, with its engine chance bonus. */
const chanceOf = (save: unknown, schoolId: string, abilityKey: string) => {
  const character = fromSave(save);
  const derived = deriveSave(save);
  const school =
    ABILITY_SCHOOLS_BY_ID[schoolId as keyof typeof ABILITY_SCHOOLS_BY_ID];
  const ability = (
    school.abilities as Record<string, { id: string; description: string }>
  )[abilityKey]!;
  const engine = derived.abilities[mapV1Id("abilities", ability.id) ?? ""];
  const bonuses = (engine?.chanceBonus.parts ?? []).map((part) => ({
    label: part.sourceId,
    amount: part.amount,
  }));
  const line = ability.description
    .split("\n")
    .find((row) => row.startsWith("Szansa:"))!;
  const segment = resolveFormulas(
    line,
    formulaValues(character),
    false,
    bonuses,
  ).find((seg) => seg.type === "formula");
  return {
    bonus: engine?.chanceBonus.total,
    result: segment?.type === "formula" ? segment.result : undefined,
    values: formulaValues(character),
  };
};

describe("schoolChance: book-wide ability chance bonus", () => {
  it("is read from the talent and adds up per book", () => {
    const grants = collectHandbookGrants(
      [{ sourceId: "t", entryId: "talent:wojownik:10:specjalizacja_orez" }],
      {},
    );
    // Not a skill chance: the general skill values stay unchanged.
    expect(grants.chances).toEqual({});
  });
  it("Dalinar: Heroiczny Cios 41 WS + 30 MBB + 10 + 5 = 86", () => {
    const derived = deriveSave(dalinarV2);
    expect(derived.schoolChance["abilitySchool:orez"]?.total).toBe(5);
    const { bonus, result, values } = chanceOf(
      dalinarV2,
      "orez",
      "heroiczny_cios",
    );
    expect(values.WS).toBe(41);
    expect(values.MBB).toBe(30);
    expect(bonus).toBe(5);
    expect(result).toBe("86");
  });
  it("Sali: Orzeźwienie UM 61 + 10 + 5 = 76", () => {
    const { bonus, result, values } = chanceOf(
      saliV2,
      "odnowienie",
      "orzezwienie",
    );
    expect(values.UM).toBe(61);
    expect(bonus).toBe(5);
    expect(result).toBe("76");
  });
  it("Zhaara: Gwiazdy Cieni 40.5, Zniknięcie gets +5", () => {
    expect(
      chanceOf(zhaaraV2, "mistrzostwo_cieni", "gwiazdy_cieni").result,
    ).toBe("40.5");
    const vanish = chanceOf(zhaaraV2, "mistrzostwo_cieni", "znikniecie");
    expect(vanish.bonus).toBe(5);
    expect(vanish.result).toBe("Ukrycie + 10 + 5");
  });
  it("leaves other books alone", () => {
    const derived = deriveSave(dalinarV2);
    expect(derived.schoolChance["abilitySchool:furia"]).toBeUndefined();
  });
});

describe("destinyPoints from an ability (Szczęście Zabójcy)", () => {
  it("gives +1 destiny point", () => {
    expect(
      collectHandbookGrants(
        [{ sourceId: "a", entryId: "ability:zabojstwo:szczescie_zabojcy" }],
        {},
      ).stats.destinyPoints,
    ).toEqual([{ sourceId: "a", amount: 1 }]);
  });
  it("Zhaara's migrated destiny maximum stays 4 with no hand edit", () => {
    const character = fromSave(zhaaraV2);
    expect(character.modifiers ?? []).toEqual([]);
    const derived = deriveSave(zhaaraV2);
    expect(derived.resources.destinyPoints.max).toBe(4);
    expect(derived.resources.destinyPoints.bonus.parts).toEqual([
      { sourceId: "ability:zabojstwo:szczescie_zabojcy", amount: 1 },
    ]);
  });
  it("v1 load path: same maximum", () => {
    const character = parseV1Character(zhaaraV1);
    if (!character) throw new Error("fixture failed to load");
    expect(character.resources.maxDestinyPoints).toBe(4);
  });
});

describe("class resource maximum (Triumf)", () => {
  it("Dalinar: floor(23/5 - 2 + 10/10 + 1 Krzykacz) = 4", () => {
    const derived = deriveSave(dalinarV2);
    const triumf = derived.resources.classResource;
    expect(derived.characteristics.CHA.total).toBe(23);
    expect(triumf.name).toBe("Triumf");
    expect(triumf.base).toBeCloseTo(3.6);
    expect(triumf.bonus.total).toBe(1);
    expect(triumf.max).toBe(4);
    // The sheet's resource slot follows it (was the saved 0/3).
    expect(fromSave(dalinarV2).resources.other).toEqual({
      name: "Triumf",
      current: 0,
      max: 4,
    });
  });
  it("only for a character with the ability; others keep their own slot", () => {
    const derived = deriveSave(saliV2);
    expect(derived.resources.classResource.max).toBeUndefined();
    expect(fromSave(saliV2).resources.other.name).toBe("Ładunki");
    expect(fromSave(saliV2).resources.other.max).toBe(10);
  });
});

describe("class free basic PU is a handbook grant", () => {
  it("each class page's '+N PU na wybrane umiejętności podstawowe'", () => {
    const pu = (classId: string) =>
      collectHandbookGrants(
        [{ sourceId: "c", entryId: `class:${classId}` }],
        {},
      ).stats.points.freeBasicPu?.[0]?.amount;
    expect(pu("druid")).toBe(3);
    expect(pu("lotr")).toBe(5);
    expect(pu("mag")).toBe(2);
  });
  it("basic pools stay 12 for Sali and Dalinar (no double count)", () => {
    for (const save of [saliV1, dalinarV1]) {
      const character = parseV1Character(save);
      if (!character) throw new Error("fixture failed to load");
      expect(calculatePuPools(character).basic.total).toBe(12);
    }
    for (const save of [saliV2, dalinarV2]) {
      expect(calculatePuPools(fromSave(save)).basic.total).toBe(12);
    }
  });
});
