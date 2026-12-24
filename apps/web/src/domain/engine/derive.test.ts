import { FIELD_EXPERIENCE_ID } from "@/domain/alchemy/handbookAlchemy";
import { inputsFromV1Character } from "@/domain/save/v1/engineInputs";
import { parseV1Character } from "@/domain/save/v1/persistence";
import { describe, expect, it } from "vitest";
import dalinar from "../character/__fixtures__/v1-saves/dalinar.json";
import { LEGACY_SKILL_GRANT_SOURCE, derive } from "./derive";
import { type GrantedEntry, walkGrants } from "./handbookGrants";
import type { EngineInputs } from "./inputs";

const dalinarInputs = (): EngineInputs => {
  const character = parseV1Character(dalinar);
  if (!character) throw new Error("fixture failed to load");
  return inputsFromV1Character(character).inputs;
};

// Truciciel L21 "Niesamowity Konsument": Częsty Konsument, or 2 PU when already owned.
const KONSUMENT = "pathOption:lotr:truciciel:21:niesamowity_konsument";
const CZESTY = "talent:lotr:5:czesty_konsument";

const konsument = (sourceId: string, order: number): GrantedEntry => ({
  sourceId,
  entryId: KONSUMENT,
  order,
});

const outcomes = (entries: GrantedEntry[], bought: string[] = []) =>
  walkGrants(entries, {}, 20, new Set(bought))
    .grants.filter((reached) => reached.entryId === KONSUMENT)
    .map((reached) =>
      reached.grant.kind === "ability"
        ? "ability"
        : reached.grant.kind === "points"
          ? "pu"
          : reached.grant.kind,
    );

describe("derive (#35)", () => {
  // Two v1 ids of one handbook entry are merged by the save migration (v2→v3).
  it("keys a bought ability by its handbook id", () => {
    const inputs = dalinarInputs();
    inputs.boughtAbilityIds = ["ability:nagi_syrena:wezowe_cialo"];
    expect(
      derive(inputs).abilities["ability:nagi_syrena:wezowe_cialo"],
    ).toMatchObject({
      handbookId: "ability:nagi_syrena:wezowe_cialo",
      grantedBy: [],
      bought: true,
      legacy: false,
      modifications: [],
    });
  });

  it("gives +1 maximum Kondycja for Expert and +3 PER for Adept once 20 PP are spent on Herbalizm", () => {
    const inputs = dalinarInputs();
    const baseline = derive(inputs);
    const expert = "ability:ksiega_tajemnic_alchemicznych:zielarz_ekspert";
    const adept = "ability:ksiega_tajemnic_alchemicznych:zielarz_adept";
    const result = derive({
      ...inputs,
      boughtAbilityIds: [
        ...(inputs.boughtAbilityIds ?? []),
        FIELD_EXPERIENCE_ID,
      ],
      herbalismSpent: 20,
    });
    expect(result.resources.stamina.max).toBe(
      baseline.resources.stamina.max + 1,
    );
    expect(result.resources.stamina.bonus.parts).toContainEqual({
      sourceId: expert,
      amount: 1,
    });
    expect(result.characteristics.STA).toEqual(baseline.characteristics.STA);
    expect(result.characteristics.PER.total).toBe(
      baseline.characteristics.PER.total + 3,
    );
    expect(result.characteristics.PER.grants.parts).toContainEqual({
      sourceId: adept,
      amount: 3,
    });
  });

  it("reports unknown starter picks", () => {
    const inputs = dalinarInputs();
    inputs.grantChoices = {
      "class:wojownik/advanced_skill": "removed",
      "class:wojownik/starter_ability": "removed",
    };
    expect(derive(inputs).unresolvedChoices).toEqual(
      expect.arrayContaining([
        "handbook:class:wojownik/starter_ability:removed",
        "handbook:class:wojownik/advanced_skill:removed",
      ]),
    );
  });
});

describe("skill grants from the handbook (#35 grants rebuilt from choices)", () => {
  const fresh = (overrides: Partial<EngineInputs>): EngineInputs => ({
    ...dalinarInputs(),
    pathOptionIds: [],
    talentIds: [],
    boughtAbilityIds: [],
    customAbilityIds: [],
    boughtSkillLevels: {},
    ...overrides,
  });

  it("gives the class grants under the class source", () => {
    const { skills } = derive(fresh({}));
    expect(skills["skill:atletyka"].grantedBy).toEqual([
      { sourceId: "class:wojownik", amount: 2 },
    ]);
    expect(skills["skill:mistrzostwo_broni_bialej"].grantedRank).toBe(2);
  });

  it("gives a class choice's grants only once it is picked", () => {
    const unpicked = derive(fresh({ classId: "class:lowca" }));
    expect(unpicked.pendingChoices).toContain("class:lowca/advanced_skill");
    expect(
      unpicked.skills["skill:mistrzostwo_broni_strzeleckiej"].grantedRank,
    ).toBe(0);
    const picked = derive(
      fresh({
        classId: "class:lowca",
        grantChoices: {
          "class:lowca/advanced_skill": "mistrzostwo_broni_strzeleckiej",
        },
      }),
    );
    expect(picked.pendingChoices).not.toContain("class:lowca/advanced_skill");
    expect(
      picked.skills["skill:mistrzostwo_broni_strzeleckiej"].grantedBy,
    ).toEqual([{ sourceId: "class:lowca", amount: 2 }]);
  });

  it("gives the skill grants of owned abilities under the ability's id", () => {
    const murlok = derive(
      fresh({ raceId: "race:murloki", originId: undefined }),
    );
    expect(murlok.skills["skill:plywanie"].grantedBy).toEqual([
      { sourceId: "ability:murloki:jak_ryba_w_wodzie", amount: 3 },
    ]);
    const KRAINA_BOGOW =
      "ability:plemiona_trolli_trolle_zandalari:kraina_bogow";
    const zandalari = derive(
      fresh({ raceId: "race:trolle_zandalari", originId: undefined }),
    );
    expect(zandalari.skills["skill:mistycyzm"].grantedBy).toEqual([
      { sourceId: KRAINA_BOGOW, amount: 1 },
    ]);
    expect(zandalari.pendingChoices).toEqual([`${KRAINA_BOGOW}/loa`]);
    const gonk = derive(
      fresh({
        raceId: "race:trolle_zandalari",
        originId: undefined,
        grantChoices: { [`${KRAINA_BOGOW}/loa`]: "gonk" },
      }),
    );
    expect(gonk.skills["skill:sztuka_przetrwania"].grantedBy).toEqual([
      { sourceId: KRAINA_BOGOW, amount: 1 },
    ]);
  });

  it("reaches race and origin abilities by handbook parentage, not v1 race books", () => {
    // The v1 Grummle book lacks "Obładowani Handlarze".
    const grummle = derive(
      fresh({ raceId: "race:grummle", originId: undefined }),
    );
    const HANDLARZE = "ability:grummle:obladowani_handlarze";
    expect(grummle.skills["skill:targowanie"].grantedBy).toEqual([
      { sourceId: HANDLARZE, amount: 1 },
    ]);
    expect(grummle.skills["skill:atletyka"].grantedBy).toContainEqual({
      sourceId: HANDLARZE,
      amount: 1,
    });
    // The handbook race now gives the ability itself (unlocks area).
    expect(grummle.abilities[HANDLARZE]).toMatchObject({
      grantedBy: ["race:grummle"],
      legacy: false,
    });
    // v1 keeps "Postrach Wód" in a placeholder origin the Naga race never reaches.
    const naga = derive(fresh({ raceId: "race:nagi", originId: undefined }));
    expect(naga.skills["skill:plywanie"].grantedBy).toEqual([
      { sourceId: "ability:nagi:postrach_wod", amount: 4 },
    ]);
    // The v1 Furbolg book holds Hozeni's "Gibka Małpa"; the handbook race does not
    // give it, so it is neither owned nor a source, while "Lud Lasów" is.
    const furbolg = derive(
      fresh({ raceId: "race:furbolgi", originId: undefined }),
    );
    expect(furbolg.abilities["ability:hozeni:gibka_malpa"]).toBeUndefined();
    expect(furbolg.skills["skill:unik"].grantedBy).not.toContainEqual(
      expect.objectContaining({ sourceId: "ability:hozeni:gibka_malpa" }),
    );
    expect(furbolg.skills["skill:sztuka_przetrwania"].grantedBy).toContainEqual(
      {
        sourceId: "ability:furbolgi:lud_lasow",
        amount: 1,
      },
    );
  });

  it("gives Vulpera their racial grants without an origin (regression)", () => {
    // Source p. 49: one "BONUSY RASOWE" block for the race; v1 Vulpera have
    // no origin, so grants filed under the Vol'dunai origin never arrived.
    const vulpera = derive(
      fresh({ raceId: "race:vulpera", originId: undefined }),
    );
    expect(vulpera.skills["skill:targowanie"].grantedBy).toEqual([
      { sourceId: "race:vulpera", amount: 1 },
    ]);
    expect(vulpera.skills["skill:sztuka_przetrwania"].grantedBy).toEqual([
      {
        sourceId: "ability:vulpera_voldunai:mistrzowie_przetrwania",
        amount: 3,
      },
    ]);
    expect(vulpera.unresolvedChoices).toEqual([]);
  });

  it("gives Magia w Żyłach a standing level above the class grant", () => {
    const elf = (classId: EngineInputs["classId"], bought: number[]) =>
      derive(
        fresh({
          raceId: "race:wysokie_elfy",
          originId: undefined,
          classId,
          boughtSkillLevels: { "skill:sztuka_magiczna": bought },
        }),
      ).skills["skill:sztuka_magiczna"];
    // Mag: SM (2) from the class, the race adds the third level.
    expect(elf("class:mag", [])).toMatchObject({
      grantedRank: 2,
      freeLevels: [3],
      rank: 3,
    });
    // Without a class grant the extra level sits on top of a bought level
    // (owner ruling, FORMAT.md › Grants).
    expect(elf("class:wojownik", [1])).toMatchObject({
      grantedRank: 0,
      boughtLevels: [1],
      freeLevels: [2],
      rank: 2,
      puSpent: 2,
    });
  });

  it("takes skill chance bonuses from the handbook, choices included", () => {
    const zandalari = (loa: string) =>
      derive(
        fresh({
          raceId: "race:trolle_zandalari",
          originId: undefined,
          grantChoices: {
            "ability:plemiona_trolli_trolle_zandalari:kraina_bogow/loa": loa,
          },
        }),
      ).skills;
    const paku = zandalari("paku");
    for (const key of ["skill:unik", "skill:parada"] as const) {
      expect(paku[key]?.chanceBonus.parts).toEqual([
        {
          sourceId: "ability:plemiona_trolli_trolle_zandalari:kraina_bogow",
          amount: 5,
        },
      ]);
    }
    expect(zandalari("gonk")["skill:unik"]?.chanceBonus.total).toBe(0);
  });

  it("adds an explicit custom skill grant (kept v1 grant) as a grant", () => {
    const skills = (custom: Record<string, number>, bought = {}) =>
      derive(fresh({ customSkillRanks: custom, boughtSkillLevels: bought }))
        .skills;
    // Wojownik: nothing for Pływanie.
    const kept = skills({ "skill:plywanie": 2 });
    expect(kept["skill:plywanie"]).toMatchObject({
      grantedRank: 2,
      grantedBy: [{ sourceId: LEGACY_SKILL_GRANT_SOURCE, amount: 2 }],
      rank: 2,
      puSpent: 0,
    });
    // Levels bought above the ledger grant stay bought on top of it.
    expect(
      skills({ "skill:plywanie": 2 }, { "skill:plywanie": [3] })[
        "skill:plywanie"
      ],
    ).toMatchObject({
      rank: 3,
      boughtLevels: [3],
      refunds: [],
    });
  });
});

describe("ability or PU when already owned", () => {
  it("gives the ability when not owned", () => {
    expect(outcomes([konsument("level21", 21)])).toEqual(["ability"]);
  });

  it("gives PU when the talent was picked earlier", () => {
    expect(
      outcomes([
        { sourceId: "tier5", entryId: CZESTY, order: 5 },
        konsument("level21", 21),
      ]),
    ).toEqual(["pu"]);
  });

  it("ignores the talent picked later", () => {
    expect(
      outcomes([
        konsument("level21", 21),
        { sourceId: "tier25", entryId: CZESTY, order: 25 },
      ]),
    ).toEqual(["ability"]);
  });

  it("counts a bought ability as owned", () => {
    expect(outcomes([konsument("level21", 21)], [CZESTY])).toEqual(["pu"]);
  });
});
