import type {
  ArmorGrant,
  CharacteristicGrant,
  DerivedStatGrant,
  MovementGrant,
  ResourceMaxGrant,
  SkillChanceGrant,
  SpeedGrant,
} from "./grants.ts";
/**
 * Why: what an ability, talent or path option does in a fight beyond its cost, as data (#86 › 4):
 * states and timed buffs that are switched on, bonuses that apply only to some actions or only under
 * a condition, several ways of use, the entry's own counters (charges, stacks) and what an outcome
 * (fail, hit, crit, damage taken, turn end…) gives. Hand-curated inline on content entries as
 * `combat`, exposed as HANDBOOK_COMBAT (src/catalog.ts, keyed by entry id).
 * Use in: the sheet engine (bonuses), the campaign rules in packages/campaign (effects, counters,
 * triggers, outcomes) and the coverage test (scripts/combat-coverage.test.ts).
 * Keep out: standing bonuses that hold all the time and everywhere (armour, characteristics, skill
 * chance, movement, a cost op on one ability): those are `grants` (src/grants.ts). A `combat` bonus
 * is one that is scoped to some actions, conditional, or lives only while an effect is on.
 *
 * Coverage: an entry is classified once it has `combat` (`{}` = nothing to model). `pending` lists
 * what it does that the app does not count yet; an entry is handled when `pending` is absent.
 * `textOnly` explains what is deliberately left to the table (enemy debuffs, positions, summons'
 * own actions): the card shows it with the "not counted" mark.
 */
import type {
  CastTime,
  CuratedMechanics,
  ResourceCost,
  ResourceId,
} from "./types.ts";

/** Weapon a bonus or way of use asks for ("bronią trzymaną dwuręcznie", "dwiema broniami"). */
export type WeaponFilter =
  | "melee"
  | "ranged"
  | "thrown"
  | "oneHanded"
  | "twoHanded"
  | "dualWield"
  | "shield"
  | "unarmed";

/** Which tests or actions a bonus applies to. */
export type ActionScope =
  /** Every success test of the character ("do wszystkich szans"). */
  | { kind: "all" }
  /**
   * Reaction actions (Unik, Parada, Blok…). `skillIds` limits it to those reaction skills,
   * `exceptSkillIds` excludes some ("z wyłączeniem Bloku"); handbook skill ids (`skill:<slug>`).
   */
  | { kind: "reaction"; skillIds?: string[]; exceptSkillIds?: string[] }
  /** One basic action by its sheet key: `action:ruch`, `action:szarza`, `action:bieg`, `action:skok`, `action:atak`, `action:strzal`. */
  | { kind: "basicAction"; actionId: string }
  /** Basic attack ("atak podstawowy"), optionally with one weapon kind. */
  | { kind: "basicAttack"; weapon?: WeaponFilter }
  /** Basic shot ("strzał podstawowy"). */
  | { kind: "basicShot"; weapon?: WeaponFilter }
  /** Abilities of one type keyword ("uderzenie", "strzał", "pocisk", "wzmocnienie"…), lowercase. */
  | { kind: "abilityType"; type: string }
  /** Every ability of one book (`abilitySchool:<slug>`). */
  | { kind: "school"; schoolId: string }
  /** One ability (`ability:<school>:<slug>` or any entry id with mechanics). */
  | { kind: "ability"; abilityId: string }
  /** Every active ability the character uses. */
  | { kind: "abilities" };

/** A pool a trigger, upkeep or condition reads: a standard resource or an entry's own counter. */
export type CombatPool =
  | { resource: ResourceId }
  /** `entryId` defaults to the entry the data is on. */
  | { counter: string; entryId?: string };

/** When a bonus or trigger holds. All conditions of a list must hold. */
export type Condition =
  /** "Kiedy jesteś w Stanie Bitewnym": that entry's effect is on. */
  | { kind: "effectActive"; entryId: string }
  /** The character is in a fight (campaign fight or the player's own turn counter). */
  | { kind: "inFight" }
  /** "mając co najmniej 6 Gniewu". */
  | { kind: "poolAtLeast"; pool: CombatPool; amount: number }
  /** "poniżej połowy Życia" → 50. */
  | { kind: "healthBelowPercent"; percent: number }
  /** The weapon in use is of this kind. */
  | { kind: "weapon"; weapon: WeaponFilter }
  /**
   * Anything the app cannot know (distance, target size, terrain): the bonus is shown with the
   * "not counted" mark and this note, never added to a number.
   */
  | { kind: "judged"; note: string };

/**
 * A flat number, or a formula in the handbook's notation that the sheet computes for the
 * character: "1/20 AGY", "2+1/10 SPT", dice "1d4-1" (dice stay dice and are shown, not summed).
 */
export type Amount = number | string;

/** A number a fight changes. Amounts are flat unless stated. */
export type CombatBonus = (
  | { kind: "chance"; scope: ActionScope; amount: Amount }
  | { kind: "damage"; scope: ActionScope; amount: Amount }
  /** Crit range in points of the d100 ("+3% szansy na krytyk" → 3). */
  | { kind: "critRange"; scope: ActionScope; amount: Amount }
  /** "200% obrażeń zamiast 150%" → 200. */
  | { kind: "critMultiplier"; scope: ActionScope; percent: number }
  /** "+1 akcja reakcji na turę". */
  | { kind: "reactionsPerTurn"; amount: number }
  /** "-1 Energii kosztu własnych zdolności": changes the cost paid when using a scoped action. */
  | { kind: "cost"; scope: ActionScope; resource: ResourceId; amount: Amount }
  /** "Kolejny Bieg wymaga jedynie 0,5 tury": the cast time of the scoped actions. */
  | { kind: "castTime"; scope: ActionScope; castTime: CastTime }
  /** Resource renewal: `stop` ends the turn-start renewal of that pool; `amount` adds to it. */
  | { kind: "renewal"; resource: ResourceId; stop?: true; amount?: number }
  /** A standing-kind bonus that holds only while this applies (effect on, condition met). */
  | {
      kind: "stat";
      grant:
        | ArmorGrant
        | CharacteristicGrant
        | MovementGrant
        | SpeedGrant
        | ResourceMaxGrant
        | SkillChanceGrant
        | DerivedStatGrant;
    }
  /** Something the player must remember: shown with the "not counted" mark, never added. */
  | { kind: "reminder"; note: string }
  /**
   * A change to other abilities that no grant op expresses ("kość Uderzenia Umysłu rośnie do d8",
   * "Blok Tarczą trwa o 1 turę dłużej"): shown on each target ability's card, with the "not
   * counted" mark, as "Zmienia: <this entry> — <note>". Only while the holder owns this entry.
   * A cost/cooldown change an `AbilityMechanicsOp` fits exactly is a `modifyAbility` grant instead.
   */
  | { kind: "abilityNote"; abilityIds: string[]; note: string }
) & { when?: Condition[] };

/**
 * What a trigger reacts to. The player reports hit/crit/kill/fail; the rest the app sees.
 * `hit`: the action hit and dealt damage ("zadaje obrażenia", "trafienie"); `crit` is also a hit.
 */
export type TriggerEvent =
  | "use"
  | "success"
  | "fail"
  | "hit"
  | "crit"
  | "kill"
  | "damageTaken"
  | "turnStart"
  | "turnEnd"
  | "fightStart"
  | "fightEnd"
  /**
   * An event the app can't see ("Udana Parada", "Śmierć sojusznika", "Zdana Koncentracja"): the
   * card (and Twoje statusy while it applies) shows a button with the trigger's `label` that
   * fires it.
   */
  | "manual";

/**
 * A pool change of a trigger. `amount` may be a formula ("1/10 SPT") or dice ("1d4+1", rolled by
 * the app when the trigger fires, the player may correct the roll); negative spends. `or` lists
 * alternative pools ("1d6+2 Energii / Gniewu"): the first pool the character tracks is used, a
 * manual trigger lets the player pick when more than one is tracked.
 */
export interface TriggerGain {
  pool: CombatPool;
  or?: CombatPool[];
  amount: Amount;
}

export interface Trigger {
  on: TriggerEvent;
  /** The button text of a `manual` trigger ("Udana Parada"); required for it. */
  label?: string;
  /** For use/success/fail/hit/crit/kill: which action it must be. Absent = any. */
  scope?: ActionScope;
  when?: (
    | Condition
    /**
     * "jeśli w przeciągu tury zużyłeś 3 punkty Energii / Gniewu lub więcej": what the character
     * has net spent this turn (refunds of a failed use count back), summed over `resources`.
     */
    | { kind: "spentThisTurn"; resources: ResourceId[]; atLeast: number }
  )[];
  /** Positive gains, negative spends. Pools stop at their maximum and at 0. */
  gain?: TriggerGain[];
  /** Ends this entry's effect ("kończy się, gdy…"). */
  endsEffect?: true;
  /**
   * Starts (or restarts) this entry's effect: a bonus primed by an event ("po trafieniu wroga
   * następny strzał podstawowy…"), usually with `consumedBy` and a duration on the effect.
   */
  startsEffect?: true;
  /** At most this many times per turn. */
  perTurn?: number;
}

/** The entry's own counter ("ładunki Napięcia", "stosy"). */
export interface CounterDef {
  /** Slug, unique within the entry. Stored as `${entryId}#${id}`. */
  id: string;
  /** As the handbook names it ("Napięcie"). */
  name: string;
  max?: number;
  /** "Ładunki nie są przenoszone między walkami" → fightEnd. Absent = kept. */
  resetOn?: "fightEnd" | "dayStart";
  /** Value a fight starts with. */
  fightStart?: number;
}

/** A way to use an ability with its own cost or effect (one-handed vs two-handed weapon). */
export interface WayOfUse {
  /** Slug, unique within the entry; persisted in use records. */
  id: string;
  /** Polish label on the button ("Bronią dwuręczną"). */
  label: string;
  /** Overlays the entry's effective mechanics for this way. */
  mechanics?: CuratedMechanics;
  /** Spends the entry's own counters ("zużyj 3 ładunki"), on top of `mechanics.cost`. */
  counterCost?: { counter: string; amount: number }[];
  /** Extra bonuses while this way is used (applied to this use only). */
  bonuses?: CombatBonus[];
}

/** An effect switched on by using the entry: a state, a timed buff, a form, a sustained spell. */
export interface ActiveEffectDef {
  /**
   * stance: keyword „Stan” — one at a time, entering one ends the other; no duration.
   * buff: a timed or until-ended buff. form: a transformation, one at a time. sustained:
   * „podtrzymywane”, paid every turn, ends on stun/silence/fear/sleep/unconsciousness.
   */
  kind: "stance" | "buff" | "form" | "sustained";
  /** Effects of one group end each other. Defaults: stance → "stance", form → "form". */
  exclusive?: string;
  /** Absent = until ended. Turns count the cast turn and end at the holder's turn end. */
  duration?: { turns: number } | { minutes: number } | { fight: true };
  /** Paid at that moment while on; when it cannot be paid the effect ends. */
  upkeep?: { cost: ResourceCost[]; at: "turnStart" | "turnEnd" };
  /**
   * The effect ends after the next action of this scope is used ("następny atak podstawowy",
   * "kolejny Bieg w tej turze"): a primed, one-shot bonus.
   */
  consumedBy?: ActionScope;
  /**
   * Who may receive it. "self" (default): the caster. "ally"/"any": cast on someone else; until the
   * app hands effects to other characters it applies to the caster only when cast on self.
   */
  target?: "self" | "ally" | "any";
  /** Leaving costs time ("wyjście z formy zajmuje 1 turę"). Absent = free. */
  exitCastTime?: CastTime;
  /** Leaving is not the player's choice (it only expires or ends on an event). */
  noManualExit?: true;
  /** Applies to the holder; `allies`/`target` effects are shown on the holder only as a reminder. */
  bonuses: CombatBonus[];
  triggers?: Trigger[];
}

/** Mechanics the census found that the app does not count yet. */
export type CombatNeed =
  | "stance"
  | "buff"
  | "passive"
  | "scopedBonus"
  | "conditionalBonus"
  | "waysOfUse"
  | "scaledCost"
  | "missingCost"
  | "counter"
  | "trigger"
  | "upkeep"
  | "renewal"
  | "modifiesOther"
  | "transformation"
  | "summon"
  | "reaction"
  | "usesPerDay"
  | "custom";

export interface CombatData {
  /**
   * "Maksymalnie 3 użycia na dzień", "raz na walkę": how often the entry may be used. The app
   * counts uses (counter `usesKey(entryId)`), resets them at the turn's start, the day's start or
   * the fight's end and shows "1/3 dziś" on the use button; it only warns, never blocks. `count`
   * may be a formula ("1+1/10 SPT"), computed by the sheet. "Najwyżej raz na turę" → per "turn".
   */
  uses?: { per: "turn" | "day" | "fight"; count: Amount };
  /**
   * "Koszt 2 Kosmicznej Mocy oraz 4 Energii" on an entry with one way of use: its own counters
   * spent by the use button, on top of the mechanics' cost (with `ways`, each way has its own).
   * `entryId`: the counter is another entry's ("Kosmiczna Moc" of Ucieleśnienie Magii Tajemnej).
   */
  counterCost?: { counter: string; amount: number; entryId?: string }[];
  /** Two or more ways of use; the use button offers each. */
  ways?: WayOfUse[];
  /** Using the entry switches this on. */
  effect?: ActiveEffectDef;
  /** Bonuses that hold while the entry is owned (scoped or conditional; standing ones are grants). */
  passive?: CombatBonus[];
  counters?: CounterDef[];
  /** Triggers that hold while the entry is owned (class resource rules, race traits). */
  triggers?: Trigger[];
  /** Failure rule when the roll fails. Default "halfCost" (handbook p. 5): half of Energy/Health, rounded down. */
  onFail?: "halfCost" | "fullCost" | "noCost";
  /** What the entry does that the app does not count yet, with a short note each. */
  pending?: { need: CombatNeed; note: string }[];
  /** What is deliberately left to the table (enemy debuffs, positions…), shown as not counted. */
  textOnly?: string;
}

export type HandbookCombat = Record<string, CombatData>;

/** What the app knows about one action being taken, to match an `ActionScope`. */
export interface ActionFacts {
  kind: "basicAttack" | "basicShot" | "ability" | "reaction" | "other";
  /** Weapon kinds of the weapon in use; empty when unknown. */
  weapons?: readonly WeaponFilter[];
  /** Type keywords of the ability (lowercase, links stripped): "uderzenie", "stan"… */
  types?: readonly string[];
  schoolId?: string;
  abilityId?: string;
  /** Basic action key (`action:bieg`…) when the action is a basic action. */
  actionId?: string;
  /** Reaction skill (`skill:unik`…) when the action is a reaction. */
  skillId?: string;
}

/**
 * Whether a scope covers an action. A weapon filter never matches an action whose weapon is
 * unknown: the caller shows such a bonus per weapon instead.
 */
export function scopeMatches(scope: ActionScope, facts: ActionFacts): boolean {
  switch (scope.kind) {
    case "all":
      return true;
    case "reaction":
      return (
        facts.kind === "reaction" &&
        (!scope.skillIds ||
          (facts.skillId !== undefined &&
            scope.skillIds.includes(facts.skillId))) &&
        !(facts.skillId && scope.exceptSkillIds?.includes(facts.skillId))
      );
    case "basicAction":
      return facts.actionId === scope.actionId;
    case "basicAttack":
    case "basicShot":
      return (
        facts.kind === scope.kind &&
        (!scope.weapon || (facts.weapons ?? []).includes(scope.weapon))
      );
    case "abilityType":
      return (
        facts.kind === "ability" &&
        (facts.types ?? []).includes(scope.type.toLowerCase())
      );
    case "school":
      return facts.kind === "ability" && facts.schoolId === scope.schoolId;
    case "ability":
      return facts.abilityId === scope.abilityId;
    case "abilities":
      return facts.kind === "ability";
  }
}

/** What a condition is checked against. */
export interface ConditionEnv {
  /** Entry ids whose effect is on. */
  activeEffects: ReadonlySet<string>;
  inFight: boolean;
  /** Current value of a pool, undefined when unknown. Counter ids are `${entryId}#${id}`. */
  poolValue: (pool: CombatPool, ownerEntryId: string) => number | undefined;
  /** Current health as a percent of its maximum, undefined when unknown. */
  healthPercent?: number;
  /** Weapon kinds in use, when an action is being matched. */
  weapons?: readonly WeaponFilter[];
}

/**
 * true / false, or "judged" when the app cannot tell (a `judged` condition, an unknown value):
 * a judged bonus is shown with the "not counted" mark and never added to a number.
 * `ownerEntryId` is the entry the condition is written on (default counter owner).
 */
export function conditionsHold(
  conditions: readonly Condition[] | undefined,
  env: ConditionEnv,
  ownerEntryId: string,
): boolean | "judged" {
  let judged = false;
  for (const condition of conditions ?? []) {
    const result = conditionHolds(condition, env, ownerEntryId);
    if (result === false) return false;
    if (result === "judged") judged = true;
  }
  return judged ? "judged" : true;
}

function conditionHolds(
  condition: Condition,
  env: ConditionEnv,
  ownerEntryId: string,
): boolean | "judged" {
  switch (condition.kind) {
    case "effectActive":
      return env.activeEffects.has(condition.entryId);
    case "inFight":
      return env.inFight;
    case "poolAtLeast": {
      const value = env.poolValue(condition.pool, ownerEntryId);
      return value === undefined ? "judged" : value >= condition.amount;
    }
    case "healthBelowPercent":
      return env.healthPercent === undefined
        ? "judged"
        : env.healthPercent < condition.percent;
    case "weapon":
      return env.weapons === undefined
        ? "judged"
        : env.weapons.includes(condition.weapon);
    case "judged":
      return "judged";
  }
}

const DICE = /\d*[dk]\d+/i;

/** Whether an amount is dice ("1d4-1", "2k6"): rolled, never computed. */
export const isDiceAmount = (amount: Amount): amount is string =>
  typeof amount === "string" && DICE.test(amount);

/**
 * Rolls a dice amount ("1d4+1", "2d6-1", "1k8", "-1d4") with `random` (0 ≤ x < 1); undefined
 * when the text is not plain dice with flat terms.
 */
export function rollDice(
  amount: string,
  random: () => number = Math.random,
): number | undefined {
  const text = amount.replace(/\s+/g, "").toLowerCase();
  if (!/^[+-]?(\d*[dk]\d+|\d+)([+-](\d*[dk]\d+|\d+))*$/.test(text))
    return undefined;
  let total = 0;
  for (const [, sign, term] of text.matchAll(/([+-]?)(\d*[dk]\d+|\d+)/g)) {
    const factor = sign === "-" ? -1 : 1;
    const dice = /^(\d*)[dk](\d+)$/.exec(term);
    if (!dice) {
      total += factor * Number(term);
      continue;
    }
    const count = dice[1] ? Number(dice[1]) : 1;
    const sides = Number(dice[2]);
    for (let i = 0; i < count; i++)
      total += factor * (1 + Math.floor(random() * sides));
  }
  return total;
}

/** Storage key of an entry's counter. */
export const counterKey = (entryId: string, counterId: string): string =>
  `${entryId}#${counterId}`;

/** Counter id reserved for the uses an entry with `uses` has had this day / fight. */
export const USES_COUNTER = "uses";
/** Storage key of an entry's use count (`CombatData.uses`). */
export const usesKey = (entryId: string): string =>
  counterKey(entryId, USES_COUNTER);
