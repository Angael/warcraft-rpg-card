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
    inputs.creation.advancedSkillPackage = ["removed-skill"];
    expect(derive(inputs).unresolvedChoices).toEqual(
      expect.arrayContaining([
        "alchemyQuest:quest:removed",
        "class:wojownik:chosenAbility:school:removed:ability",
        "class:wojownik:advancedSkillPackage:removed-skill",
      ]),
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
