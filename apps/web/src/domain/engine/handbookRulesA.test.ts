/** Covers curated handbook rules through derive with real character choices and catalog data. */
import { CHARACTERISTICS } from "@/types/enums";
import { choiceKey } from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import { derive } from "./derive";
import type { EngineInputs } from "./inputs";

const input = (overrides: Partial<EngineInputs> = {}): EngineInputs => ({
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
  ...overrides,
});

const refresh = "ability:odnowienie:orzezwienie";
const universalMagic = "abilitySchool:magia_uniwersalna";
const light = "abilitySchool:swiatlo_kaplana";

describe("handbook path rules", () => {
  it("opens Cień III at level 15 for Mroczna Strona Cyklu", () => {
    const character = input({
      classId: "class:druid",
      pathId: "classPath:druid:druid_koszmaru",
      pathOptionIds: ["pathOption:druid:druid_koszmaru:6:mroczna_strona_cyklu"],
    });
    const before = derive({ ...character, level: 14 });
    expect(before.schoolMaxCircle["abilitySchool:cien"]).toBe(2);
    expect(before.schoolCircles["abilitySchool:cien"]).toBeUndefined();
    expect(
      derive({ ...character, level: 15 }).schoolCircles["abilitySchool:cien"]
        ?.total,
    ).toBe(3);
  });

  it("loses the granted Orzeźwienie only with Spalenie dla mocy", () => {
    const option = "pathOption:druid:druid_plomieni:7:spalenie_dla_mocy";
    const character = input({
      classId: "class:druid",
      pathId: "classPath:druid:druid_plomieni",
      pathOptionIds: [option],
    });
    expect(derive({ ...character, level: 6 }).abilities[refresh]).toBeDefined();
    const after = derive({ ...character, level: 7 });
    expect(after.abilities[refresh]).toBeUndefined();
    expect(after.lostAbilities[refresh]).toEqual([
      "pathLevel:druid:druid_plomieni:7",
    ]);
  });

  it("records the loss and refund of Światło Kapłana at level 16", () => {
    const option =
      "pathOption:kaplan:kultysta_przedwiecznych_bogow:7:powierzchnia_swieci_jasno_skrywajac_cienie";
    const character = input({
      classId: "class:kaplan",
      pathId: "classPath:kaplan:kultysta_przedwiecznych_bogow",
      pathOptionIds: [option],
      boughtAbilityIds: ["ability:swiatlo_kaplana:szybkie_uzdrowienie"],
    });
    const before = derive({ ...character, level: 15 });
    expect(before.lostSchools[light]).toBeUndefined();
    expect(before.refundedSchools[light]).toBeUndefined();
    const after = derive({ ...character, level: 16 });
    expect(after.lostSchools[light]).toEqual([
      "pathLevel:kaplan:kultysta_przedwiecznych_bogow:7",
    ]);
    expect(after.refundedSchools[light]).toEqual([
      "pathLevel:kaplan:kultysta_przedwiecznych_bogow:7",
    ]);
  });

  it("applies each Moon Obelisk benefit to its own earlier path pick", () => {
    const path = "pathOption:kaplan:dziedzic_starozytnych";
    const obelisk = `${path}:11:kroniki_obelisku_ksiezyca`;
    const chaosBolt = "ability:zniszczenie:pocisk_chaosu";
    const character = input({
      classId: "class:kaplan",
      pathId: "classPath:kaplan:dziedzic_starozytnych",
      level: 11,
      boughtAbilityIds: [chaosBolt],
    });
    const acolyte = derive({
      ...character,
      pathOptionIds: [`${path}:1:akolita_starozytnych`, obelisk],
    });
    expect(acolyte.resources.energy?.bonus.total).toBe(10);
    expect(
      acolyte.schoolMaxCircle["abilitySchool:zniszczenie"],
    ).toBeUndefined();
    const guardian = derive({
      ...character,
      pathOptionIds: [`${path}:1:straznik_zniszczenia`, obelisk],
    });
    expect(guardian.resources.energy?.bonus.total).toBe(0);
    expect(guardian.schoolMaxCircle["abilitySchool:zniszczenie"]).toBe(1);
    expect(guardian.abilities[chaosBolt]?.modifications).toEqual([
      expect.objectContaining({
        ruleId: obelisk,
        note: expect.stringContaining("typ obrażeń"),
      }),
    ]);
  });

  it("earmarks the first Życie Portowe book's PU and applies the two circle II picks at their levels", () => {
    const option = "pathOption:lotr:bukanier:1:zycie_portowe";
    const character = input({
      classId: "class:lotr",
      pathId: "classPath:lotr:bukanier",
      grantChoices: {
        [choiceKey(option, "ksiega")]: "woda",
        [choiceKey(option, "krag_ii_10")]: "woda",
        [choiceKey(option, "krag_ii_20")]: "gorzelnik",
      },
    });
    const before = derive({ ...character, level: 9 });
    expect(before.abilityPointPools).toEqual([
      {
        sourceId: "pathLevel:lotr:bukanier:1",
        amount: 2,
        schoolIds: ["abilitySchool:woda"],
      },
    ]);
    expect(before.schoolMaxCircle["abilitySchool:woda"]).toBe(1);
    expect(
      derive({ ...character, level: 10 }).schoolMaxCircle["abilitySchool:woda"],
    ).toBe(2);
    expect(
      derive({ ...character, level: 19 }).schoolMaxCircle[
        "abilitySchool:gorzelnik"
      ],
    ).toBeUndefined();
    expect(
      derive({ ...character, level: 20 }).schoolMaxCircle[
        "abilitySchool:gorzelnik"
      ],
    ).toBe(2);
  });

  it("applies Hołd Natury to the selected Druid book and Znaki na Niebie to ability chance", () => {
    const path = "pathOption:lowca:wybraniec_dzikich_ostepow";
    const shot = "ability:strzelectwo:duchowy_strzal";
    const character = input({
      classId: "class:lowca",
      pathId: "classPath:lowca:wybraniec_dzikich_ostepow",
      level: 21,
      pathOptionIds: [`${path}:6:znaki_na_niebie`, `${path}:21:hold_natury`],
      boughtAbilityIds: [shot],
      grantChoices: {
        [choiceKey(`${path}:1:dar_niebios`, "krag_ii")]: "rownowaga",
      },
    });
    const result = derive(character);
    expect(result.schoolMaxCircle["abilitySchool:rownowaga"]).toBe(2);
    expect(result.schoolMaxCircle["abilitySchool:odnowienie"]).toBe(1);
    expect(result.schoolCircles["abilitySchool:rownowaga"]?.total).toBe(3);
    expect(result.schoolCircles["abilitySchool:odnowienie"]).toBeUndefined();
    expect(result.abilities[shot]?.chanceBonus.total).toBe(10);
  });

  it("uses the same dragonflight for recurring blessings and the level 12 benefit", () => {
    const path = "pathOption:kaplan:zawierzony_smokom";
    const flight = choiceKey(`${path}:1:stado`, "stado");
    const character = input({
      classId: "class:kaplan",
      pathId: "classPath:kaplan:zawierzony_smokom",
      pathOptionIds: [`${path}:12:opt_2`],
      grantChoices: { [flight]: "niebieskie" },
    });
    expect(derive({ ...character, level: 11 }).abilityPointPools).toEqual([]);
    const blue = derive({ ...character, level: 12 });
    expect(blue.abilityPointPools).toEqual([
      {
        sourceId: "pathLevel:kaplan:zawierzony_smokom:12",
        amount: 4,
        schoolIds: [universalMagic],
      },
    ]);
    expect(blue.characteristics.INT.grants.parts).toContainEqual({
      sourceId: "pathLevel:kaplan:zawierzony_smokom:1",
      amount: 3,
    });
    const green = derive({
      ...character,
      level: 12,
      grantChoices: { [flight]: "zielone" },
    });
    expect(green.abilityPointPools).toEqual([]);
    expect(green.abilities[refresh]).toBeDefined();
  });

  it("keeps the active-only and four-book PU allowances separate", () => {
    const result = derive(
      input({
        classId: "class:kaplan",
        pathId: "classPath:kaplan:lowca_cieni",
        level: 13,
        pathOptionIds: ["pathOption:kaplan:lowca_cieni:13:mojo_znachorow"],
      }),
    );
    expect(result.abilityPointPools).toEqual([
      {
        sourceId: "pathLevel:kaplan:lowca_cieni:1",
        amount: 3,
        schoolIds: ["abilitySchool:cierpienie"],
        activeOnly: true,
      },
      {
        sourceId: "pathLevel:kaplan:lowca_cieni:13",
        amount: 2,
        schoolIds: [
          "abilitySchool:powietrze",
          "abilitySchool:ogien",
          "abilitySchool:ziemia",
          "abilitySchool:woda",
        ],
      },
    ]);
  });

  it("gives Spadające Gwiazdy or refunds its cost when already bought", () => {
    const stars = "ability:rownowaga:spadajace_gwiazdy";
    const character = input({
      classId: "class:lowca",
      pathId: "classPath:lowca:wybraniec_dzikich_ostepow",
      level: 16,
      pathOptionIds: [
        "pathOption:lowca:wybraniec_dzikich_ostepow:16:walacy_sie_niebosklon",
      ],
    });
    const given = derive(character);
    expect(given.abilities[stars]?.grantedBy).toContain(
      "pathLevel:lowca:wybraniec_dzikich_ostepow:16",
    );
    const owned = derive({ ...character, boughtAbilityIds: [stars] });
    expect(owned.points.generalPu.total - given.points.generalPu.total).toBe(2);
    expect(owned.abilities[stars]?.bought).toBe(true);
  });

  it("uses the alchemy recipe pool for Musimy gotować", () => {
    const option = "pathOption:lotr:szef_kuchni:19:musimy_gotowac";
    const result = derive(
      input({
        classId: "class:lotr",
        pathId: "classPath:lotr:szef_kuchni",
        level: 19,
        pathOptionIds: [option],
      }),
    );
    expect(result.points.alchemyRecipePu.parts).toContainEqual({
      sourceId: "pathLevel:lotr:szef_kuchni:19",
      amount: 3,
    });
    expect(result.abilityPointPools).toEqual([]);
  });
});

describe("handbook ancestry rules", () => {
  it.each(["race:gnomy", "race:gobliny"] as const)(
    "derives the Technology pool for %s",
    (raceId) => {
      const result = derive(input({ classId: "class:lowca", raceId }));
      expect(result.abilityPointPools).toEqual([
        expect.objectContaining({
          amount: 3,
          schoolIds: ["abilitySchool:ksiega_technologii"],
        }),
      ]);
      expect(
        result.abilities["ability:ksiega_technologii:majster"],
      ).toBeDefined();
    },
  );

  it("applies Sztuczki's larger starting allowance to a Mag", () => {
    const character = input({
      raceId: "race:nocne_elfy",
      originId: "origin:nocne_elfy:wysoko_urodzeni",
    });
    const restrictedPu = (result: ReturnType<typeof derive>) =>
      result.abilityPointPools
        .filter(({ schoolIds }) => schoolIds?.includes(universalMagic))
        .reduce((total, { amount }) => total + amount, 0);
    expect(restrictedPu(derive({ ...character, classId: "class:druid" }))).toBe(
      2,
    );
    const mage = { ...character, classId: "class:mag" as const };
    expect(restrictedPu(derive(mage))).toBe(3);
    expect(derive({ ...mage, level: 4 }).points.generalPu.total).toBe(0);
    expect(derive({ ...mage, level: 5 }).points.generalPu.total).toBe(1);
  });

  it("limits Dar Ursola to circle I of the picked book", () => {
    const sourceId = "ability:furbolgi:dar_ursola";
    const character = input({
      raceId: "race:furbolgi",
      classId: "class:szaman",
    });
    expect(
      derive(character).abilityPointPools.filter(
        (pool) => pool.sourceId === sourceId,
      ),
    ).toEqual([]);
    const result = derive({
      ...character,
      grantChoices: { [choiceKey(sourceId, "ksiega")]: "ziemia" },
    });
    expect(
      result.abilityPointPools.filter((pool) => pool.sourceId === sourceId),
    ).toEqual([
      {
        sourceId,
        amount: 2,
        schoolIds: ["abilitySchool:ziemia"],
        maxCircle: 1,
      },
    ]);
  });

  it("opens the Myrmidon secondary characteristic pick only for Naga Anomalia", () => {
    const source = "ability:nagi_myrmidon:sila_nazjatar";
    const specialization = choiceKey(source, "specjalizacja");
    const characteristic = choiceKey(source, "cecha_anomalii");
    const character = input({
      raceId: "race:nagi",
      originId: "origin:nagi:myrmidon",
      level: 10,
    });
    expect(derive({ ...character, level: 9 }).pendingChoices).not.toContain(
      specialization,
    );
    expect(derive(character).pendingChoices).toContain(specialization);
    const scout = derive({
      ...character,
      grantChoices: { [specialization]: "zwiadowca" },
    });
    expect(scout.pendingChoices).not.toContain(characteristic);
    expect(scout.points.freeBasicPu.parts).toContainEqual({
      sourceId: source,
      amount: 2,
    });
    const anomaly = {
      ...character,
      grantChoices: { [specialization]: "naga_anomalia" },
    };
    expect(derive(anomaly).pendingChoices).toContain(characteristic);
    const picked = derive({
      ...anomaly,
      grantChoices: { ...anomaly.grantChoices, [characteristic]: "INT" },
    });
    expect(picked.characteristics.INT.grants.parts).toContainEqual({
      sourceId: source,
      amount: 2,
    });
  });

  it("opens Mantid metamorphosis choices at levels 8, 16, and 24", () => {
    const source = "ability:aqir_mantydzi:metamorfoza";
    const character = input({
      raceId: "race:aqir",
      originId: "origin:aqir:mantydzi",
    });
    for (const level of [8, 16, 24]) {
      const key = choiceKey(source, `metamorfoza_${level}`);
      expect(
        derive({ ...character, level: level - 1 }).pendingChoices,
      ).not.toContain(key);
      expect(derive({ ...character, level }).pendingChoices).toContain(key);
    }
  });
});

it("Mojo Myśliwych adds three basic skill PU", () => {
  const base = input({
    level: 13,
    classId: "class:kaplan",
    pathId: "classPath:kaplan:lowca_cieni",
  });
  const picked = derive({
    ...base,
    pathOptionIds: ["pathOption:kaplan:lowca_cieni:13:mojo_mysliwych"],
  });
  expect(picked.points.freeBasicPu.total).toBe(
    derive(base).points.freeBasicPu.total + 3,
  );
});
