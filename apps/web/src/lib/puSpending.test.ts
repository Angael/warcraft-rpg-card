import { v1SkillKeyFromHandbook } from "@/domain/save/v1/skillKeys";
import {
  type V1CharacterRecord,
  createEmptyGrantLedger,
} from "@/domain/save/v1/types";
import {
  V1_SCHEMA_VERSION,
  createDefaultCharacter as createDefault,
} from "@/types/character";
import { describe, expect, it } from "vitest";
import { calculateComputedPUSpending } from "./puSpending";

// These cases describe v1-shaped characters (typed ranks, ledger grants): the
// engine reads them through the v1 migrator (deriveFromV1 on schemaVersion 1).
const createDefaultCharacter = (): V1CharacterRecord => ({
  ...createDefault(),
  schemaVersion: V1_SCHEMA_VERSION,
  skills: {},
  grantLedger: createEmptyGrantLedger(),
});

describe("calculateComputedPUSpending", () => {
  it("calculates characteristic, skill and ability spending breakdown", () => {
    const character = createDefaultCharacter();
    character.characteristics.STR.development = 10; // 1 + 2 PU
    // Unik: a battle skill the default Wojownik gets no grant for.
    character.skills[v1SkillKeyFromHandbook("skill:unik")] = { rank: 3 }; // battle: 1 + 2 + 3
    character.skills[v1SkillKeyFromHandbook("skill:akrobatyka")] = { rank: 4 }; // basic: 1 + 1 + 1 + 1
    character.skills[
      v1SkillKeyFromHandbook("skill:mistrzostwo_broni_strzeleckiej")
    ] = { rank: 2 }; // advanced: 2 + 2 (no grant)
    character.abilities.abilities = [
      {
        abilityId: "custom:test",
        name: "Test Ability",
        puCost: 2,
        bought: true,
        grantedBySourceIds: [],
      },
    ];

    const result = calculateComputedPUSpending(character);

    expect(result.breakdown.characteristics).toBe(3);
    expect(result.breakdown.battleSkills).toBe(6);
    expect(result.breakdown.basicSkills).toBe(4);
    expect(result.breakdown.advancedSkills).toBe(4);
    expect(result.breakdown.abilities).toBe(2);
    expect(result.breakdown.alchemyRecipes).toBe(0);
    expect(result.spentBasicPU).toBe(3);
    expect(result.totalSpentPU).toBe(16);
  });

  it("does not charge PU for skill ranks fully covered by grants", () => {
    const character = createDefaultCharacter();
    character.skills[v1SkillKeyFromHandbook("skill:parada")] = { rank: 2 };
    character.skills[v1SkillKeyFromHandbook("skill:akrobatyka")] = { rank: 1 };
    character.grantLedger.skillRankGrantsByKey = {
      [v1SkillKeyFromHandbook("skill:parada")]: { "class:wojownik": 2 },
      [v1SkillKeyFromHandbook("skill:akrobatyka")]: { "path:example": 1 },
    };

    const result = calculateComputedPUSpending(character);

    expect(result.breakdown.battleSkills).toBe(0);
    expect(result.breakdown.basicSkills).toBe(0);
    expect(result.totalSpentPU).toBe(0);
  });

  it("charges only incremental PU above granted rank", () => {
    const character = createDefaultCharacter();
    character.skills[v1SkillKeyFromHandbook("skill:parada")] = { rank: 3 }; // battle total 6
    character.grantLedger.skillRankGrantsByKey = {
      [v1SkillKeyFromHandbook("skill:parada")]: { "class:wojownik": 2 }, // grant covers 1+2=3
    };

    const result = calculateComputedPUSpending(character);

    expect(result.breakdown.battleSkills).toBe(3);
    expect(result.totalSpentPU).toBe(3);
  });

  it("keeps PU at zero for a fresh granted-only Wojownik/Gladiator profile", () => {
    const character = createDefaultCharacter();

    character.skills[v1SkillKeyFromHandbook("skill:atletyka")] = { rank: 2 };
    character.skills[v1SkillKeyFromHandbook("skill:mistrzostwo_broni_bialej")] =
      { rank: 2 };
    character.skills[v1SkillKeyFromHandbook("skill:parada")] = { rank: 1 };
    character.skills[v1SkillKeyFromHandbook("skill:sztuka_przetrwania")] = {
      rank: 1,
    };
    character.skills[v1SkillKeyFromHandbook("skill:sztuki_walki")] = {
      rank: 1,
    };
    character.skills[v1SkillKeyFromHandbook("skill:wytrzymalosc")] = {
      rank: 1,
    };
    character.skills[
      v1SkillKeyFromHandbook("skill:zastraszanie_przesluchiwanie")
    ] = { rank: 1 };

    character.grantLedger.skillRankGrantsByKey = {
      [v1SkillKeyFromHandbook("skill:atletyka")]: { "class:wojownik": 2 },
      [v1SkillKeyFromHandbook("skill:mistrzostwo_broni_bialej")]: {
        "class:wojownik": 2,
      },
      [v1SkillKeyFromHandbook("skill:parada")]: { "class:wojownik": 1 },
      [v1SkillKeyFromHandbook("skill:sztuka_przetrwania")]: {
        "origin:ludzie__upadle_krolestwa": 1,
      },
      [v1SkillKeyFromHandbook("skill:sztuki_walki")]: { "class:wojownik": 1 },
      [v1SkillKeyFromHandbook("skill:wytrzymalosc")]: { "class:wojownik": 1 },
      [v1SkillKeyFromHandbook("skill:zastraszanie_przesluchiwanie")]: {
        "origin:ludzie__upadle_krolestwa": 1,
      },
    };

    character.abilities.abilities = [
      {
        abilityId: "ability:ludzie:determinacja",
        bought: false,
        grantedBySourceIds: ["race:ludzie"],
      },
      {
        abilityId: "ability:ludzie:wzajemna_nienawisc",
        bought: false,
        grantedBySourceIds: ["race:ludzie"],
      },
      {
        abilityId: "ability:ludzie_upadle_krolestwa:silni_duchem",
        bought: false,
        grantedBySourceIds: ["origin:ludzie__upadle_krolestwa"],
      },
      {
        abilityId: "ability:ludzie_upadle_krolestwa:zemsta",
        bought: false,
        grantedBySourceIds: ["origin:ludzie__upadle_krolestwa"],
      },
      {
        abilityId: "ability:furia:gniew",
        bought: false,
        grantedBySourceIds: ["class:wojownik"],
      },
      {
        abilityId: "ability:orez:heroiczny_cios",
        bought: false,
        grantedBySourceIds: ["class:wojownik"],
      },
      {
        abilityId: "ability:orez:triumf",
        bought: false,
        grantedBySourceIds: ["class:wojownik"],
      },
    ];

    const result = calculateComputedPUSpending(character);

    expect(result.breakdown.characteristics).toBe(0);
    expect(result.breakdown.battleSkills).toBe(0);
    expect(result.breakdown.basicSkills).toBe(0);
    expect(result.breakdown.advancedSkills).toBe(0);
    expect(result.breakdown.abilities).toBe(0);
    expect(result.breakdown.alchemyRecipes).toBe(0);
    expect(result.spentBasicPU).toBe(0);
    expect(result.totalSpentPU).toBe(0);
  });

  it("refunds PU for a bought ability once a choice grants it (engine, #35)", () => {
    const bought = {
      abilityId: "ability:odnowienie:orzezwienie",
      puCost: 2,
      bought: true,
      grantedBySourceIds: [],
    };
    // The stored v1 sources no longer decide: only the handbook grant does.
    const warrior = createDefaultCharacter();
    warrior.classId = "class:wojownik";
    warrior.abilities.abilities = [
      { ...bought, grantedBySourceIds: ["talent:wojownik::talent::10"] },
    ];
    // A catalog ability costs its handbook price (Krąg I: 1 PU), not a stored puCost.
    expect(calculateComputedPUSpending(warrior).breakdown.abilities).toBe(1);

    // The Druid class gives "Orzeźwienie".
    const druid = createDefaultCharacter();
    druid.classId = "class:druid";
    druid.abilities.abilities = [bought];
    const spent = calculateComputedPUSpending(druid);
    expect(spent.breakdown.abilities).toBe(0);
    expect(spent.details.abilities[0]?.granted).toBe(true);
  });

  it("uses basic pool first for basic skill spending", () => {
    const character = createDefaultCharacter();
    character.skills[v1SkillKeyFromHandbook("skill:akrobatyka")] = { rank: 2 }; // basic cost 2

    const spending = calculateComputedPUSpending(character);

    expect(spending.breakdown.basicSkills).toBe(2);
    expect(spending.spentBasicPU).toBe(2);
    expect(spending.totalSpentPU).toBe(0);
  });

  it("spills basic skill spending into general PU only after basic pool is exhausted", () => {
    const character = createDefaultCharacter();
    character.skills[v1SkillKeyFromHandbook("skill:akrobatyka")] = { rank: 4 }; // basic cost 4
    character.skills[v1SkillKeyFromHandbook("skill:unik")] = { rank: 1 }; // battle cost 1 (no grant)

    const spending = calculateComputedPUSpending(character);

    expect(spending.breakdown.basicSkills).toBe(4);
    expect(spending.breakdown.battleSkills).toBe(1);
    expect(spending.spentBasicPU).toBe(3); // wojownik starts with 3 basic PU
    expect(spending.totalSpentPU).toBe(2); // battle 1 + overflow 1
  });

  it("counts fractional alchemy recipe costs (0.5 PU)", () => {
    const character = createDefaultCharacter();
    character.alchemy.knownRecipeIds = ["recipe:1:mniejsza_mikstura_energii"];

    const spending = calculateComputedPUSpending(character);
    expect(spending.breakdown.alchemyRecipes).toBe(0.5);
    expect(spending.totalSpentPU).toBe(0.5);
  });
});
