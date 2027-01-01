import type { AbilityTextEntry } from "./abilityText.ts";
/**
 * Why: what a player does with an ability, as data a sheet can settle: what is paid, how often it works, what stays on,
 * how many creatures come. Most of it is read from the entry's printed lines ("Koszt", "Odnowienie", "Czas działania");
 * what the print says only in prose is in src/abilityUseRules.ts and wins over what is read here.
 * Use in: the sheet's "use" button (apps/web › domain/abilities/use). Pure.
 * Keep out: guesses. A part of a price that is not points of a resource (a crystal, a body) stays as words in `byHand`.
 */
import { ABILITY_USES } from "./abilityUseRules.ts";
import { CHARGE_IDS, CHARGE_RULES, type ChargeId } from "./charges.ts";
import { costChoices, splitRepeatedCost } from "./costChoices.ts";
import { stripLinks } from "./links.ts";
import { parseCost } from "./mechanics.ts";
import { THING_RULES, type ThingId, isThing } from "./things.ts";
import type { AbilityMechanics, ResourceId } from "./types.ts";

/** A number or a handbook formula over the character's numbers ("3+1/20 SPT"). */
export type Amount = number | string;

export interface UseCost {
  /** `destiny`: Punkty Przeznaczenia, which no printed engine cost has. `silver`, `gold`: coins of the purse. */
  resource: ResourceId | "destiny" | ChargeId | ThingId | "silver" | "gold";
  /** Below zero with `once`: each of the counted things makes the use cheaper. `all`: every one the character has. */
  amount: Amount;
  /** With `all`: it takes at least so many. */
  least?: number;
}

export type LimitUnit = "turn" | "minute" | "hour" | "day" | "fight";

/** "raz na 4 tury", "3 razy na dzień". */
export interface UseLimit {
  times: Amount;
  every: number;
  unit: LimitUnit;
}

/** What stays on after a success, until it runs out or the player ends it. */
export interface UseStay {
  turns?: Amount;
  minutes?: Amount;
  /** Paid at the start of every next turn, or it ends. */
  upkeep?: UseCost[];
  /** The upkeep is paid not every turn but for each of these ("Istoty" through a portal). */
  each?: string;
  /** Keeping it up is a test again: a failed one costs as a failure does and ends it. */
  rolled?: true;
  /** It wears off after so many basic attacks that hit. */
  hits?: number;
  /** What a path option or a talent the character owns changes in it. */
  improved?: {
    by: string;
    minutes?: number;
    hits?: number;
    stance?: true;
    withForm?: true;
  }[];
  /** It is a "stan": one at a time, with no turns to count. */
  stance?: true;
  /** It goes when the character leaves their animal form. */
  withForm?: true;
  /** There can be only one: while it is on, the button ends it and does not start another. */
  single?: true;
}

/** When an action can be taken at all; until then the sheet does not show its button. */
export interface UseNeed {
  /** "Awanse (3)". */
  advances?: number;
  /** An ability that has to be on: one flies only in the form. */
  on?: string;
}

export interface AbilityUse {
  needs?: UseNeed;
  /** The words of the rule this action stands at, when the ability has several. */
  at?: string;
  verb?: string;
  cost: UseCost[];
  /**
   * Charges and things from the backpack it takes beside `cost`: never halved after a failure, never changed by what
   * makes abilities cheaper.
   */
  takes?: UseCost[];
  /** Poisons and Herbalizm: the points of „Zestaw Małego Alchemika” pay for it first, for they pay for nothing else. */
  isAlchemy?: true;
  /** What a success puts in the backpack, times what `per` asks for. */
  makes?: { thing: ThingId; amount?: Amount };
  /** Parts of the price the sheet has no place for, as printed. */
  byHand?: string[];
  /** Prices to pick from (`id`: the sheet may know which one applies). */
  options?: {
    id: string;
    label: string;
    cost: UseCost[];
    /** Paid once, as the use's own `once`. */
    once?: UseCost[];
    needs?: UseNeed;
    /** The price of an ordinary use: the others are asked about, this one is not. */
    usual?: true;
    /** Where it lasts differently than the use's own `stays` says. */
    stays?: Pick<UseStay, "turns" | "minutes" | "upkeep">;
  }[];
  /** The whole price is paid for each of these, at least `min`, 1 when absent. With `calls` they are the creatures. */
  per?: { label: string; min?: number; max?: Amount };
  /** Paid once beside the price that `per` multiplies. */
  once?: UseCost[];
  certain: boolean;
  /** A failure costs the whole price instead of half. */
  fullOnFail?: true;
  /** After a failure it may be used again at once. */
  againOnFail?: true;
  limits: UseLimit[];
  stays?: UseStay;
  /** A success makes these last longer, as long as they are on ("wydłuża czas działania wszystkich aktywnych totemów"). */
  prolongs?: { of: readonly string[]; turns: number };
  /** Turns of casting, when more than one. */
  castTurns?: number;
  /** `false` in a rule: printed as a "stan", but it runs out by itself. */
  isStance?: boolean;
  /** It calls the creatures of the entry's `summons`: one of its phrases, or all of them `together`. */
  calls?: true | "together";
}

/** Hand-written part of an entry. `null` removes what was read from the print. */
export type UseRule = Partial<
  Omit<AbilityUse, "limits" | "stays" | "per" | "calls">
> & {
  limits?: UseLimit[] | null;
  stays?: UseStay | null;
  per?: AbilityUse["per"] | null;
  calls?: true | "together" | null;
};

/** `none`: the sheet has nothing to settle. `actions`: separate actions, each at its own words of the rule. */
export type UseEntry =
  | "none"
  | UseRule
  | { actions: (UseRule & { at: string })[] };

const plain = (text: string) =>
  stripLinks(text).replace(/\s+/g, " ").trim().replace(/\.$/, "");

const AMOUNT =
  "\\d+(?:,\\d+)?(?:\\s*\\+\\s*\\d+\\/\\d+ (?:[A-Z]{2,3}|poziomu))?";
const PRICE = new RegExp(`^(${AMOUNT}) (.+)$`);
/** Said after the resource's name. */
const PER_ONE = /\s*\(?za (?:każd\p{L}+|1) (.+?)\)?$/u;
const PER_TURN =
  /\s*[([]?(?:(?:na|co|za każdą) turę|na (?:koniec|początku) każdej tury).*$/u;
const CONDITION = /\s*\((?:wymaga|gdy|jeśli) .*\)$/u;

const PER_LABELS: [RegExp, string][] = [
  [/cel/, "Cele"],
  [/zwłok/, "Zwłoki"],
  [/par/, "Pary"],
];

export interface ReadCost {
  cost: UseCost[];
  takes: UseCost[];
  byHand: string[];
  per?: { label: string };
  upkeep?: UseCost[];
  each?: string;
}

/** "15 ładunków „Postrachu”", "2 GP": charges by the names their rules go by. */
const readCharge = (text: string): UseCost | undefined => {
  const [, amount, name] =
    /^(\d+) (?:ładunk\p{L}* )?[„"]?([^”"]+)/u.exec(text) ?? [];
  const resource =
    name && CHARGE_IDS.find((id) => CHARGE_RULES[id].known?.test(name.trim()));
  return resource ? { resource, amount: Number(amount) } : undefined;
};

/** "1x Mąka", "3x Kryształ Magiczny": things one buys or finds, by their names. */
const readThing = (text: string): UseCost | undefined => {
  const [, amount, name] = /^(\d+)x? (.+)$/.exec(text) ?? [];
  const resource =
    name &&
    (Object.keys(THING_RULES) as ThingId[]).find((id) => isThing(id, name));
  return resource ? { resource, amount: Number(amount) } : undefined;
};

/** The app itself stops the Energia of a turn (packages/campaign › ENERGY_HOLDS). */
const IS_HOLD = /regeneracj/i;

const readPart = (raw: string, out: ReadCost) => {
  if (IS_HOLD.test(raw)) return;
  let text = raw.replace(CONDITION, "").trim();
  const isEachTurn = PER_TURN.test(text);
  text = text.replace(PER_TURN, "");
  const one = PER_ONE.exec(text)?.[1];
  text = text.replace(PER_ONE, "");
  const [, amount, name] = PRICE.exec(text) ?? [];
  const known =
    name &&
    (/^Punkty? Przeznaczenia$/.test(name)
      ? ("destiny" as const)
      : parseCost(`1 ${name}`)?.[0]?.resource);
  if (!amount || !known) {
    const charge = readCharge(raw) ?? readThing(raw);
    if (charge) {
      out.takes.push(charge);
      return;
    }
    // "…Prawnika bądź życie innej, inteligentnej osoby": the comma was inside the words.
    const last = out.byHand.at(-1);
    if (last && /^\p{Ll}/u.test(raw))
      out.byHand[out.byHand.length - 1] = `${last}, ${raw}`;
    else out.byHand.push(raw);
    return;
  }
  const number = Number(amount.replace(",", "."));
  const price: UseCost = {
    resource: known,
    amount: Number.isNaN(number) ? amount : number,
  };
  out.cost.push(price);
  if (isEachTurn) out.upkeep = [...(out.upkeep ?? []), price];
  if (one)
    out.per = {
      label: PER_LABELS.find(([word]) => word.test(one))?.[1] ?? "Ile razy",
    };
};

/** A printed "Koszt" in parts: points of known resources, what is paid again, and the rest in words. */
export const readCost = (raw: string): ReadCost => {
  const out: ReadCost = { cost: [], takes: [], byHand: [] };
  const text = plain(raw);
  if (/^(brak|darmow\p{L}*)$/iu.test(text)) return out;
  const repeated = splitRepeatedCost(text);
  for (const part of (repeated?.first ?? text).split(
    /,\s+(?!\d+ \p{L}+\))|\s+\+\s+|\s+i\s+(?=\d)/u,
  ))
    if (part.trim()) readPart(part.trim(), out);
  if (repeated) {
    const [, amount, name] =
      /^(\d+) (\p{L}+(?: \p{Lu}\p{L}+)?)/u.exec(repeated.again) ?? [];
    const resource = name && parseCost(`1 ${name}`)?.[0]?.resource;
    if (resource) {
      out.upkeep = [{ resource, amount: Number(amount) }];
      const event = /za każd\p{L}+ (?!turę|kolejną)(.*)/u.exec(repeated.again);
      if (event) out.each = /istot/.test(event[1]!) ? "Istoty" : "Ile razy";
    }
  }
  return out;
};

const NUMBER_WORDS: Record<string, number> = {
  raz: 1,
  dwa: 2,
  dwie: 2,
  trzy: 3,
  cztery: 4,
  pięć: 5,
};
const UNITS: [RegExp, LimitUnit][] = [
  [/^tur/, "turn"],
  [/^minut/, "minute"],
  [/^godzin/, "hour"],
  [/^(?:dzień|dni|dob)/, "day"],
  [/^walk/, "fight"],
];

/** A printed "Odnowienie", every limit of it. A limit "na cel" is the table's: the sheet does not know the targets. */
export const readLimits = (raw: string): UseLimit[] =>
  plain(raw)
    .replace(/\s*\[.*?\]/g, "")
    .split(/,\s+/)
    .flatMap((part): UseLimit[] => {
      const text = part.replace("dziennie", "na dzień");
      if (/ na cel/.test(text)) return [];
      const match = /^(.+?)(?: razy)? na (?:(\d+|\p{L}+) )?(\p{L}+)$/u.exec(
        text,
      );
      if (!match) return [];
      const [, times = "", every, unitWord = ""] = match;
      const unit = UNITS.find(([word]) => word.test(unitWord))?.[1];
      const count =
        NUMBER_WORDS[times] ??
        (/^\d+$/.test(times)
          ? Number(times)
          : /^(?:\d+\+)?\d+\/\d+ (?:[A-Z]{2,3}|poziomu)$/.test(times)
            ? times
            : undefined);
      const span = every ? (NUMBER_WORDS[every] ?? Number(every)) : 1;
      return unit && count !== undefined && span
        ? [{ times: count, every: span, unit }]
        : [];
    });

/** "3+1/20 SPT tur", "10 minut", "24 godziny"; without a number that can be known: stays until ended. */
const readDuration = (raw: string): UseStay => {
  const match =
    /^((?:\d+\s*\+\s*)?\d+(?:\/\d+ [A-Z]{2,3})?)(?: (tur|minut|godzin)\p{L}*)?/iu.exec(
      plain(raw),
    );
  if (!match || /^\d+d/.test(plain(raw))) return {};
  const amount = /^\d+$/.test(match[1]!) ? Number(match[1]) : match[1]!;
  const unit = match[2]?.toLowerCase();
  if (unit === "godzin")
    return typeof amount === "number" ? { minutes: amount * 60 } : {};
  return unit === "minut" ? { minutes: amount } : { turns: amount };
};

/** "Podtrzymywane (2)": keyword:podtrzymywane_x, it lasts for the turn of the use and 2 next ones. */
const KEPT_UP = /podtrzymywane \((\d+)\)/i;
/** "Utrzymuje się 3 tury (licząc od kolejnej tury…)": the turn of the use is not one of the three. */
const FROM_NEXT_TURN = /licząc od kolejnej tury/i;

const fieldOf = (entry: AbilityTextEntry, name: RegExp) =>
  Object.entries(entry.fields ?? {}).find(([label]) => name.test(label))?.[1];

/** Only things a passive entry lets the player do now and then: what works by itself each turn needs no button. */
const isOccasional = ({ every, unit }: UseLimit) =>
  unit !== "turn" || every > 1;

const isWorthSettling = (use: AbilityUse) =>
  Boolean(
    use.cost.length ||
      use.takes ||
      use.makes ||
      use.byHand ||
      use.options ||
      use.limits.length ||
      use.stays ||
      use.calls ||
      use.castTurns,
  );

/**
 * The actions of an entry, none when there is nothing for a sheet to settle. `mechanics`: the entry's effective numbers
 * (a talent may change the cooldown); a changed price is applied by the caller, which knows the changes.
 */
export const readAbilityUses = (
  id: string,
  entry: AbilityTextEntry,
  mechanics: AbilityMechanics | undefined,
): AbilityUse[] => {
  const rule = ABILITY_USES[id];
  if (rule === "none") return [];
  if (rule && "actions" in rule)
    return rule.actions.map(({ limits, stays, per, calls, ...action }) => ({
      cost: [],
      certain: true,
      ...action,
      limits: limits ?? [],
      ...(stays ? { stays } : {}),
      ...(per ? { per } : {}),
      ...(calls ? { calls } : {}),
    }));

  const type = plain(fieldOf(entry, /^typ$/i) ?? "").toLowerCase();
  const chance = fieldOf(entry, /^szansa$/i);
  const printedCost = fieldOf(entry, /^koszt$/i);
  const choices = printedCost
    ? costChoices(stripLinks(printedCost))
    : undefined;
  const read = printedCost && !choices ? readCost(printedCost) : undefined;
  const isStance = /\bstan\b/.test(type);
  const isForm = /transformacja/.test(type);
  const duration = fieldOf(entry, /^czas (?:działania|trwania|przywołania)/i);
  const keptUp = KEPT_UP.exec(type)?.[1];
  const stays: UseStay | undefined =
    isStance || isForm
      ? { ...(duration ? readDuration(duration) : {}), single: true }
      : read?.upkeep
        ? {
            ...(duration ? readDuration(duration) : {}),
            ...(keptUp ? { turns: Number(keptUp) + 1 } : {}),
            single: true,
          }
        : duration
          ? readDuration(duration)
          : undefined;
  if (stays && read?.upkeep) {
    stays.upkeep = read.upkeep;
    if (read.each) stays.each = read.each;
  } else if (
    typeof stays?.turns === "number" &&
    FROM_NEXT_TURN.test(stripLinks(entry.text))
  )
    stays.turns += 1;
  const printedLimits = readLimits(fieldOf(entry, /^odnowienie$/i) ?? "");
  const { cooldown, castTime } = mechanics ?? {};
  const limits =
    printedLimits.length > 1 || !cooldown
      ? printedLimits
      : [{ times: 1, ...cooldown }];
  const turns = castTime && "turns" in castTime ? castTime.turns : 0;
  const isPassive =
    !printedCost && entry.activation !== "aktywna" && !entry.fields?.Typ;

  const use: AbilityUse = {
    limits: [],
    cost: read?.cost ?? [],
    certain: !chance || /^pewn/i.test(plain(chance)),
    ...(read?.takes.length ? { takes: read.takes } : {}),
    ...(read?.byHand.length ? { byHand: read.byHand } : {}),
    ...(choices ? { options: choices } : {}),
    ...(read?.per ? { per: read.per } : {}),
    ...(turns > 1 ? { castTurns: turns } : {}),
    ...(isStance ? { isStance: true as const } : {}),
    ...(isStance || isForm ? { verb: "Aktywuj" } : {}),
  };
  const {
    limits: ownLimits,
    stays: ownStays,
    per,
    calls,
    ...rest
  } = rule ?? {};
  Object.assign(use, rest);
  use.limits =
    ownLimits !== undefined
      ? (ownLimits ?? [])
      : isPassive
        ? limits.filter(isOccasional)
        : limits;
  const stay = ownStays !== undefined ? ownStays : stays;
  // Own interpretation: "Podtrzymywane" with one printed Szansa is tested with it every turn. The handbook says so of
  // "Burza z piorunami" only in passing ("Burzowe Wichry": "rzut celem użycia lub podtrzymania").
  if (stay)
    use.stays =
      keptUp && stay.upkeep && !use.certain ? { ...stay, rolled: true } : stay;
  if (per) use.per = per;
  else if (per === null) use.per = undefined;
  if (entry.summons && calls !== null) use.calls = calls ?? true;
  return rule || isWorthSettling(use) ? [use] : [];
};
