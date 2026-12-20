/** Cleans stored battle state (a save's `battle`) before the combat rules read it: used by the sheet when it hydrates a save and by the API. */
import type { ActionFacts, WeaponFilter } from "@wrpg/handbook/combat";
import type {
  ActiveEffect,
  CombatState,
  Outcome,
  PoolDelta,
  UseRecord,
} from "./combat.ts";

const POOLS = ["health", "energy", "stamina", "other", "preparationPoints"];
const KINDS: readonly ActionFacts["kind"][] = [
  "basicAttack",
  "basicShot",
  "ability",
  "reaction",
  "other",
];
const WEAPONS: readonly WeaponFilter[] = [
  "melee",
  "ranged",
  "thrown",
  "oneHanded",
  "twoHanded",
  "dualWield",
  "shield",
  "unarmed",
];
const OUTCOMES: readonly Outcome[] = ["success", "fail", "hit", "crit", "kill"];

const object = (value: unknown): Record<string, unknown> | undefined =>
  value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : undefined;
const list = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);
const text = (value: unknown): string | undefined =>
  typeof value === "string" && value.length ? value : undefined;
const number = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value);
const positive = (value: unknown): value is number =>
  number(value) && value > 0;
const oneOf = <T>(choices: readonly T[], value: unknown): value is T =>
  choices.some((choice) => choice === value);

const numbers = (value: unknown, accept = (_key: string) => true) =>
  Object.fromEntries(
    Object.entries(object(value) ?? {}).flatMap(([key, amount]) =>
      number(amount) && accept(key) && !Object.hasOwn(Object.prototype, key)
        ? [[key, amount]]
        : [],
    ),
  );

const delta = (value: unknown): PoolDelta => {
  const part = object(value);
  return {
    values: numbers(part?.values, (key) => POOLS.includes(key)),
    counters: numbers(part?.counters),
  };
};

const factsOf = (value: unknown): ActionFacts | undefined => {
  const facts = object(value);
  if (!facts || !oneOf(KINDS, facts.kind)) return undefined;
  const { kind } = facts;
  const result: ActionFacts = { kind };
  for (const key of ["abilityId", "schoolId", "actionId", "skillId"] as const) {
    const id = text(facts[key]);
    if (id !== undefined) result[key] = id;
  }
  if (Array.isArray(facts.types))
    result.types = list(facts.types).filter(
      (type): type is string => typeof type === "string",
    );
  if (Array.isArray(facts.weapons))
    result.weapons = list(facts.weapons).filter((weapon) =>
      oneOf(WEAPONS, weapon),
    );
  return result;
};

export function normalizeBattle(value: unknown): CombatState {
  // A live record and its journal can refer to the same effect. Preserve those
  // links when refreshing derived fields from an in-memory save.
  const effects = new WeakMap<object, ActiveEffect>();
  function effectOf(value: unknown) {
    const part = object(value);
    const entryId = text(part?.entryId);
    if (!part || !entryId) return undefined;
    const existing = effects.get(part);
    if (existing) return existing;
    const effect: ActiveEffect = { entryId };
    const wayId = text(part.wayId);
    if (wayId) effect.wayId = wayId;
    if (positive(part.turnsLeft)) effect.turnsLeft = part.turnsLeft;
    if (positive(part.minutesLeft)) effect.minutesLeft = part.minutesLeft;
    if (part.untilFightEnd === true) effect.untilFightEnd = true;
    effects.set(part, effect);
    return effect;
  }

  const effectList = (value: unknown) =>
    list(value)
      .map(effectOf)
      .filter((effect) => effect !== undefined);
  const journal = (part: Record<string, unknown>) => {
    const started = list(part.started).flatMap((value) => {
      const item = object(value);
      const effect = effectOf(item?.effect);
      return effect ? [{ effect, replaced: effectList(item?.replaced) }] : [];
    });
    return {
      gained: delta(part.gained),
      fired: numbers(part.fired),
      ended: effectList(part.ended),
      ...(started.length ? { started } : {}),
    };
  };

  const state = object(value);
  const active = effectList(state?.active);
  const ids = new Set<string>();
  const turn = list(state?.turn).flatMap((value): UseRecord[] => {
    const part = object(value);
    const id = text(part?.id);
    const key = text(part?.key);
    const facts = factsOf(part?.facts);
    if (!part || !id || !key || !facts || ids.has(id)) return [];
    ids.add(id);
    const entryId = text(part.entryId);
    const wayId = text(part.wayId);
    const started = effectOf(part.started);
    const useTriggers = object(part.useTriggers);
    const outcomeTriggers = object(part.outcomeTriggers);
    return [
      {
        id,
        key,
        facts,
        ...(entryId === undefined ? {} : { entryId }),
        ...(wayId === undefined ? {} : { wayId }),
        paid: delta(part.paid),
        outcome: list(part.outcome).filter((outcome) =>
          oneOf(OUTCOMES, outcome),
        ),
        refunded: delta(part.refunded),
        gained: delta(part.gained),
        ...(started ? { started } : {}),
        replaced: effectList(part.replaced),
        ...(list(part.consumed).length
          ? { consumed: effectList(part.consumed) }
          : {}),
        ...(part.counted === true ? { counted: true as const } : {}),
        ...(useTriggers ? { useTriggers: journal(useTriggers) } : {}),
        ...(outcomeTriggers
          ? { outcomeTriggers: journal(outcomeTriggers) }
          : {}),
      },
    ];
  });

  return {
    active,
    counters: numbers(state?.counters),
    turn,
    fired: numbers(state?.fired),
  };
}
