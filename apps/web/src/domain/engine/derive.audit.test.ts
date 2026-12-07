/**
 * Engine tests for the rule fixes from the audit of the three real characters (#35, PR #44):
 * book-wide ability chance bonuses (`schoolChance`), a destiny point from an ability, the class
 * resource maximum (Triumf) and the class free basic PU as a handbook grant.
 */
import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import { calculateClassBUM, calculateUM } from "@/lib/calculations";
import { type FormulaValues, resolveFormulas } from "@/lib/formula";
import { calculatePuPools } from "@/lib/puSpending";
import type { ShortcutToken } from "@/lib/shortcutText";
import { ADVANCED_SHORTCUT_NAMES } from "@/lib/shortcutText";
import {
  getSkillBonusForRank,
  getSkillReferenceByName,
} from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";
import { isClassId } from "@/types/enums";
import { describe, expect, it } from "vitest";
import dalinarV2 from "../save/__fixtures__/v2-saves/dalinar.json";
import saliV2 from "../save/__fixtures__/v2-saves/sali.json";
import zhaaraV2 from "../save/__fixtures__/v2-saves/zhaara.json";
import { parseStoredCharacterAsync } from "../save/persist";
import { derive } from "./derive";
import { collectHandbookGrants } from "./handbookGrants";
import { inputsFromCharacter } from "./inputs";

// Load these production v2 fixtures through the same chain as the sheet.
const fromSave = async (save: unknown): Promise<Character> =>
  (await parseStoredCharacterAsync(save))!;
const deriveSave = async (save: unknown) =>
  derive(inputsFromCharacter(await fromSave(save)));

/** What FormulaText's useFormulaValues gives for a character (characteristics, MBB/MBS/SM, UM). */
const formulaValues = (character: Character): FormulaValues => {
  const derived = derive(inputsFromCharacter(character));
  const values: FormulaValues = {};
  for (const [stat, value] of Object.entries(derived.characteristics))
    values[stat as ShortcutToken] = value.total;
  const bonus = (name: string) => {
    const reference = getSkillReferenceByName(name);
    return reference
      ? getSkillBonusForRank(reference, derived.skills[reference.id]?.rank ?? 0)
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
          derived.skills["skill:sztuka_magiczna"]?.rank ?? 0,
          character.abilities.bumBonusFromEquipment || 0,
        ) * 10,
      ) / 10;
  }
  return values;
};

/** The card's "Szansa:" value from the handbook, with its engine chance bonus. */
const chanceOf = async (save: unknown, abilityId: string) => {
  const character = await fromSave(save);
  const derived = await deriveSave(save);
  const ability = handbookAbility(abilityId)!;
  const engine = derived.abilities[abilityId];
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
      10,
    );
    // Not a skill chance: the general skill values stay unchanged.
    expect(grants.chances).toEqual({});
  });
  it("Dalinar: Heroiczny Cios 41 WS + 30 MBB + 10 + 5 = 86", async () => {
    const derived = await deriveSave(dalinarV2);
    expect(derived.schoolChance["abilitySchool:orez"]?.total).toBe(5);
    const { bonus, result, values } = await chanceOf(
      dalinarV2,
      "ability:orez:heroiczny_cios",
    );
    expect(values.WS).toBe(41);
    expect(values.MBB).toBe(30);
    expect(bonus).toBe(5);
    expect(result).toBe("86");
  });
  it("Sali: Orzeźwienie UM 61 + 10 + 5 = 76", async () => {
    const { bonus, result, values } = await chanceOf(
      saliV2,
      "ability:odnowienie:orzezwienie",
    );
    expect(values.UM).toBe(61);
    expect(bonus).toBe(5);
    expect(result).toBe("76");
  });
  it("Zhaara: Gwiazdy Cieni 40, Zniknięcie gets +5", async () => {
    expect(
      (await chanceOf(zhaaraV2, "ability:mistrzostwo_cieni:gwiazdy_cieni"))
        .result,
    ).toBe("40");
    const vanish = await chanceOf(
      zhaaraV2,
      "ability:mistrzostwo_cieni:znikniecie",
    );
    expect(vanish.bonus).toBe(5);
    expect(vanish.result).toBe("Ukrycie + 10 + 5");
  });
  it("leaves other books alone", async () => {
    const derived = await deriveSave(dalinarV2);
    expect(derived.schoolChance["abilitySchool:furia"]).toBeUndefined();
  });
});

describe("destinyPoints from an ability (Szczęście Zabójcy)", () => {
  it("gives +1 destiny point", () => {
    expect(
      collectHandbookGrants(
        [{ sourceId: "a", entryId: "ability:zabojstwo:szczescie_zabojcy" }],
        {},
        1,
      ).stats.destinyPoints,
    ).toEqual([{ sourceId: "a", amount: 1 }]);
  });
  it("Zhaara's migrated destiny maximum stays 4 with no hand edit", async () => {
    const character = await fromSave(zhaaraV2);
    expect(character.modifiers ?? []).toEqual([]);
    const derived = await deriveSave(zhaaraV2);
    expect(derived.resources.destinyPoints.max).toBe(4);
    expect(derived.resources.destinyPoints.bonus.parts).toEqual([
      { sourceId: "ability:zabojstwo:szczescie_zabojcy", amount: 1 },
    ]);
  });
});

describe("class resource maximum (Triumf)", () => {
  it("Dalinar: floor(23/5 - 2 + 10/10 + 1 Krzykacz) = 4", async () => {
    const derived = await deriveSave(dalinarV2);
    const triumf = derived.resources.classResource;
    expect(derived.characteristics.CHA.total).toBe(23);
    expect(triumf.name).toBe("Triumf");
    expect(triumf.base).toBeCloseTo(3.6);
    expect(triumf.bonus.total).toBe(1);
    expect(triumf.max).toBe(4);
    // The sheet's resource slot follows it (was the saved 0/3).
    expect((await fromSave(dalinarV2)).resources.other).toEqual({
      name: "Triumf",
      current: 0,
      max: 4,
    });
  });
  it("only for a character with the ability; others keep their own slot", async () => {
    const derived = await deriveSave(saliV2);
    expect(derived.resources.classResource.max).toBeUndefined();
    expect((await fromSave(saliV2)).resources.other.name).toBe("Ładunki");
    expect((await fromSave(saliV2)).resources.other.max).toBe(10);
  });
});

describe("class free basic PU is a handbook grant", () => {
  it("each class page's '+N PU na wybrane umiejętności podstawowe'", () => {
    const pu = (classId: string) =>
      collectHandbookGrants([{ sourceId: "c", entryId: classId }], {}, 1).stats
        .points.freeBasicPu?.[0]?.amount;
    expect(pu("class:druid")).toBe(3);
    expect(pu("class:lotr")).toBe(5);
    expect(pu("class:mag")).toBe(2);
  });
  it("basic pools stay 12 for Sali and Dalinar (no double count)", async () => {
    for (const save of [saliV2, dalinarV2]) {
      expect(calculatePuPools(await fromSave(save)).basic.total).toBe(12);
    }
  });
});
