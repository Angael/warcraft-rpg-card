/** Derives playable characters with the handbook's scoped PU, unlocks and losses. */
import { CHARACTERISTICS } from "@/types/enums";
import { describe, expect, it } from "vitest";
import { derive } from "./derive";
import type { EngineInputs } from "./inputs";

const inputs = (override: Partial<EngineInputs>): EngineInputs => ({
  schemaVersion: 2,
  level: 1,
  size: "Średni",
  characteristics: Object.fromEntries(
    CHARACTERISTICS.map((stat) => [stat, { base: 20, development: 0 }]),
  ) as EngineInputs["characteristics"],
  grantChoices: {},
  pathOptionIds: [],
  talentIds: [],
  boughtAbilityIds: [],
  boughtSkillLevels: {},
  modifiers: [],
  ...override,
});

const alchemy = "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i";

describe("handbook grants for class paths and books", () => {
  it("raises the Goblińska Alchemia circle cap and adds recipe PU at level 15", () => {
    const character = inputs({
      classId: "class:majster",
      pathId: "classPath:majster:goblinska_inzynieria",
      pathOptionIds: [
        "pathOption:majster:goblinska_inzynieria:5:goblinska_alchemia",
      ],
    });
    const before = derive({ ...character, level: 14 });
    expect(before.schoolMaxCircle[alchemy]).toBe(1);
    expect(before.points.alchemyRecipePu.total).toBe(0);
    const after = derive({ ...character, level: 15 });
    expect(after.schoolMaxCircle[alchemy]).toBe(2);
    expect(after.points.alchemyRecipePu.total).toBe(2);
  });

  it("adds Wielkie Dzieło's second increase at level 25", () => {
    const character = inputs({
      classId: "class:mag",
      pathId: "classPath:mag:alchemik",
    });
    const before = derive({ ...character, level: 24 });
    const after = derive({ ...character, level: 25 });
    expect(before.points.alchemyRecipePu.total).toBe(8);
    expect(after.points.alchemyRecipePu.total).toBe(10);
    for (const stat of CHARACTERISTICS) {
      expect(after.characteristics[stat].total).toBe(
        before.characteristics[stat].total + 2,
      );
    }
  });

  it("gives one shared Czarnoksiężnik pool and unlocks the unchosen second circles at level 9", () => {
    const character = inputs({
      classId: "class:majster",
      pathId: "classPath:majster:inzynieria_plonacego_legionu",
    });
    const key =
      "pathOption:majster:inzynieria_plonacego_legionu:1:demoniczna_technologia/krag_ii";
    const grantChoices = { [key]: "cierpienie" };
    const before = derive({ ...character, grantChoices, level: 8 });
    expect(before.abilityPointPools).toContainEqual(
      expect.objectContaining({
        amount: 2,
        schoolIds: [
          "abilitySchool:zniszczenie",
          "abilitySchool:cierpienie",
          "abilitySchool:demonologia",
        ],
      }),
    );
    expect(before.schoolMaxCircle["abilitySchool:cierpienie"]).toBe(2);
    expect(before.schoolMaxCircle["abilitySchool:demonologia"]).toBe(1);
    const after = derive({ ...character, grantChoices, level: 9 });
    expect(after.schoolMaxCircle["abilitySchool:demonologia"]).toBe(2);
    expect(after.schoolMaxCircle["abilitySchool:zniszczenie"]).toBe(2);
    expect(
      derive({ ...character, level: 9 }).schoolMaxCircle[
        "abilitySchool:zniszczenie"
      ],
    ).toBe(1);
  });

  it("uses the Żywiołowy Technik pick for Specjalizacja and Poszerzenie kompetencji", () => {
    const character = inputs({
      classId: "class:szaman",
      pathId: "classPath:szaman:goblinska_szkola_szamanizmu",
      level: 21,
      grantChoices: {
        "pathOption:szaman:goblinska_szkola_szamanizmu:1:zywiolowy_technik/krag_ii":
          "rozbiorka",
      },
    });
    const specialization = derive({
      ...character,
      pathOptionIds: [
        "pathOption:szaman:goblinska_szkola_szamanizmu:21:specjalizacja",
      ],
    });
    expect(specialization.schoolCircles["abilitySchool:rozbiorka"]?.total).toBe(
      3,
    );
    expect(
      specialization.schoolCircles["abilitySchool:wsparcie"],
    ).toBeUndefined();

    const expansion = derive({
      ...character,
      pathOptionIds: [
        "pathOption:szaman:goblinska_szkola_szamanizmu:21:poszerzenie_kompetencji",
      ],
    });
    expect(expansion.schoolMaxCircle["abilitySchool:wsparcie"]).toBe(2);
    expect(expansion.schoolCircles["abilitySchool:rozbiorka"]).toBeUndefined();
    expect(expansion.abilityPointPools).toContainEqual({
      sourceId: "pathLevel:szaman:goblinska_szkola_szamanizmu:21",
      amount: 2,
      schoolIds: [
        "abilitySchool:inzynieria_ogolna",
        "abilitySchool:wsparcie",
        "abilitySchool:fortyfikacja",
      ],
    });
  });

  it.each([
    [15, "ogien", 1],
    [20, "ziemia", 1],
    [25, "woda", 2],
  ])(
    "restricts the level %i extra mastery PU to the chosen book",
    (level, school, amount) => {
      const talent = `talent:szaman:${level}:mistrzostwo_zywiolow_rozwoj`;
      const character = inputs({
        classId: "class:szaman",
        level,
        talentIds: ["talent:szaman:10:mistrzostwo_zywiolow_powietrze", talent],
      });
      expect(
        derive(character).abilityPointPools.filter((pool) => pool.schoolIds),
      ).toEqual([]);
      const picked = derive({
        ...character,
        grantChoices: {
          [`${talent}/extra_talent`]: `mistrzostwo_zywiolow_${school}`,
        },
      });
      expect(picked.abilityPointPools.filter((pool) => pool.schoolIds)).toEqual(
        [
          expect.objectContaining({
            amount,
            schoolIds: [`abilitySchool:${school}`],
          }),
        ],
      );
    },
  );

  it("derives the professional engineer's Technology pool from the granted ability", () => {
    const character = derive(inputs({ classId: "class:majster" }));
    expect(
      character.abilities["ability:ksiega_technologii:majster"],
    ).toBeDefined();
    expect(character.abilityPointPools).toContainEqual(
      expect.objectContaining({
        amount: 3,
        schoolIds: ["abilitySchool:ksiega_technologii"],
      }),
    );
  });

  it("requires the Fire specialization for Mana Bomby to grant Niszczycielskie Eksplozje", () => {
    const character = inputs({
      classId: "class:mag",
      pathId: "classPath:mag:technomag",
      level: 11,
      pathOptionIds: ["pathOption:mag:technomag:11:mana_bomby"],
    });
    const ability = "ability:rozbiorka:niszczycielskie_eksplozje";
    expect(derive(character).abilities[ability]).toBeUndefined();
    expect(
      derive({
        ...character,
        talentIds: ["talent:mag:10:specjalizacja_w_magii_ognia"],
      }).abilities[ability],
    ).toBeDefined();
  });

  it("removes the granted Moc Duchów and records the ability loss", () => {
    const ability = "ability:harmonia_zywiolow:moc_duchow";
    const character = inputs({ classId: "class:szaman" });
    expect(derive(character).abilities[ability]).toBeDefined();
    const cultist = derive({
      ...character,
      pathId: "classPath:szaman:kultysta_mlota_zmierzchu",
    });
    expect(cultist.abilities[ability]).toBeUndefined();
    expect(
      cultist.abilityPointPools.some((pool) => pool.sourceId === ability),
    ).toBe(false);
    expect(
      derive({
        ...character,
        level: 10,
        pathId: "classPath:szaman:kultysta_mlota_zmierzchu",
      }).points.generalPu.parts.some((part) => part.sourceId === ability),
    ).toBe(false);
    expect(cultist.lostAbilities[ability]).toEqual([
      "pathLevel:szaman:kultysta_mlota_zmierzchu:1",
    ]);
  });

  it("records the Światło refund when Odrzucenie Światła takes effect", () => {
    const character = inputs({
      classId: "class:paladyn",
      pathId: "classPath:paladyn:rycerz_smierci",
      boughtAbilityIds: ["ability:swiatlo:swiete_swiatlo"],
    });
    const book = "abilitySchool:swiatlo";
    const before = derive({ ...character, level: 2 });
    expect(before.refundedSchools[book]).toBeUndefined();
    const after = derive({ ...character, level: 3 });
    expect(after.lostSchools[book]).toEqual([
      "pathLevel:paladyn:rycerz_smierci:3",
    ]);
    expect(after.refundedSchools[book]).toEqual(after.lostSchools[book]);
  });

  it.each([
    ["ability:dzikosc:dzikosc", 3],
    ["ability:wladza_nad_zwierzetami:rozkaz_zabicia", 2],
  ])("converts %s to Rage", (ability, amount) => {
    const barbarian = derive(
      inputs({
        classId: "class:wojownik",
        pathId: "classPath:wojownik:dziki_barbarzynca",
        level: 7,
        pathOptionIds: [
          "pathOption:wojownik:dziki_barbarzynca:7:moj_brat_niedzwiedz",
        ],
        boughtAbilityIds: [ability],
      }),
    );
    expect(barbarian.abilities[ability]?.mechanics?.cost).toEqual([
      { resource: "rage", amount },
    ]);
  });
});

it("derives Universal Magic access, PU and chance from Duch Zakazanych Mórz", () => {
  const spell = "ability:magia_uniwersalna:iluzja";
  const spirit = "ability:ksiega_harpunnika:duch_zakazanych_morz";
  const character = derive(
    inputs({
      classId: "class:wojownik",
      pathId: "classPath:wojownik:pogromca",
      level: 10,
      boughtAbilityIds: [spell, spirit],
    }),
  );
  expect(character.schoolMaxCircle["abilitySchool:magia_uniwersalna"]).toBe(2);
  expect(character.schoolMaxCircle["abilitySchool:cien"]).toBeUndefined();
  expect(character.abilityPointPools).toContainEqual({
    sourceId: spirit,
    amount: 2,
    schoolIds: ["abilitySchool:magia_uniwersalna"],
  });
  expect(character.abilities[spell]?.chanceBonus.total).toBe(20);
});

it("limits Wojownik Złotego Lotosu's PU to active Paladin abilities", () => {
  const character = derive(
    inputs({
      classId: "class:mnich",
      pathId: "classPath:mnich:droga_niebian",
      level: 9,
      pathOptionIds: [
        "pathOption:mnich:droga_niebian:9:wojownik_zlotego_lotosu",
      ],
    }),
  );
  expect(character.abilityPointPools).toContainEqual({
    sourceId: "pathLevel:mnich:droga_niebian:9",
    amount: 2,
    schoolIds: [
      "abilitySchool:swiatlo",
      "abilitySchool:ochrona",
      "abilitySchool:pomsta",
    ],
    activeOnly: true,
  });
});
