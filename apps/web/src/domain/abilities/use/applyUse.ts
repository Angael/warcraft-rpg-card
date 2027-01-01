/**
 * Why: what one press of the "use" button does to the character: pays, remembers the use, turns a stance on.
 * Rules, handbook p. 10: a failure takes half of the Energia or Życie, rounded down. Own interpretation: every other
 * resource is paid in full, because the rule names only these two; `fullOnFail` is an ability that says so itself.
 * Use in: the "use" button (components/abilities/use/useTable). Pure. It never rolls: the player says how it went.
 */
import { withResourceValues } from "@/campaign/resourceValues";
import { afterEvent, hasCharges } from "@/domain/abilities/charges/charges";
import {
  type Made,
  type Moved,
  type Pool,
  giveCoinsBack,
  putBack,
  putIntoPack,
  takeFromStore,
  thingOf,
} from "@/domain/abilities/things/things";
import { updateAlchemyPreparationPoints } from "@/domain/character/mutations/alchemy";
import type { Character } from "@/types/character";
import {
  type ResourceField,
  type ResourceValues,
  customField,
  customIdOf,
} from "@wrpg/campaign";
import { leavingForm, usesInForm } from "./forms";
import {
  type Moment,
  type UseRecord,
  type UseRecords,
  tidyRecord,
  usesAfterHit,
  usesAt,
  usesProlonged,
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
  pool: Pool;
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
  const pools = new Map<Pool, number>();
  for (const { pool, amount } of prices)
    if (pool && amount) pools.set(pool, (pools.get(pool) ?? 0) + amount);
  return [...pools].map(([pool, amount]) => ({ pool, amount }));
};

/** The prices the character cannot pay. */
export const shortagesOf = (
  character: Character,
  prices: readonly Price[],
): Paid[] =>
  paidFrom(prices).filter(
    ({ pool, amount }) => amount > inPool(character, pool),
  );

export const isShortOf = (character: Character, prices: readonly Price[]) =>
  shortagesOf(character, prices).length > 0;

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
                ...(stays.hits ? { hits: stays.hits } : {}),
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
  /** Below zero: charges the use gave. */
  paid: Paid[];
  record?: UseRecord;
  stanceId?: string;
  tally?: Character["tally"];
  /** Things of the backpack taken and made. */
  moved?: Moved[];
  /** What a hit wore off or another form ended, all the records as they were. */
  uses?: UseRecords;
}

/** What the player said about a use. After a success: the damage dealt, or how many times the thing asked happened. */
export interface Said {
  /** The item to take first, when several would do. */
  itemId?: string;
  made?: Made;
  damage?: number;
  times?: number;
}

/** `prices`: the full price of this use, already times the targets. */
export const applyUse = (
  character: Character,
  use: OwnUse,
  result: UseResult,
  prices: readonly Price[],
  now: Moment,
  said: Said = {},
): { character: Character; undo: Undo } => {
  const paid = paidFrom(priceAfter(use, prices, result));
  const record = character.uses?.[use.key];
  const undo: Undo = {
    key: use.key,
    paid,
    ...(record ? { record } : {}),
    ...(character.activeStanceId ? { stanceId: character.activeStanceId } : {}),
    ...(character.tally ? { tally: character.tally } : {}),
  };
  const uses =
    use.stays && result === "success"
      ? usesInForm(character.uses, use.key)
      : character.uses;
  const next = leavingForm(
    character,
    withRecord(
      { ...character, uses },
      use.key,
      tidyRecord(use, recordAfter(use, record ?? {}, result, now), now),
    ),
  );
  const turned =
    use.isStance && (result === "success" || result === "ended")
      ? {
          ...next,
          activeStanceId: result === "success" ? use.abilityId : undefined,
        }
      : next;
  const store = takeFromStore(turned, paid, said.itemId);
  const pack =
    result === "success" && said.made
      ? putIntoPack(store.character, said.made)
      : undefined;
  const moved = [...store.moved, ...(pack?.moved ?? [])];
  if (moved.length) undo.moved = moved;
  // A shot is lost with its poison even when it misses; a blade keeps it for the next hit.
  const isWorn =
    use.attack &&
    character.uses &&
    (result === "success" || (result === "failure" && use.attack === "shot"));
  const isProlonging = use.prolongs && result === "success";
  if (isWorn || isProlonging || uses !== character.uses)
    undo.uses = character.uses ?? {};
  const spent = withPoints(pack?.character ?? store.character, paid, -1);
  // A form turned on or off may lower a maximum, and what no longer fits is lost.
  if (use.stays || use.isStance)
    undo.paid = [
      ...paid,
      ...cutFrom(character, withResourceValues(spent, {}), paid),
    ];
  const done = isWorn
    ? { ...spent, uses: usesAfterHit(spent.uses) }
    : use.prolongs && isProlonging
      ? // What has run out by now is not brought back.
        { ...spent, uses: usesProlonged(usesAt(spent.uses, now), use.prolongs) }
      : spent;
  const isUse = result === "success" || result === "failure";
  if (!isUse && result !== "upkeep" && result !== "dropped")
    return { character: done, undo };
  const counted = afterEvent(
    seenAt(done, now),
    use.attack
      ? {
          kind: "attack",
          with: use.attack,
          damage: result === "success" ? (said.damage ?? 0) : 0,
        }
      : {
          kind: "use",
          // Keeping something up is no use of it: only its price counts.
          abilityId: isUse ? use.abilityId : "",
          isSuccess: result === "success",
          damage: said.damage,
          times: said.times,
          spent: paid.reduce(
            (sum, { pool, amount }) =>
              pool === "energy" || pool === "rage" ? sum + amount : sum,
            0,
          ),
          isLifePaid: paid.some(({ pool }) => pool === "health"),
          takes: paid.flatMap(({ pool }) => customIdOf(pool) ?? []),
        },
  );
  return {
    character: counted,
    undo: { ...undo, paid: [...undo.paid, ...chargesPaid(done, counted)] },
  };
};

/** Out of a fight the save learns the moment from uses, or a day's points would come back twice after a reload. */
const seenAt = (character: Character, { fight, clock, day }: Moment) =>
  fight === undefined && hasCharges(character)
    ? {
        ...character,
        tally: {
          ...character.tally,
          at: { ...character.tally?.at, clock, day },
        },
      }
    : character;

const POOLS = [
  "health",
  "energy",
  "rage",
  "stamina",
  "preparationPoints",
] as const;

/** What the pools lost over the price. */
const cutFrom = (
  before: Character,
  after: Character,
  paid: readonly Paid[],
): Paid[] =>
  POOLS.flatMap((pool) => {
    const price = paid.find((it) => it.pool === pool)?.amount ?? 0;
    const amount = inPool(before, pool) - inPool(after, pool) - price;
    return amount > 0 ? [{ pool, amount }] : [];
  });

/** What the charges changed by, as if paid. */
const chargesPaid = (before: Character, after: Character): Paid[] =>
  after.resources.custom.flatMap(({ id, current }) => {
    const was = before.resources.custom.find((it) => it.id === id)?.current;
    return was === undefined || was === current
      ? []
      : [{ pool: customField(id), amount: was - current }];
  });

const isResource = (pool: Pool): pool is ResourceField =>
  !thingOf(pool) &&
  !pool.startsWith("coin:") &&
  pool !== "alchemyPreparationPoints";

const withPoints = (character: Character, paid: Paid[], sign: 1 | -1) => {
  if (!paid.length) return character;
  const values: ResourceValues = {};
  for (const { pool, amount } of paid)
    if (isResource(pool))
      // The same pool may be here twice: its price and what a lower maximum cut.
      values[pool] = (values[pool] ?? inPool(character, pool)) + sign * amount;
  const next = withResourceValues(character, values);
  const alchemy = paid.find(({ pool }) => pool === "alchemyPreparationPoints");
  return alchemy
    ? updateAlchemyPreparationPoints(
        next,
        next.alchemy.alchemyPreparationPoints + sign * alchemy.amount,
      )
    : next;
};

/** Gives back what was paid, whatever else has changed in the pools since. */
export const undoUse = (
  character: Character,
  { key, paid, record, stanceId, tally, moved = [], uses }: Undo,
): Character =>
  withPoints(
    {
      ...giveCoinsBack(
        putBack(withRecord(character, key, record), moved),
        paid,
      ),
      ...(uses ? { uses } : {}),
      activeStanceId: stanceId,
      ...(tally || character.tally ? { tally } : {}),
    },
    paid,
    1,
  );
