/** Standing bonuses of abilities reach the number they are about, under the ability's own name. */
import { handbookSchool } from "@/domain/abilities/handbookAbilities";
import { characterCourage } from "@/domain/character/combatSummary";
import { maxBreakdown } from "@/lib/maxBreakdown";
import { statBreakdowns } from "@/lib/statBreakdowns";
import { type Character, createDefaultCharacter } from "@/types/character";
import type { Characteristic } from "@/types/enums";
import { type GrantScale, HANDBOOK_GRANTS } from "@wrpg/handbook";
import { expect, it } from "vitest";
import { deriveCharacter, sourceLabel } from "./characterDerived";
import { scaledPart } from "./grantScales";

const mage = (
  bases: Partial<Record<Characteristic, number>>,
  abilityIds: string[],
  extra: Partial<Character> = {},
): Character => {
  const base = createDefaultCharacter();
  const characteristics = { ...base.characteristics };
  for (const [stat, value] of Object.entries(bases))
    characteristics[stat as Characteristic] = {
      ...characteristics[stat as Characteristic],
      base: value,
    };
  return {
    ...base,
    classId: "class:mag",
    isCreated: true,
    characteristics,
    abilities: {
      ...base.abilities,
      abilities: abilityIds.map((abilityId) => ({ abilityId, bought: true })),
    },
    ...extra,
  };
};
const labels = (breakdown: { terms: readonly object[] } | undefined) =>
  breakdown?.terms.map((term) => ("label" in term ? term.label : ""));

it("Tajemne Mistrzostwo: +2 Energia and +10 to Wyczucie Aury, both named in the breakdown", () => {
  const MASTERY = "ability:ksiega_mocy_tajemnych:tajemne_mistrzostwo";
  const without = deriveCharacter(mage({ SPT: 30 }, []));
  const owned = deriveCharacter(mage({ SPT: 30 }, [MASTERY]));
  expect(owned.resources.energy?.max).toBe(
    (without.resources.energy?.max ?? 0) + 2,
  );
  const energy = maxBreakdown(owned, "energy");
  expect(labels(energy)).toContain("Zdolność: Tajemne Mistrzostwo");
  expect(energy?.result).toBe(String(owned.resources.energy?.max));
  expect(owned.skills["skill:wyczucie_aury"]?.chanceBonus.parts).toContainEqual(
    { sourceId: MASTERY, amount: 10 },
  );
});

it.each([
  ["class:mag", "pathOption:mag:zaklinacz_bojowy:1:mistyk", 2],
  ["class:szaman", "pathOption:szaman:zaklinacz_bojowy:1:mistyk", 0],
] as const)(
  "Mistyk of %s counts every rank of Mistycyzm, given or bought",
  (classId, mystic, magicSkills) => {
    const pathId = `classPath:${mystic.split(":").slice(1, 3).join(":")}`;
    const owner = (boughtLevels: number[]) =>
      deriveCharacter(
        mage({ INT: 30 }, [], {
          classId,
          pathId,
          skills: { "skill:mistycyzm": { rank: 0, boughtLevels } },
        }),
      );
    // Both classes give the first rank for free.
    for (const [bought, rank] of [
      [[], 1],
      [[2, 3], 3],
    ] as const) {
      const derived = owner([...bought]);
      expect(derived.skills["skill:mistycyzm"]?.rank).toBe(rank);
      expect(derived.characteristics.INT.grants.parts).toContainEqual({
        sourceId: expect.stringContaining("zaklinacz_bojowy:1"),
        amount: rank,
      });
      const pools = derived.abilityPointPools;
      expect(pools).toContainEqual(
        expect.objectContaining({
          amount: rank,
          schoolIds: ["abilitySchool:ksiega_zaklinania"],
        }),
      );
      expect(pools.some(({ activeOnly }) => activeOnly)).toBe(!magicSkills);
      expect(derived.derivedStats.magicSkills.bonus.total).toBe(
        rank * magicSkills,
      );
    }
  },
);

it("Wypalone Oczy: PER -15 and +10 for every rank of Wyczucie Aury", () => {
  const EYES = "ability:ksiega_magii_chaosu:wypalone_oczy";
  const perception = (abilityIds: string[], boughtLevels: number[]) =>
    deriveCharacter(
      mage({ PER: 30 }, abilityIds, {
        skills: { "skill:wyczucie_aury": { rank: 0, boughtLevels } },
      }),
    );
  const rank = perception([], [1, 2, 3]).skills["skill:wyczucie_aury"]?.rank;
  expect(rank).toBeGreaterThan(0);
  expect(
    perception([EYES], [1, 2, 3]).characteristics.PER.total -
      perception([], [1, 2, 3]).characteristics.PER.total,
  ).toBe(-15 + 10 * (rank ?? 0));
});

it("a growing part counts full steps, times and up to its limit", () => {
  const part = (per: Omit<GrantScale, "of">, value: number) =>
    scaledPart({ of: "SPT", ...per }, value);
  expect(part({ every: 15 }, 44)).toBe(2);
  expect(part({ every: 1, times: 3 }, 4)).toBe(12);
  expect(part({ every: 40, max: 1 }, 39)).toBe(0);
  expect(part({ every: 40, max: 1 }, 95)).toBe(1);
  expect(part({ every: 5 }, -3)).toBe(0);
});

/** Every ability of a book that changes one of these numbers with no condition. (A race gives its own only to its people.) */
const RAISING = Object.entries(HANDBOOK_GRANTS.grants).flatMap(
  ([id, grants]) =>
    handbookSchool(`abilitySchool:${id.split(":")[1]}`)
      ? grants.flatMap((grant) =>
          grant.kind === "derivedStat" &&
          !grant.when &&
          grant.stat !== "magicSkills" &&
          (grant.stat === "criticalChance" ||
            grant.stat === "courage" ||
            grant.stat === "chargeDamage" ||
            grant.stat === "maxLoad" ||
            grant.stat === "resistance")
            ? [{ id, stat: grant.stat }]
            : [],
        )
      : [],
);
const BASES = { INT: 60, SPT: 60, STA: 60, STR: 60 };

it.each(RAISING)("$id is named in the breakdown of $stat", ({ id, stat }) => {
  const owner = mage(BASES, [id], { madness: 99 });
  const derived = deriveCharacter(owner);
  const explained = statBreakdowns(owner, derived)[
    stat === "maxLoad" ? "load" : stat
  ];
  const { bonus, terms } = derived.derivedStats[stat];
  expect(bonus.parts.length + terms.length).toBeGreaterThan(0);
  for (const { sourceId } of bonus.parts)
    expect(labels(explained)).toContain(sourceLabel(sourceId, {}));
});

it("Odwaga on the sheet includes the bonus", () => {
  const brave = mage(BASES, [
    RAISING.find(({ stat }) => stat === "courage")?.id ?? "",
  ]);
  const courage = deriveCharacter(brave).derivedStats.courage.bonus.total;
  expect(courage).toBeGreaterThan(0);
  expect(characterCourage(brave)).toBe(
    characterCourage(mage(BASES, [])) + courage,
  );
});
