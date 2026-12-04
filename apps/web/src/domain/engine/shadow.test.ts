import {
  getOriginStartingData,
  getRaceStartingData,
} from "@/data/starting/raceStartingData";
import {
  applyPathDecisionSelection,
  buildPathDecisionId,
  getClassPathDefinition,
  getPathDecisionForLevel,
} from "@/lib/classPathDecisions";
import {
  getClassStarterAbilities,
  getClassStartingData,
} from "@/lib/classStartingData";
import { getRaceAbilityBook } from "@/lib/raceAbilityBook";
import {
  applyTalentDecisionSelection,
  getTalentDecisionForTier,
} from "@/lib/talentDecisions";
import { type Character, createDefaultCharacter } from "@/types/character";
import type { PendingPathDecision } from "@/types/classProgression";
import {
  CLASS_ID,
  CLASS_PATH_ID,
  type ClassId,
  type ClassPathId,
  ORIGIN_ID,
  type OriginId,
  RACE_ID,
  type RaceId,
} from "@/types/enums";
import type { TalentTier } from "@/types/talentProgression";
import { describe, expect, it, vi } from "vitest";
import dalinar from "../character/__fixtures__/v1-saves/dalinar.json";
import sali from "../character/__fixtures__/v1-saves/sali.json";
import zhaara from "../character/__fixtures__/v1-saves/zhaara.json";
import {
  createCharacterFromWizardInput,
  createInitialBaseCharacteristics,
} from "../character/creation";
import {
  normalizeAndReconcileCharacter,
  parseStoredCharacter,
} from "../character/persistence";
import { inputsFromV1Character } from "./inputs";
import { type ShadowMismatch, compareWithLegacy, safeChoiceId } from "./shadow";
import {
  MAX_SHADOW_EVENTS_PER_SESSION,
  createShadowReporter,
} from "./shadowReporter";

const load = (save: unknown): Character => {
  const character = parseStoredCharacter(save);
  if (!character) throw new Error("fixture failed to load");
  return character;
};

/**
 * Known differences between derive() and the real saves. Each is a value the
 * old code stores that is not derivable from the player's choices.
 */
const KNOWN_FIXTURE_MISMATCHES: Record<string, ShadowMismatch[]> = {
  dalinar: [],
  // Sali's hand-edited max energy is now read as a modifier (#35 decision 1).
  sali: [],
  zhaara: [],
};

const create = ({
  raceId,
  originId,
  classId,
  pathId,
  chosenStat = "",
  chosenAbilityId = "",
  advancedChoiceIdx = 0,
}: {
  raceId: RaceId;
  originId: OriginId | "";
  classId: ClassId;
  pathId: ClassPathId;
  chosenStat?: string;
  chosenAbilityId?: string;
  advancedChoiceIdx?: number;
}) => {
  const raceBook = getRaceAbilityBook(raceId);
  return normalizeAndReconcileCharacter(
    createCharacterFromWizardInput({
      characterName: "Test",
      selectedRace: raceId,
      originId,
      selectedClass: classId,
      selectedPath: pathId,
      selectedPathDefinitionPathId: pathId,
      baseCharacteristics: createInitialBaseCharacteristics(true),
      chosenStat,
      chosenAbilityId,
      advancedChoiceIdx,
      raceData: getRaceStartingData(raceId),
      raceAbilityBook: raceBook,
      originData: originId ? getOriginStartingData(raceId, originId) : null,
      originAbilities:
        raceBook?.origins.find((origin) => origin.originId === originId)
          ?.abilities ?? [],
      classStartingData: getClassStartingData(classId),
      classStarterAbilities: getClassStarterAbilities(classId),
      level1PathDecision: getPathDecisionForLevel(classId, pathId, 1),
      starterKit: null,
    }),
  );
};

const pathDecision = (
  character: Character,
  level: number,
): PendingPathDecision => {
  const definition = getClassPathDefinition(
    character.classId,
    character.pathId,
  );
  const decision = getPathDecisionForLevel(
    character.classId,
    character.pathId,
    level,
  );
  if (!definition || !decision) throw new Error(`no decision at ${level}`);
  return {
    decisionId: buildPathDecisionId(definition.pathId, level),
    pathId: definition.pathId,
    classId: character.classId,
    level,
    chooseCount: decision.chooseCount,
    options: decision.options,
  };
};

const pickPath = (
  character: Character,
  level: number,
  optionIds: string[],
  parameters: Record<string, Record<string, string>> = {},
) =>
  normalizeAndReconcileCharacter(
    applyPathDecisionSelection(
      { ...character, experience: { ...character.experience, level } },
      pathDecision(character, level),
      optionIds,
      parameters,
    ),
  );

const pickTalent = (character: Character, tier: TalentTier, optionId: string) =>
  normalizeAndReconcileCharacter(
    applyTalentDecisionSelection(
      {
        ...character,
        experience: {
          ...character.experience,
          level: Math.max(character.experience.level, tier),
        },
      },
      {
        decisionId: `${character.classId}::talent::${tier}`,
        classId: character.classId,
        tier,
        chooseCount: 1,
        options:
          getTalentDecisionForTier(character.classId, tier)?.options ?? [],
      },
      optionId,
    ),
  );

describe("engine shadow mode (#35)", () => {
  for (const [name, save] of Object.entries({ dalinar, sali, zhaara })) {
    it(`derives ${name} like the old code, apart from known hand edits`, () => {
      expect(compareWithLegacy(load(save)).mismatches).toEqual(
        KNOWN_FIXTURE_MISMATCHES[name],
      );
    });
  }

  it("keeps a per-source breakdown", () => {
    const { derived } = compareWithLegacy(load(dalinar));
    expect(derived.characteristics.STR.grants).toEqual({
      total: 6,
      parts: [
        { sourceId: "class:wojownik", amount: 2 },
        { sourceId: "wojownik_wojownik_gladiator_1", amount: 4 },
      ],
    });
    expect(derived.skills.parada.grantedBy).toEqual([
      { sourceId: "class:wojownik", amount: 1 },
      { sourceId: "wojownik_wojownik_gladiator_1", amount: 2 },
    ]);
    expect(derived.abilities["talent:wojownik:5:krzykacz"]).toMatchObject({
      v1Ids: ["class:talent:wojownik:krzykacz"],
      grantedBy: ["wojownik::talent::5"],
    });
  });

  it.each([
    {
      raceId: RACE_ID.ludzie,
      originId: ORIGIN_ID.ludzie__krolestwo_stormwind,
      classId: CLASS_ID.wojownik,
      pathId: CLASS_PATH_ID.wojownik_gladiator,
      chosenStat: "STA",
    },
    {
      raceId: RACE_ID.draenei,
      originId: ORIGIN_ID.draenei__draenei_z_exodaru,
      classId: CLASS_ID.lotr,
      pathId: CLASS_PATH_ID.lotr_truciciel,
      advancedChoiceIdx: 1,
    },
    {
      raceId: RACE_ID.sethrakowie,
      originId: "" as const,
      classId: CLASS_ID.druid,
      pathId: CLASS_PATH_ID.druid_druid_kla,
    },
    {
      raceId: RACE_ID.ludzie,
      originId: ORIGIN_ID.ludzie__krolestwo_kul_tiras,
      classId: CLASS_ID.paladyn,
      pathId: CLASS_PATH_ID.paladyn_rycerz_srebrnej_dloni,
      chosenStat: "CHA",
      chosenAbilityId: "school:pomsta:cios_krzyzowca",
    },
  ])("matches a fresh $classId from the creation wizard", (input) => {
    expect(compareWithLegacy(create(input)).mismatches).toEqual([]);
  });

  it("matches path and talent picks, including a parameterised stat", () => {
    let character = create({
      raceId: RACE_ID.ludzie,
      originId: ORIGIN_ID.ludzie__krolestwo_stormwind,
      classId: CLASS_ID.wojownik,
      pathId: CLASS_PATH_ID.wojownik_gladiator,
      chosenStat: "STA",
    });
    character = pickPath(character, 1, ["zawodowiec"]);
    character = pickTalent(character, 5, "krzykacz");
    const level11 = pathDecision(character, 11);
    const parameterised = level11.options.find(
      (option) => option.parameters?.length,
    );
    if (!parameterised?.parameters) throw new Error("no parameter option");
    character = pickPath(character, 11, [parameterised.optionId], {
      [parameterised.optionId]: {
        [parameterised.parameters[0].parameterId]: "AGY",
      },
    });
    expect(compareWithLegacy(character).mismatches).toEqual([]);
  });

  it("translates the v1 advanced skill package into the handbook class choice", () => {
    const character = create({
      raceId: RACE_ID.draenei,
      originId: ORIGIN_ID.draenei__draenei_z_exodaru,
      classId: CLASS_ID.lowca,
      pathId: CLASS_PATH_ID.lowca_wladca_bestii,
      chosenAbilityId: "school:strzelectwo:duchowy_strzal",
      advancedChoiceIdx: 1,
    });
    expect(inputsFromV1Character(character).inputs.grantChoices).toEqual({
      "class:lowca/advanced_skill": "mistrzostwo_broni_strzeleckiej",
    });
    const result = compareWithLegacy(character);
    expect(result.mismatches).toEqual([]);
    expect(result.derived.skills.mbs.grantedRank).toBe(2);
  });

  it("matches a talent that raises ranks by one level", () => {
    const character = pickTalent(
      create({
        raceId: RACE_ID.draenei,
        originId: ORIGIN_ID.draenei__draenei_z_exodaru,
        classId: CLASS_ID.lotr,
        pathId: CLASS_PATH_ID.lotr_truciciel,
      }),
      5,
      "treningi_sprawnosciowe",
    );
    const result = compareWithLegacy(character);
    expect(result.mismatches).toEqual([]);
    expect(result.derived.skills.atletyka.freeLevels).toEqual([1]);
  });

  it("reports where the handbook grants differ from v1 rule data", () => {
    const character = create({
      raceId: RACE_ID.murloki,
      originId: "",
      classId: CLASS_ID.druid,
      pathId: CLASS_PATH_ID.druid_druid_kla,
    });
    expect(compareWithLegacy(character).mismatches).toEqual(
      expect.arrayContaining([
        { area: "skill_granted_rank", id: "plywanie", old: "0", new: "3" },
        { area: "skill_rank", id: "plywanie", old: "0", new: "3" },
      ]),
    );
  });

  it("reports choices with no pick, and why v1 has none", () => {
    const zandalari = create({
      raceId: RACE_ID.trolle_zandalari,
      originId: "",
      classId: CLASS_ID.druid,
      pathId: CLASS_PATH_ID.druid_druid_kla,
    });
    expect(compareWithLegacy(zandalari).mismatches).toContainEqual({
      area: "pending_choice",
      id: "ability:plemiona_trolli_trolle_zandalari:kraina_bogow/loa",
      old: "not recorded by v1",
      new: "pending",
    });
    const lowca = structuredClone(
      create({
        raceId: RACE_ID.draenei,
        originId: ORIGIN_ID.draenei__draenei_z_exodaru,
        classId: CLASS_ID.lowca,
        pathId: CLASS_PATH_ID.lowca_wladca_bestii,
        chosenAbilityId: "school:strzelectwo:duchowy_strzal",
      }),
    );
    lowca.classCreationChoices.advancedSkillPackage = "";
    expect(compareWithLegacy(lowca).mismatches).toContainEqual({
      area: "pending_choice",
      id: "class:lowca/advanced_skill",
      old: "empty in v1 save",
      new: "pending",
    });
    // An unreadable package is one problem: reported once, without its text.
    lowca.classCreationChoices.advancedSkillPackage = "Moje notatki, Jan K.";
    const unreadable = compareWithLegacy(lowca);
    expect(
      unreadable.mismatches.filter((mismatch) =>
        ["unresolved_choice", "pending_choice"].includes(mismatch.area),
      ),
    ).toEqual([
      {
        area: "unresolved_choice",
        id: "advancedSkillPackage:<unrecognised>",
        old: "",
        new: "missing rule data",
      },
    ]);
    expect(JSON.stringify(unreadable.mismatches)).not.toContain("Jan K.");
    expect(unreadable.unreadable).toEqual([
      { field: "advancedSkillPackage", value: "Moje notatki, Jan K." },
    ]);
  });

  it("matches v1 Vulpera's racial grants and reports only the ability-borne one", () => {
    const vulpera = create({
      raceId: RACE_ID.vulpera,
      originId: "",
      classId: CLASS_ID.druid,
      pathId: CLASS_PATH_ID.druid_druid_kla,
    });
    const result = compareWithLegacy(vulpera);
    expect(
      result.mismatches.filter((mismatch) =>
        mismatch.area.startsWith("skill_granted"),
      ),
    ).toEqual([
      {
        area: "skill_granted_rank",
        id: "sztuka-przetrwania",
        old: "1",
        new: "3",
      },
    ]);
    expect(result.derived.skills.targowanie.grantedRank).toBe(1);
  });

  it("resolves 'ability or PU when already owned' both ways", () => {
    const base = pickPath(
      create({
        raceId: RACE_ID.draenei,
        originId: ORIGIN_ID.draenei__draenei_z_exodaru,
        classId: CLASS_ID.lotr,
        pathId: CLASS_PATH_ID.lotr_truciciel,
      }),
      1,
      ["truciciel-podstawy"],
    );
    const konsument = ["truciciel-niesamowity-konsument"];
    const withoutTalent = pickPath(base, 21, konsument);
    const withTalent = pickPath(
      pickTalent(base, 5, "czesty_konsument"),
      21,
      konsument,
    );
    expect(compareWithLegacy(withoutTalent).mismatches).toEqual([]);
    const result = compareWithLegacy(withTalent);
    expect(result.mismatches).toEqual([]);
    expect(result.derived.points.generalPu.total).toBe(2);
  });

  it("reports choices whose rule data is gone", () => {
    const character = load(dalinar);
    const broken: Character = {
      ...character,
      talentDecisionHistory: [
        ...character.talentDecisionHistory,
        {
          decisionId: "wojownik::talent::15",
          classId: "wojownik",
          tier: 15,
          selectedOption: { optionId: "removed_option" },
          notes: [],
        },
      ],
    };
    expect(compareWithLegacy(broken).mismatches).toContainEqual({
      area: "unresolved_choice",
      id: "wojownik::talent::15:removed_option",
      old: "",
      new: "missing rule data",
    });
  });

  it("reports a v1 starter pick that no longer exists", () => {
    const character = structuredClone(load(dalinar));
    character.classCreationChoices.chosenAbility = "Removed ability";
    // A v1 label is free text: only its field goes out.
    expect(compareWithLegacy(character).mismatches).toContainEqual({
      area: "unresolved_choice",
      id: "chosenAbility:<unrecognised>",
      old: "",
      new: "missing rule data",
    });
    // A one-word label looks like an id; it is still a label.
    character.classCreationChoices.chosenAbility = "Kowalski";
    const ids = compareWithLegacy(character).mismatches.map(({ id }) => id);
    expect(ids).toContain("chosenAbility:<unrecognised>");
    expect(ids.join()).not.toContain("Kowalski");
  });

  it("flags a hand-edited characteristic bonus", () => {
    const character = structuredClone(load(zhaara));
    character.characteristics.STR.bonus += 2;
    expect(compareWithLegacy(character).mismatches).toContainEqual({
      area: "characteristic_bonus",
      id: "STR",
      old: "2",
      new: "0",
    });
  });
});

describe("safeChoiceId", () => {
  it("keeps id-shaped values and cuts anything else at the last separator", () => {
    expect(safeChoiceId("wojownik::talent::15:removed_option")).toBe(
      "wojownik::talent::15:removed_option",
    );
    expect(safeChoiceId("class:lowca/advanced_skill")).toBe(
      "class:lowca/advanced_skill",
    );
    expect(safeChoiceId("chosenAbility:Kula Ognia")).toBe(
      "chosenAbility:<unrecognised>",
    );
    expect(safeChoiceId("wojownik::talent::15:zażółć")).toBe(
      "wojownik::talent::15:<unrecognised>",
    );
    expect(safeChoiceId("free text")).toBe("<unrecognised>");
    expect(safeChoiceId(`quest:${"a".repeat(200)}`)).toBe(
      "quest:<unrecognised>",
    );
    expect(safeChoiceId("")).toBe("");
  });
});

describe("engine shadow reporter", () => {
  it("sends each mismatch once per session with reproduction context", () => {
    const track = vi.fn();
    const reporter = createShadowReporter(track);
    const character = structuredClone(load(sali));
    character.resources.energy.max = 99;
    reporter.report(character);
    reporter.report(character);
    expect(track).toHaveBeenCalledTimes(1);
    expect(track).toHaveBeenCalledWith("engine_shadow_mismatch", {
      schema_version: 1,
      class: "druid",
      path: "druid_druid_kla",
      level: 10,
      area: "resource_max",
      id: "energy",
      old: "99",
      new: "15",
    });
  });

  it("sends one event for mismatches that read the same once cut", () => {
    const track = vi.fn();
    const character = structuredClone(load(dalinar));
    const [template] = character.abilities.abilities;
    // Two unmapped ids that differ only in free text after the prefix.
    character.abilities.abilities.push(
      { ...template, abilityId: "custom:Moja kula", grantedBySourceIds: [] },
      { ...template, abilityId: "custom:Mój topór", grantedBySourceIds: [] },
    );
    createShadowReporter(track).report(character);
    const idMapEvents = track.mock.calls.filter(
      ([, event]) => event.area === "id_map" && event.id.startsWith("custom:"),
    );
    expect(idMapEvents).toEqual([
      [
        "engine_shadow_mismatch",
        expect.objectContaining({ id: "custom:<unrecognised>" }),
      ],
    ]);
  });

  it("caps events per session", () => {
    const track = vi.fn();
    const reporter = createShadowReporter(track);
    const character = structuredClone(load(dalinar));
    for (let bonus = 1; bonus <= MAX_SHADOW_EVENTS_PER_SESSION; bonus += 1) {
      character.characteristics.WS.bonus = 100 + bonus; // never equal to the grant, so every save differs
      reporter.report(structuredClone(character));
    }
    expect(track).toHaveBeenCalledTimes(MAX_SHADOW_EVENTS_PER_SESSION);
  });

  it("skips characters still in the creation wizard", () => {
    const track = vi.fn();
    createShadowReporter(track).report(createDefaultCharacter());
    expect(track).not.toHaveBeenCalled();
  });

  it("reports a save without experience through captureError", () => {
    const track = vi.fn();
    const captureError = vi.fn();
    const character = structuredClone(load(dalinar));
    // @ts-expect-error: a broken save must still be reported
    character.experience = undefined;
    createShadowReporter(track, captureError).report(character);
    expect(captureError).toHaveBeenCalledWith(
      expect.any(Error),
      expect.objectContaining({ source: "engine_shadow", level: undefined }),
    );
  });

  it("sends no free text from a broken save", () => {
    const track = vi.fn();
    const captureError = vi.fn();
    const character = structuredClone(load(dalinar));
    character.pathId = "my secret path notes";
    character.classCreationChoices.chosenAbility = "Notatka gracza";
    createShadowReporter(track, captureError).report(character);
    const sent = JSON.stringify(track.mock.calls);
    expect(sent).not.toContain("secret");
    expect(sent).not.toContain("Notatka");
    expect(track).toHaveBeenCalledWith(
      "engine_shadow_mismatch",
      expect.objectContaining({ path: "<unrecognised>" }),
    );
    const unknownClass = structuredClone(load(dalinar));
    unknownClass.classId = "Jan Kowalski"; // a broken save may hold any text
    createShadowReporter(track, captureError).report(unknownClass);
    const [error, context] = captureError.mock.calls[0] ?? [];
    expect(String(error)).not.toContain("Jan");
    expect(context).toMatchObject({ class: "<unrecognised>" });
  });

  it("reports a derive() throw through captureError, not track", () => {
    const track = vi.fn();
    const captureError = vi.fn();
    const character = structuredClone(load(dalinar));
    // @ts-expect-error: a broken save must not break the sheet
    character.characteristics = undefined;
    createShadowReporter(track, captureError).report(character);
    expect(track).not.toHaveBeenCalled();
    expect(captureError).toHaveBeenCalledWith(
      expect.any(Error),
      expect.objectContaining({ source: "engine_shadow", schema_version: 1 }),
    );
  });
});
