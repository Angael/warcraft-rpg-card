/**
 * Replay a table's decisions for the #86 accounting tests. No save mutation,
 * automatic rolls, public package export or API. A trial prices the caster's
 * own resources only. A damage event is separate from the result of a roll.
 */
import { type CostChoice, costChoices } from "./costChoices.ts";
import { effectiveMechanics, parseCost } from "./mechanics.ts";
import type {
  AbilityEntry,
  AbilityMechanics,
  ResourceCost,
  ResourceId,
} from "./types.ts";

type Pools = Partial<Record<ResourceId, number>>;
type Limit = number | "fight" | "day";
type Outcome = "success" | "fail" | "hit" | "crit";
export interface Attempt {
  id: string;
  cost: readonly ResourceCost[];
  time: number;
  limit?: Limit;
  certain: boolean;
}

export interface Choice {
  variant?: CostChoice["id"];
  targets?: number;
  INT?: number;
  SPT?: number;
}

/** Missing fields are unknown. Do not silently use the first option or a zero price. */
export function price(
  entry: AbilityEntry,
  choice: Choice = {},
  mechanics: AbilityMechanics | undefined = effectiveMechanics(entry),
): Attempt | undefined {
  const { id, fields } = entry;
  const cast = mechanics?.castTime;
  if (!cast || "minutes" in cast) return;
  const mind = id === "ability:ksiega_dominacji:psychiczny_atak";
  const corpses =
    id === "ability:czarna_ksiega_smierci:ozywienie_zwlok" ||
    id === "ability:zakazana_ksiega_nekromancji:ozywienie_zwlok";
  if (choice.targets !== undefined && !mind && !corpses) return;
  if (
    [choice.INT, choice.SPT].some(
      (n) => n !== undefined && (!Number.isFinite(n) || n < 0),
    )
  )
    return;
  const raw = fields?.Koszt ?? "";
  const options = costChoices(raw);
  let cost = mechanics?.cost;
  if (options) {
    if (cost || !choice.variant) return;
    cost = options.find((o) => o.id === choice.variant)?.cost;
  } else if (choice.variant) return;
  if (!cost) {
    const { targets, INT, SPT } = choice;
    if (id === "ability:swiatlo:swiatlo_meczennikow" && SPT !== undefined) {
      cost = [{ resource: "health", amount: 2 + Math.floor(SPT / 20) }];
    } else {
      if (!mind && !corpses) return;
      const max = mind
        ? Math.floor((INT ?? 0) / 10)
        : SPT === undefined
          ? 0
          : 2 + Math.floor(SPT / 20);
      if (
        !targets ||
        !Number.isSafeInteger(targets) ||
        targets < 1 ||
        targets > max
      )
        return;
      cost = parseCost(raw.split(" (")[0])?.map((c) => ({
        ...c,
        amount: c.amount * targets,
      }));
    }
  }
  if (!cost) return;
  const cooldown = mechanics?.cooldown;
  let limit: Limit | undefined;
  if (cooldown?.unit === "turn") limit = cooldown.every;
  else if (cooldown?.unit === "day" && cooldown.every === 1) limit = "day";
  else if (fields?.Odnowienie === "raz na walkę") limit = "fight";
  else if (cooldown || fields?.Odnowienie) return;
  return {
    id,
    cost,
    certain: /^pewne$/i.test(fields?.Szansa ?? ""),
    time: "free" in cast ? 0 : cast.turns,
    limit,
  };
}

export type Decision =
  | { kind: "cast"; attempt: Attempt; outcome: Outcome; dealtDamage?: boolean }
  | { kind: "basicMelee"; dealtDamage: boolean }
  | { kind: "damageTaken"; amount: number; berserker: boolean }
  | { kind: "enemyDown"; distance: number; turnsSinceDamage: number }
  | { kind: "correctTime"; spent: number }
  | { kind: "nextTurn" | "endFight" | "nextDay" };

export interface Trial {
  pools: Pools;
  spent: number;
  elapsed: number;
  turn: number;
  limits: Map<string, Limit>;
  /** Effect turns including the current turn. */
  effects: Map<string, number>;
}
export interface Setup {
  initial: Pools;
  maxima: Pools;
  owned: ReadonlySet<string>;
}

const loa = "ability:sethrakowie:dzieci_loa_blyskawic";
const rhythm = "ability:ksiega_pojedynkow:rytm_walki";
const weakPoint = "ability:ksiega_pojedynkow:w_slaby_punkt";
const berserker = "ability:furia:stan_berserkera";
const meleeRage = [
  "ability:furia:gniew",
  "ability:ksiega_pojedynkow:temperament",
  "ability:ksiega_harpunnika:zasoby_morz",
];

/** Handbook, Niepowodzenie w rzucaniu zdolności. Round the loss down, not the refund. */
export function lossOnFailure(resource: ResourceId, amount: number) {
  return resource === "health" || resource === "energy"
    ? Math.floor(amount / 2)
    : amount;
}

function tick<T extends Limit>(timers: Map<string, T>) {
  for (const [id, left] of timers) {
    if (typeof left !== "number") continue;
    if (left <= 1) timers.delete(id);
    else timers.set(id, (left - 1) as T);
  }
}

/** Ask only if the answer changes the accounting. A hit can still be absorbed. */
export function relevantOutcomes(attempt: Attempt) {
  if (attempt.certain) return [];
  if (attempt.id === weakPoint)
    return ["miss", "damage", "criticalDamage"] as const;
  if (
    attempt.id === rhythm ||
    attempt.limit === "fight" ||
    attempt.limit === "day" ||
    (typeof attempt.limit === "number" && attempt.limit > 1) ||
    attempt.cost.some((c) => lossOnFailure(c.resource, c.amount) !== c.amount)
  )
    return ["success", "fail"] as const;
  return [];
}

/**
 * Correct or remove a decision by replaying the edited list from the opening
 * snapshot. This also undoes capped gains, changed cooldowns and ended effects.
 * Invalid edits fail as a whole instead of leaving a partially paid action.
 */
export function replay(
  { initial, maxima, owned }: Setup,
  decisions: readonly Decision[],
): Trial {
  const pools = { ...initial };
  const state: Trial = {
    pools,
    turn: 1,
    elapsed: 0,
    spent: 0,
    limits: new Map(),
    effects: new Map(),
  };
  function change(id: ResourceId, by: number) {
    const value = pools[id];
    if (value === undefined || !Number.isFinite(by))
      throw Error(`Unknown pool or amount: ${id}`);
    if (by < 0 && id !== "health" && value + by < 0)
      throw Error(`Insufficient ${id}`);
    pools[id] =
      by > 0
        ? Math.max(
            value,
            Math.min(maxima[id] ?? Number.POSITIVE_INFINITY, value + by),
          )
        : value + by;
  }
  function pay(action: Attempt, failed: boolean) {
    if (state.limits.has(action.id)) throw Error(`Unavailable: ${action.id}`);
    if (!owned.has(action.id)) throw Error(`Unowned: ${action.id}`);
    if (!Number.isFinite(action.time) || action.time < 0)
      throw Error("Invalid action time");
    state.elapsed += action.time;
    const sums: Pools = {};
    for (const { resource, amount } of action.cost) {
      if (!Number.isFinite(amount) || amount < 0) throw Error("Invalid cost");
      sums[resource] = (sums[resource] ?? 0) + amount;
    }
    for (const [resource, full] of Object.entries(sums) as [
      ResourceId,
      number,
    ][]) {
      if (resource !== "health" && (pools[resource] ?? 0) < full)
        throw Error(`Insufficient ${resource}`);
      const paid = failed ? lossOnFailure(resource, full) : full;
      change(resource, -paid);
      if (resource === "energy" || resource === "rage") state.spent += paid;
    }
    if (action.limit !== undefined)
      state.limits.set(
        action.id,
        failed ? (typeof action.limit === "number" ? 1 : 5) : action.limit,
      );
  }
  for (const d of decisions) {
    switch (d.kind) {
      case "cast": {
        pay(d.attempt, d.outcome === "fail");
        if (d.outcome === "fail") break;
        if (d.attempt.id === weakPoint && d.dealtDamage)
          change("rage", d.outcome === "crit" ? 2 : 1);
        if (d.attempt.id === rhythm) state.effects.set(rhythm, 3);
        break;
      }
      case "basicMelee":
        state.elapsed += 0.5;
        if (d.dealtDamage && meleeRage.some((id) => owned.has(id)))
          change("rage", 1);
        break;
      case "damageTaken":
        if (!Number.isFinite(d.amount) || d.amount < 0)
          throw Error("Invalid damage");
        change("health", -d.amount);
        if (d.amount > 0 && d.berserker && owned.has(berserker))
          change("rage", 1);
        break;
      case "enemyDown":
        if (
          owned.has("pathOption:wojownik:berserker:3:rzez") &&
          d.distance >= 0 &&
          d.distance <= 5 &&
          d.turnsSinceDamage >= 0 &&
          d.turnsSinceDamage < 3
        )
          change("rage", 2);
        break;
      case "correctTime":
        if (!Number.isFinite(d.spent) || d.spent < 0)
          throw Error("Invalid elapsed time");
        state.elapsed = d.spent;
        break;
      case "nextTurn":
        if (owned.has(loa) && state.spent >= 3) change("voltage", 1);
        state.elapsed = state.spent = 0;
        state.turn++;
        tick(state.effects);
        tick(state.limits);
        break;
      case "endFight":
        state.elapsed = state.spent = 0;
        state.effects.clear();
        if (pools.voltage !== undefined) pools.voltage = 0;
        if (pools.rage !== undefined) pools.rage = 0;
        for (const [id, limit] of state.limits)
          if (limit === "fight") state.limits.delete(id);
        break;
      case "nextDay":
        for (const [id, limit] of state.limits)
          if (limit === "day") state.limits.delete(id);
        break;
    }
  }
  return state;
}
