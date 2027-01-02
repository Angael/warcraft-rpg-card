/**
 * Why: the charges of the open character counted by the sheet: which it has, what a use, an attack, the end of a turn
 * and passing time add to them or take away. The rules are data in packages/handbook › charges.ts; this only counts.
 * They are ordinary named resources of the save (`resources.custom`) under the rule's own id, so the bars, the GM's
 * edits and the campaign treat them as any other.
 * Use in: the save (withCharges), applyUse.ts, attacks, passing time and ChargeKeeper (turns). Pure.
 * Keep out: single entries (handbook) and drawing.
 */
import { isForm } from "@/domain/abilities/abilityTypes";
import type { Moment } from "@/domain/abilities/use/useStatus";
import {
  maxAlchemyPreparation,
  updateAlchemyPreparationPoints,
} from "@/domain/character/mutations/alchemy";
import { progressionOf } from "@/domain/engine/progression";
import { compileFormula } from "@/lib/handbookRules";
import type { Character } from "@/types/character";
import { CHARACTERISTICS } from "@/types/enums";
import type { CustomResource } from "@/types/schemas/resources";
import {
  ABILITY_TEXT_INDEX,
  CHARGE_IDS,
  CHARGE_RULES,
  type ChargeGain,
  type ChargeId,
  type ChargeRule,
  isChargeId,
  stripLinks,
} from "@wrpg/handbook";

/** What the character has done in its present turn, and the moment the charges were last counted at. */
export interface TurnTally {
  at?: Moment & {
    /** The character's own turn is over, or has not come yet. */
    isOver?: true;
    /** When the last session began. */
    session?: number;
  };
  /** Energia and Gniew spent. */
  spent?: number;
  damaged?: true;
  used?: true;
}

/** A throw is a basic shot ("Strzał podstawowy bronią miotaną"). */
export type AttackKind = "melee" | "shot";

export type ChargeEvent =
  | {
      kind: "use";
      abilityId: string;
      isSuccess: boolean;
      /** Dealt, as the player said. */
      damage?: number;
      /** How many times the thing asked about happened ("Uleczone cele"). */
      times?: number;
      /** Energia and Gniew paid. */
      spent: number;
      isLifePaid?: boolean;
      /** Charges the use itself takes: it does not feed them. */
      takes: readonly string[];
    }
  | { kind: "attack"; with: AttackKind; damage: number }
  | { kind: "destiny" };

/** Every entry the character has, also those a level gives without a choice. */
export const listOwned = (character: Character): Set<string> =>
  new Set([
    ...character.abilities.abilities.flatMap(
      ({ abilityId }) => abilityId ?? [],
    ),
    ...character.pathOptionIds,
    ...character.talentIds,
    ...progressionOf(character).granted.map(({ entryId }) => entryId),
  ]);

/** The entry the character has a charge from. */
export const chargeSource = (character: Character, id: ChargeId) => {
  const owned = listOwned(character);
  return CHARGE_RULES[id].from.find((entryId) => owned.has(entryId));
};

const formulas = new Map<string, ReturnType<typeof compileFormula>>();

/** A number of a rule for this character, rounded down. */
const numberOf = (amount: number | string, character: Character): number => {
  if (typeof amount === "number") return amount;
  if (amount === "health") return character.resources.health.max;
  let count = formulas.get(amount);
  if (!count) {
    count = compileFormula(amount);
    formulas.set(amount, count);
  }
  const numbers = Object.fromEntries(
    CHARACTERISTICS.map((stat) => {
      const { base, development, bonus, equipment, temporary } =
        character.characteristics[stat];
      return [stat, base + development + bonus + equipment + temporary];
    }),
  );
  return Math.floor(
    count({ ...numbers, poziom: character.experience.level }) + 1e-9,
  );
};

const gainsOf = ({ gains = [] }: ChargeRule): readonly ChargeGain[] => gains;

/** Comes back in full every day, so it is full at first and after a rest. */
const isDaily = (rule: ChargeRule) =>
  gainsOf(rule).some(({ on, amount }) => on === "day" && amount === "max");

/** What is left of it after a long rest: a day's points are full, a fight's charges are gone, a store stays. */
export const restingCharge = (
  resource: CustomResource,
): CustomResource | undefined => {
  if (!isChargeId(resource.id)) return undefined;
  const rule = CHARGE_RULES[resource.id];
  if (isDaily(rule)) return { ...resource, current: resource.max };
  return rule.until ? { ...resource, current: 0 } : resource;
};

/**
 * The character with every charge its entries give, and without those they do not. One the player kept by hand under
 * the same name becomes the rule's: its points and place stay.
 */
export const withCharges = (character: Character): Character => {
  const owned = listOwned(character);
  const missing = new Set(
    CHARGE_IDS.filter((id) =>
      CHARGE_RULES[id].from.some((entryId) => owned.has(entryId)),
    ),
  );
  const { custom } = character.resources;
  if (!missing.size && !custom.some(({ id }) => isChargeId(id)))
    return character;

  const asRule = (id: ChargeId, old?: CustomResource): CustomResource => {
    const rule: ChargeRule = CHARGE_RULES[id];
    const { raised } = rule;
    const most = raised && owned.has(raised.by) ? raised.max : rule.max;
    const max = Math.max(1, numberOf(most, character));
    missing.delete(id);
    return {
      id,
      name: rule.name,
      max,
      current: Math.min(old?.current ?? (isDaily(rule) ? max : 0), max),
      icon: rule.icon,
      color: rule.color,
    };
  };
  const known = custom.flatMap((resource) =>
    isChargeId(resource.id)
      ? missing.has(resource.id)
        ? [asRule(resource.id, resource)]
        : []
      : [resource],
  );
  const kept = known.map((resource) => {
    if (isChargeId(resource.id)) return resource;
    const id = [...missing].find((charge) =>
      CHARGE_RULES[charge].known?.test(resource.name.trim()),
    );
    return id ? asRule(id, resource) : resource;
  });
  return {
    ...character,
    resources: {
      ...character.resources,
      custom: [...kept, ...[...missing].map((id) => asRule(id))],
    },
  };
};

const chargesOf = (character: Character): ChargeId[] =>
  character.resources.custom.flatMap(({ id }) => (isChargeId(id) ? [id] : []));

/** Also „Zestaw Małego Alchemika”: its points come back with a new day just as a day's charge does. */
export const hasCharges = (character: Character) =>
  chargesOf(character).length > 0 || maxAlchemyPreparation(character) > 0;

/** Points of a charge now; undefined when the character does not have it. */
export const chargeNow = (
  { resources }: Character,
  id: ChargeId,
): number | undefined =>
  resources.custom.find((resource) => resource.id === id)?.current;

// ---------- what an ability does ----------

const isOf = (of: readonly string[] | undefined, abilityId: string) =>
  !of ||
  of.some((it) =>
    it.endsWith(":") ? abilityId.startsWith(it) : abilityId === it,
  );

const fieldsOf = (abilityId: string) =>
  Object.entries(ABILITY_TEXT_INDEX.abilities[abilityId]?.fields ?? {});

export const dealsDamage = (abilityId: string) =>
  fieldsOf(abilityId).some(
    ([label]) => /obraże/i.test(label) && !/własne/i.test(label),
  );

const isHealing = (abilityId: string) =>
  fieldsOf(abilityId).some(([label]) => /leczeni|uzdrowieni/i.test(label));

const isShot = (abilityId: string) =>
  fieldsOf(abilityId).some(
    ([label, value]) =>
      /^typ$/i.test(label) &&
      /(?:^|, )strzał(?:,|$| )/i.test(stripLinks(value)),
  );

const isKind = (
  only: "ability" | "healing" | "shot" | undefined,
  abilityId: string,
) =>
  only === "healing"
    ? isHealing(abilityId)
    : only === "shot"
      ? isShot(abilityId)
      : true;

const isInForm = ({ uses }: Character) =>
  Object.entries(uses ?? {}).some(
    ([key, { on }]) => on && isForm(key.split("#")[0] ?? key),
  );

const holdsTwoHanded = ({ gear }: Character) =>
  gear.some(({ inUse, twoHanded }) => inUse && twoHanded);

const owns = (character: Character, { owner }: ChargeGain) =>
  !owner || listOwned(character).has(owner);

/** What the player has to say after a success, because one of the charges depends on it. */
export const askedAfterUse = (
  character: Character,
  abilityId: string,
): "damage" | { label: string } | undefined => {
  const gains = chargesOf(character)
    .flatMap((id) => gainsOf(CHARGE_RULES[id]))
    .filter((gain) => owns(character, gain));
  for (const gain of gains)
    if (gain.on === "used" && gain.each && isOf(gain.of, abilityId))
      return { label: gain.each };
  const isDamageCounted = gains.some(
    (gain) =>
      (gain.on === "damage" &&
        isOf(gain.of, abilityId) &&
        isKind(gain.only, abilityId)) ||
      (gain.on === "turnEnd" && gain.ifDamaged !== undefined),
  );
  return isDamageCounted && dealsDamage(abilityId) ? "damage" : undefined;
};

/** Whether the damage of basic attacks counts for anything the character has. */
export const isAttackCounted = (character: Character) =>
  chargesOf(character).some((id) => {
    const rule = CHARGE_RULES[id];
    return (
      rule.spentByAttack ||
      gainsOf(rule).some(
        (gain) =>
          owns(character, gain) &&
          (gain.on === "attack" ||
            (gain.on === "damage" && !gain.of && !gain.only) ||
            (gain.on === "turnEnd" && gain.ifDamaged !== undefined)),
      )
    );
  });

// ---------- counting ----------

/** Adds to each charge what `change` says; `-Infinity` takes all of it. */
const counted = (
  character: Character,
  change: (rule: ChargeRule, id: ChargeId, current: number) => number,
): Character => {
  let isChanged = false;
  const custom = character.resources.custom.map((resource) => {
    if (!isChargeId(resource.id)) return resource;
    const rule = CHARGE_RULES[resource.id];
    const by = change(rule, resource.id, resource.current);
    const current =
      by > 0 && rule.wraps && resource.current >= resource.max
        ? 0
        : Math.min(resource.max, Math.max(0, resource.current + by));
    if (current === resource.current) return resource;
    isChanged = true;
    return { ...resource, current };
  });
  return isChanged
    ? { ...character, resources: { ...character.resources, custom } }
    : character;
};

const sumOf = (
  character: Character,
  rule: ChargeRule,
  pick: (gain: ChargeGain) => number | boolean,
): number =>
  gainsOf(rule).reduce((sum, gain) => {
    const times = Number(pick(gain));
    if (!times || !owns(character, gain)) return sum;
    const { amount = 1 } = gain;
    return (
      sum +
      times *
        (amount === "max"
          ? numberOf(rule.max, character)
          : numberOf(amount, character))
    );
  }, 0);

const isAttackOf = (
  character: Character,
  gain: Extract<ChargeGain, { on: "attack" }>,
  { with: kind, damage }: Extract<ChargeEvent, { kind: "attack" }>,
) =>
  (!gain.hits || damage > 0) &&
  (!gain.inForm || isInForm(character)) &&
  (!gain.with ||
    (gain.with === "oneHanded"
      ? kind === "melee" && !holdsTwoHanded(character)
      : gain.with === kind));

const usedNow = (
  { tally = {} }: Character,
  change: Pick<TurnTally, "damaged" | "used"> & { spent?: number },
): TurnTally => {
  // What is spent in somebody else's turn is not spent in one's own.
  if (tally.at?.isOver) return tally;
  const { spent = 0, ...flags } = change;
  const sum = Math.max(0, (tally.spent ?? 0) + spent);
  const { spent: _old, ...rest } = tally;
  return { ...rest, ...flags, ...(sum ? { spent: sum } : {}) };
};

/** The character after something it did. */
export const afterEvent = (
  character: Character,
  event: ChargeEvent,
): Character => {
  if (!hasCharges(character)) return character;
  const isFighting = character.tally?.at?.fight !== undefined;
  const next = counted(character, (rule, id) => {
    if (event.kind === "destiny")
      return sumOf(character, rule, ({ on }) => on === "destiny");
    if (event.kind === "attack") {
      if (rule.spentByAttack && event.damage > 0)
        return Number.NEGATIVE_INFINITY;
      return sumOf(character, rule, (gain) =>
        gain.on === "attack"
          ? isAttackOf(character, gain, event)
          : gain.on === "damage" && !gain.of && !gain.only && event.damage > 0,
      );
    }
    const { abilityId, isSuccess, damage = 0, times = 1, takes } = event;
    if (takes.includes(id)) return 0;
    if (isSuccess && rule.spentBy && isOf(rule.spentBy, abilityId))
      return Number.NEGATIVE_INFINITY;
    return sumOf(character, rule, (gain) => {
      if (gain.on === "lifePaid") return Boolean(event.isLifePaid);
      if (gain.on !== "used" && gain.on !== "failed" && gain.on !== "damage")
        return 0;
      if (!isOf(gain.of, abilityId) || !isKind(gain.only, abilityId)) return 0;
      if (gain.inFight && !isFighting) return 0;
      if (gain.on === "failed") return !isSuccess;
      if (!isSuccess) return 0;
      return gain.on === "damage" ? damage > 0 : gain.each ? times : 1;
    });
  });
  const tally =
    event.kind === "destiny"
      ? character.tally
      : usedNow(character, {
          ...(event.damage ? { damaged: true as const } : {}),
          ...(event.kind === "use" && event.isSuccess
            ? { used: true as const }
            : {}),
          ...(event.kind === "use" ? { spent: event.spent } : {}),
        });
  return { ...next, tally };
};

/** Energia or Gniew moved by hand counts as spent; moving it back takes that back. */
export const afterSpending = (
  character: Character,
  spent: number,
): Character =>
  spent && hasCharges(character)
    ? { ...character, tally: usedNow(character, { spent }) }
    : character;

export interface PassedTime {
  minutes: number;
  newDay?: boolean;
  newSession?: boolean;
}

const withFullAlchemy = (character: Character) => {
  const max = maxAlchemyPreparation(character);
  return max > character.alchemy.alchemyPreparationPoints
    ? updateAlchemyPreparationPoints(character, max)
    : character;
};

/** Time with no fight in it. */
export const chargesAfterTime = (
  character: Character,
  { minutes, newDay = false, newSession = false }: PassedTime,
): Character =>
  counted(
    newDay ? withFullAlchemy(character) : character,
    (rule, _id, current) => {
      const { until } = rule;
      const left =
        typeof until === "object"
          ? newDay
            ? 0
            : until.one
              ? Math.max(0, current - Math.floor(minutes / until.minutes))
              : minutes >= until.minutes
                ? 0
                : current
          : until === "fight" && (newDay || minutes)
            ? 0
            : until === "day" && newDay
              ? 0
              : until === "halfDay" && newDay
                ? Math.floor(current / 2)
                : current;
      const numbers = (of: readonly string[]) =>
        of.reduce((sum, stat) => sum + numberOf(`1/1 ${stat}`, character), 0);
      const gained = sumOf(character, rule, (gain) =>
        gain.on === "session"
          ? newSession
          : gain.on === "day" &&
            newDay &&
            (!gain.ifSum || numbers(gain.ifSum.of) >= gain.ifSum.least),
      );
      return left + gained - current;
    },
  );

const turnEnded = (character: Character): Character => {
  const { spent = 0, damaged = false, used = false } = character.tally ?? {};
  return counted(character, (rule) =>
    sumOf(
      character,
      rule,
      (gain) =>
        gain.on === "turnEnd" &&
        spent >= (gain.spent ?? 0) &&
        (gain.ifDamaged ?? damaged) === damaged &&
        (gain.ifUsed ?? used) === used &&
        (!gain.inForm || isInForm(character)),
    ),
  );
};

const isSame = (a: TurnTally["at"], b: TurnTally["at"]) =>
  a?.fight === b?.fight &&
  a?.turn === b?.turn &&
  a?.isOver === b?.isOver &&
  a?.clock === b?.clock &&
  a?.day === b?.day &&
  a?.session === b?.session;

/**
 * Brings the charges to the present moment: a turn that ended gives its own, a fight begins and ends, time passes. The
 * same character when nothing has changed since the last time.
 */
export const chargesAt = (
  character: Character,
  now: NonNullable<TurnTally["at"]>,
): Character => {
  if (!hasCharges(character)) return character;
  const { at, ...done } = character.tally ?? {};
  if (at && isSame(at, now)) return character;
  let next = character;
  const isSameFight = at?.fight !== undefined && at.fight === now.fight;
  const isTurnNew = !isSameFight || at.turn !== now.turn;
  const hasTurnEnded =
    isSameFight &&
    !at.isOver &&
    ((now.turn ?? 0) > (at.turn ?? 0) ||
      (now.turn === at.turn && Boolean(now.isOver)));
  if (hasTurnEnded) next = turnEnded(next);
  if (at?.fight !== undefined && !isSameFight)
    next = counted(next, ({ until }) =>
      until === "fight" ? Number.NEGATIVE_INFINITY : 0,
    );
  if (at) {
    const minutes = now.clock - at.clock;
    const days = now.day - at.day;
    const newSession = now.session !== undefined && now.session !== at.session;
    if (minutes >= 0 && days >= 0 && (minutes || days || newSession))
      next = chargesAfterTime(next, {
        minutes: at.fight === undefined || !isSameFight ? minutes : 0,
        newDay: days > 0,
        newSession,
      });
  }
  if (now.fight !== undefined && !isSameFight)
    // Also without a fight before: one added by hand in between is not carried into this one.
    next = counted(next, ({ start, until }, _id, current) =>
      start !== undefined
        ? start - current
        : until === "fight"
          ? Number.NEGATIVE_INFINITY
          : 0,
    );
  return {
    ...next,
    tally: {
      at: now,
      // An undone "end of turn" of the GM keeps what was done; a new turn starts clean.
      ...(isTurnNew || hasTurnEnded ? {} : done),
    },
  };
};

/** The tally of a save as it should be. */
export const cleanTally = (value: unknown): TurnTally | undefined => {
  if (!value || typeof value !== "object") return undefined;
  const { at, spent, damaged, used } = value as Record<string, unknown>;
  const number = (it: unknown) =>
    typeof it === "number" && Number.isFinite(it) ? it : undefined;
  const from =
    at && typeof at === "object" ? (at as Record<string, unknown>) : undefined;
  const optional = (key: "fight" | "turn" | "session") => {
    const it = number(from?.[key]);
    return it === undefined ? {} : { [key]: it };
  };
  const points = number(spent);
  const tally: TurnTally = {
    ...(from
      ? {
          at: {
            ...optional("fight"),
            ...optional("turn"),
            ...optional("session"),
            clock: number(from.clock) ?? 0,
            day: number(from.day) ?? 0,
            ...(from.isOver === true ? { isOver: true as const } : {}),
          },
        }
      : {}),
    ...(points ? { spent: points } : {}),
    ...(damaged === true ? { damaged } : {}),
    ...(used === true ? { used } : {}),
  };
  return Object.keys(tally).length ? tally : undefined;
};
