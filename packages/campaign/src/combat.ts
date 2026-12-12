/**
 * Pure character combat transitions shared by the API and web app.
 * Callers supply handbook definitions, pool mappings and already-paid use costs.
 * Also counts uses of entries with `uses` (per day / per fight, counter `usesKey`), ends primed
 * effects (`consumedBy`) on the next matching use and starts an entry's effect from a trigger
 * (`startsEffect`); each is journaled on the use so undo and outcome changes reverse it.
 * Manual triggers (`on: "manual"`, events the app can't see) fire through `fireManual`, journaled as
 * a turn record so they undo like a use. Dice gains are rolled by `ctx.roll` (the caller's dice) and
 * reported in `rolls`; `correctRoll` sets a rolled gain to the number really rolled at the table.
 */
import type { ResourceId } from "@wrpg/handbook";
import {
  type ActionFacts,
  type ActiveEffectDef,
  type CombatData,
  type CombatPool,
  type Condition,
  type ConditionEnv,
  type Trigger,
  type TriggerEvent,
  type TriggerGain,
  type WeaponFilter,
  conditionsHold,
  counterKey,
  isDiceAmount,
  scopeMatches,
  usesKey,
} from "@wrpg/handbook/combat";
import type { ResourceField, ResourceValues } from "./resources.ts";

export interface ActiveEffect {
  entryId: string;
  wayId?: string;
  turnsLeft?: number;
  minutesLeft?: number;
  untilFightEnd?: true;
}
export type Outcome = "success" | "fail" | "hit" | "crit" | "kill";
export interface PoolDelta {
  values: ResourceValues;
  counters: Record<string, number>;
}

interface TriggerChanges {
  gained: PoolDelta;
  fired: Record<string, number>;
  ended: ActiveEffect[];
  /** Effects a `startsEffect` trigger switched on, and what each replaced. */
  started?: { effect: ActiveEffect; replaced: ActiveEffect[] }[];
}

export interface UseRecord {
  id: string;
  key: string;
  entryId?: string;
  wayId?: string;
  facts: ActionFacts;
  /** Amounts the caller already deducted from the pools and counters. */
  paid: PoolDelta;
  outcome: Outcome[];
  refunded: PoolDelta;
  gained: PoolDelta;
  started?: ActiveEffect;
  replaced: ActiveEffect[];
  /** Primed effects (`consumedBy`) this use ended. */
  consumed?: ActiveEffect[];
  /** The use was counted toward the entry's `uses` limit. */
  counted?: true;
  /** Separate journals let an outcome change preserve the original use triggers. */
  useTriggers?: TriggerChanges;
  outcomeTriggers?: TriggerChanges;
}

export interface CombatState {
  active: ActiveEffect[];
  counters: Record<string, number>;
  turn: UseRecord[];
  fired: Record<string, number>;
}

export const EMPTY_COMBAT: CombatState = {
  active: [],
  counters: {},
  turn: [],
  fired: {},
};

export interface CombatContext {
  defs: (entryId: string) => CombatData | undefined;
  owned: readonly string[];
  values: ResourceValues;
  max: (field: ResourceField) => number | undefined;
  poolOf: (resource: ResourceId) => ResourceField | null;
  inFight: boolean;
  names?: (entryId: string) => string;
  /** A formula amount ("1/10 SPT") for this character; undefined when unknown (the gain is skipped). */
  amount?: (amount: string, entryId: string) => number | undefined;
  /** Rolls a dice amount ("1d4+1"); without it a dice gain is skipped with a note. */
  roll?: (dice: string) => number | undefined;
}

/** A dice gain that was rolled, so the player can see and correct it. */
export interface RolledGain {
  /** The trigger (`${entryId}:${index}` / `${entryId}:effect:${index}`) and its gain index. */
  trigger: string;
  gainIndex: number;
  entryId: string;
  dice: string;
  /** The number the dice gave (before the pool's limits). */
  rolled: number;
  /** What really changed the pool (limits applied). */
  applied: number;
  /** Pool name ("Energia", "Napięcie"). */
  label: string;
  target: { field: ResourceField } | { counter: string };
  /** The turn record whose journal holds the gain, when there is one. */
  useId?: string;
  journal?: "use" | "outcome";
}

export interface CombatResult {
  state: CombatState;
  values: ResourceValues;
  ended: string[];
  started: string[];
  notes: string[];
  /** Dice gains rolled by this change. */
  rolls: RolledGain[];
}

const emptyDelta = (): PoolDelta => ({ values: {}, counters: {} });
const entries = (values: ResourceValues) =>
  Object.entries(values) as [ResourceField, number][];
const nameOf = (ctx: CombatContext, id: string) => ctx.names?.(id) ?? id;
const clamp = (value: number, max = Number.POSITIVE_INFINITY, min = 0) =>
  Math.min(max, Math.max(min, value));

function begin(state: CombatState, ctx: CombatContext): CombatResult {
  return {
    state: {
      active: [...state.active],
      counters: { ...state.counters },
      turn: [...state.turn],
      fired: { ...state.fired },
    },
    values: { ...ctx.values },
    ended: [],
    started: [],
    notes: [],
    rolls: [],
  };
}

function addDelta(target: PoolDelta, delta: PoolDelta, scale = 1): PoolDelta {
  for (const [field, amount] of entries(delta.values)) {
    const next = (target.values[field] ?? 0) + amount * scale;
    if (next) target.values[field] = next;
    else delete target.values[field];
  }
  for (const [key, amount] of Object.entries(delta.counters)) {
    const next = (target.counters[key] ?? 0) + amount * scale;
    if (next) target.counters[key] = next;
    else delete target.counters[key];
  }
  return target;
}

function counterDef(ctx: CombatContext, key: string) {
  const end = key.lastIndexOf("#");
  return ctx
    .defs(key.slice(0, end))
    ?.counters?.find(({ id }) => id === key.slice(end + 1));
}

function setCounter(state: CombatState, key: string, value: number) {
  if (value) state.counters[key] = value;
  else delete state.counters[key];
}

function changePools(
  result: CombatResult,
  ctx: CombatContext,
  delta: PoolDelta,
  kind: "gain" | "adjustment",
): PoolDelta {
  const applied = emptyDelta();
  for (const [field, amount] of entries(delta.values)) {
    if (!amount) continue;
    const before = result.values[field] ?? 0;
    // A refund or reversal can leave health below zero after a health cost.
    const min =
      kind === "adjustment" && field === "health"
        ? Number.NEGATIVE_INFINITY
        : 0;
    const after = clamp(before + amount, ctx.max(field), min);
    if (after !== before) {
      result.values[field] = after;
      applied.values[field] = after - before;
    }
  }
  for (const [key, amount] of Object.entries(delta.counters)) {
    if (!amount) continue;
    const def = counterDef(ctx, key);
    if (!def) continue;
    const before = result.state.counters[key] ?? 0;
    const after = clamp(before + amount, def.max);
    if (after !== before) {
      setCounter(result.state, key, after);
      applied.counters[key] = after - before;
    }
  }
  return applied;
}

export function conditionEnv(
  state: CombatState,
  ctx: CombatContext,
  weapons?: readonly WeaponFilter[],
): ConditionEnv {
  const health = ctx.values.health;
  const maxHealth = ctx.max("health");
  return {
    activeEffects: new Set(state.active.map(({ entryId }) => entryId)),
    inFight: ctx.inFight,
    poolValue: (pool, owner) => {
      if ("counter" in pool) {
        const key = counterKey(pool.entryId ?? owner, pool.counter);
        return state.counters[key] ?? (counterDef(ctx, key) ? 0 : undefined);
      }
      const field = ctx.poolOf(pool.resource);
      return field === null ? undefined : ctx.values[field];
    },
    healthPercent:
      health !== undefined && maxHealth !== undefined && maxHealth > 0
        ? (100 * health) / maxHealth
        : undefined,
    weapons,
  };
}

/** The group whose effects end each other (`exclusive`, or the stance/form kind); exported for the use button. */
export function effectGroup(def: ActiveEffectDef | undefined) {
  return (
    def?.exclusive ??
    (def?.kind === "stance" || def?.kind === "form" ? def.kind : undefined)
  );
}

function conflicts(ctx: CombatContext, a: ActiveEffect, b: ActiveEffect) {
  const group = effectGroup(ctx.defs(a.entryId)?.effect);
  return (
    a.entryId === b.entryId ||
    (group !== undefined && group === effectGroup(ctx.defs(b.entryId)?.effect))
  );
}

function endEffect(
  result: CombatResult,
  ctx: CombatContext,
  effect: ActiveEffect,
  reason?: string,
) {
  result.state.active = result.state.active.filter(
    (active) => active !== effect,
  );
  result.ended.push(effect.entryId);
  const suffix = reason ? ` (${reason})` : "";
  result.notes.push(`${nameOf(ctx, effect.entryId)}: koniec${suffix}`);
}

function startEffect(result: CombatResult, effect: ActiveEffect) {
  result.state.active.push(effect);
  result.started.push(effect.entryId);
}

function restoreEffects(
  result: CombatResult,
  ctx: CombatContext,
  effects: readonly ActiveEffect[],
) {
  for (const effect of effects)
    if (!result.state.active.some((active) => conflicts(ctx, active, effect)))
      startEffect(result, effect);
}

function activate(
  result: CombatResult,
  ctx: CombatContext,
  effect: ActiveEffect,
): ActiveEffect[] {
  const replaced = result.state.active.filter((active) =>
    conflicts(ctx, active, effect),
  );
  for (const old of replaced) endEffect(result, ctx, old);
  startEffect(result, effect);
  return replaced;
}

function activeEffect(
  entryId: string,
  wayId: string | undefined,
  def: ActiveEffectDef,
): ActiveEffect {
  const duration = def.duration;
  return {
    entryId,
    ...(wayId === undefined ? {} : { wayId }),
    ...(duration && "turns" in duration ? { turnsLeft: duration.turns } : {}),
    ...(duration && "minutes" in duration
      ? { minutesLeft: duration.minutes }
      : {}),
    ...(duration && "fight" in duration
      ? { untilFightEnd: duration.fight }
      : {}),
  };
}

// A later activation may be holding the earlier effect in its replacement history.
function rollbackActivation(
  result: CombatResult,
  ctx: CombatContext,
  use: UseRecord,
) {
  if (!use.started) return;
  const started = use.started;
  const successor = result.state.turn.findIndex(
    (other) =>
      !other.outcome.includes("fail") && other.replaced.includes(started),
  );
  if (successor !== -1) {
    const next = result.state.turn[successor];
    result.state.turn[successor] = {
      ...next,
      replaced: next.replaced.flatMap((effect) =>
        effect === started ? use.replaced : [effect],
      ),
    };
    return;
  }
  if (result.state.active.includes(started)) endEffect(result, ctx, started);
  restoreEffects(result, ctx, use.replaced);
}

function reactivate(
  result: CombatResult,
  ctx: CombatContext,
  use: UseRecord,
  index: number,
) {
  if (!use.started) return use.replaced;
  const started = use.started;
  const successor = result.state.turn.findIndex(
    (other, next) =>
      next > index &&
      other.started &&
      !other.outcome.includes("fail") &&
      conflicts(ctx, other.started, started),
  );
  if (successor === -1) return activate(result, ctx, started);

  const next = result.state.turn[successor];
  const replaced = next.replaced.filter((effect) =>
    conflicts(ctx, effect, started),
  );
  result.state.turn[successor] = {
    ...next,
    replaced: [
      ...next.replaced.filter((effect) => !replaced.includes(effect)),
      started,
    ],
  };
  return replaced;
}

function spentThisTurn(
  state: CombatState,
  ctx: CombatContext,
  resources: ResourceId[],
) {
  const fields = new Set(resources.map((resource) => ctx.poolOf(resource)));
  let spent = 0;
  for (const use of state.turn)
    for (const field of fields)
      if (field !== null)
        spent +=
          (use.paid.values[field] ?? 0) - (use.refunded.values[field] ?? 0);
  return spent;
}

const RESOURCE_NAMES: Record<ResourceId, string> = {
  energy: "Energia",
  rage: "Gniew",
  stamina: "Kondycja",
  health: "Życie",
  preparation: "Punkty Przygotowania",
  triumph: "Triumf",
  runicPower: "Moc Runiczna",
  vengeance: "Moc Pomsty",
  scrap: "Złom",
  soulShard: "Fragmenty Dusz",
  comboPoints: "Ładunki Zabójczej Kombinacji",
};

/** Which pool of a gain the character uses: the picked alternative, else the first it tracks. */
function gainPool(
  ctx: CombatContext,
  gain: TriggerGain,
  pick?: number,
): CombatPool | undefined {
  const pools = [gain.pool, ...(gain.or ?? [])];
  const tracked = (pool: CombatPool) =>
    "counter" in pool || ctx.poolOf(pool.resource) !== null;
  if (pick !== undefined && pools[pick] && tracked(pools[pick]))
    return pools[pick];
  return pools.find(tracked);
}

/** The pools of a gain the character tracks (the player's choices for a manual trigger). */
export function gainChoices(
  ctx: CombatContext,
  gain: TriggerGain,
): { index: number; label: string }[] {
  return [gain.pool, ...(gain.or ?? [])].flatMap((pool, index) => {
    if ("counter" in pool) return [{ index, label: pool.counter }];
    return ctx.poolOf(pool.resource) === null
      ? []
      : [{ index, label: RESOURCE_NAMES[pool.resource] }];
  });
}

const decimalText = (value: number) => String(value).replace(".", ",");

function gain(
  result: CombatResult,
  ctx: CombatContext,
  id: string,
  pool: CombatPool,
  amount: number,
  dice?: string,
): { applied: PoolDelta; roll?: Omit<RolledGain, "trigger" | "gainIndex"> } {
  const delta = emptyDelta();
  let label: string;
  let target: RolledGain["target"];
  if ("resource" in pool) {
    const field = ctx.poolOf(pool.resource);
    if (field === null) return { applied: delta };
    delta.values[field] = amount;
    label = RESOURCE_NAMES[pool.resource];
    target = { field };
  } else {
    const key = counterKey(pool.entryId ?? id, pool.counter);
    delta.counters[key] = amount;
    label = counterDef(ctx, key)?.name ?? pool.counter;
    target = { counter: key };
  }
  const applied = changePools(result, ctx, delta, "gain");
  const actual =
    Object.values(applied.values)[0] ?? Object.values(applied.counters)[0] ?? 0;
  const rolled = dice ? `${dice}: wypadło ${decimalText(amount)}, ` : "";
  if (actual || dice)
    result.notes.push(
      `${rolled}${actual >= 0 ? "+" : "−"}${decimalText(Math.abs(actual))} ${label} (${nameOf(ctx, id)})`,
    );
  return {
    applied,
    ...(dice
      ? {
          roll: {
            entryId: id,
            dice,
            rolled: amount,
            applied: actual,
            label,
            target,
          },
        }
      : {}),
  };
}

/** The number a gain gives now: flat, a formula of the character, or dice (rolled or given). */
function gainAmount(
  result: CombatResult,
  ctx: CombatContext,
  entryId: string,
  amount: TriggerGain["amount"],
  rolled?: number,
): { value?: number; dice?: string } {
  if (typeof amount === "number") return { value: amount };
  if (isDiceAmount(amount)) {
    const value = rolled ?? ctx.roll?.(amount);
    if (value === undefined)
      result.notes.push(`Rzuć ${amount} (${nameOf(ctx, entryId)})`);
    return { value, dice: amount };
  }
  const value = ctx.amount?.(amount, entryId);
  if (value === undefined)
    result.notes.push(`Policz ${amount} (${nameOf(ctx, entryId)})`);
  return { value };
}

/** What a caller decided for a fired trigger: the pool picked per gain index, dice already rolled. */
export interface TriggerChoices {
  picks?: Record<number, number>;
  rolled?: Record<number, number>;
}

function runTriggers(
  result: CombatResult,
  ctx: CombatContext,
  events: readonly TriggerEvent[],
  facts?: ActionFacts,
  /** Fire only this trigger key (a manual trigger), with the caller's choices. */
  only?: { key: string; choices?: TriggerChoices },
): TriggerChanges {
  const { state } = result;
  const changes: TriggerChanges = {
    gained: emptyDelta(),
    fired: {},
    ended: [],
  };
  function fire(trigger: Trigger, entryId: string, key: string) {
    if (only && only.key !== key) return;
    if (trigger.scope && (!facts || !scopeMatches(trigger.scope, facts)))
      return;
    if (
      trigger.perTurn !== undefined &&
      (state.fired[key] ?? 0) >= trigger.perTurn
    )
      return;

    const conditions: Condition[] = [];
    for (const condition of trigger.when ?? []) {
      if (condition.kind === "spentThisTurn") {
        if (spentThisTurn(state, ctx, condition.resources) < condition.atLeast)
          return;
      } else {
        conditions.push(condition);
      }
    }
    const env = conditionEnv(
      state,
      { ...ctx, values: result.values },
      facts?.weapons,
    );
    const holds = conditionsHold(conditions, env, entryId);
    if (holds === "judged") {
      const details = conditions.flatMap((condition) =>
        condition.kind === "judged" ? [condition.note] : [],
      );
      result.notes.push(
        `Pamiętaj: ${details.join("; ") || `sprawdź warunki (${nameOf(ctx, entryId)})`}`,
      );
    }
    if (holds !== true) return;

    if (trigger.perTurn !== undefined) {
      state.fired[key] = (state.fired[key] ?? 0) + 1;
      changes.fired[key] = (changes.fired[key] ?? 0) + 1;
    }
    (trigger.gain ?? []).forEach((rule, index) => {
      const pool = gainPool(ctx, rule, only?.choices?.picks?.[index]);
      if (!pool) return;
      const { value, dice } = gainAmount(
        result,
        ctx,
        entryId,
        rule.amount,
        only?.choices?.rolled?.[index],
      );
      if (value === undefined) return;
      const done = gain(result, ctx, entryId, pool, value, dice);
      addDelta(changes.gained, done.applied);
      if (done.roll)
        result.rolls.push({ ...done.roll, trigger: key, gainIndex: index });
    });
    if (trigger.endsEffect) {
      const active = state.active.find((effect) => effect.entryId === entryId);
      if (active) {
        changes.ended.push(active);
        endEffect(result, ctx, active);
      }
    }
    const effectDef = ctx.defs(entryId)?.effect;
    if (trigger.startsEffect && effectDef) {
      const effect = activeEffect(entryId, undefined, effectDef);
      const replaced = activate(result, ctx, effect);
      changes.started = [...(changes.started ?? []), { effect, replaced }];
    }
  }

  for (const event of events) {
    for (const entryId of new Set(ctx.owned))
      ctx.defs(entryId)?.triggers?.forEach((trigger, index) => {
        if (trigger.on === event) fire(trigger, entryId, `${entryId}:${index}`);
      });
    for (const effect of state.active)
      ctx.defs(effect.entryId)?.effect?.triggers?.forEach((trigger, index) => {
        if (trigger.on === event && state.active.includes(effect))
          fire(trigger, effect.entryId, `${effect.entryId}:effect:${index}`);
      });
  }
  return changes;
}

function journal(changes: TriggerChanges): TriggerChanges | undefined {
  if (
    Object.keys(changes.gained.values).length ||
    Object.keys(changes.gained.counters).length ||
    Object.keys(changes.fired).length ||
    changes.ended.length ||
    changes.started?.length
  )
    return changes;
}

function reverseTriggerState(
  result: CombatResult,
  ctx: CombatContext,
  changes: TriggerChanges | undefined,
  omit?: ActiveEffect,
) {
  if (!changes) return;
  for (const { effect, replaced } of [...(changes.started ?? [])].reverse()) {
    if (result.state.active.includes(effect)) endEffect(result, ctx, effect);
    restoreEffects(result, ctx, replaced);
  }
  for (const [key, count] of Object.entries(changes.fired)) {
    const next = (result.state.fired[key] ?? 0) - count;
    if (next > 0) result.state.fired[key] = next;
    else delete result.state.fired[key];
  }
  restoreEffects(
    result,
    ctx,
    changes.ended.filter((effect) => effect !== omit),
  );
}

export function useEntry(
  state: CombatState,
  ctx: CombatContext,
  input: Pick<UseRecord, "id" | "key" | "entryId" | "wayId" | "facts" | "paid">,
): CombatResult {
  const result = begin(state, ctx);
  if (state.turn.some(({ id }) => id === input.id)) return result;

  // A primed one-shot effect ends on the next use its scope matches (never the one it came from).
  const consumed = result.state.active.filter((effect) => {
    const scope = ctx.defs(effect.entryId)?.effect?.consumedBy;
    return (
      scope !== undefined &&
      effect.entryId !== input.entryId &&
      scopeMatches(scope, input.facts)
    );
  });
  for (const effect of consumed) endEffect(result, ctx, effect, "zużyty");
  const data =
    input.entryId === undefined ? undefined : ctx.defs(input.entryId);
  const counted = data?.uses !== undefined && input.entryId !== undefined;
  if (counted && input.entryId !== undefined) {
    const key = usesKey(input.entryId);
    result.state.counters[key] = (result.state.counters[key] ?? 0) + 1;
  }
  const def = data?.effect;
  const started =
    def && input.entryId !== undefined
      ? activeEffect(input.entryId, input.wayId, def)
      : undefined;
  const use: UseRecord = {
    ...input,
    outcome: [],
    refunded: emptyDelta(),
    gained: emptyDelta(),
    ...(started ? { started } : {}),
    replaced: started ? activate(result, ctx, started) : [],
    ...(consumed.length ? { consumed } : {}),
    ...(counted ? { counted: true as const } : {}),
  };
  result.state.turn.push(use);
  const changes = runTriggers(result, ctx, ["use"], use.facts);
  use.gained = changes.gained;
  const recorded = journal(changes);
  if (recorded) use.useTriggers = recorded;
  tagRolls(result, input.id, "use");
  return result;
}

function tagRolls(
  result: CombatResult,
  useId: string,
  journal: "use" | "outcome",
) {
  result.rolls = result.rolls.map((roll) => ({ ...roll, useId, journal }));
}

/** The manual triggers (`on: "manual"`) an entry has, with their keys for `fireManual`. */
export function manualTriggers(
  data: CombatData | undefined,
  entryId: string,
): { key: string; trigger: Trigger; fromEffect: boolean }[] {
  const own = (data?.triggers ?? []).flatMap((trigger, index) =>
    trigger.on === "manual"
      ? [{ key: `${entryId}:${index}`, trigger, fromEffect: false }]
      : [],
  );
  const effect = (data?.effect?.triggers ?? []).flatMap((trigger, index) =>
    trigger.on === "manual"
      ? [{ key: `${entryId}:effect:${index}`, trigger, fromEffect: true }]
      : [],
  );
  return [...own, ...effect];
}

/**
 * Fires one manual trigger (a button for an event the app can't see) through the trigger rules:
 * gains (dice rolled by `ctx.roll` unless `choices.rolled` gives them), `startsEffect`,
 * `endsEffect`, `perTurn`, `when`. Journaled as a turn record (`id`), so `undoUse` reverses it.
 * An entry's own trigger needs the entry owned; an effect's trigger needs the effect on.
 */
export function fireManual(
  state: CombatState,
  ctx: CombatContext,
  input: { id: string; key: string; choices?: TriggerChoices },
): CombatResult {
  const result = begin(state, ctx);
  if (state.turn.some(({ id }) => id === input.id)) return result;
  const record: UseRecord = {
    id: input.id,
    key: `manual:${input.key}`,
    facts: { kind: "other" },
    paid: emptyDelta(),
    outcome: [],
    refunded: emptyDelta(),
    gained: emptyDelta(),
    replaced: [],
  };
  const changes = runTriggers(result, ctx, ["manual"], undefined, {
    key: input.key,
    ...(input.choices ? { choices: input.choices } : {}),
  });
  const recorded = journal(changes);
  if (!recorded && !result.rolls.length) return result;
  record.gained = changes.gained;
  if (recorded) record.useTriggers = recorded;
  result.state.turn.push(record);
  tagRolls(result, input.id, "use");
  return result;
}

/**
 * Sets a rolled dice gain to `value` (what the dice really showed): the pool changes by the
 * difference (within its limits) and the record's journal follows, so undo still reverses it all.
 */
export function correctRoll(
  state: CombatState,
  ctx: CombatContext,
  roll: RolledGain,
  value: number,
): CombatResult & { roll: RolledGain } {
  const result = begin(state, ctx);
  const delta = emptyDelta();
  // Measured from what really changed the pool, so a roll the maximum cut off corrects right.
  const change = value - roll.applied;
  if ("field" in roll.target) delta.values[roll.target.field] = change;
  else delta.counters[roll.target.counter] = change;
  const applied = changePools(result, ctx, delta, "gain");
  const index = result.state.turn.findIndex(({ id }) => id === roll.useId);
  if (index !== -1) {
    const use = result.state.turn[index];
    const key = roll.journal === "outcome" ? "outcomeTriggers" : "useTriggers";
    const changes = use[key] ?? {
      gained: emptyDelta(),
      fired: {},
      ended: [],
    };
    result.state.turn[index] = {
      ...use,
      gained: addDelta(addDelta(emptyDelta(), use.gained), applied),
      [key]: {
        ...changes,
        gained: addDelta(addDelta(emptyDelta(), changes.gained), applied),
      },
    };
  }
  const actual =
    Object.values(applied.values)[0] ?? Object.values(applied.counters)[0] ?? 0;
  return {
    ...result,
    roll: { ...roll, rolled: value, applied: roll.applied + actual },
  };
}

function refundFor(ctx: CombatContext, use: UseRecord): PoolDelta {
  const rule =
    (use.entryId === undefined ? undefined : ctx.defs(use.entryId)?.onFail) ??
    "halfCost";
  if (rule === "fullCost") return emptyDelta();
  if (rule === "noCost") return use.paid;
  const refund = emptyDelta();
  for (const [field, amount] of entries(use.paid.values))
    if (amount) refund.values[field] = amount - Math.floor(amount / 2);
  for (const [key, amount] of Object.entries(use.paid.counters))
    if (amount) refund.counters[key] = amount - Math.floor(amount / 2);
  return refund;
}

export function setOutcome(
  state: CombatState,
  ctx: CombatContext,
  useId: string,
  outcome: Outcome[],
): CombatResult {
  const result = begin(state, ctx);
  const index = state.turn.findIndex(({ id }) => id === useId);
  if (index === -1) return result;
  const { outcomeTriggers, ...previous } = state.turn[index];
  const reversal = addDelta(emptyDelta(), previous.refunded, -1);
  if (outcomeTriggers) addDelta(reversal, outcomeTriggers.gained, -1);
  changePools(result, ctx, reversal, "adjustment");
  reverseTriggerState(result, ctx, outcomeTriggers);

  const failed = outcome.includes("fail");
  const wasFailed = previous.outcome.includes("fail");
  if (failed && !wasFailed) rollbackActivation(result, ctx, previous);
  const use: UseRecord = {
    ...previous,
    outcome: [...outcome],
    refunded: failed
      ? changePools(result, ctx, refundFor(ctx, previous), "adjustment")
      : emptyDelta(),
    replaced:
      !failed && wasFailed
        ? reactivate(result, ctx, previous, index)
        : previous.replaced,
  };
  result.state.turn[index] = use;
  const events: TriggerEvent[] = [failed ? "fail" : "success"];
  if (outcome.includes("hit") || outcome.includes("crit")) events.push("hit");
  if (outcome.includes("crit")) events.push("crit");
  if (outcome.includes("kill")) events.push("kill");
  const changes = runTriggers(result, ctx, events, use.facts);
  use.gained = addDelta(emptyDelta(), changes.gained);
  if (use.useTriggers) addDelta(use.gained, use.useTriggers.gained);
  const recorded = journal(changes);
  if (recorded) use.outcomeTriggers = recorded;
  tagRolls(result, useId, "outcome");
  return result;
}

export function undoUse(
  state: CombatState,
  ctx: CombatContext,
  useId: string,
): CombatResult {
  const result = begin(state, ctx);
  const use = state.turn.find(({ id }) => id === useId);
  if (!use) return result;
  const delta = addDelta(emptyDelta(), use.paid);
  addDelta(delta, use.refunded, -1);
  addDelta(delta, use.gained, -1);
  changePools(result, ctx, delta, "adjustment");

  const failed = use.outcome.includes("fail");
  reverseTriggerState(
    result,
    ctx,
    use.outcomeTriggers,
    failed ? use.started : undefined,
  );
  reverseTriggerState(result, ctx, use.useTriggers, use.started);
  if (!failed) rollbackActivation(result, ctx, use);
  if (use.consumed) restoreEffects(result, ctx, use.consumed);
  if (use.counted && use.entryId !== undefined)
    setCounter(
      result.state,
      usesKey(use.entryId),
      Math.max(0, (result.state.counters[usesKey(use.entryId)] ?? 0) - 1),
    );
  result.state.turn = result.state.turn.filter(({ id }) => id !== useId);
  return result;
}

export function leaveEffect(
  state: CombatState,
  ctx: CombatContext,
  entryId: string,
): CombatResult {
  const result = begin(state, ctx);
  for (const effect of state.active)
    if (effect.entryId === entryId) endEffect(result, ctx, effect);
  return result;
}

function upkeep(
  result: CombatResult,
  ctx: CombatContext,
  at: "turnStart" | "turnEnd",
) {
  for (const effect of result.state.active) {
    const rule = ctx.defs(effect.entryId)?.effect?.upkeep;
    if (rule?.at !== at) continue;
    const costs: ResourceValues = {};
    let payable = true;
    for (const { resource, amount } of rule.cost) {
      if (amount <= 0) continue;
      const field = ctx.poolOf(resource);
      if (field === null) {
        payable = false;
        break;
      }
      costs[field] = (costs[field] ?? 0) + amount;
    }
    if (
      !payable ||
      entries(costs).some(
        ([field, amount]) => (result.values[field] ?? 0) < amount,
      )
    ) {
      endEffect(result, ctx, effect, "brak zasobów na podtrzymanie");
      continue;
    }
    for (const [field, amount] of entries(costs))
      result.values[field] = (result.values[field] ?? 0) - amount;
  }
}

export function renewalStopped(
  state: CombatState,
  ctx: CombatContext,
): ResourceId[] {
  const stopped = new Set<ResourceId>();
  const env = conditionEnv(state, ctx);
  for (const entryId of ctx.owned)
    for (const bonus of ctx.defs(entryId)?.passive ?? [])
      if (
        bonus.kind === "renewal" &&
        bonus.stop &&
        conditionsHold(bonus.when, env, entryId) === true
      )
        stopped.add(bonus.resource);
  for (const { entryId } of state.active)
    for (const bonus of ctx.defs(entryId)?.effect?.bonuses ?? [])
      if (
        bonus.kind === "renewal" &&
        bonus.stop &&
        conditionsHold(bonus.when, env, entryId) === true
      )
        stopped.add(bonus.resource);
  return [...stopped];
}

export function turnStart(
  state: CombatState,
  ctx: CombatContext,
): CombatResult {
  const result = begin(state, ctx);
  result.state.turn = [];
  result.state.fired = {};
  resetUses(result, ctx, "turn");
  upkeep(result, ctx, "turnStart");
  runTriggers(result, ctx, ["turnStart"]);
  return result;
}

function tickEffects(
  result: CombatResult,
  ctx: CombatContext,
  field: "turnsLeft" | "minutesLeft",
  elapsed: number,
) {
  if (elapsed <= 0) return;
  for (const effect of result.state.active) {
    const remaining = effect[field];
    if (remaining === undefined) continue;
    const next = remaining - elapsed;
    if (next <= 0) endEffect(result, ctx, effect);
    else {
      const updated = { ...effect, [field]: next };
      result.state.active = result.state.active.map((active) =>
        active === effect ? updated : active,
      );
      result.state.turn = result.state.turn.map((use) =>
        use.started === effect ? { ...use, started: updated } : use,
      );
    }
  }
}

export function turnEnd(state: CombatState, ctx: CombatContext): CombatResult {
  const result = begin(state, ctx);
  runTriggers(result, ctx, ["turnEnd"]);
  upkeep(result, ctx, "turnEnd");
  tickEffects(result, ctx, "turnsLeft", 1);
  return result;
}

export function damageTaken(
  state: CombatState,
  ctx: CombatContext,
  amount: number,
): CombatResult {
  const result = begin(state, ctx);
  if (amount > 0) runTriggers(result, ctx, ["damageTaken"]);
  return result;
}

function* countersOf(state: CombatState, ctx: CombatContext) {
  const ids = new Set([
    ...ctx.owned,
    ...state.active.map(({ entryId }) => entryId),
  ]);
  for (const key of Object.keys(state.counters))
    ids.add(key.slice(0, key.lastIndexOf("#")));
  for (const entryId of ids)
    for (const def of ctx.defs(entryId)?.counters ?? [])
      yield { def, key: counterKey(entryId, def.id) };
}

export function fightStart(
  state: CombatState,
  ctx: CombatContext,
): CombatResult {
  const result = begin(state, ctx);
  for (const { def, key } of countersOf(state, ctx))
    if (def.fightStart !== undefined)
      setCounter(result.state, key, clamp(def.fightStart, def.max));
  runTriggers(result, ctx, ["fightStart"]);
  return result;
}

export function fightEnd(state: CombatState, ctx: CombatContext): CombatResult {
  const result = begin(state, ctx);
  runTriggers(result, ctx, ["fightEnd"]);
  for (const effect of result.state.active)
    if (effect.untilFightEnd || effect.turnsLeft !== undefined)
      endEffect(result, ctx, effect);
  for (const { def, key } of countersOf(result.state, ctx))
    if (def.resetOn === "fightEnd") delete result.state.counters[key];
  resetUses(result, ctx, "fight");
  result.state.turn = [];
  result.state.fired = {};
  return result;
}

export function timePassed(
  state: CombatState,
  ctx: CombatContext,
  minutes: number,
  newDay: boolean,
): CombatResult {
  const result = begin(state, ctx);
  tickEffects(result, ctx, "minutesLeft", minutes);
  if (newDay) {
    for (const { def, key } of countersOf(result.state, ctx))
      if (def.resetOn === "dayStart") delete result.state.counters[key];
    resetUses(result, ctx, "day");
  }
  return result;
}

/** Clears the use counts of entries limited per `per` (a shorter limit also resets with a longer one). */
function resetUses(
  result: CombatResult,
  ctx: CombatContext,
  per: "turn" | "day" | "fight",
) {
  const RESETS = {
    turn: ["turn"],
    fight: ["turn", "fight"],
    day: ["turn", "fight", "day"],
  };
  for (const key of Object.keys(result.state.counters)) {
    const entryId = key.slice(0, key.lastIndexOf("#"));
    if (key !== usesKey(entryId)) continue;
    const limit = ctx.defs(entryId)?.uses;
    if (limit && RESETS[per].includes(limit.per))
      delete result.state.counters[key];
  }
}

/** Uses of an entry with `uses` so far this day / fight. */
export const usesSoFar = (state: CombatState, entryId: string): number =>
  state.counters[usesKey(entryId)] ?? 0;
