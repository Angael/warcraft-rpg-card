import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import type { DerivedCharacter } from "@/domain/engine/derive";
import { createDefaultCharacter } from "@/types/character";
import { describe, expect, it } from "vitest";
import {
  calculateAbilityPuPools,
  calculateComputedPUSpending,
  generalPuCostOf,
} from "./puSpending";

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

describe("ability PU spending", () => {
  const active = "ability:orez:heroiczny_rzut";
  const passive = "ability:orez:lamacz_mieczy";
  const loa = "ability:plemiona_trolli_trolle_zandalari:kraina_bogow";

  it("spends Torga's pool on active handbook abilities only", () => {
    const character = createDefaultCharacter();
    character.raceId = "race:trolle_zandalari";
    character.grantChoices = { [`${loa}/loa`]: "torga" };
    character.abilities.abilities = [
      { abilityId: active, bought: true },
      { abilityId: passive, bought: true },
      { name: "Custom", isPassive: false, puCost: 1, bought: true },
    ];

    const spending = calculateComputedPUSpending(character);
    const details = spending.details.abilities;
    expect(details.find((line) => line.abilityId === active)).toMatchObject({
      paidCost: 1,
      restrictedCost: 1,
    });
    expect(details.find((line) => line.abilityId === passive)).toMatchObject({
      paidCost: 1,
      restrictedCost: 0,
    });
    expect(details.find((line) => line.name === "Custom")?.restrictedCost).toBe(
      0,
    );
    expect(spending.totalSpentPU).toBe(2);
    expect(calculateAbilityPuPools(character)).toEqual([
      { sourceId: loa, activeOnly: true, total: 3, spent: 1, remaining: 2 },
    ]);
  });

  it("keeps the legacy unrestricted pool available for custom abilities", () => {
    const character = createDefaultCharacter();
    character.abilities.abilities = [
      { name: "Custom", puCost: 3, bought: true },
    ];
    character.modifiers = [
      {
        id: "ability-pu",
        label: "Ability PU",
        target: { kind: "points", pool: "abilityPu" },
        amount: 2,
        source: "gm",
        temporary: false,
        freeFromGm: true,
      },
    ];

    const spending = calculateComputedPUSpending(character);
    expect(spending.details.abilities).toMatchObject([
      { paidCost: 3, restrictedCost: 2 },
    ]);
    expect(spending.totalSpentPU).toBe(1);
    expect(calculateAbilityPuPools(character)).toEqual([
      { sourceId: "abilityPu", total: 2, spent: 2, remaining: 0 },
    ]);
  });

  it("charges zero for a bought ability from a refunded book", () => {
    const character = createDefaultCharacter();
    character.abilities.abilities = [{ abilityId: active, bought: true }];
    const derived: DerivedCharacter = {
      ...deriveCharacter(character),
      refundedSchools: { "abilitySchool:orez": ["test"] },
    };

    const { breakdown, details } = calculateComputedPUSpending(
      character,
      derived,
    );
    expect(breakdown.abilities).toBe(0);
    expect(details.abilities).toMatchObject([
      {
        abilityId: active,
        granted: false,
        bought: true,
        paidCost: 0,
        restrictedCost: 0,
      },
    ]);
  });

  it("counts pool reassignment when pricing a purchase", () => {
    const character = createDefaultCharacter();
    character.abilities.abilities = [{ abilityId: active, bought: true }];
    const derived: DerivedCharacter = {
      ...deriveCharacter(character),
      abilityPointPools: [
        {
          sourceId: "orez",
          amount: 1,
          schoolIds: ["abilitySchool:orez"],
        },
        { sourceId: "active", amount: 1, activeOnly: true },
      ],
    };
    const offer = handbookAbility(passive);
    if (!offer) throw new Error("Missing passive test ability");

    expect(
      calculateAbilityPuPools(character, derived).map(({ spent }) => spent),
    ).toEqual([1, 0]);
    expect(generalPuCostOf(character, derived)(offer)).toBe(0);
  });
});

describe("Moc Duchów", () => {
  it.each([
    ["mowca_duchow", 7],
    ["zaklinacz_bojowy", 5],
  ] as const)(
    "adds %s bonuses to the original restricted pool",
    (path, total) => {
      const sheet = createDefaultCharacter();
      sheet.classId = "class:szaman";
      sheet.pathId = `classPath:szaman:${path}`;
      const pools = calculateAbilityPuPools(sheet).filter(
        (pool) => pool.activeOnly,
      );
      expect(pools).toEqual([
        expect.objectContaining({
          total,
          exceptAbilityIds: ["ability:harmonia_zywiolow:duch_przodkow"],
        }),
      ]);
    },
  );
  it.each([1, 2, 20])(
    "trades one general PU per advance for active PU at level %i",
    (level) => {
      const sheet = createDefaultCharacter();
      sheet.classId = "class:szaman";
      sheet.experience.level = level;
      const derived = deriveCharacter(sheet);
      expect(derived.points.generalPu.total).toBe(1 - level);
      expect(calculateAbilityPuPools(sheet, derived)).toContainEqual(
        expect.objectContaining({
          sourceId: "ability:harmonia_zywiolow:moc_duchow",
          total: 3 + level,
        }),
      );
    },
  );
  it("only funds active abilities in accessible books and excludes Duch Przodków", () => {
    const sheet = createDefaultCharacter();
    sheet.classId = "class:szaman";
    const ids = [
      "ability:harmonia_zywiolow:piesn_zywiolow",
      "ability:harmonia_zywiolow:duch_przodkow",
      "ability:orez:heroiczny_rzut",
    ];
    const cost = generalPuCostOf(sheet, deriveCharacter(sheet));
    expect(ids.map((id) => cost(handbookAbility(id)!))).toEqual([0, 2, 1]);
    const owned = {
      ...sheet,
      abilities: {
        ...sheet.abilities,
        abilities: ids.map((abilityId) => ({ abilityId, bought: true })),
      },
    };
    const lines = calculateComputedPUSpending(owned).details.abilities;
    expect(
      ids.map(
        (id) => lines.find((line) => line.abilityId === id)?.restrictedCost,
      ),
    ).toEqual([1, 0, 0]);
  });
});
