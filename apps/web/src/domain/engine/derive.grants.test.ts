/** Exercises conditional grants and unlocks through the engine using fixture rules. */
import { CHARACTERISTICS } from "@/types/enums";
import type { Grant } from "@wrpg/handbook";
import { describe, expect, it, vi } from "vitest";
import { derive } from "./derive";
import { walkGrants } from "./handbookGrants";
import { handbookSchoolOf } from "./handbookUnlocks";
import type { EngineInputs } from "./inputs";

const { grants, ability, book } = vi.hoisted(() => ({
  grants: {} as Record<string, Grant[]>,
  ability: "ability:ksiega_tajemnic_alchemicznych:herbalizm",
  book: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
}));

vi.mock("@wrpg/handbook", async (importOriginal) => {
  const handbook = await importOriginal<typeof import("@wrpg/handbook")>();
  return {
    ...handbook,
    HANDBOOK_GRANTS: { ...handbook.HANDBOOK_GRANTS, grants },
    ENGINE_ABILITY_INDEX: {
      ...handbook.ENGINE_ABILITY_INDEX,
      mechanics: {
        ...handbook.ENGINE_ABILITY_INDEX.mechanics,
        [ability]: {
          cost: [
            { resource: "energy", amount: 1 },
            { resource: "rage", amount: 2 },
          ],
        },
      },
    },
  };
});

const source = "class:wojownik";
const entries = [{ sourceId: source, entryId: source, order: 2 }];
const path = "pathOption:test";
const bought = "ability:test:bought";
const key = `${source}/test`;
const talent = "talent:wojownik:10:specjalizacja_orez";
const withoutCost = "ability:test:unknown_cost";

const inputs = (override: Partial<EngineInputs> = {}): EngineInputs => ({
  schemaVersion: 2,
  level: 1,
  classId: source,
  size: "Średni",
  characteristics: Object.fromEntries(
    CHARACTERISTICS.map((stat) => [stat, { base: 20, development: 0 }]),
  ) as EngineInputs["characteristics"],
  grantChoices: {},
  pathOptionIds: [],
  talentIds: [],
  completedAlchemyQuestIds: [],
  boughtAbilityIds: [],
  boughtSkillLevels: {},
  modifiers: [],
  ...override,
});

describe("conditional grants", () => {
  it("keeps a conditional choice's pick dormant below its level and raises reached order", () => {
    grants[source] = [
      { kind: "abilityChance", amount: 10, when: { level: 5 } },
      {
        kind: "choice",
        id: "test",
        when: { level: 5 },
        options: [
          {
            id: "one",
            grants: [
              { kind: "abilityPoints", amount: 2 },
              { kind: "abilityPoints", amount: 3, when: { level: 6 } },
            ],
          },
          { id: "two", grants: [] },
        ],
      },
    ];
    const picks = { [key]: "one" };

    expect(walkGrants(entries, picks, 4)).toMatchObject({
      grants: [],
      choices: [],
      pendingChoices: [],
      unresolvedPicks: [],
    });
    expect(walkGrants(entries, {}, 4).pendingChoices).toEqual([]);
    const atLevel = walkGrants(entries, picks, 5);
    expect(
      atLevel.grants.map(({ grant, order }) => [grant.kind, order]),
    ).toEqual([
      ["abilityChance", 5],
      ["abilityPoints", 5],
    ]);
    expect(walkGrants(entries, {}, 5).pendingChoices).toEqual([key]);
    expect(
      walkGrants(entries, picks, 6).grants.map(({ order }) => order),
    ).toEqual([5, 5, 6]);
  });

  it("checks all conditions against selected entries, bought ids and stored picks", () => {
    grants[source] = [
      { kind: "ability", abilityId: bought },
      { kind: "abilityChance", amount: 1, when: { has: path, level: 3 } },
      { kind: "abilityChance", amount: 2, when: { has: bought } },
      {
        kind: "abilityChance",
        amount: 3,
        when: { pick: { key, option: "one" } },
      },
      {
        kind: "abilityChance",
        amount: 4,
        when: { notPick: { key, option: "one" } },
      },
    ];
    const bonuses = (
      selected = entries,
      picks: Record<string, string> = {},
      boughtIds = new Set<string>(),
      level = 3,
    ) =>
      walkGrants(selected, picks, level, boughtIds).grants.flatMap(
        ({ grant }) => (grant.kind === "abilityChance" ? [grant.amount] : []),
      );
    const withPath = [...entries, { sourceId: path, entryId: path, order: 3 }];
    expect(bonuses()).toEqual([]);
    expect(bonuses(withPath, {}, new Set(), 2)).toEqual([]);
    expect(bonuses(withPath)).toEqual([1]);
    expect(bonuses(entries, { [key]: "one" }, new Set([bought]))).toEqual([
      2, 3,
    ]);
    expect(bonuses(entries, { [key]: "two" })).toEqual([4]);
  });
});

describe("derived unlocks", () => {
  it("drops earlier ability grants and clears the loss when granted again", () => {
    grants[source] = [
      { kind: "ability", abilityId: ability },
      { kind: "ability", abilityId: ability, when: { level: 6 } },
      { kind: "abilityLoss", abilityId: ability, when: { level: 5 } },
    ];

    expect(derive(inputs({ level: 4 })).abilities[ability]?.grantedBy).toEqual([
      source,
    ]);
    const lost = derive(inputs({ level: 5 }));
    expect(lost.abilities[ability]).toBeUndefined();
    expect(lost.lostAbilities).toEqual({ [ability]: [source] });
    const bought = derive(inputs({ level: 5, boughtAbilityIds: [ability] }));
    expect(bought.abilities[ability]).toMatchObject({
      bought: true,
      grantedBy: [],
      lost: [source],
    });
    expect(bought.lostAbilities).toEqual({ [ability]: [source] });
    const regained = derive(inputs({ level: 6 }));
    expect(regained.abilities[ability]?.grantedBy).toEqual([source]);
    expect(regained.lostAbilities).toEqual({});
    expect(regained.abilities[ability]?.lost).toBeUndefined();
  });

  it("records the refund only while the book is lost", () => {
    grants[source] = [
      { kind: "schoolAccess", schoolId: book },
      { kind: "schoolLoss", schoolId: book, refund: true, when: { level: 5 } },
      { kind: "schoolAccess", schoolId: book, when: { level: 6 } },
    ];

    const lost = derive(inputs({ level: 5, boughtAbilityIds: [ability] }));
    expect(lost.abilities[ability]?.lost).toEqual([source]);
    expect(lost.unlockedSchools).toEqual({});
    expect(lost.lostSchools).toEqual({ [book]: [source] });
    expect(lost.refundedSchools).toEqual({ [book]: [source] });
    const regained = derive(inputs({ level: 6 }));
    expect(regained.unlockedSchools).toEqual({ [book]: [source] });
    expect(regained.lostSchools).toEqual({});
    expect(regained.refundedSchools).toEqual({});
  });

  it("keeps a granted ability usable when its book is refunded", () => {
    grants[source] = [
      { kind: "ability", abilityId: ability },
      { kind: "schoolLoss", schoolId: book, refund: true },
    ];

    const derived = derive(inputs({ boughtAbilityIds: [ability] }));
    expect(derived.abilities[ability]?.grantedBy).toEqual([source]);
    expect(derived.abilities[ability]?.lost).toBeUndefined();
  });

  it("derives one restricted pool per reached grant, separate from ordinary PU", () => {
    grants[source] = [
      { kind: "abilityPoints", amount: 2, schoolIds: [book], maxCircle: 1 },
      { kind: "abilityPoints", amount: 3, activeOnly: true },
    ];

    const result = derive(inputs());
    expect(result.abilityPointPools).toEqual([
      { sourceId: source, amount: 2, schoolIds: [book], maxCircle: 1 },
      { sourceId: source, amount: 3, activeOnly: true },
    ]);
    expect(result.points.abilityPu.total).toBe(0);
  });

  it("applies global chance only to ability ids and also uses their book chance", () => {
    grants[source] = [
      { kind: "ability", abilityId: ability },
      { kind: "abilityChance", amount: 10 },
      { kind: "schoolChance", schoolId: book, amount: 5 },
    ];

    const result = derive(inputs({ level: 10, talentIds: [talent] }));
    expect(result.abilities[ability]?.chanceBonus.total).toBe(15);
    expect(result.abilities[talent]?.chanceBonus.total).toBe(0);
  });

  it("uses the parent book and converts costs between the set and add passes", () => {
    grants[source] = [
      { kind: "ability", abilityId: ability },
      { kind: "ability", abilityId: withoutCost },
      {
        kind: "modifyAbility",
        abilityId: ability,
        ops: [{ op: "addCost", resource: "energy", amount: 1 }],
      },
      {
        kind: "modifySchool",
        schoolId: book,
        ops: [
          { op: "convertCost", from: "energy", to: "rage" },
          { op: "convertCost", from: "stamina", to: "rage" },
        ],
      },
      {
        kind: "modifyAbility",
        abilityId: ability,
        ops: [{ op: "setCost", resource: "energy", amount: 4 }],
      },
      {
        kind: "modifyAbility",
        abilityId: withoutCost,
        ops: [{ op: "convertCost", from: "energy", to: "rage" }],
      },
    ];

    expect(handbookSchoolOf(ability)).toBe(book);
    const result = derive(inputs());
    expect(result.abilities[ability]?.mechanics?.cost).toEqual([
      { resource: "rage", amount: 6 },
      { resource: "energy", amount: 1 },
    ]);
    expect(
      result.abilities[ability]?.modifications.map(({ ops, unapplied }) => [
        ops[0]?.op,
        unapplied,
      ]),
    ).toEqual([
      ["addCost", []],
      ["convertCost", []],
      ["setCost", []],
    ]);
    expect(result.abilities[withoutCost]?.modifications[0]?.unapplied).toEqual([
      { op: "convertCost", from: "energy", to: "rage" },
    ]);
  });
});
