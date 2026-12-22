/**
 * Why: counts what a character regains or pays when a fight starts, at the start and end of its turn and while time
 * passes: the pools' own rules (Energia, Gniew, Moc Runiczna, Triumf) plus RENEWAL_RULES. Pure and shared, so the API
 * that writes the save and the dialog that explains the sum cannot disagree.
 * Order: the gains add up, a block takes away what it stops, a doubling comes last. A number the player typed by hand
 * (`turnRenewal`) replaces everything the main pool would get at the start of the turn.
 * Use in: apps/api (campaignRoutes) and apps/web (Regeneracja dialog, the player's own "time passes").
 * Keep out: storage, HTTP, texts, and gains that need dice or events (the sheet reminds of them).
 */
import {
  HARPOON_ID,
  RAGE_ID,
  RENEWAL_RULES,
  RUNIC_ID,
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
const extraPool = (name: string) => {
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
  const extra = extraPool(resources.other?.name ?? "");
  if (extra && !pools[extra]) pools[extra] = "other";
  return {
    current: {
      health: resources.health,
      energy: resources.energy ?? 0,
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

/** Points added (or paid, below zero) by one source. `id` is a handbook entry, a rule, or "manual". */
export interface RenewalLine {
  id: string;
  field: PoolField;
  amount: number;
}
export const MANUAL_RENEWAL = "manual";
export const ENERGY_ID = "keyword:energia";

const fieldOf = (
  pool: RenewalPool,
  { pools }: RenewalFacts,
): PoolField | undefined =>
  pool === "main"
    ? "energy"
    : pool === "stamina" || pool === "health" || pool === "destinyPoints"
      ? pool
      : pools[pool];

const linesOf = (rule: RenewalRule, facts: RenewalFacts): RenewalLine[] => {
  const lines = Object.entries(rule.gain ?? {}).flatMap(([pool, amount]) => {
    const field = fieldOf(pool as RenewalPool, facts);
    return field ? [{ id: rule.id, field, amount }] : [];
  });
  const health = maxOf(facts, "health");
  if (rule.healthShare && Number.isFinite(health))
    lines.push({
      id: rule.id,
      field: "health",
      amount: Math.ceil(health * rule.healthShare),
    });
  return lines.map((line) =>
    rule.orHealth && line.field === facts.pools.energy && !facts.current.energy
      ? { ...line, field: "health" as const }
      : line,
  );
};

/** The pool a `missing` rule waits for is not full. */
const isLacking = (rule: RenewalRule, facts: RenewalFacts) =>
  linesOf(rule, facts).some(
    ({ field }) => facts.current[field] < maxOf(facts, field),
  );

const isOwned = ({ id, ownedWith }: RenewalRule, { ids }: RenewalFacts) =>
  ids.has(ownedWith ?? id);

/** The character's rules that need no switch, and the marks that are on. */
export const activeRules = (
  { renewal }: Pick<Participant, "renewal">,
  facts: RenewalFacts,
): RenewalRule[] => [
  ...RENEWAL_RULES.filter(
    (rule) =>
      (rule.use === "auto" && isOwned(rule, facts)) ||
      (rule.use === "ask" &&
        isOwned(rule, facts) &&
        renewal?.answers?.[rule.id] === true),
  ),
  ...(renewal?.on ?? []).flatMap(({ id }) => renewalRule(id) ?? []),
];

/** Questions the character's rules ask, still without an answer. */
export const openQuestions = (
  { renewal }: Pick<Participant, "renewal">,
  { ids }: Pick<RenewalFacts, "ids">,
): RenewalRule[] =>
  RENEWAL_RULES.filter(
    ({ use, id }) =>
      use === "ask" && ids.has(id) && renewal?.answers?.[id] === undefined,
  );

/** Everything the character regains and pays at the start or end of its turn, source by source. */
export const turnLines = (
  at: "start" | "end",
  participant: Pick<Participant, "renewal" | "turnRenewal">,
  facts: RenewalFacts,
): RenewalLine[] => {
  const { pools, current, ids } = facts;
  const rules = activeRules(participant, facts);
  const isActive = (rule: RenewalRule) =>
    rule.at === at &&
    (!rule.lowHealth || current.health <= maxOf(facts, "health") / 3) &&
    (!rule.minRage || (!!pools.rage && current[pools.rage] >= rule.minRage)) &&
    (!rule.missing ||
      ((participant.renewal?.used?.[rule.id] ?? 0) < rule.missing &&
        isLacking(rule, facts)));

  const base: RenewalLine[] = [];
  if (at === "start") {
    if (pools.energy)
      base.push({ id: ENERGY_ID, field: pools.energy, amount: 1 });
    // A second pool of Gniew without the ability „Gniew” fills only from hits (Łotr's „Temperament”).
    if (
      pools.rage === "energy" ||
      (pools.rage && (ids.has(RAGE_ID) || ids.has(HARPOON_ID)))
    )
      base.push({ id: RAGE_ID, field: pools.rage, amount: 1 });
  } else if (pools.runic) {
    base.push({ id: RUNIC_ID, field: pools.runic, amount: 1 });
  }

  const blocks = new Set(rules.flatMap(({ block }) => block ?? []));
  const doubles = new Set(rules.flatMap(({ double }) => double ?? []));
  // Without Energia of its own a warrior has it turned into Gniew (p. 252), so a block stops that.
  const energyField = pools.energy ?? "energy";
  const allBlocked =
    blocks.has("all") || (at === "start" && blocks.has("start"));
  const isGain = ({ amount }: RenewalLine) => amount > 0;

  const lines = [
    ...base
      .filter(({ field }) => !(blocks.size && field === energyField))
      .map((line) =>
        doubles.has("base") && line.field === pools.energy
          ? { ...line, amount: line.amount * 2 }
          : line,
      ),
    ...rules
      .filter(isActive)
      .flatMap((rule) => linesOf(rule, facts))
      .filter(
        (line) => !(allBlocked && isGain(line) && line.field === energyField),
      )
      .map((line) =>
        doubles.has("bonus") && isGain(line) && line.field === pools.energy
          ? { ...line, amount: line.amount * 2 }
          : line,
      ),
  ].map((line) =>
    doubles.has("rage") && isGain(line) && line.field === pools.rage
      ? { ...line, amount: line.amount * 2 }
      : line,
  );

  const { turnRenewal } = participant;
  return at === "start" && turnRenewal !== undefined
    ? [
        ...lines.filter(({ field }) => field !== "energy"),
        ...(turnRenewal
          ? [
              {
                id: MANUAL_RENEWAL,
                field: "energy" as const,
                amount: turnRenewal,
              },
            ]
          : []),
      ]
    : lines;
};

/** Sums the lines pool by pool; a gain stops at the maximum, a payment at zero (Zdrowie may go below). */
const applied = (
  lines: readonly RenewalLine[],
  facts: RenewalFacts,
): ResourceValues => {
  const sums = new Map<PoolField, number>();
  for (const { field, amount } of lines)
    sums.set(field, (sums.get(field) ?? 0) + amount);
  const values: ResourceValues = {};
  for (const [field, amount] of sums) {
    const from = facts.current[field];
    const to =
      amount > 0
        ? Math.max(from, Math.min(from + amount, maxOf(facts, field)))
        : field === "health"
          ? from + amount
          : Math.max(0, from + amount);
    if (to !== from) values[field] = to;
  }
  return values;
};

const gainsOf = (
  values: ResourceValues,
  { current }: RenewalFacts,
): RenewalState["gained"] => {
  const gained = Object.entries(values).flatMap(([key, value]) => {
    const field = key as PoolField;
    return value > current[field] ? [[field, value - current[field]]] : [];
  });
  return gained.length ? Object.fromEntries(gained) : undefined;
};

/** One less use of the timed marks that work at this moment; those used up are gone. */
const spendMarks = (
  { on, ...state }: RenewalState,
  at: "start" | "end",
): RenewalState => {
  const left = (on ?? []).flatMap((mark) => {
    if (mark.left === undefined) return [mark];
    if ((renewalRule(mark.id)?.at ?? "start") !== at) return [mark];
    return mark.left > 1 ? [{ ...mark, left: mark.left - 1 }] : [];
  });
  return left.length ? { ...state, on: left } : state;
};

/** Resource changes and the participant's new renewal state after one event. */
export interface RenewalStep {
  values: ResourceValues;
  renewal: RenewalState;
}

/** Whether the start of a fight changes anything for the character. */
export const opensFight = (
  participant: Pick<Participant, "renewal">,
  facts: RenewalFacts,
) =>
  !!facts.pools.runic ||
  activeRules(participant, facts).some(({ at }) => at === "fightStart");

/** The start of a fight: opening Gniew, Moc Runiczna and the like. Once per fight. */
export const fightStartStep = (
  participant: Pick<Participant, "renewal">,
  facts: RenewalFacts,
): RenewalStep => {
  const { renewal = {} } = participant;
  if (renewal.started) return { values: {}, renewal };
  const rules = activeRules(participant, facts).filter(
    ({ at }) => at === "fightStart",
  );
  const values = applied(
    rules.flatMap((rule) => linesOf(rule, facts)),
    facts,
  );
  const { runic } = facts.pools;
  const runicMax = runic && maxOf(facts, runic);
  if (runic && runicMax !== undefined && Number.isFinite(runicMax)) {
    const opening = rules.some(({ full }) => full === "runic")
      ? runicMax
      : Math.floor(runicMax / 2);
    if (opening !== facts.current[runic]) values[runic] = opening;
  }
  return { values, renewal: { ...renewal, started: true } };
};

/** The start of the character's turn. The same round is counted once, however often the turn comes back to it. */
export const turnStartStep = (
  participant: Pick<Participant, "renewal" | "turnRenewal">,
  facts: RenewalFacts,
  round: number,
): RenewalStep => {
  const { renewal = {} } = participant;
  if (renewal.round === round) return { values: {}, renewal };
  const values = applied(turnLines("start", participant, facts), facts);

  const used = { ...renewal.used };
  const owed = { ...renewal.owed };
  const questions = openQuestions(participant, facts);
  for (const rule of [...activeRules(participant, facts), ...questions]) {
    if (!rule.missing || !isLacking(rule, facts)) continue;
    const count = used[rule.id] ?? 0;
    if (count >= rule.missing) continue;
    used[rule.id] = count + 1;
    if (questions.includes(rule)) owed[rule.id] = (owed[rule.id] ?? 0) + 1;
  }
  const { gained: _gained, ...rest } = spendMarks(renewal, "start");
  const gained = gainsOf(values, facts);
  return {
    values,
    renewal: {
      ...rest,
      round,
      ...(Object.keys(used).length ? { used } : {}),
      ...(Object.keys(owed).length ? { owed } : {}),
      ...(gained ? { gained } : {}),
    },
  };
};

export const turnEndStep = (
  participant: Pick<Participant, "renewal" | "turnRenewal">,
  facts: RenewalFacts,
): RenewalStep => {
  const { renewal = {} } = participant;
  const { gained: _gained, ...rest } = spendMarks(renewal, "end");
  return {
    values: applied(turnLines("end", participant, facts), facts),
    renewal: rest,
  };
};

/**
 * The player answered a question. The turns that passed meanwhile got only the certain part, so a yes adds the rest,
 * once: answering clears what is owed.
 */
export const answerStep = (
  { renewal = {} }: Pick<Participant, "renewal">,
  facts: RenewalFacts,
  ruleId: string,
  yes: boolean,
): RenewalStep => {
  const rule = renewalRule(ruleId);
  const { [ruleId]: turns = 0, ...owed } = renewal.owed ?? {};
  const { owed: _owed, ...rest } = renewal;
  return {
    values:
      rule && yes && turns
        ? applied(
            linesOf(rule, facts).map((line) => ({
              ...line,
              amount: line.amount * turns,
            })),
            facts,
          )
        : {},
    renewal: {
      ...rest,
      answers: { ...renewal.answers, [ruleId]: yes },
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
  participant: Pick<Participant, "renewal">,
  facts: RenewalFacts,
  { minutes, newDay, newSession }: Elapsed,
  clock = 0,
): ResourceValues {
  const values: ResourceValues = fightEndValues(facts);
  if (!facts.limits) return values;
  const { pools, current } = facts;
  const rules = activeRules(participant, facts);
  const rests = rules.flatMap(({ rest }) => rest ?? []);
  const times = rests.reduce(
    (product, rest) => ("times" in rest ? product * rest.times : product),
    1,
  );
  const stopped = rests.some((rest) => "stops" in rest);
  const every = (step: number) => Math.floor(((clock % step) + minutes) / step);

  const restore = (field: PoolField | undefined, amount: number) => {
    if (!field) return;
    const next = Math.min(current[field] + amount, maxOf(facts, field));
    if (next > current[field] && Number.isFinite(next)) values[field] = next;
  };
  if (!rules.some(({ block }) => block))
    restore(pools.energy, minutes * TURNS_PER_MINUTE);
  if (!stopped) restore("stamina", minutes * times);
  restore("health", every(MINUTES_PER_HEALTH) * times);
  if (facts.ids.has(TRIUMPH_ID))
    restore(pools.triumph, every(MINUTES_PER_TRIUMPH));
  if (newDay && !stopped)
    restore("preparationPoints", facts.limits.preparationPoints);
  if (newSession && facts.limits.destinyPoints !== undefined)
    restore("destinyPoints", facts.limits.destinyPoints);
  return values;
}

/** Marks that outlive the fight stay, with the day's answers; what counts one fight is gone. */
export const renewalAfterFight = (
  renewal: RenewalState | undefined,
): RenewalState | undefined => {
  const on = (renewal?.on ?? []).filter(({ id }) => {
    const lasts = renewalRule(id)?.lasts;
    return lasts === "day" || lasts === "kept";
  });
  const answers = renewal?.answers;
  return on.length || answers
    ? { ...(on.length ? { on } : {}), ...(answers ? { answers } : {}) }
    : undefined;
};

/** Only the effects and answers go into a fight: its counters start from nothing. */
export const renewalBeforeFight = ({
  on,
  answers,
}: RenewalState = {}): RenewalState => ({
  ...(on ? { on } : {}),
  ...(answers ? { answers } : {}),
});

/** A new day ends what lasts until the end of the day and asks the daily questions again. */
export const renewalOnNewDay = (
  renewal: RenewalState | undefined,
): RenewalState | undefined => {
  if (!renewal) return undefined;
  const { on = [], answers: _answers, ...rest } = renewal;
  const kept = on.filter(({ id }) => renewalRule(id)?.lasts !== "day");
  const next = { ...rest, ...(kept.length ? { on: kept } : {}) };
  return Object.keys(next).length ? next : undefined;
};
