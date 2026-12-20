/**
 * Why: what using an ability or a basic action does, as pure values: which of the character's resources a
 * cost is paid from, how much is really paid (clamped at 0; health may go below), the turn time and the
 * campaign cooldown it starts, and why it might be a bad idea right now. Using is never blocked: the reasons
 * only mute the button and are listed in its tooltip and the toast.
 * Use in: `useAbilityUse` (the hook that pays and dispatches) and its tests.
 * Keep out: store writes, React, rule data (costs come from the engine's mechanics or `lib/basicActions`).
 */
import type { ResolvedAbility } from "@/domain/abilities/handbookAbilities";
import type { ResourcePool } from "@/domain/character/mutations/resources";
import {
  type AbilityCooldown,
  type ActiveEffect,
  effectGroup,
  poolOfName,
} from "@wrpg/campaign";
import type {
  AbilityMechanics,
  CastTime,
  Cooldown,
  ResourceCost,
  ResourceId,
} from "@wrpg/handbook";
import { HANDBOOK_COMBAT } from "@wrpg/handbook";
import {
  type ActiveEffectDef,
  type CombatData,
  counterKey,
} from "@wrpg/handbook/combat";
import { RESOURCE_GENITIVE, decimal, plural } from "./derivedAbilityView";

/** What the character has right now in each pool, plus the name of the extra (class) resource. */
export interface PoolValues {
  energy: number;
  stamina: number;
  health: number;
  preparation: number;
  other: number;
  otherName: string;
}

/** Everything a use needs to know about the ability or action. */
export interface UseSpec {
  /** Campaign cooldown key: the handbook id, `action:…` or `custom:…`. */
  key: string;
  name: string;
  /** null: the cost is not engine-readable, so it is not counted. */
  cost: readonly ResourceCost[] | null;
  castTime?: CastTime;
  cooldown?: Cooldown;
  /** The way of use (`combat.ways`), recorded with the use. */
  wayId?: string;
  /** The entry's own counters it spends (`${entryId}#${counterId}` keys). */
  counterCost?: readonly CounterCost[];
}

/** Part of a way's cost paid from the entry's own counter ("zużyj 3 ładunki Napięcia"). */
export interface CounterCost {
  key: string;
  name: string;
  amount: number;
}

/** One way of use with the spec it pays. */
export interface UseWay {
  id: string;
  label: string;
  spec: UseSpec;
}

/** An entry's own counters as a use's counter cost (`${entryId}#${counter}` keys, handbook names). */
export const counterCostOf = (
  entryId: string,
  combat: CombatData | undefined,
  cost: readonly { counter: string; amount: number; entryId?: string }[] = [],
): CounterCost[] =>
  cost.map(({ counter, amount, entryId: owner = entryId }) => ({
    key: counterKey(owner, counter),
    name:
      (owner === entryId ? combat : HANDBOOK_COMBAT[owner])?.counters?.find(
        ({ id }) => id === counter,
      )?.name ?? counter,
    amount,
  }));

/**
 * The spec of an entry used without a choice of ways: its own `combat.counterCost` ("Koszt 2
 * Kosmicznej Mocy oraz 4 Energii") added to the base spec.
 */
export const singleUseSpec = (
  spec: UseSpec,
  entryId: string | undefined,
  combat: CombatData | undefined,
): UseSpec => {
  if (!entryId || !combat?.counterCost?.length) return spec;
  return {
    ...spec,
    counterCost: counterCostOf(entryId, combat, combat.counterCost),
  };
};

/**
 * The ways an entry offers (two or more `combat.ways`), each a spec with the way's mechanics laid over the
 * entry's effective ones (`null` in the overlay drops the value). Empty when there is no choice.
 */
export const useWays = (
  spec: UseSpec,
  entryId: string | undefined,
  combat: CombatData | undefined,
): UseWay[] => {
  const ways = combat?.ways ?? [];
  if (!entryId || ways.length < 2) return [];
  const overlay = <T>(base: T | undefined, value: T | null | undefined) =>
    value === undefined ? base : (value ?? undefined);
  return ways.map((way) => {
    const m = way.mechanics ?? {};
    const cost =
      m.cost === undefined ? spec.cost : m.cost === null ? [] : m.cost;
    const castTime = overlay(spec.castTime, m.castTime);
    const cooldown = overlay(spec.cooldown, m.cooldown);
    const counterCost = counterCostOf(entryId, combat, way.counterCost);
    return {
      id: way.id,
      label: way.label,
      spec: {
        key: spec.key,
        name: spec.name,
        cost,
        ...(castTime ? { castTime } : {}),
        ...(cooldown ? { cooldown } : {}),
        wayId: way.id,
        ...(counterCost.length ? { counterCost } : {}),
      },
    };
  });
};

/** One part of a cost, already paid. `amount` is what really left the pool. */
export interface Payment {
  resource: ResourceId;
  pool: ResourcePool;
  amount: number;
}

/** The pool a resource is paid from, or null when the sheet does not track it (pay it by hand). */
export const poolOf = (
  resource: ResourceId,
  otherName: string,
): ResourcePool | null => {
  const field = poolOfName(resource, otherName);
  if (field === "preparationPoints") return "preparation";
  return field;
};

/** The costs split into what is paid now (clamped) and what the sheet cannot count. */
export const planPayments = (
  cost: readonly ResourceCost[],
  values: PoolValues,
): { payments: Payment[]; uncounted: ResourceId[]; missing: string[] } => {
  const left: Record<ResourcePool, number> = { ...values };
  const payments: Payment[] = [];
  const uncounted: ResourceId[] = [];
  const missing: string[] = [];
  for (const { resource, amount } of cost) {
    if (amount <= 0) continue;
    const pool = poolOf(resource, values.otherName);
    if (!pool) {
      uncounted.push(resource);
      continue;
    }
    const have = left[pool];
    if (have < amount)
      missing.push(
        `Brakuje ${decimal(amount - Math.max(0, have))} ${RESOURCE_GENITIVE[resource]}`,
      );
    // Health may go below zero; every other pool stops at 0.
    const paid =
      pool === "health" ? amount : Math.min(amount, Math.max(0, have));
    left[pool] = have - paid;
    if (paid > 0) payments.push({ resource, pool, amount: paid });
  }
  return { payments, uncounted, missing };
};

/** Turns of the fight the use takes. Minutes are not counted in a fight (the tooltip says so). */
export const castTurns = (castTime: CastTime | undefined): number =>
  castTime && "turns" in castTime ? castTime.turns : 0;

/** The `useAbility` cooldown: turns, minutes as 10 turns each, anything longer until the fight ends. */
export const campaignCooldown = (
  cooldown: Cooldown | undefined,
): number | "fight" => {
  if (!cooldown || cooldown.every <= 0) return 0;
  if (cooldown.unit === "turn") return Math.ceil(cooldown.every);
  if (cooldown.unit === "minute") return Math.ceil(cooldown.every * 10);
  return "fight";
};

/** "0,5 tury", "1 tura", "2 tury". */
export const turnsText = (turns: number) =>
  `${decimal(turns)} ${plural(turns, "tura", "tury", "tur")}`;

/** A cooldown on the card: "2 tury" or "do końca walki". */
export const cooldownText = ({ turns }: Pick<AbilityCooldown, "turns">) =>
  turns === null ? "do końca walki" : turnsText(turns);

/** The fight as a use sees it; null outside a campaign fight. */
export interface FightSide {
  isMine: boolean;
  /** Turn time already spent, in turns. */
  spent: number;
  cooldown?: Pick<AbilityCooldown, "turns">;
}

/** Turn time each turn gives; "extra half turn" effects lower the spent time instead. */
export const TURN_BUDGET = 1;

export interface UseCheck {
  /** Why it is not a good moment: mutes the button. */
  reasons: string[];
  /** What the sheet does not do for you: shown, does not mute. */
  notes: string[];
  payments: Payment[];
  /** What leaves the entry's counters (clamped at what is there). */
  counterPayments: { key: string; name: string; amount: number }[];
  /** Turn time it takes (0 outside a fight). */
  time: number;
  /** The `useAbility` cooldown value (0 outside a fight). */
  cooldown: number | "fight";
  /** Uses so far of an entry limited per day / fight (`combat.uses`). */
  uses?: UseLimit;
}

/** "Maksymalnie 3 użycia na dzień": how many were used of how many. */
export interface UseLimit {
  used: number;
  max: number;
  per: "turn" | "day" | "fight";
}

const PER_TEXT = { turn: "w turze", day: "dziś", fight: "w walce" } as const;
const PER_REASON = {
  turn: "użyć w tej turze",
  day: "użyć dziś",
  fight: "użyć w tej walce",
} as const;

/** "1/3 dziś", "0/1 w walce", "1/1 w turze" for the use button. */
export const usesText = ({ used, max, per }: UseLimit) =>
  `${used}/${max} ${PER_TEXT[per]}`;

export const checkUse = (
  spec: UseSpec,
  values: PoolValues,
  fight: FightSide | null,
  counters: Readonly<Record<string, number>> = {},
  uses?: UseLimit,
): UseCheck => {
  const { payments, uncounted, missing } = planPayments(
    spec.cost ?? [],
    values,
  );
  const reasons = [...missing];
  const counterPayments: UseCheck["counterPayments"] = [];
  for (const { key, name, amount } of spec.counterCost ?? []) {
    const have = Math.max(0, counters[key] ?? 0);
    if (have < amount) {
      const short = amount - have;
      reasons.push(
        `Brakuje ${decimal(short)} ${plural(short, "ładunku", "ładunków", "ładunków")} ${genitiveName(name)}`,
      );
    }
    const paid = Math.min(have, amount);
    if (paid > 0) counterPayments.push({ key, name, amount: paid });
  }
  if (uses && uses.used >= uses.max)
    reasons.push(
      `Wykorzystane: ${uses.used}/${uses.max} ${PER_REASON[uses.per]}`,
    );
  const notes: string[] = [];
  if (spec.cost === null) notes.push("Koszt nie liczony — odejmij ręcznie");
  for (const resource of uncounted)
    notes.push(`${RESOURCE_GENITIVE[resource]} nie liczone — odejmij ręcznie`);

  const time = fight ? castTurns(spec.castTime) : 0;
  if (fight) {
    if (fight.cooldown)
      reasons.push(
        fight.cooldown.turns === null
          ? "Odnowienie do końca walki"
          : `Odnowienie: jeszcze ${turnsText(fight.cooldown.turns)}`,
      );
    if (time > 0 && !fight.isMine) reasons.push("To nie twoja tura");
    else if (time > 0) {
      const left = TURN_BUDGET - fight.spent;
      if (left <= 0) reasons.push("Czas tury już wykorzystany");
      else if (time > left)
        reasons.push(`Zostało ${turnsText(left)}, potrzeba ${decimal(time)}`);
    }
    if (spec.castTime && "minutes" in spec.castTime)
      notes.push(
        `Czas rzucania ${decimal(spec.castTime.minutes)} min: w walce nie liczony do czasu tury`,
      );
  }
  return {
    reasons,
    notes,
    payments,
    counterPayments,
    time,
    cooldown: fight ? campaignCooldown(spec.cooldown) : 0,
    ...(uses ? { uses } : {}),
  };
};

/** Counter names are nominative ("Napięcie"); a few common endings turn genitive, others stay as written. */
const genitiveName = (name: string) =>
  name.replace(
    /(ie|a|zm)$/,
    (end) => ({ ie: "ia", a: "y", zm: "zmu" })[end] ?? end,
  );

/** "−3 Energii · −2 Napięcia · 0,5 tury" for the toast; empty when nothing was paid or spent. */
export const usedSummary = (
  payments: readonly Payment[],
  time: number,
  counterPayments: UseCheck["counterPayments"] = [],
) =>
  [
    ...payments.map(
      ({ resource, amount }) =>
        `−${decimal(amount)} ${RESOURCE_GENITIVE[resource]}`,
    ),
    ...counterPayments.map(
      ({ name, amount }) => `−${decimal(amount)} ${genitiveName(name)}`,
    ),
    ...(time > 0 ? [turnsText(time)] : []),
  ].join(" · ");

/**
 * What using a card's ability means; null for what is not used (a passive, a quest). A catalog ability pays
 * the engine's effective cost (path changes applied); a custom one has no readable cost.
 */
export const abilityUseSpec = (
  ability: Pick<ResolvedAbility, "abilityId" | "name" | "isPassive" | "quest">,
  mechanics: AbilityMechanics | undefined,
): UseSpec | null => {
  if (ability.isPassive || ability.quest) return null;
  return {
    key: ability.abilityId ?? `custom:${ability.name}`,
    name: ability.name || "Zdolność",
    cost: mechanics?.cost ?? null,
    ...(mechanics?.castTime ? { castTime: mechanics.castTime } : {}),
    ...(mechanics?.cooldown ? { cooldown: mechanics.cooldown } : {}),
  };
};

/** A switched-on effect as the use button shows it. */
export interface EffectState {
  kind: ActiveEffectDef["kind"];
  /** The running effect of this entry, if on. */
  active: ActiveEffect | undefined;
  /** Entries whose effect entering this one would end (same exclusive group). */
  ends: string[];
  noManualExit: boolean;
}

export const effectState = (
  entryId: string | undefined,
  defs: (id: string) => CombatData | undefined,
  active: readonly ActiveEffect[],
): EffectState | null => {
  const def = entryId ? defs(entryId)?.effect : undefined;
  if (!entryId || !def) return null;
  const group = effectGroup(def);
  return {
    kind: def.kind,
    active: active.find((effect) => effect.entryId === entryId),
    ends:
      group === undefined
        ? []
        : active
            .filter(
              (effect) =>
                effect.entryId !== entryId &&
                effectGroup(defs(effect.entryId)?.effect) === group,
            )
            .map((effect) => effect.entryId),
    noManualExit: Boolean(def.noManualExit),
  };
};

/** How long an effect still runs: "2 tury", "do końca walki", "5 min", or undefined (until ended). */
export const effectLeftText = (effect: ActiveEffect): string | undefined => {
  if (effect.turnsLeft !== undefined) return turnsText(effect.turnsLeft);
  if (effect.minutesLeft !== undefined)
    return `${decimal(effect.minutesLeft)} min`;
  if (effect.untilFightEnd) return "do końca walki";
  return undefined;
};
