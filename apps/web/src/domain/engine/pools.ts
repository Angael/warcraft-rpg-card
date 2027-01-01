/**
 * Why: which of Energia, Gniew, Triumf and Moc Runiczna a character has and with what maximum. Every class has Energia;
 * everything else is a `pool` grant of an owned handbook entry (packages/handbook › grants.ts). This only says which
 * grant counts when several give the same resource.
 * Use in: derive.ts (the maxima), abilityMentions.ts and where a pool is reset. Keep out: single entries and their
 * formulas (handbook content), UI, save writes, and what a pool regains (packages/campaign › renewal.ts).
 */
import { restingCharge } from "@/domain/abilities/charges/charges";
import { calculateMaxEnergy } from "@/lib/calculations";
import { type FormulaInput, compileFormula } from "@/lib/handbookRules";
import type { Size } from "@/types/enums";
import type { Resource, Resources } from "@/types/schemas";
import {
  HANDBOOK_GRANTS,
  type PoolGrant,
  type PoolResource,
} from "@wrpg/handbook";

interface PoolValues {
  /** Every characteristic and `poziom`. */
  numbers: FormulaInput;
  size: Size;
  /** Maximum of Energia, bonuses included; 0 without it. */
  energyMax: number;
}

export interface PoolRule {
  /** The owned handbook entry that gives the pool; absent for the Energia every class has. */
  entryId?: string;
  /** The maximum as the entry's text gives it. */
  formula?: string;
  /** Unfloored; derive floors base + bonuses once. */
  base: (values: PoolValues) => number;
  /** The character has no Życie: hits and healing go to this pool. */
  replacesHealth?: true;
}

const CLASS_ENERGY: PoolRule = {
  base: ({ numbers }) =>
    calculateMaxEnergy(numbers.SPT ?? 0, numbers.poziom ?? 0),
};

/** The more an entry's own words say about the maximum, the sooner it counts. */
const precedence = (grant: PoolGrant): number => {
  if (grant.replacesHealth) return 0;
  // "Jeśli nie masz zasobu Energii" and "as much as Energia" give way to a number of its own.
  if (grant.onlyWithout || grant.sameAsEnergy) return 3;
  return grant.resource === "energyOrRage" ? 2 : 1;
};

const GRANTED = Object.entries(HANDBOOK_GRANTS.grants)
  .flatMap(([entryId, grants]) =>
    grants.flatMap((grant) => {
      if (grant.kind !== "pool") return [];
      const { formula, replacesHealth } = grant;
      const count = grant.sameAsEnergy ? undefined : compileFormula(formula);
      const rule: PoolRule = {
        entryId,
        formula,
        base: ({ numbers, size, energyMax }) =>
          count ? count(numbers, size) : energyMax,
        ...(replacesHealth ? { replacesHealth } : {}),
      };
      return [{ entryId, grant, rule }];
    }),
  )
  .sort((a, b) => precedence(a.grant) - precedence(b.grant));

/** The entries that give a resource. */
export const poolEntryIds = (resource: PoolResource): string[] =>
  GRANTED.filter(({ grant }) => grant.resource === resource).map(
    ({ entryId }) => entryId,
  );

/** The pools a character has; one it lacks is absent. */
export const poolRules = (
  classId: string | undefined,
  owns: (entryId: string) => boolean,
): Partial<Record<PoolResource, PoolRule>> => {
  const owned = GRANTED.filter(({ entryId }) => owns(entryId));
  // "Energia wojownika zamienia się w Gniew": the class's own maximum goes over to the other resource.
  const swap = owned.find(
    ({ grant }) => classId && grant.replacesEnergyOf === classId,
  );
  const lacking = swap ? "energy" : "rage";
  const given = (resource: PoolResource) =>
    owned.find(
      ({ grant }) =>
        grant.resource === resource ||
        (grant.resource === "energyOrRage" && resource === lacking),
    )?.rule;
  const energy = given("energy");
  return {
    energy: swap || energy?.replacesHealth ? energy : CLASS_ENERGY,
    triumph: given("triumph"),
    runicPower: given("runicPower"),
    rage: given("rage"),
    ...(swap
      ? { [swap.grant.resource]: { ...swap.rule, base: CLASS_ENERGY.base } }
      : {}),
  };
};

const full = <T extends Resource>(pool: T): T => ({
  ...pool,
  current: pool.max,
});

type RestingPools = Pick<
  Resources,
  "energy" | "rage" | "triumph" | "runicPower" | "custom"
>;

/** "Bazowo twoja Energia jest pełna", "Poza walką Gniew zawsze wynosi 0"; the rest is full too, but for the player's own charges that are
 * gathered in a fight. */
export const restingPools = ({
  energy,
  rage,
  triumph,
  runicPower,
  custom,
}: RestingPools): RestingPools => ({
  ...(energy ? { energy: full(energy) } : {}),
  ...(rage ? { rage: { ...rage, current: 0 } } : {}),
  ...(triumph ? { triumph: full(triumph) } : {}),
  ...(runicPower ? { runicPower: full(runicPower) } : {}),
  custom: custom.map(
    (pool) =>
      restingCharge(pool) ??
      (pool.startsEmpty ? { ...pool, current: 0 } : full(pool)),
  ),
});
