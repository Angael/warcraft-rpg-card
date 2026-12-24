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
          grant.kind === "sheetStat" &&
          !grant.when &&
          grant.stat !== "magicSkills"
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
  const { bonus, terms } = derived.sheetStats[stat];
  expect(bonus.parts.length + terms.length).toBeGreaterThan(0);
  for (const { sourceId } of bonus.parts)
    expect(labels(explained)).toContain(sourceLabel(sourceId, {}));
});

it("Odwaga on the sheet includes the bonus", () => {
  const brave = mage(BASES, [
    RAISING.find(({ stat }) => stat === "courage")?.id ?? "",
  ]);
  const courage = deriveCharacter(brave).sheetStats.courage.bonus.total;
  expect(courage).toBeGreaterThan(0);
  expect(characterCourage(brave)).toBe(
    characterCourage(mage(BASES, [])) + courage,
  );
});
