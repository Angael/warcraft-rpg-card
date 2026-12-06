import { createDefaultCharacter } from "@/types/character";
import { describe, expect, it } from "vitest";
import { calculateComputedPUSpending } from "./puSpending";

describe("calculateComputedPUSpending", () => {
  it("calculates characteristic, skill and ability spending breakdown", () => {
    const character = createDefaultCharacter();
    character.characteristics.STR.development = 10; // 1 + 2 PU
    // Unik: a battle skill the default Wojownik gets no grant for.
    character.skills["skill:unik"] = { rank: 3, boughtLevels: [1, 2, 3] }; // battle: 1 + 2 + 3
    character.skills["skill:akrobatyka"] = {
      rank: 4,
      boughtLevels: [1, 2, 3, 4],
    }; // basic: 1 + 1 + 1 + 1
    character.skills["skill:mistrzostwo_broni_strzeleckiej"] = {
      rank: 2,
      boughtLevels: [1, 2],
    }; // advanced: 2 + 2 (no grant)
    character.abilities.abilities = [
      {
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
    character.skills["skill:parada"] = { rank: 2, boughtLevels: [1, 2] };
    character.skills["skill:akrobatyka"] = { rank: 1, boughtLevels: [1] };
    character.customSkillRanks = { "skill:parada": 2, "skill:akrobatyka": 1 };

    const result = calculateComputedPUSpending(character);

    expect(result.breakdown.battleSkills).toBe(0);
    expect(result.breakdown.basicSkills).toBe(0);
    expect(result.totalSpentPU).toBe(0);
  });

  it("charges only incremental PU above granted rank", () => {
    const character = createDefaultCharacter();
    character.skills["skill:parada"] = { rank: 3, boughtLevels: [3] };
    character.customSkillRanks = { "skill:parada": 2 };

    const result = calculateComputedPUSpending(character);

    expect(result.breakdown.battleSkills).toBe(3);
    expect(result.totalSpentPU).toBe(3);
  });

  it("keeps PU at zero for a fresh granted-only Wojownik/Gladiator profile", () => {
    const character = createDefaultCharacter();

    character.pathId = "classPath:wojownik:gladiator";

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
    // Handbook grants determine whether an owned ability is free.
    const warrior = createDefaultCharacter();
    warrior.classId = "class:wojownik";
    warrior.abilities.abilities = [
      { ...bought, grantedBySourceIds: ["talentTier:wojownik:10"] },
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
    character.skills["skill:akrobatyka"] = { rank: 2, boughtLevels: [1, 2] }; // basic cost 2

    const spending = calculateComputedPUSpending(character);

    expect(spending.breakdown.basicSkills).toBe(2);
    expect(spending.spentBasicPU).toBe(2);
    expect(spending.totalSpentPU).toBe(0);
  });

  it("spills basic skill spending into general PU only after basic pool is exhausted", () => {
    const character = createDefaultCharacter();
    character.skills["skill:akrobatyka"] = {
      rank: 4,
      boughtLevels: [1, 2, 3, 4],
    }; // basic cost 4
    character.skills["skill:unik"] = { rank: 1, boughtLevels: [1] }; // battle cost 1 (no grant)

    const spending = calculateComputedPUSpending(character);

    expect(spending.breakdown.basicSkills).toBe(4);
    expect(spending.breakdown.battleSkills).toBe(1);
    expect(spending.spentBasicPU).toBe(3); // wojownik starts with 3 basic PU
    expect(spending.totalSpentPU).toBe(2); // battle 1 + overflow 1
  });

  it("counts fractional alchemy recipe costs (0.5 PU)", () => {
    const character = createDefaultCharacter();
    character.alchemy.knownRecipeIds = ["recipe:mniejsza_mikstura_energii"];

    const spending = calculateComputedPUSpending(character);
    expect(spending.breakdown.alchemyRecipes).toBe(0.5);
    expect(spending.totalSpentPU).toBe(0.5);
  });
});
