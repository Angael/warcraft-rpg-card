import { describe, expect, it } from "vitest";
import dalinar from "../character/__fixtures__/v1-saves/dalinar.json";
import { parseStoredCharacter } from "../character/persistence";
import {
  type GrantSource,
  type PendingConditional,
  derive,
  resolveConditionals,
} from "./derive";
import { type EngineInputs, inputsFromV1Character } from "./inputs";

const dalinarInputs = (): EngineInputs => {
  const character = parseStoredCharacter(dalinar);
  if (!character) throw new Error("fixture failed to load");
  return inputsFromV1Character(character).inputs;
};

const ABILITY = "school:test:ability";

const grant = (key: string, order: number): GrantSource => ({
  sourceId: key,
  key,
  order,
  effects: { abilities: [{ abilityId: ABILITY }] },
});

const conditional = (key: string, order: number): PendingConditional => ({
  sourceId: key,
  key,
  order,
  abilityId: ABILITY,
  generalPu: 2,
});

const outcome = (source: GrantSource) =>
  source.effects.abilities ? "ability" : "pu";

describe("derive (#35)", () => {
  it("merges v1 ids that name the same handbook ability", () => {
    const inputs = dalinarInputs();
    inputs.boughtAbilityIds = [
      "origin:nagi:origin_1:wezowe_cialo",
      "origin:nagi:syrena:wezowe_cialo",
    ];
    expect(
      derive(inputs).abilities["ability:nagi_syrena:wezowe_cialo"],
    ).toEqual({
      handbookId: "ability:nagi_syrena:wezowe_cialo",
      v1Ids: [
        "origin:nagi:origin_1:wezowe_cialo",
        "origin:nagi:syrena:wezowe_cialo",
      ],
      grantedBy: [],
      bought: true,
    });
  });

  it("reports an unknown alchemy quest and starter picks", () => {
    const inputs = dalinarInputs();
    inputs.completedAlchemyQuestIds = ["quest:removed"];
    inputs.creation.chosenAbilityId = "school:removed:ability";
    inputs.grantChoices = { "class:wojownik/advanced_skill": "removed" };
    expect(derive(inputs).unresolvedChoices).toEqual(
      expect.arrayContaining([
        "alchemyQuest:quest:removed",
        "class:wojownik:chosenAbility:school:removed:ability",
        "handbook:class:wojownik/advanced_skill:removed",
      ]),
    );
  });
});

describe("skill grants from the handbook (#35 grants rebuilt from choices)", () => {
  const fresh = (overrides: Partial<EngineInputs>): EngineInputs => ({
    ...dalinarInputs(),
    pathDecisions: [],
    talentDecisions: [],
    boughtAbilityIds: [],
    boughtSkillLevels: {},
    v1LedgerGrants: undefined,
    ...overrides,
  });

  it("gives the class grants under the class source", () => {
    const { skills } = derive(fresh({}));
    expect(skills.atletyka.grantedBy).toEqual([
      { sourceId: "class:wojownik", amount: 2 },
    ]);
    expect(skills.mbb.grantedRank).toBe(2);
  });

  it("gives a class choice's grants only once it is picked", () => {
    const unpicked = derive(fresh({ classId: "lowca" }));
    expect(unpicked.pendingChoices).toContain("class:lowca/advanced_skill");
    expect(unpicked.skills.mbs.grantedRank).toBe(0);
    const picked = derive(
      fresh({
        classId: "lowca",
        grantChoices: {
          "class:lowca/advanced_skill": "mistrzostwo_broni_strzeleckiej",
        },
      }),
    );
    expect(picked.pendingChoices).not.toContain("class:lowca/advanced_skill");
    expect(picked.skills.mbs.grantedBy).toEqual([
      { sourceId: "class:lowca", amount: 2 },
    ]);
  });

  it("gives the skill grants of owned abilities under the ability's id", () => {
    const murlok = derive(fresh({ raceId: "murloki", originId: undefined }));
    expect(murlok.skills.plywanie.grantedBy).toEqual([
      { sourceId: "ability:murloki:jak_ryba_w_wodzie", amount: 3 },
    ]);
    const KRAINA_BOGOW =
      "ability:plemiona_trolli_trolle_zandalari:kraina_bogow";
    const zandalari = derive(
      fresh({ raceId: "trolle_zandalari", originId: undefined }),
    );
    expect(zandalari.skills.mistycyzm.grantedBy).toEqual([
      { sourceId: KRAINA_BOGOW, amount: 1 },
    ]);
    expect(zandalari.pendingChoices).toEqual([`${KRAINA_BOGOW}/loa`]);
    const gonk = derive(
      fresh({
        raceId: "trolle_zandalari",
        originId: undefined,
        grantChoices: { [`${KRAINA_BOGOW}/loa`]: "gonk" },
      }),
    );
    expect(gonk.skills["sztuka-przetrwania"].grantedBy).toEqual([
      { sourceId: KRAINA_BOGOW, amount: 1 },
    ]);
  });

  it("reaches race and origin abilities by handbook parentage, not v1 race books", () => {
    // The v1 Grummle book lacks "Obładowani Handlarze".
    const grummle = derive(fresh({ raceId: "grummle", originId: undefined }));
    const HANDLARZE = "ability:grummle:obladowani_handlarze";
    expect(grummle.skills.targowanie.grantedBy).toEqual([
      { sourceId: HANDLARZE, amount: 1 },
    ]);
    expect(grummle.skills.atletyka.grantedBy).toContainEqual({
      sourceId: HANDLARZE,
      amount: 1,
    });
    expect(grummle.abilities[HANDLARZE]).toBeUndefined();
    // v1 keeps "Postrach Wód" in a placeholder origin the Naga race never reaches.
    const naga = derive(fresh({ raceId: "nagi", originId: undefined }));
    expect(naga.skills.plywanie.grantedBy).toEqual([
      { sourceId: "ability:nagi:postrach_wod", amount: 4 },
    ]);
    // The v1 Furbolg book holds Hozeni's "Gibka Małpa"; it gives nothing here,
    // while the Furbolg's own "Lud Lasów" does.
    const furbolg = derive(fresh({ raceId: "furbolgi", originId: undefined }));
    expect(furbolg.abilities["ability:hozeni:gibka_malpa"]).toBeDefined();
    expect(furbolg.skills.unik.grantedBy).not.toContainEqual(
      expect.objectContaining({ sourceId: "ability:hozeni:gibka_malpa" }),
    );
    expect(furbolg.skills["sztuka-przetrwania"].grantedBy).toContainEqual({
      sourceId: "ability:furbolgi:lud_lasow",
      amount: 1,
    });
  });

  it("gives Vulpera their racial grants without an origin (regression)", () => {
    // Source p. 49: one "BONUSY RASOWE" block for the race; v1 Vulpera have
    // no origin, so grants filed under the Vol'dunai origin never arrived.
    const vulpera = derive(fresh({ raceId: "vulpera", originId: undefined }));
    expect(vulpera.skills.targowanie.grantedBy).toEqual([
      { sourceId: "race:vulpera", amount: 1 },
    ]);
    expect(vulpera.skills["sztuka-przetrwania"].grantedBy).toEqual([
      {
        sourceId: "ability:vulpera_voldunai:mistrzowie_przetrwania",
        amount: 3,
      },
    ]);
    expect(vulpera.unresolvedChoices).toEqual([]);
  });

  it("keeps the v1 ledger grants on the sheet path (stop-gap)", () => {
    const inputs = dalinarInputs();
    const ledger = derive(inputs).skills.atletyka.grantedBy;
    expect(ledger.map((part) => part.sourceId)).toEqual(
      Object.keys(inputs.v1LedgerGrants?.skillRankGrantsByKey.atletyka ?? {}),
    );
  });
});

describe("ability or PU when already owned", () => {
  it("gives the ability once and PU once for two conditionals", () => {
    const resolved = resolveConditionals(
      [],
      [conditional("a", 5), conditional("b", 10)],
      new Set(),
    );
    expect(resolved.map(outcome)).toEqual(["ability", "pu"]);
  });

  it("counts a sibling option at the same level as owned", () => {
    const resolved = resolveConditionals(
      [grant("level5:other", 5)],
      [conditional("level5:this", 5)],
      new Set(),
    );
    expect(resolved.map(outcome)).toEqual(["pu"]);
  });

  it("ignores grants gained later and the option's own grants", () => {
    const resolved = resolveConditionals(
      [grant("level10", 10), grant("level5", 5)],
      [conditional("level5", 5)],
      new Set(),
    );
    expect(resolved.map(outcome)).toEqual(["ability"]);
  });

  it("counts a bought ability as owned", () => {
    const resolved = resolveConditionals(
      [],
      [conditional("a", 5)],
      new Set([ABILITY]),
    );
    expect(resolved.map(outcome)).toEqual(["pu"]);
  });
});
