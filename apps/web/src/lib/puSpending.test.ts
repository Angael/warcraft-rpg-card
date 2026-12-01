import { createDefaultCharacter } from "@/types/character";
import { describe, expect, it } from "vitest";
import {
  calculateComputedPUSpending,
  calculateSkillRefunds,
} from "./puSpending";

describe("calculateComputedPUSpending", () => {
  it("calculates characteristic, skill and ability spending breakdown", () => {
    const character = createDefaultCharacter();
    character.characteristics.STR.development = 10; // 1 + 2 PU
    // Skills the default Wojownik gets no class grant for.
    character.skills.unik = { rank: 3 }; // battle: 1 + 2 + 3
    character.skills.akrobatyka = { rank: 4 }; // basic: 1 + 1 + 1 + 1
    character.skills.mbs = { rank: 2 }; // advanced: 2 + 2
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
    character.skills.parada = { rank: 2 };
    character.skills.akrobatyka = { rank: 1 };
    character.grantLedger.skillRankGrantsByKey = {
      parada: { "class:wojownik": 2 },
      akrobatyka: { "path:example": 1 },
    };

    const result = calculateComputedPUSpending(character);

    expect(result.breakdown.battleSkills).toBe(0);
    expect(result.breakdown.basicSkills).toBe(0);
    expect(result.totalSpentPU).toBe(0);
  });

  it("charges only incremental PU above granted rank", () => {
    const character = createDefaultCharacter();
    character.skills.parada = { rank: 3 }; // battle total 6
    character.grantLedger.skillRankGrantsByKey = {
      parada: { "class:wojownik": 1 }, // Wojownik's grant covers level 1
    };

    const result = calculateComputedPUSpending(character);

    expect(result.breakdown.battleSkills).toBe(5);
    expect(result.totalSpentPU).toBe(5);
    expect(calculateSkillRefunds(character)).toEqual([]);
  });

  it("refunds a bought level a grant now covers", () => {
    const character = createDefaultCharacter();
    // Ledger without the class grant: v1 reads levels 1–3 as bought, the
    // engine sees Wojownik's grant to 1 and gives level 1 back.
    character.skills.parada = { rank: 3 };

    expect(calculateComputedPUSpending(character).breakdown.battleSkills).toBe(
      5,
    );
    expect(calculateSkillRefunds(character)).toEqual([
      { skillKey: "parada", level: 1, pu: 1, reason: "covered" },
    ]);
  });

  it("keeps PU at zero for a fresh granted-only Wojownik/Gladiator profile", () => {
    const character = createDefaultCharacter();

    character.skills.atletyka = { rank: 2 };
    character.skills.mbb = { rank: 2 };
    character.skills.parada = { rank: 1 };
    character.skills["sztuka-przetrwania"] = { rank: 1 };
    character.skills["sztuki-walki"] = { rank: 1 };
    character.skills.wytrzymalosc = { rank: 1 };
    character.skills.zastraszanie = { rank: 1 };

    character.grantLedger.skillRankGrantsByKey = {
      atletyka: { "class:wojownik": 2 },
      mbb: { "class:wojownik": 2 },
      parada: { "class:wojownik": 1 },
      "sztuka-przetrwania": { "origin:ludzie__upadle_krolestwa": 1 },
      "sztuki-walki": { "class:wojownik": 1 },
      wytrzymalosc: { "class:wojownik": 1 },
      zastraszanie: { "origin:ludzie__upadle_krolestwa": 1 },
    };

    character.abilities.abilities = [
      {
        abilityId: "race:ludzie:determinacja",
        bought: false,
        grantedBySourceIds: ["race:ludzie"],
      },
      {
        abilityId: "race:ludzie:wzajemna_nienawisc",
        bought: false,
        grantedBySourceIds: ["race:ludzie"],
      },
      {
        abilityId: "origin:ludzie:upadle_krolestwa:silni_duchem",
        bought: false,
        grantedBySourceIds: ["origin:ludzie__upadle_krolestwa"],
      },
      {
        abilityId: "origin:ludzie:upadle_krolestwa:zemsta",
        bought: false,
        grantedBySourceIds: ["origin:ludzie__upadle_krolestwa"],
      },
      {
        abilityId: "school:furia:furia_gniew",
        bought: false,
        grantedBySourceIds: ["class:wojownik"],
      },
      {
        abilityId: "school:orez:heroiczny_cios",
        bought: false,
        grantedBySourceIds: ["class:wojownik"],
      },
      {
        abilityId: "school:orez:triumf",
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

  it("uses basic pool first for basic skill spending", () => {
    const character = createDefaultCharacter();
    character.skills.akrobatyka = { rank: 2 }; // basic cost 2

    const spending = calculateComputedPUSpending(character);

    expect(spending.breakdown.basicSkills).toBe(2);
    expect(spending.spentBasicPU).toBe(2);
    expect(spending.totalSpentPU).toBe(0);
  });

  it("spills basic skill spending into general PU only after basic pool is exhausted", () => {
    const character = createDefaultCharacter();
    character.skills.akrobatyka = { rank: 4 }; // basic cost 4
    character.skills.unik = { rank: 1 }; // battle cost 1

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
