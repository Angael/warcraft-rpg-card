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

  it("reads formulas of the abilities that give a resource", () => {
    expect(
      compileFormula("1/5 CHA - 2 + 1/10 poziomu")({ CHA: 30, poziom: 10 }),
    ).toBe(5);
    const body = compileFormula(
      "1/5 STA + (poziom x (SPT + STA)) / 20 + 10 (mały) lub 12 (średni)",
    );
    const input = { STA: 30, SPT: 10, poziom: 10 };
    expect(body(input, "Mały")).toBe(36);
    expect(body(input, "Średni")).toBe(38);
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
    expect(items.choices[0]!.options[0]!.items[0]).toMatchObject({
      damage: "1d10+1/10 STR",
      weight: 2,
    });
    expect(items.items[0]).toMatchObject({
      armorValue: 1.25,
      weight: 2,
    });
  });

  it("gives every starter weapon from the tables its effect", () => {
    const [choice] = CLASS_STARTER_KITS["class:wojownik"]!.choices;
    const axe = choice!.options
      .flatMap(({ items }) => items)
      .find(({ name }) => name === "Topór jednoręczny");
    expect(axe?.notes).toBe(
      tableRow("table:bronie_jednoreczne", "Topór jednoręczny")[
        "Efekty dodatkowe"
      ],
    );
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
    // domain/engine/riding.ts and CompanionCard
    [
      "rule:jezdziec_celem_akcji_ofensywnej",
      "wykonuje Unik z karą o wartości -20",
    ],
    [
      "rule:ataki_wierzchowca",
      "wszystkich akcji ofensywnych jeźdźca w tej turze o 30",
    ],
    ["rule:wydawanie_polecen_wierzchowcowi", "poświęcić 0,5 tury"],
    [
      "ability:ksiega_manewrow_jezdzieckich:swoboda_w_siodle",
      "na wykonywanie „Uników” na koniu o 10",
    ],
    [
      "ability:ksiega_manewrow_jezdzieckich:zaufanie",
      "szansa na „Odwagę” wzrasta o 15",
    ],
    [
      "ability:ksiega_manewrow_jezdzieckich:wiernosc",
      "o dodatkowe 10. Całość bonusu otrzymuje również jeździec",
    ],
    [
      "ability:ksiega_manewrow_jezdzieckich:pelne_oddanie",
      "„Wierność” o dodatkowe 5",
    ],
    [
      "ability:ksiega_manewrow_jezdzieckich:jezdziecka_koordynacja",
      "zwiększa się o 1/10 AGY jeźdźca",
    ],
    // extraPu.ts
    [
      "recipe:mikstura_prawdziwego_spokoju",
      "otrzymuje 1 PU. Mikstura działa na każdego tylko 1 raz w życiu.",
    ],
    // classResources.ts
    ["ability:orez:triumf", "1/5 CHA - 2 + 1/10 poziomu"],
    [
      "ability:czarna_ksiega_smierci:moc_runiczna",
      "maksymalnie 6 punktów tego zasobu",
    ],
    [
      "ability:czarna_ksiega_smierci:runy_smierci",
      "Zwiększa maksymalną ilość Mocy Runicznej o 4.",
    ],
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
    ["skill:jezdziectwo", 2, "z modyfikatorem -15 na sukces wszystkich akcji"],
    ["skill:jezdziectwo", 3, "znosi modyfikator -15"],
    ["skill:jezdziectwo", 4, "zdolność pasywną „Swoboda w siodle”"],
    ["skill:wytrzymalosc", 3, "zwiększa [[Pancerz|keyword:pancerz]] o 1"],
  ] as const)("%s rank %i still says: %s", (id, rank, sentence) => {
    expect(
      ABILITY_TEXT_INDEX.skills[id]?.ranks.find((entry) => entry.rank === rank)
        ?.text,
    ).toContain(sentence);
  });
});
