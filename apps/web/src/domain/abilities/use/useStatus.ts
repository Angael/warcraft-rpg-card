/**
 * Why: whether an ability is ready, on, or resting now. The save keeps only when it was used and what was switched on;
 * everything else is counted from that and the present moment, so nothing has to be ticked down.
 * Rules, handbook p. 10: after a failure an ability limited per turn or per some turns rests until the next turn, one
 * limited per fight or per day may be tried again after 5 turns. Own interpretation: per minute and per hour rest like
 * per day, and outside a fight, where no turns are counted, a failure and a limit in turns block nothing.
 * Use in: the "use" button, applyUse.ts, the save (cleanUses) and passing time on the sheet (usesAfterTime). Pure.
 */
import type { CampaignState, Participant } from "@wrpg/campaign";
import type { OwnUse } from "./uses";

/** The present, as uses are stamped with it. */
export interface Moment {
  /** Which fight of the campaign it is; absent outside one. */
  fight?: number;
  /** The character's own turn in this fight, counted from 1. */
  turn?: number;
  /** Minutes and days the campaign has passed. */
  clock: number;
  day: number;
}

export interface UseRecord {
  /** Successful uses, oldest first: only those a limit still counts. */
  log?: Moment[];
  failed?: Moment;
  on?: {
    at: Moment;
    paid: Moment;
    turns?: number;
    minutes?: number;
    /** Which of the prices it was used at: keeping it up may depend on it. */
    option?: string;
    /** Hits left before it wears off (poison on a weapon). */
    hits?: number;
  };
  /** Casting that takes more than a turn began. */
  cast?: Moment;
}
export type UseRecords = Record<string, UseRecord>;

export type UseStatus =
  /** `left` of `of` uses, when more than one is allowed. */
  | { kind: "ready"; left?: number; of?: number }
  | { kind: "casting"; left: number; of: number }
  /** `isAgain`: it may be used once more while this one lasts. */
  | {
      kind: "on";
      left?: number;
      of?: number;
      isDue?: boolean;
      isAgain?: boolean;
    }
  | { kind: "rest"; left?: number; of?: number; until?: string };

/** The turns a failed "once a fight" or "once a day" waits. */
const RETRY = 5;
const DAY = 24 * 60;

export const momentOf = (
  state: CampaignState | null,
  participant: Participant | null,
): Moment => {
  const time = { clock: state?.clock ?? 0, day: state?.days ?? 0 };
  if (!state?.combat || !participant?.inCombat) return time;
  const { round, activeId } = state.combat;
  const place = (key: string) =>
    state.participants.findIndex((p) => p.id === key);
  // Before its turn comes, a character is still in its turn of the round before.
  const isStarted = place(participant.id) <= place(activeId);
  return {
    ...time,
    fight: state.fights ?? 0,
    turn: isStarted ? round : round - 1,
  };
};

export const isSameTurn = (a: Moment, b: Moment) =>
  a.fight === b.fight &&
  a.turn === b.turn &&
  a.clock === b.clock &&
  a.day === b.day;

/** Turns since `then`; undefined when it was not in this fight. */
const turnsSince = (then: Moment, now: Moment): number | undefined => {
  if (now.fight === undefined || then.fight !== now.fight) return undefined;
  const turns = (now.turn ?? 0) - (then.turn ?? 0);
  return turns < 0 ? undefined : turns;
};

type Limit = OwnUse["limits"][number];

/** How much of the limit's time is left after a use at `then`: turns, minutes or days, 0 when it no longer counts. */
const leftOf = ({ every, unit }: Limit, then: Moment, now: Moment): number => {
  if (unit === "fight") return turnsSince(then, now) === undefined ? 0 : 1;
  if (unit === "turn") {
    const turns = turnsSince(then, now);
    return turns === undefined ? 0 : Math.max(0, every - turns);
  }
  const minutes = now.clock - then.clock;
  const days = now.day - then.day;
  // The sheet was moved to another campaign, whose time began later.
  if (minutes < 0 || days < 0) return 0;
  if (unit === "day")
    return minutes >= every * DAY ? 0 : Math.max(0, every - days);
  return days ? 0 : Math.max(0, every * (unit === "hour" ? 60 : 1) - minutes);
};

const inMinutes = (minutes: number) =>
  minutes % 60
    ? `Za ${minutes} min`
    : minutes === 60
      ? "Za godzinę"
      : `Za ${minutes / 60} godz.`;

const restOf = (limit: Limit, left: number): UseStatus =>
  limit.unit === "turn"
    ? { kind: "rest", left, of: limit.every }
    : {
        kind: "rest",
        until:
          limit.unit === "fight"
            ? "Po walce"
            : limit.unit === "day"
              ? left === 1
                ? "Jutro"
                : `Za ${left} dni`
              : inMinutes(left),
      };

/** What rests, of two that do: one without turns is the longer. */
const longer = (a: UseStatus | undefined, b: UseStatus): UseStatus => {
  if (a?.kind !== "rest" || b.kind !== "rest") return b;
  if (a.until) return a;
  return b.until || (b.left ?? 0) > (a.left ?? 0) ? b : a;
};

const limitStatus = (
  { limits }: OwnUse,
  { log = [], failed }: UseRecord,
  now: Moment,
): UseStatus => {
  let rest: UseStatus | undefined;
  let uses: { left: number; of: number } | undefined;
  for (const limit of limits) {
    const counted = log.flatMap((then) => leftOf(limit, then, now) || []);
    const left = limit.times - counted.length;
    // The oldest of the uses that fill the limit frees it.
    if (left <= 0)
      rest = longer(rest, restOf(limit, counted.at(-limit.times) ?? 1));
    else if (limit.times > 1 && (!uses || left < uses.left))
      uses = { left, of: limit.times };
  }
  const sinceFailure = failed && limits.length && turnsSince(failed, now);
  if (typeof sinceFailure === "number") {
    const wait = limits.some(({ unit }) => unit !== "turn") ? RETRY : 1;
    if (sinceFailure < wait)
      rest = longer(rest, {
        kind: "rest",
        left: wait - sinceFailure,
        of: wait,
      });
  }
  return rest ?? { kind: "ready", ...uses };
};

/** What is on now, or undefined when it has run out. */
const onStatus = (
  { stays }: OwnUse,
  on: NonNullable<UseRecord["on"]>,
  now: Moment,
): Extract<UseStatus, { kind: "on" }> | undefined => {
  if (on.minutes) {
    const passed = now.clock - on.at.clock;
    if (passed < 0 || passed >= on.minutes) return undefined;
  }
  const turns = turnsSince(on.at, now);
  if (on.turns) {
    // Cast outside a fight nobody counts its turns; a fight that begins or ends takes it away.
    if (
      on.at.fight !== now.fight ||
      (now.fight === undefined && now.clock > on.at.clock)
    )
      return undefined;
    if (turns !== undefined && turns >= on.turns) return undefined;
  }
  const sincePaid = turnsSince(on.paid, now);
  return {
    kind: "on",
    ...(on.turns && turns !== undefined
      ? { left: on.turns - turns, of: on.turns }
      : {}),
    // Kept up from before the fight: the first turn of it has to be paid too.
    ...(stays?.upkeep && !stays.each && now.turn && sincePaid !== 0
      ? { isDue: true }
      : {}),
  };
};

export const statusOf = (
  use: OwnUse,
  record: UseRecord | undefined,
  now: Moment,
  activeStanceId?: string,
): UseStatus => {
  if (use.isStance && activeStanceId === use.abilityId) return { kind: "on" };
  if (!record) return limitStatus(use, {}, now);
  const limit = limitStatus(use, record, now);
  const on = record.on && !use.isStance && onStatus(use, record.on, now);
  if (on)
    return !use.stays?.single && limit.kind === "ready"
      ? { ...on, isAgain: true }
      : on;
  if (record.cast && use.castTurns) {
    const turns = turnsSince(record.cast, now);
    if (turns !== undefined)
      return {
        kind: "casting",
        left: Math.max(0, use.castTurns - turns),
        of: use.castTurns,
      };
  }
  return limit;
};

/** The record without what no longer counts; undefined when nothing is left of it. */
export const tidyRecord = (
  use: OwnUse,
  record: UseRecord,
  now: Moment,
): UseRecord | undefined => {
  const log = record.log?.filter((then) =>
    use.limits.some((limit) => leftOf(limit, then, now) > 0),
  );
  const { failed, on, cast } = record;
  const next: UseRecord = {
    ...(log?.length ? { log } : {}),
    ...(failed && use.limits.length && turnsSince(failed, now) !== undefined
      ? { failed }
      : {}),
    ...(on && onStatus(use, on, now) ? { on } : {}),
    ...(cast && turnsSince(cast, now) !== undefined ? { cast } : {}),
  };
  return Object.keys(next).length ? next : undefined;
};

/** What a `on` record says alone: whether its turns or minutes have run out. */
const isOver = (on: NonNullable<UseRecord["on"]>, now: Moment) =>
  !onStatus({} as OwnUse, on, now);

/** Handbook ids of the abilities that are on: forms, strengthenings. What has run out is still here until usesAt. */
export const abilitiesOn = (uses: UseRecords | undefined): string[] => [
  ...new Set(
    Object.entries(uses ?? {}).flatMap(([key, { on }]) =>
      on ? [key.split("#")[0] ?? key] : [],
    ),
  ),
];

/** The records at the present moment, without what has run out; the same object when nothing has. */
export const usesAt = (
  uses: UseRecords | undefined,
  now: Moment,
): UseRecords | undefined => {
  if (!Object.values(uses ?? {}).some(({ on }) => on && isOver(on, now)))
    return uses;
  const left = Object.entries(uses ?? {}).flatMap(([key, record]) => {
    const { on, ...rest } = record;
    if (!on || !isOver(on, now)) return [[key, record] as const];
    return Object.keys(rest).length ? [[key, rest] as const] : [];
  });
  return left.length ? Object.fromEntries(left) : undefined;
};

/** Something that wears off with hits is on. */
export const isWearing = (uses: UseRecords | undefined) =>
  Object.values(uses ?? {}).some(({ on }) => on?.hits);

/** After a hit with the weapon: one less of each, or of `only`; the last one ends it. */
export const usesAfterHit = (
  uses: UseRecords | undefined,
  only?: string,
): UseRecords | undefined => {
  if (!uses || !isWearing(uses)) return uses;
  const left = Object.entries(uses).flatMap(([key, record]) => {
    const { on, ...rest } = record;
    if (!on?.hits || (only && key !== only)) return [[key, record] as const];
    if (on.hits > 1)
      return [[key, { ...rest, on: { ...on, hits: on.hits - 1 } }] as const];
    return Object.keys(rest).length ? [[key, rest] as const] : [];
  });
  return left.length ? Object.fromEntries(left) : undefined;
};

/** What is on of these abilities lasts so many turns longer. */
export const usesProlonged = (
  uses: UseRecords | undefined,
  { of, turns }: { of: readonly string[]; turns: number },
): UseRecords | undefined =>
  uses &&
  Object.fromEntries(
    Object.entries(uses).map(([key, record]) => [
      key,
      record.on?.turns && of.includes(key.split("#")[0] ?? key)
        ? { ...record, on: { ...record.on, turns: record.on.turns + turns } }
        : record,
    ]),
  );

/** Time that passes on the sheet alone, with no campaign clock to count it, moves the stamps back instead. */
export const usesAfterTime = (
  uses: UseRecords | undefined,
  { minutes, newDay }: { minutes: number; newDay: boolean },
): UseRecords | undefined => {
  if (!uses) return uses;
  const back = (then: Moment): Moment => ({
    ...then,
    clock: then.clock - minutes,
    day: then.day - (newDay ? 1 : 0),
  });
  return Object.fromEntries(
    Object.entries(uses).map(([key, { log, failed, on, cast }]) => [
      key,
      {
        ...(log ? { log: log.map(back) } : {}),
        ...(failed ? { failed: back(failed) } : {}),
        ...(on ? { on: { ...on, at: back(on.at), paid: back(on.paid) } } : {}),
        ...(cast ? { cast: back(cast) } : {}),
      },
    ]),
  );
};

const number = (value: unknown) =>
  typeof value === "number" && Number.isFinite(value) ? value : undefined;

const cleanMoment = (value: unknown): Moment | undefined => {
  if (!value || typeof value !== "object") return undefined;
  const { fight, turn, clock, day } = value as Record<string, unknown>;
  const cleanFight = number(fight);
  const cleanTurn = number(turn);
  return {
    ...(cleanFight === undefined ? {} : { fight: cleanFight }),
    ...(cleanTurn === undefined ? {} : { turn: cleanTurn }),
    clock: number(clock) ?? 0,
    day: number(day) ?? 0,
  };
};

/** The records of a save as they should be; undefined when there are none. */
export const cleanUses = (value: unknown): UseRecords | undefined => {
  if (!value || typeof value !== "object") return undefined;
  const entries = Object.entries(value as Record<string, unknown>).flatMap(
    ([key, raw]) => {
      if (!raw || typeof raw !== "object") return [];
      const { log, failed, on, cast } = raw as Record<string, unknown>;
      const uses = (Array.isArray(log) ? log : []).flatMap(
        (it) => cleanMoment(it) ?? [],
      );
      const lasting = (on ?? {}) as Record<string, unknown>;
      const at = cleanMoment(lasting.at);
      const failedAt = cleanMoment(failed);
      const castAt = cleanMoment(cast);
      const turns = number(lasting.turns);
      const minutes = number(lasting.minutes);
      const hits = number(lasting.hits);
      const record: UseRecord = {
        ...(uses.length ? { log: uses } : {}),
        ...(failedAt ? { failed: failedAt } : {}),
        ...(at
          ? {
              on: {
                at,
                paid: cleanMoment(lasting.paid) ?? at,
                ...(turns ? { turns } : {}),
                ...(minutes ? { minutes } : {}),
                ...(hits ? { hits } : {}),
                ...(typeof lasting.option === "string"
                  ? { option: lasting.option }
                  : {}),
              },
            }
          : {}),
        ...(castAt ? { cast: castAt } : {}),
      };
      return Object.keys(record).length ? [[key, record] as const] : [];
    },
  );
  return entries.length ? Object.fromEntries(entries) : undefined;
};
