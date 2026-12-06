/**
 * Why: paying an ability's cost from the character's own resource pools, so the player does not
 * subtract "1 Triumfu" or "4 Energii" by hand. The engine gives the effective cost as structured
 * parts (`DerivedAbility.mechanics.cost`); this maps each part to the pool that tracks it and
 * checks there is enough.
 * Pools: Energia/Kondycja/Zdrowie/Punkty Przygotowania are fixed fields; Gniew is the energy pool
 * when the character renamed it to Gniew; every other resource (Triumf, Moc Runiczna, Złom…) is
 * the single "other" resource when its name matches (Triumf takes its name and maximum from the
 * class rule, see saveV2 › classResourceAsOther).
 * Use in: the character store's `payAbilityCost` action and the ability card's "Użyj" button.
 * Keep out: React, cost parsing (the handbook's mechanics parser owns that).
 */
import { classResourceAsOther } from "@/domain/save/saveV2";
import type { Character } from "@/types/character";
import type { ResourceCost, ResourceId } from "@wrpg/handbook";
import { produce } from "immer";

export type CostPool =
  | "health"
  | "energy"
  | "stamina"
  | "preparation"
  | "other";

export interface CostLine {
  resource: ResourceId;
  amount: number;
  /** The pool that pays it; absent when the character tracks no such resource. */
  pool?: CostPool;
  /** The pool's display name ("Triumf", "Gniew"). */
  poolName?: string;
  /** Current value of that pool. */
  available?: number;
}

export interface CostPlan {
  lines: CostLine[];
  /** Every part has a pool with enough in it. */
  payable: boolean;
}

/** Name stems a player-named resource matches ("Moc Runiczna", "Złom"). */
const NAME_MATCH: Partial<Record<ResourceId, RegExp>> = {
  rage: /gniew/i,
  triumph: /triumf/i,
  runicPower: /runiczn/i,
  vengeance: /pomst/i,
  scrap: /złom/i,
  soulShard: /dusz/i,
  comboPoints: /kombinac|ładunk/i,
};

type ClassResource = Parameters<typeof classResourceAsOther>[1];

const poolFor = (
  resource: ResourceId,
  resources: Character["resources"],
  other: Character["resources"]["other"],
): Pick<CostLine, "pool" | "poolName" | "available"> => {
  const energyName = resources.energyName.trim() || "Energia";
  switch (resource) {
    case "energy":
      return {
        pool: "energy",
        poolName: energyName,
        available: resources.energy.current,
      };
    case "stamina":
      return {
        pool: "stamina",
        poolName: "Kondycja",
        available: resources.stamina.current,
      };
    case "health":
      return {
        pool: "health",
        poolName: "Zdrowie",
        available: resources.health.current,
      };
    case "preparation":
      return {
        pool: "preparation",
        poolName: "Punkty Przygotowania",
        available: resources.preparationPoints,
      };
  }
  const match = NAME_MATCH[resource];
  if (resource === "rage" && match?.test(energyName))
    return {
      pool: "energy",
      poolName: energyName,
      available: resources.energy.current,
    };
  if (match && other.name.trim() && match.test(other.name))
    return { pool: "other", poolName: other.name, available: other.current };
  return {};
};

/** Which pool pays each part of `cost` and whether the character can pay all of it. */
export const planAbilityCost = (
  resources: Character["resources"],
  classResource: ClassResource,
  cost: readonly ResourceCost[],
): CostPlan => {
  const other = classResourceAsOther(resources.other, classResource);
  const lines = cost.map(
    (part): CostLine => ({
      resource: part.resource,
      amount: part.amount,
      ...poolFor(part.resource, resources, other),
    }),
  );
  // Two parts from one pool (rare) must fit together.
  const needed = new Map<CostPool, number>();
  for (const line of lines)
    if (line.pool)
      needed.set(line.pool, (needed.get(line.pool) ?? 0) + line.amount);
  const payable =
    lines.length > 0 &&
    lines.every(
      (line) =>
        line.pool !== undefined &&
        (line.available ?? 0) >= (needed.get(line.pool) ?? 0),
    );
  return { lines, payable };
};

/** Subtracts the cost from the pools; unchanged when it can't be paid in full. */
export const payAbilityCost = (
  character: Character,
  classResource: ClassResource,
  cost: readonly ResourceCost[],
): Character => {
  const plan = planAbilityCost(character.resources, classResource, cost);
  if (!plan.payable) return character;
  const other = classResourceAsOther(character.resources.other, classResource);
  return produce(character, (draft) => {
    const res = draft.resources;
    for (const { pool, amount } of plan.lines) {
      if (pool === "preparation") res.preparationPoints -= amount;
      else if (pool === "other") {
        // Keep the class resource's name so the strip and sidebar still recognise it.
        res.other.name = other.name;
        res.other.current = other.current - amount;
        other.current -= amount;
      } else if (pool) res[pool].current -= amount;
    }
  });
};
