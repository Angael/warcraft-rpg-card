/**
 * Adapts a stored character to the shared combat rules for campaign routes.
 * The API supplies handbook definitions and saves each event's combined changes.
 * Sheet payments use the same resource mapping.
 */
import type { ResourceId } from "@wrpg/handbook";
import {
  type CombatContext,
  type CombatResult,
  type CombatState,
  damageTaken,
  fightEnd,
  fightStart,
  renewalStopped,
  timePassed,
  turnEnd,
  turnStart,
} from "./combat.ts";
import {
  EDIT_FIELDS,
  type ResourceField,
  type ResourceValues,
  applyResourceValues,
  canEditResources,
  fightEndValues,
  isRagePool,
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
    owned: [...new Set(owned)],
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

type CombatField = Exclude<ResourceField, "destinyPoints" | "pendingXp">;
const FIXED_FIELD: Partial<Record<ResourceId, CombatField>> = {
  energy: "energy",
  stamina: "stamina",
  health: "health",
  preparation: "preparationPoints",
};

/** The save field a resource is paid from, or null when it is not tracked (paid by hand). */
export const poolOfName = (
  resource: ResourceId,
  otherName: string,
  // Sheet payments historically treat rage as energy. Stored saves identify the pool explicitly.
  rageIsEnergy = true,
): CombatField | null => {
  if (resource === "rage") return rageIsEnergy ? "energy" : "other";
  return (
    FIXED_FIELD[resource] ??
    (OTHER_NAME[resource]?.test(otherName) ? "other" : null)
  );
};

interface SavedResources {
  health?: number;
  energy?: number;
  stamina?: number;
  preparationPoints?: number;
  other?: { name?: unknown; current?: unknown };
}

const resourcesOf = (character: unknown): SavedResources =>
  (character as { resources?: SavedResources } | null)?.resources ?? {};

const finite = (value: unknown): number | undefined =>
  typeof value === "number" && Number.isFinite(value) ? value : undefined;

export function poolOfSaved(
  character: unknown,
): (resource: ResourceId) => ResourceField | null {
  const name = resourcesOf(character).other?.name;
  const otherName = typeof name === "string" ? name : "";
  const rageIsEnergy = isRagePool(character);
  return (resource) => poolOfName(resource, otherName, rageIsEnergy);
}

/** The character's battle state from its save, cleaned; empty when it has none. */
export function readBattle(character: unknown): CombatState {
  const battle = (character as { battle?: unknown } | null)?.battle;
  return normalizeBattle(battle);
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

/** Events that can coincide for one member (including consecutive turns in a solo fight). */
export type CombatEvent =
  | { type: "turnStart"; amount?: number }
  | { type: "turnEnd" | "fightStart" | "fightEnd" }
  | { type: "timePassed"; minutes: number; newDay: boolean }
  | { type: "resources"; values: ResourceValues };

export type CombatChange = ResourceValues & { battle?: CombatState };

/** Fold all events into one edit, letting each rule see the preceding rule's results. */
export function combatChange(
  character: unknown,
  envelope: unknown,
  options: Pick<CombatContext, "inFight">,
  defs: CombatContext["defs"],
  events: readonly CombatEvent[],
): CombatChange {
  if (!canEditResources(character)) return {};
  const ctx = serverCombatContext(character, envelope, options, defs);
  const original = ctx.values;
  const before = readBattle(character);
  let state = before;
  const change: CombatChange = {};
  const apply = (result: CombatResult) => {
    state = result.state;
    ctx.values = result.values;
  };
  const current = () => applyResourceValues(character, ctx.values);
  const renew = (values: ResourceValues) => {
    ctx.values = { ...ctx.values, ...values };
  };
  for (const event of events) {
    switch (event.type) {
      case "fightStart":
        apply(fightStart(state, ctx));
        break;
      case "turnEnd":
        apply(turnEnd(state, ctx));
        break;
      case "turnStart": {
        const stopped = new Set(renewalStopped(state, ctx).map(ctx.poolOf));
        const values = turnStartValues(
          current(),
          readResourceLimits(envelope),
          event.amount,
        );
        for (const field of stopped) if (field) delete values[field];
        renew(values);
        apply(turnStart(state, ctx));
        break;
      }
      case "fightEnd":
        apply(fightEnd(state, ctx));
        renew(fightEndValues(current()));
        break;
      case "timePassed":
        apply(timePassed(state, ctx, event.minutes, event.newDay));
        renew(timePassedValues(current(), readResourceLimits(envelope), event));
        break;
      case "resources": {
        const health = ctx.values.health;
        // Preserve explicit GM writes, even when the value is unchanged.
        Object.assign(change, event.values);
        renew(event.values);
        if (
          ctx.inFight &&
          health !== undefined &&
          event.values.health !== undefined &&
          health > event.values.health
        )
          apply(damageTaken(state, ctx, health - event.values.health));
        break;
      }
    }
  }
  for (const field of EDIT_FIELDS) {
    const value = ctx.values[field];
    if (
      value !== undefined &&
      (value !== original[field] || change[field] !== undefined)
    )
      change[field] = value;
  }
  if (JSON.stringify(state) !== JSON.stringify(before)) change.battle = state;
  return change;
}
