/**
 * Why: what one press of the "use" button does to the character: pays, remembers the use, turns a stance on.
 * Rules, handbook p. 10: a failure takes half of the Energia or Życie, rounded down. Own interpretation: every other
 * resource is paid in full, because the rule names only these two; `fullOnFail` is an ability that says so itself.
 * Use in: the "use" button (components/abilities/use/useTable). Pure. It never rolls: the player says how it went.
 */
import { withResourceValues } from "@/campaign/resourceValues";
import type { Character } from "@/types/character";
import type { ResourceField, ResourceValues } from "@wrpg/campaign";
import {
  type Moment,
  type UseRecord,
  type UseRecords,
  tidyRecord,
} from "./useStatus";
import { type OwnUse, type Price, inPool } from "./uses";

export type UseResult =
  | "success"
  | "failure"
  /** The turn's price of what is on. */
  | "upkeep"
  /** The test of keeping it up went wrong: it ends. */
  | "dropped"
  /** Turns it off, or stops the casting. */
  | "ended"
  /** Casting that takes more than a turn. */
  | "begun"
  /** The player knows better: it does not rest any more. */
  | "rested";

export interface Paid {
  pool: ResourceField;
  amount: number;
}

export const timesPrice = (prices: readonly Price[], times: number): Price[] =>
  prices.map((price) => ({ ...price, amount: price.amount * times }));

/** The price for so many targets, with what is paid once; the same resource is one number, never below 0. */
export const fullPrice = (
  { prices, once = [] }: Pick<OwnUse, "prices" | "once">,
  times: number,
): Price[] => {
  const sum = new Map<Price["resource"], Price>();
  for (const price of [...once, ...timesPrice(prices, times)])
    sum.set(price.resource, {
      ...price,
      amount: price.amount + (sum.get(price.resource)?.amount ?? 0),
    });
  return [...sum.values()].map((price) => ({
    ...price,
    amount: Math.max(0, price.amount),
  }));
};

/** What a result really costs. */
export const priceAfter = (
  use: Pick<OwnUse, "fullOnFail">,
  prices: readonly Price[],
  result: UseResult,
): Price[] =>
  prices.map((price) =>
    (result === "failure" || result === "dropped") &&
    !use.fullOnFail &&
    (price.resource === "energy" || price.resource === "health")
      ? { ...price, amount: Math.floor(price.amount / 2) }
      : price,
  );

/** What each pool gives: two prices may come from the same one. */
const paidFrom = (prices: readonly Price[]): Paid[] => {
  const pools = new Map<ResourceField, number>();
  for (const { pool, amount } of prices)
    if (pool && amount) pools.set(pool, (pools.get(pool) ?? 0) + amount);
  return [...pools].map(([pool, amount]) => ({ pool, amount }));
};

/** The first price the character cannot pay. */
export const shortOf = (
  character: Character,
  prices: readonly Price[],
): Paid | undefined =>
  paidFrom(prices).find(({ pool, amount }) => amount > inPool(character, pool));

const withRecord = (
  character: Character,
  key: string,
  record: UseRecord | undefined,
): Character => {
  const { [key]: _old, ...rest } = character.uses ?? {};
  const uses: UseRecords = record ? { ...rest, [key]: record } : rest;
  return { ...character, uses: Object.keys(uses).length ? uses : undefined };
};

const recordAfter = (
  { limits, stays, isStance, againOnFail, option }: OwnUse,
  record: UseRecord,
  result: UseResult,
  now: Moment,
): UseRecord => {
  const { on, cast, ...rest } = record;
  switch (result) {
    case "begun":
      return { ...record, cast: now };
    case "failure":
      return {
        ...rest,
        ...(on ? { on } : {}),
        ...(againOnFail ? {} : { failed: now }),
      };
    case "upkeep":
      return on ? { ...record, on: { ...on, paid: now } } : record;
    case "dropped":
    case "ended":
      return cast && !on ? rest : { ...rest, ...(cast ? { cast } : {}) };
    case "rested":
      return on ? { on } : {};
    case "success":
      return {
        ...(limits.length ? { log: [...(record.log ?? []), now] } : {}),
        ...(stays && !isStance
          ? {
              on: {
                at: now,
                paid: now,
                ...(stays.turns ? { turns: stays.turns } : {}),
                ...(stays.minutes ? { minutes: stays.minutes } : {}),
                ...(option ? { option } : {}),
              },
            }
          : {}),
      };
  }
};

/** What has to be known to take one use back. */
export interface Undo {
  key: string;
  paid: Paid[];
  record?: UseRecord;
  stanceId?: string;
}

/** `prices`: the full price of this use, already times the targets. */
export const applyUse = (
  character: Character,
  use: OwnUse,
  result: UseResult,
  prices: readonly Price[],
  now: Moment,
): { character: Character; undo: Undo } => {
  const paid = paidFrom(priceAfter(use, prices, result));
  const record = character.uses?.[use.key];
  const undo: Undo = {
    key: use.key,
    paid,
    ...(record ? { record } : {}),
    ...(character.activeStanceId ? { stanceId: character.activeStanceId } : {}),
  };
  const next = withRecord(
    character,
    use.key,
    tidyRecord(use, recordAfter(use, record ?? {}, result, now), now),
  );
  const turned =
    use.isStance && (result === "success" || result === "ended")
      ? {
          ...next,
          activeStanceId: result === "success" ? use.abilityId : undefined,
        }
      : next;
  return { character: withPoints(turned, paid, -1), undo };
};

const withPoints = (character: Character, paid: Paid[], sign: 1 | -1) => {
  if (!paid.length) return character;
  const values: ResourceValues = {};
  for (const { pool, amount } of paid)
    values[pool] = inPool(character, pool) + sign * amount;
  return withResourceValues(character, values);
};

/** Gives back what was paid, whatever else has changed in the pools since. */
export const undoUse = (
  character: Character,
  { key, paid, record, stanceId }: Undo,
): Character =>
  withPoints(
    { ...withRecord(character, key, record), activeStanceId: stanceId },
    paid,
    1,
  );
