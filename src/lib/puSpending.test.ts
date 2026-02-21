import { createDefaultCharacter } from "@/types/character";
import { describe, expect, it } from "vitest";
import { calculateComputedPUSpending } from "./puSpending";

describe("calculateComputedPUSpending", () => {
  it("calculates characteristic, skill and ability spending breakdown", () => {
    const character = createDefaultCharacter();
    character.characteristics.STR.development = 10; // 1 + 2 PU
    character.skills.parada = { rank: 3 }; // battle: 1 + 2 + 3
    character.skills.akrobatyka = { rank: 4 }; // basic: 1 + 1 + 1 + 1
    character.skills.mbb = { rank: 2 }; // advanced: 2 + 2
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
    expect(result.spentBasicPU).toBe(4);
    expect(result.totalSpentPU).toBe(19);
  });

  it("refunds PU for a bought ability when it becomes granted", () => {
    const character = createDefaultCharacter();
    character.abilities.abilities = [
      {
        abilityId: "custom:test",
        name: "Test Ability",
        puCost: 2,
        bought: true,
        grantedBySourceIds: [],
      },
    ];

    const spentWhenBought = calculateComputedPUSpending(character);
    expect(spentWhenBought.breakdown.abilities).toBe(2);

    character.abilities.abilities = [
      {
        abilityId: "custom:test",
        name: "Test Ability",
        puCost: 2,
        bought: true,
        grantedBySourceIds: ["talent:wojownik::talent::10"],
      },
    ];

    const spentWhenGranted = calculateComputedPUSpending(character);
    expect(spentWhenGranted.breakdown.abilities).toBe(0);
    expect(spentWhenGranted.totalSpentPU).toBe(
      spentWhenBought.totalSpentPU - 2,
    );
  });
});
