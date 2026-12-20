/**
 * The sheet's reading of handbook rules: formulas, tables and lists, plus the sentences behind the few
 * numbers the code has to type in itself. When a sentence check fails, the handbook changed that rule:
 * update the number next to it, then the sentence here.
 */
import { CLASS_STARTER_KITS } from "@/data/starterKits";
import { ZANDALARI_LOA } from "@/domain/character/zandalariLoa";
import {
  calculateEncumbrance,
  calculateMaxEnergy,
  calculateMaxHealth,
  calculateXPCostForLevel,
} from "@/lib/calculations";
import {
  compileFormula,
  ruleNumber,
  ruleText,
  statFormula,
  tableRow,
  tableRows,
} from "@/lib/handbookRules";
import { getMaxRankForLevel } from "@/lib/skillReferenceData";
import { CHARACTERISTIC_NAMES, type Size } from "@/types/enums";
import { ABILITY_TEXT_INDEX } from "@wrpg/handbook";
import { describe, expect, it } from "vitest";

describe("handbook formulas", () => {
  it("reads sums, level products, size terms and brackets", () => {
    expect(calculateMaxHealth(40, 5, "Mały")).toBe(26);
    expect(calculateMaxHealth(40, 5, "Średni")).toBe(28);
    expect(calculateMaxHealth(40, 5, "Duży")).toBe(30);
    expect(calculateMaxEnergy(50, 10)).toBe(24);
    expect(compileFormula("1/2 x (SPT + CHA)")({ SPT: 10, CHA: 21 })).toBe(
      15.5,
    );
  });

  it("treats an unknown size as medium", () => {
    expect(calculateEncumbrance(30, 20, "Ogromny" as Size)).toBe(
      calculateEncumbrance(30, 20, "Średni"),
    );
  });

  it("refuses text it cannot read instead of computing a wrong number", () => {
    expect(() => compileFormula("2 razy SPT")).toThrow();
    expect(() => compileFormula("1/5 AGY")({})).toThrow();
    expect(() => statFormula("Szczęście")).toThrow();
  });
});

describe("handbook tables and lists", () => {
  it("finds rows by any of their names", () => {
    expect(
      ruleNumber(tableRow("table:bronie_dwureczna", "maczuga dwuręczna").Waga),
    ).toBe(3);
    expect(() => tableRow("table:bronie_dwureczna", "Widelec")).toThrow();
  });

  it("gives starter weapons and armour their table stats", () => {
    const items = CLASS_STARTER_KITS["class:wojownik"]!;
    expect(items.choices[0]!.options[0]!.items[0]!.weapon).toMatchObject({
      damage: "1d10+1/10 STR",
      weight: 2,
    });
    expect(items.items[0]!.armor).toMatchObject({
      armorValue: 1.25,
      weight: 2,
    });
  });

  it("limits skill ranks by character level", () => {
    const at = (level: number) =>
      (["battle", "basic", "advanced"] as const).map((category) =>
        getMaxRankForLevel(category, level),
      );
    expect(at(1)).toEqual([2, 2, 2]);
    expect(at(5)).toEqual([2, 2, 3]);
    expect(at(8)).toEqual([3, 3, 3]);
    expect(at(16)).toEqual([3, 5, 3]);
  });

  it("names characteristics and Loa like the handbook", () => {
    expect(CHARACTERISTIC_NAMES.BS).toBe("Strzelectwo");
    expect(ZANDALARI_LOA.find(({ id }) => id === "paku")).toMatchObject({
      name: "Pa’ku",
      title: "Mistrzyni Wiatrów",
      text: "Zwiększa szansę na sukces „Uniku” i „Parady” o 5.",
    });
  });
});

describe("numbers typed in code", () => {
  it("matches the experience table (calculateXPCostForLevel)", () => {
    for (const [level, cost] of tableRows(
      "table:doswiadczenie_wymagane_do_awansu",
    ).slice(1))
      expect(calculateXPCostForLevel(Number(level))).toBe(Number(cost));
  });

  it.each([
    // calculateTotalPU, calculateTotalBasicPU
    [
      "rule:tworzenie_postaci:krok_szosty_rozdanie_punktow_umiejetnosci",
      "Bohater gracza otrzymuje 5 Punktów Umiejętności",
    ],
    [
      "rule:rozwoj_postaci:awans_na_wyzszy_poziom",
      "Postacie zdobywają w ten sposób 2 Punkty Umiejętności [PU]. Przy awansie na poziom 10, Bohater zyskuje dodatkowo 2 PU.",
    ],
    [
      "rule:rozwoj_postaci:awans_na_wyzszy_poziom",
      "postać zyskuje dodatkowo 1 PU, który może zostać wykorzystany jedynie na Umiejętności Podstawowe",
    ],
    // calculateThrownWeaponRange, the improvised attack and shot penalty in AttackTile
    ["keyword:strzal_podstawowy_bronia_miotana", "wynosi 5+1/15 STR j."],
    ["keyword:atak_podstawowy", "bez broni zadaje obrażenia równe 1+1/20 STR"],
    [
      "keyword:atak_podstawowy",
      "1d6-1+1/20 STR [broń jednoręczna], lub 1d10-2+1/10 STR [broń dwuręczna]",
    ],
    ["keyword:atak_podstawowy", "bronią improwizowaną jest zmniejszona o 10"],
    ["keyword:strzal_podstawowy", "karę o wartości -20"],
    // calculateChargeDamageBonus and the charge hit bonus
    ["keyword:ruch", "są zwiększone o 1/20 AGY"],
    ["keyword:ruch", "z szansą na sukces zwiększoną o 10"],
    // calculateAlchemyPreparationPoints
    [
      "pathOption:lotr:truciciel:4:zestaw_malego_alchemika",
      "o wartości 1+1/20 INT",
    ],
    ["pathOption:lotr:truciciel:21:przygotowany_truciciel", "podwaja pulę"],
    // classResources.ts
    ["ability:orez:triumf", "1/5 CHA - 2 + 1/10 poziomu"],
    // basicActions.ts: turn time and cost of each basic action
    ["keyword:atak_podstawowy", "Akcja „Atak podstawowy” zajmuje 0,5 tury"],
    [
      "keyword:strzal_podstawowy",
      "Akcja „Strzał podstawowy” zajmuje 0,5 tury.",
    ],
    ["keyword:ruch", "Akcja „Ruch” zajmuje 0,5 tury."],
    ["keyword:ruch", "Akcja „Szarża” zajmuję 1 turę."],
    [
      "keyword:ruch",
      "Nie można użyć przeciwko przeciwnikowi, który na początku szarży znajduje się w zwarciu z postacią. Zużywa 1 Kondycji.",
    ],
    [
      "keyword:ruch",
      "Akcja „Bieg” zajmuję 1 turę. W jej wyniku postać przemieszcza się o 4+1/5 AGY j. Zużywa 1 Kondycji.",
    ],
    ["keyword:ruch", "Akcja „Skok” zajmuje 0,5 tury i zużywa 2 Kondycji."],
    ["keyword:ruch", "„Skok w dal” ma zasięg 2+1/15 STR j."],
    ["keyword:ruch", "„Skok wzwyż” ma zasięg 1+1/20 STR j."],
  ])("%s still says: %s", (id, sentence) => {
    expect(ruleText(id)).toContain(sentence);
  });

  it("keeps the critical multiplier and starting destiny points", () => {
    expect(statFormula("Obrażenia Krytyczne")).toBe("150% obrażeń (x1,5)");
    expect(statFormula("Punkty Przeznaczenia")).toBe("3");
  });

  it.each([
    ["skill:atletyka", 4, "+1 Maksymalnego Obciążenia; +1 Zasięgu Rzutu"],
    ["skill:atletyka", 5, "+2 Maksymalnego Obciążenia; +1 [[Kondycji|"],
    ["skill:atletyka", 5, "do +1/10 AGY (z +1/20 AGY)"],
    ["skill:spostrzegawczosc", 3, "zwiększa Szybkość o 3"],
    ["skill:wytrzymalosc", 3, "zwiększa [[Pancerz|keyword:pancerz]] o 1"],
  ] as const)("%s rank %i still says: %s", (id, rank, sentence) => {
    expect(
      ABILITY_TEXT_INDEX.skills[id]?.ranks.find((entry) => entry.rank === rank)
        ?.text,
    ).toContain(sentence);
  });
});
