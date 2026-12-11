import type { ResolvedAbility } from "@/domain/abilities/handbookAbilities";
/**
 * Why: what using an ability or a basic action does, as pure values: which of the character's resources a
 * cost is paid from, how much is really paid (clamped at 0; health may go below), the turn time and the
 * campaign cooldown it starts, and why it might be a bad idea right now. Using is never blocked: the reasons
 * only mute the button and are listed in its tooltip and the toast.
 * Use in: `useAbilityUse` (the hook that pays and dispatches) and its tests.
 * Keep out: store writes, React, rule data (costs come from the engine's mechanics or `lib/basicActions`).
 */
import type { ResourcePool } from "@/domain/character/mutations/resources";
import type { AbilityCooldown } from "@wrpg/campaign";
import type {
  AbilityMechanics,
  CastTime,
  Cooldown,
  ResourceCost,
  ResourceId,
} from "@wrpg/handbook";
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
}

/** One part of a cost, already paid. `amount` is what really left the pool. */
export interface Payment {
  resource: ResourceId;
  pool: ResourcePool;
  amount: number;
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

const FIXED_POOL: Partial<Record<ResourceId, ResourcePool>> = {
  energy: "energy",
  rage: "energy",
  stamina: "stamina",
  health: "health",
  preparation: "preparation",
};

/** The pool a resource is paid from, or null when the sheet does not track it (pay it by hand). */
export const poolOf = (
  resource: ResourceId,
  otherName: string,
): ResourcePool | null => {
  const fixed = FIXED_POOL[resource];
  if (fixed) return fixed;
  return OTHER_NAME[resource]?.test(otherName) ? "other" : null;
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
  /** Turn time it takes (0 outside a fight). */
  time: number;
  /** The `useAbility` cooldown value (0 outside a fight). */
  cooldown: number | "fight";
}

export const checkUse = (
  spec: UseSpec,
  values: PoolValues,
  fight: FightSide | null,
): UseCheck => {
  const { payments, uncounted, missing } = planPayments(
    spec.cost ?? [],
    values,
  );
  const reasons = [...missing];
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
    time,
    cooldown: fight ? campaignCooldown(spec.cooldown) : 0,
  };
};

/** "−3 Energii · 0,5 tury" for the toast; empty when nothing was paid or spent. */
export const usedSummary = (payments: readonly Payment[], time: number) =>
  [
    ...payments.map(
      ({ resource, amount }) =>
        `−${decimal(amount)} ${RESOURCE_GENITIVE[resource]}`,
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
