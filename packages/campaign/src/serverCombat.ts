/**
 * Why: lets the API run the shared combat rules (combat.ts) on a stored save, without the sheet: it reads the
 * pools, maxima and owned combat entries the sheet wrote into the save and its meta, and turns a list of combat
 * steps into one resource edit (changed values + the new `battle`).
 * Use in: apps/api campaign routes (turn passes, fight start/end, time, GM damage). The web sheet shares
 * `poolOfName` for its own payments.
 * Keep out: storage and HTTP (apps/api), handbook loading (the caller passes `defs`).
 */
import type { ResourceId } from "@wrpg/handbook";
import type { CombatData } from "@wrpg/handbook/combat";
import {
  type CombatContext,
  type CombatResult,
  type CombatState,
  EMPTY_COMBAT,
  damageTaken,
  fightEnd,
  fightStart,
  renewalStopped,
  timePassed,
  turnEnd,
  turnStart,
} from "./combat.ts";
import {
  type ResourceField,
  type ResourceValues,
  applyResourceValues,
  canEditResources,
  fightEndValues,
  readResourceLimits,
  timePassedValues,
  turnStartValues,
} from "./resources.ts";
import { normalizeBattle } from "./savedBattle.ts";

/** What the sheet writes into `meta.combat` so the server can run the combat rules. */
export interface CombatMeta {
  /** Entries the character owns that have handbook combat data. */
  owned: string[];
  /** Maximum of the class/extra resource kept in `resources.other`, when the sheet knows it. */
  otherMax?: number;
}

const MAX_OWNED = 2_000;

export function readCombatMeta(envelope: unknown): CombatMeta | null {
  const combat = (envelope as { meta?: { combat?: unknown } } | null)?.meta
    ?.combat;
  if (!combat || typeof combat !== "object" || Array.isArray(combat))
    return null;
  const { owned, otherMax } = combat as Record<string, unknown>;
  if (
    !Array.isArray(owned) ||
    owned.length > MAX_OWNED ||
    !owned.every((id) => typeof id === "string" && id.length > 0)
  )
    return null;
  if (
    otherMax !== undefined &&
    !(
      typeof otherMax === "number" &&
      Number.isSafeInteger(otherMax) &&
      otherMax >= 0
    )
  )
    return null;
  return {
    owned: [...new Set(owned as string[])],
    ...(otherMax === undefined ? {} : { otherMax }),
  };
}

/** Name stems of class resources kept in `resources.other` ("Triumf", "Moc Runiczna"…). */
const OTHER_NAME: Partial<Record<ResourceId, RegExp>> = {
  triumph: /triumf/i,
  runicPower: /runiczn/i,
  vengeance: /pomst/i,
  scrap: /złom/i,
  soulShard: /dusz/i,
  comboPoints: /kombinacj|ładunk/i,
};

// Gniew is kept in the energy pool (`energyName` says which one the character has).
const FIXED_FIELD: Partial<Record<ResourceId, ResourceField>> = {
  energy: "energy",
  rage: "energy",
  stamina: "stamina",
  health: "health",
  preparation: "preparationPoints",
};

/** The save field a resource is paid from, or null when it is not tracked (paid by hand). */
export const poolOfName = (
  resource: ResourceId,
  otherName: string,
): ResourceField | null =>
  FIXED_FIELD[resource] ??
  (OTHER_NAME[resource]?.test(otherName) ? "other" : null);

interface SavedResources {
  health?: number;
  energy?: number;
  stamina?: number;
  preparationPoints?: number;
  other?: { name?: unknown; current?: unknown; max?: unknown };
}

const resourcesOf = (character: unknown): SavedResources =>
  ((character as { resources?: SavedResources } | null)?.resources ??
    {}) as SavedResources;

const finite = (value: unknown): number | undefined =>
  typeof value === "number" && Number.isFinite(value) ? value : undefined;

export function poolOfSaved(
  character: unknown,
): (resource: ResourceId) => ResourceField | null {
  const name = resourcesOf(character).other?.name;
  const otherName = typeof name === "string" ? name : "";
  return (resource) => poolOfName(resource, otherName);
}

/** The character's battle state from its save, cleaned; empty when it has none. */
export function readBattle(character: unknown): CombatState {
  const battle = (character as { battle?: unknown } | null)?.battle;
  return battle === undefined
    ? structuredClone(EMPTY_COMBAT)
    : normalizeBattle(battle);
}

function savedValues(character: unknown): ResourceValues {
  const resources = resourcesOf(character);
  const values: ResourceValues = {};
  for (const field of [
    "health",
    "energy",
    "stamina",
    "preparationPoints",
  ] as const) {
    const value = finite(resources[field]);
    if (value !== undefined) values[field] = value;
  }
  const other = finite(resources.other?.current);
  if (other !== undefined) values.other = other;
  return values;
}

export function serverCombatContext(
  character: unknown,
  envelope: unknown,
  { inFight }: Pick<CombatContext, "inFight">,
  defs: CombatContext["defs"],
): CombatContext {
  const limits = readResourceLimits(envelope);
  const meta = readCombatMeta(envelope);
  return {
    defs,
    owned: meta?.owned ?? [],
    values: savedValues(character),
    max: (field) => {
      if (field === "other") return meta?.otherMax;
      if (field === "pendingXp" || field === "destinyPoints") return undefined;
      return limits?.[field];
    },
    poolOf: poolOfSaved(character),
    inFight,
  };
}

/** One step of a combat event: a rule from combat.ts, or a change of values (renewal) between them. */
export type CombatStep = (
  state: CombatState,
  ctx: CombatContext,
) => Pick<CombatResult, "state" | "values">;

/** A step that sets pools from the values reached so far (e.g. turn-start renewal, a Gniew reset). */
export const valuesStep =
  (
    change: (values: ResourceValues, state: CombatState) => ResourceValues,
  ): CombatStep =>
  (state, ctx) => ({
    state,
    values: { ...ctx.values, ...change(ctx.values, state) },
  });

/** What an edit of the server writes: changed pools and, when it changed, the whole new battle state. */
export type CombatChange = ResourceValues & { battle?: CombatState };

/**
 * Runs the steps in order on the stored save and returns the edit: the pools that end up different from the
 * save and the battle state when it changed.
 */
export function combatChange(
  character: unknown,
  envelope: unknown,
  options: Pick<CombatContext, "inFight">,
  defs: (entryId: string) => CombatData | undefined,
  steps: readonly CombatStep[],
): CombatChange {
  if (!canEditResources(character)) return {};
  const base = serverCombatContext(character, envelope, options, defs);
  const before = readBattle(character);
  let state = before;
  let values = base.values;
  for (const step of steps) {
    const result = step(state, { ...base, values });
    state = result.state;
    values = result.values;
  }
  const change: CombatChange = {};
  for (const [field, value] of Object.entries(values) as [
    ResourceField,
    number,
  ][])
    if (value !== base.values[field]) change[field] = value;
  if (JSON.stringify(state) !== JSON.stringify(before)) change.battle = state;
  return change;
}

/** The character as it would be with `values` applied (to feed renewal rules that read the save). */
export const withValues = (character: unknown, values: ResourceValues) =>
  canEditResources(character)
    ? applyResourceValues(character, values)
    : character;

/** The turn begins: energy renews (unless an effect stops its renewal), then upkeep and turn-start triggers. */
export const turnStartSteps = (
  character: unknown,
  envelope: unknown,
): CombatStep[] => [
  (state, ctx) => {
    const stopped = new Set(renewalStopped(state, ctx).map(ctx.poolOf));
    const renewal = turnStartValues(
      withValues(character, ctx.values),
      readResourceLimits(envelope),
    );
    for (const field of Object.keys(renewal) as ResourceField[])
      if (stopped.has(field)) delete renewal[field];
    return { state, values: { ...ctx.values, ...renewal } };
  },
  turnStart,
];

export const turnEndSteps = (): CombatStep[] => [turnEnd];

export const fightStartSteps = (): CombatStep[] => [fightStart];

/** Fight-end triggers and resets first, then Gniew empties. */
export const fightEndSteps = (character: unknown): CombatStep[] => [
  fightEnd,
  valuesStep((values) => fightEndValues(withValues(character, values))),
];

export const timePassedSteps = (
  character: unknown,
  envelope: unknown,
  elapsed: { minutes: number; newDay: boolean },
): CombatStep[] => [
  (state, ctx) => timePassed(state, ctx, elapsed.minutes, elapsed.newDay),
  valuesStep((values) =>
    timePassedValues(
      withValues(character, values),
      readResourceLimits(envelope),
      elapsed,
    ),
  ),
];

export const damageTakenSteps = (amount: number): CombatStep[] => [
  (state, ctx) => damageTaken(state, ctx, amount),
];
