/**
 * Why: counts what a character regains when a fight starts, at the start and end of its turn and while time passes:
 * the pools' own rules (Energia, Gniew, Moc Runiczna, Triumf) plus RENEWAL_RULES. What depends on something only the
 * player knows is owed until they answer (`openQuestions`, `answerStep`). Pure and shared, so the API that writes the
 * save and the sheet that asks cannot disagree.
 * Use in: apps/api (campaignRoutes) and apps/web (the question, the player's own "time passes").
 * Keep out: storage, HTTP, texts, and points that come from using abilities, hits, upkeep or items.
 */
import {
  HARPOON_ID,
  RAGE_ID,
  RENEWAL_RULES,
  type RenewalPool,
  type RenewalRule,
  TRIUMPH_ID,
  renewalRule,
} from "./renewalRules.ts";
import {
  type ResourceLimits,
  type ResourceValues,
  type SavedCharacter,
  isRagePool,
  readRenewalIds,
  readResourceLimits,
} from "./resources.ts";
import type { Participant, RenewalState } from "./state.ts";

export type PoolField =
  | "energy"
  | "secondPool"
  | "other"
  | "stamina"
  | "health"
  | "destinyPoints"
  | "preparationPoints";

export interface RenewalFacts {
  current: Record<PoolField, number>;
  limits: ResourceLimits | null;
  /** Which field of the save holds which pool. A pool the character lacks, or has no place for, is absent. */
  pools: Partial<Record<"energy" | "rage" | "runic" | "triumph", PoolField>>;
  /** Owned handbook entries that matter here (`renewalIds` in the save's meta). */
  ids: ReadonlySet<string>;
}

/** What the extra resource is, by the name on the sheet. */
export const extraPool = (name: string) => {
  const key = name.trim().toLocaleLowerCase("pl-PL");
  if (/^(punkty )?gniewu?$/.test(key)) return "rage";
  if (/^(punkty )?energi[ai]$/.test(key)) return "energy";
  if (/^(moc runiczna|energia runiczna|mr)$/.test(key)) return "runic";
  if (key === "triumf") return "triumph";
  return null;
};

export const renewalFacts = (
  character: unknown,
  limits: ResourceLimits | null,
  ids: Iterable<string>,
): RenewalFacts | null => {
  const resources = (character as SavedCharacter | null)?.resources;
  if (!resources) return null;
  const owned = new Set(ids);
  const main = isRagePool(character) ? "rage" : "energy";
  const pools: RenewalFacts["pools"] = { [main]: "energy" };
  if (typeof resources.secondPool === "number")
    pools[main === "rage" ? "energy" : "rage"] = "secondPool";
  const extra = extraPool(resources.other?.name ?? "");
  if (extra && !pools[extra]) pools[extra] = "other";
  return {
    current: {
      health: resources.health,
      energy: resources.energy ?? 0,
      secondPool: resources.secondPool ?? 0,
      stamina: resources.stamina ?? 0,
      other: resources.other?.current ?? 0,
      destinyPoints: resources.destinyPoints ?? 0,
      preparationPoints: resources.preparationPoints ?? 0,
    },
    limits: limits && {
      ...limits,
      other: limits.other ?? resources.other?.max,
    },
    pools,
    ids: owned,
  };
};

/** The facts of a stored save. */
export const savedRenewalFacts = (character: unknown, envelope: unknown) =>
  renewalFacts(
    character,
    readResourceLimits(envelope),
    readRenewalIds(envelope),
  );

const maxOf = ({ limits }: RenewalFacts, field: PoolField) =>
  limits?.[field] ?? Number.POSITIVE_INFINITY;

/** Points that one source adds to a pool. */
interface RenewalLine {
  field: PoolField;
  amount: number;
}

/** Where the natural +1 of Energia goes: without Energia a warrior has it turned into Gniew (p. 252). */
const naturalField = ({ pools }: RenewalFacts): PoolField =>
  pools.energy ?? "energy";

const linesOf = (rule: RenewalRule, facts: RenewalFacts): RenewalLine[] => {
  if (rule.holdsNatural) return [{ field: naturalField(facts), amount: 1 }];
  const fields: Record<RenewalPool, PoolField | undefined> = {
    main: "energy",
    energy: facts.pools.energy,
    rage: facts.pools.rage,
    destinyPoints: "destinyPoints",
  };
  return Object.entries(rule.gain ?? {}).flatMap(([pool, amount]) => {
    const field = fields[pool as RenewalPool];
    return field ? [{ field, amount }] : [];
  });
};

/** A pool the rule gives to has room for more. */
const hasRoom = (rule: RenewalRule, facts: RenewalFacts) =>
  linesOf(rule, facts).some(
    ({ field }) => facts.current[field] < maxOf(facts, field),
  );

type Subject = Pick<Participant, "renewal">;

const ownedRules = ({ ids }: RenewalFacts, use: RenewalRule["use"]) =>
  RENEWAL_RULES.filter((rule) => rule.use === use && ids.has(rule.id));

const isPaidBy = (rule: RenewalRule, yes: boolean) =>
  yes === (rule.paidBy !== "no");

/** The rules that count now without asking: certain ones, and those answered for the day. */
const activeRules = ({ renewal }: Subject, facts: RenewalFacts) => [
  ...ownedRules(facts, "auto"),
  ...ownedRules(facts, "day").filter((rule) => {
    const answer = renewal?.answers?.[rule.id];
    return answer !== undefined && isPaidBy(rule, answer);
  }),
];

const unansweredToday = ({ renewal }: Subject, facts: RenewalFacts) =>
  ownedRules(facts, "day").filter(
    ({ id }) => renewal?.answers?.[id] === undefined,
  );

/** What the app needs to ask the player now: the day's questions, then those of a turn that has points waiting. */
export const openQuestions = (
  subject: Subject,
  facts: RenewalFacts,
): RenewalRule[] => [
  ...unansweredToday(subject, facts),
  ...ownedRules(facts, "turn").filter(({ id }) => subject.renewal?.owed?.[id]),
];

/** Everything certain that the character regains at the start or the end of its turn. */
export const turnLines = (
  at: "start" | "end",
  subject: Subject,
  facts: RenewalFacts,
): RenewalLine[] => {
  const { pools, current, ids } = facts;
  const base: RenewalLine[] = [];
  if (at === "start") {
    if (pools.energy) base.push({ field: pools.energy, amount: 1 });
    // A second pool of Gniew without the ability „Gniew” fills only from hits (Łotr's „Temperament”).
    if (
      pools.rage === "energy" ||
      (pools.rage && (ids.has(RAGE_ID) || ids.has(HARPOON_ID)))
    )
      base.push({ field: pools.rage, amount: 1 });
  } else if (pools.runic) {
    base.push({ field: pools.runic, amount: 1 });
  }
  const isHeld =
    at === "start" &&
    ownedRules(facts, "turn").some(({ holdsNatural }) => holdsNatural);
  const natural = naturalField(facts);

  return [
    ...base.filter(({ field }) => !(isHeld && field === natural)),
    ...activeRules(subject, facts)
      .filter(
        (rule) =>
          rule.at === at &&
          (!rule.lowHealth || current.health <= maxOf(facts, "health") / 3) &&
          (!rule.missing ||
            ((subject.renewal?.used?.[rule.id] ?? 0) < rule.missing &&
              hasRoom(rule, facts))),
      )
      .flatMap((rule) => linesOf(rule, facts)),
  ];
};

/** Sums the lines pool by pool; a gain stops at the maximum and never lowers a value above it. */
const applied = (
  lines: readonly RenewalLine[],
  facts: RenewalFacts,
): ResourceValues => {
  const sums = new Map<PoolField, number>();
  for (const { field, amount } of lines)
    sums.set(field, (sums.get(field) ?? 0) + amount);
  const values: ResourceValues = {};
  for (const [field, amount] of sums) {
    const to = Math.min(facts.current[field] + amount, maxOf(facts, field));
    if (to > facts.current[field]) values[field] = to;
  }
  return values;
};

const withValues = (
  facts: RenewalFacts,
  values: ResourceValues,
): RenewalFacts => ({ ...facts, current: { ...facts.current, ...values } });

/** What the values add, on top of what this turn has given already. */
const gainsOf = (
  values: ResourceValues,
  { current }: RenewalFacts,
  before: RenewalState["gained"] = {},
): RenewalState["gained"] => {
  const gained = { ...before };
  for (const [key, value] of Object.entries(values)) {
    const field = key as PoolField;
    gained[field] = (gained[field] ?? 0) + value - current[field];
  }
  return Object.keys(gained).length ? gained : undefined;
};

/** Resource changes and the participant's new renewal state after one event. */
export interface RenewalStep {
  values: ResourceValues;
  renewal: RenewalState;
}

/** Whether the start of a fight changes anything for the character. */
export const opensFight = (facts: RenewalFacts) =>
  !!facts.pools.runic ||
  ownedRules(facts, "auto").some(({ at }) => at === "fightStart");

/** The start of a fight: opening Gniew, Moc Runiczna and the like. Once per fight. */
export const fightStartStep = (
  { renewal = {} }: Subject,
  facts: RenewalFacts,
): RenewalStep => {
  if (renewal.started) return { values: {}, renewal };
  const rules = ownedRules(facts, "auto").filter(
    ({ at }) => at === "fightStart",
  );
  const values = applied(
    rules.flatMap((rule) => linesOf(rule, facts)),
    facts,
  );
  const { runic } = facts.pools;
  const runicMax = runic && maxOf(facts, runic);
  if (runic && runicMax !== undefined && Number.isFinite(runicMax)) {
    const opening = rules.some(({ fullRunic }) => fullRunic)
      ? runicMax
      : Math.floor(runicMax / 2);
    if (opening !== facts.current[runic]) values[runic] = opening;
  }
  return { values, renewal: { ...renewal, started: true } };
};

/** One more turn owed by each of these rules, until the player answers. */
const owing = (
  rules: readonly RenewalRule[],
  owed: RenewalState["owed"],
): Pick<RenewalState, "owed"> => {
  if (!rules.length) return owed ? { owed } : {};
  const next = { ...owed };
  for (const { id } of rules) next[id] = (next[id] ?? 0) + 1;
  return { owed: next };
};

/** The turn's questions worth asking: after the certain points the pool still has room. */
const turnQuestions = (
  at: "start" | "end",
  facts: RenewalFacts,
  values: ResourceValues,
) => {
  const after = withValues(facts, values);
  return ownedRules(facts, "turn").filter(
    (rule) => rule.at === at && hasRoom(rule, after),
  );
};

/** The start of the character's turn. The same round is counted once, however often the turn comes back to it. */
export const turnStartStep = (
  subject: Subject,
  facts: RenewalFacts,
  round: number,
): RenewalStep => {
  const { renewal = {} } = subject;
  if (renewal.round === round) return { values: {}, renewal };
  const values = applied(turnLines("start", subject, facts), facts);

  const used = { ...renewal.used };
  const canUse = (rule: RenewalRule) =>
    hasRoom(rule, facts) &&
    (!rule.missing || (used[rule.id] ?? 0) < rule.missing);
  const waiting = unansweredToday(subject, facts).filter(canUse);
  for (const rule of [
    ...activeRules(subject, facts).filter(canUse),
    ...waiting,
  ])
    if (rule.missing) used[rule.id] = (used[rule.id] ?? 0) + 1;

  const { gained: _gained, owed, ...rest } = renewal;
  const gained = gainsOf(values, facts);
  return {
    values,
    renewal: {
      ...rest,
      round,
      ...(Object.keys(used).length ? { used } : {}),
      ...owing([...waiting, ...turnQuestions("start", facts, values)], owed),
      ...(gained ? { gained } : {}),
    },
  };
};

export const turnEndStep = (
  subject: Subject,
  facts: RenewalFacts,
): RenewalStep => {
  const { gained: _gained, owed, ...rest } = subject.renewal ?? {};
  const values = applied(turnLines("end", subject, facts), facts);
  return {
    values,
    renewal: { ...rest, ...owing(turnQuestions("end", facts, values), owed) },
  };
};

/** The renewal state once the question is answered: nothing owed for it, and the day's answer remembered. */
export const renewalAnswered = (
  { owed: before, ...rest }: RenewalState,
  ruleId: string,
  yes: boolean,
): RenewalState => {
  const { [ruleId]: _turns, ...owed } = before ?? {};
  return {
    ...rest,
    ...(renewalRule(ruleId)?.use === "day"
      ? { answers: { ...rest.answers, [ruleId]: yes } }
      : {}),
    ...(Object.keys(owed).length ? { owed } : {}),
  };
};

/**
 * The player answered. The turns that waited for it got only the certain part, so the paying answer adds the rest,
 * once: answering clears what is owed.
 */
export const answerStep = (
  { renewal = {} }: Subject,
  facts: RenewalFacts,
  ruleId: string,
  yes: boolean,
): RenewalStep => {
  const rule = renewalRule(ruleId);
  const turns = renewal.owed?.[ruleId] ?? 0;
  const values =
    rule && turns && isPaidBy(rule, yes)
      ? applied(
          linesOf(rule, facts).map(({ field, amount }) => ({
            field,
            amount: amount * turns,
          })),
          facts,
        )
      : {};
  const answered = renewalAnswered(renewal, ruleId, yes);
  const gained =
    rule?.at === "start" ? gainsOf(values, facts, answered.gained) : undefined;
  // Another of the turn's questions has nothing left to give once the pool is full.
  const after = withValues(facts, values);
  const { owed: before, ...rest } = answered;
  const owed = Object.fromEntries(
    Object.entries(before ?? {}).filter(([id]) => {
      const other = renewalRule(id);
      return other && (other.use === "day" || hasRoom(other, after));
    }),
  );
  return {
    values,
    renewal: {
      ...rest,
      ...(gained ? { gained } : {}),
      ...(Object.keys(owed).length ? { owed } : {}),
    },
  };
};

/** „Poza walką Gniew zawsze wynosi 0.” */
export const fightEndValues = ({
  pools,
  current,
}: RenewalFacts): ResourceValues =>
  pools.rage && current[pools.rage] > 0 ? { [pools.rage]: 0 } : {};

const TURNS_PER_MINUTE = 10;
const MINUTES_PER_HEALTH = 8 * 60;
const MINUTES_PER_TRIUMPH = 30;
export const MAX_TIME_MINUTES = 7 * 24 * 60;

export interface Elapsed {
  minutes: number;
  newDay: boolean;
  /** Przeznaczenie comes back every session, not with time. */
  newSession?: boolean;
}

export function parseTimePassed(body: unknown): Elapsed | null {
  const {
    minutes,
    newDay = false,
    newSession = false,
  } = (body ?? {}) as Record<keyof Elapsed, unknown>;
  return typeof minutes === "number" &&
    Number.isInteger(minutes) &&
    minutes >= 0 &&
    minutes <= MAX_TIME_MINUTES &&
    typeof newDay === "boolean" &&
    typeof newSession === "boolean" &&
    (minutes > 0 || newDay || newSession)
    ? { minutes, newDay, ...(newSession ? { newSession } : {}) }
    : null;
}

/**
 * What time gives back. `clock` is how many minutes had passed before, so eight separate hours heal as much as one
 * night: Zdrowie comes every 8 hours and Triumf every 30 minutes of the campaign's time.
 */
export function timePassedValues(
  facts: RenewalFacts,
  { minutes, newDay, newSession }: Elapsed,
  clock = 0,
): ResourceValues {
  const values: ResourceValues = fightEndValues(facts);
  if (!facts.limits) return values;
  const { pools, current } = facts;
  const every = (step: number) => Math.floor(((clock % step) + minutes) / step);

  const restore = (field: PoolField | undefined, amount: number) => {
    if (!field) return;
    const next = Math.min(current[field] + amount, maxOf(facts, field));
    if (next > current[field] && Number.isFinite(next)) values[field] = next;
  };
  restore(pools.energy, minutes * TURNS_PER_MINUTE);
  restore("stamina", minutes);
  restore("health", every(MINUTES_PER_HEALTH));
  if (facts.ids.has(TRIUMPH_ID))
    restore(pools.triumph, every(MINUTES_PER_TRIUMPH));
  if (newDay) restore("preparationPoints", facts.limits.preparationPoints);
  if (newSession && facts.limits.destinyPoints !== undefined)
    restore("destinyPoints", facts.limits.destinyPoints);
  return values;
}

/** Around a fight only the day's answers stay: its counters start from nothing and mean nothing after it. */
export const renewalOutsideFight = (
  renewal: RenewalState | undefined,
): RenewalState | undefined =>
  renewal?.answers ? { answers: renewal.answers } : undefined;

/** A new day asks the daily questions again. */
export const renewalOnNewDay = ({
  answers: _answers,
  ...rest
}: RenewalState): RenewalState => rest;
