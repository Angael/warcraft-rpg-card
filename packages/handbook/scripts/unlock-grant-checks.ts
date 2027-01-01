/**
 * Why: source checks for the unlock and ability-modification inline grants (#35
 * "Grants rebuilt from choices", unlocks area): ids exist, and the entry's own text states each
 * change (the book it opens or closes, circle III, the recipe count, the ability it gives or
 * changes, every number of a mechanics op, a rename, a verbatim note). Plus a completeness check:
 * every entry whose text speaks of book access is either granted or explained in
 * `unlockNotGrants`.
 * Use in: ./grant-checks.ts (grantIssues calls these), so validate.ts and the tests share them.
 * Keep out: skill grant checks (./grant-checks.ts), file IO.
 * Limits: the text check proves the book/ability/number is named in the entry, not that the
 * sentence grants it unconditionally; that judgement is the curator's (see FORMAT.md › Grants).
 * Completeness checks: `unlockCompletenessIssues` (every entry that speaks of book access) and
 * `givenAbilityIssues` (every entry that gives a named ability). Modifications have none: most
 * "koszt"/"zasięg" sentences are situational; the sheet shows those next to the changed ability.
 */
import { CREATURE_VARIANTS } from "../src/creatureVariants.ts";
import type { AbilityValue, Grant, ModifyAbilityGrant } from "../src/grants.ts";
import {
  ABILITY_VALUES,
  GRANT_ENTRY_KINDS,
  GRANT_POINT_POOLS,
  UNLOCK_ENTRY_KINDS,
} from "../src/grants.ts";
import { stripLinks } from "../src/links.ts";
import { RESOURCE_IDS } from "../src/types.ts";
import type { HandbookEntry } from "../src/types.ts";
import { sameName, sameWord, wordsOf } from "../src/words.ts";
import { scaleShapeIssue, scaleStated, statStated } from "./grant-checks.ts";

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** Name, text, stat fields and quest of an entry, links stripped (a path option's name can be its rule). */
export const plainText = (entry: HandbookEntry): string => {
  const fields = (entry as { fields?: Record<string, string> }).fields ?? {};
  const { quest } = entry as { quest?: { task: string; reward: string } };
  return stripLinks(
    [
      entry.name,
      entry.text,
      ...Object.values(fields),
      ...(quest ? [quest.task, quest.reward] : []),
    ].join("\n"),
  );
};

/** Words that name no book ("Księga", "Krąg I"…). */
const BOOK_FILLER = new Set(["ksiega", "krag", "kregi", "iii"]);

/**
 * Other words the handbook uses for a book: older names ("Księga Wiatru" for Powietrze, "Lodu"
 * for Mrozu) and the class that owns a book with no class parent ("zdolności Kręgu 1 Wojownika").
 */
const BOOK_ALIASES: Record<string, string[]> = {
  "abilitySchool:powietrze": ["wiatru"],
  "abilitySchool:ksiega_mrozu": ["lodu", "maga"],
  "abilitySchool:ksiega_ognia": ["maga"],
  "abilitySchool:ksiega_mocy_tajemnych": ["maga"],
  "abilitySchool:magia_uniwersalna": ["maga"],
  "abilitySchool:furia": ["wojownika"],
  "abilitySchool:orez": ["wojownika"],
  "abilitySchool:protekcja": ["wojownika"],
  "abilitySchool:swiatlo": ["paladyna"],
  "abilitySchool:ochrona": ["paladyna"],
  "abilitySchool:pomsta": ["paladyna"],
  "abilitySchool:wielka_ksiega_grzybow": ["grzybomanty"],
};

/** Whether these words all stand in the name: the text may shorten it („Mech-Plecak” for „Projekt: Mech-Plecak”). */
const isPartOf = (words: readonly string[], name: readonly string[]) =>
  words.length > 0 &&
  words.every((word) => name.some((other) => sameWord(word, other)));

/** Whether the text quotes the ability by a part of its name („Turlanie” for „Turlanie się”). */
const quotesPart = (entry: HandbookEntry, name: string): boolean =>
  [...plainText(entry).matchAll(/[„"]([^„"”“]+)["”“]/gu)].some(([, quoted]) =>
    isPartOf(wordsOf(quoted!), wordsOf(name)),
  );

const textWords = (entry: HandbookEntry) => wordsOf(plainText(entry));

/** Every word of `name` (3+ letters) appears in the text, up to inflection. */
export const namesAll = (entry: HandbookEntry, name: string): boolean => {
  const words = textWords(entry);
  const wanted = wordsOf(name);
  return (
    wanted.length > 0 &&
    wanted.every((word) => words.some((other) => sameWord(word, other)))
  );
};

/** The text names the book: a word of its name (not "Księga"), its owning class, or an alias. */
export const namesBook = (
  entry: HandbookEntry,
  book: HandbookEntry,
  byId: Map<string, HandbookEntry>,
): boolean => {
  const words = textWords(entry);
  const parent = book.parentId ? byId.get(book.parentId) : undefined;
  const wanted = [
    ...wordsOf(book.name).filter((word) => !BOOK_FILLER.has(word)),
    ...(parent?.kind === "class" ? wordsOf(parent.name) : []),
    ...(BOOK_ALIASES[book.id] ?? []),
  ];
  return wanted.some((word) => words.some((other) => sameWord(word, other)));
};

const ACCESS_WORDING = /dostęp|wykupi|wykupyw|odblok/i;
const RECEIVES_CIRCLE_II = /otrzymujesz II Kręgi pozostałych ksiąg\b/i;
const LOSS_WORDING = /trac|utrat/i;
const CIRCLE_III =
  /(\bIII\b|\b3\b|3-ciego|trzeci)[^.]{0,20}kręg|\b3\.\s*kręg|kręg\w*\s+(?:(?:III|3)\b|trzeci\w*)/i;
const CIRCLE_WORDS: Record<number, RegExp> = {
  0: /\b0\b|zerow/i,
  1: /\b1\b|1-wsz|pierwsz|\bI\b/i,
  2: /\b2\b|2-gi|drugi|\bII\b/i,
  3: /\b3\b|3-ci|trzeci|\bIII\b/i,
};
const COUNT_WORDS: Record<number, RegExp> = {
  1: /\b1\b|jedn/i,
  2: /\b2\b|dwie|dwa/i,
  3: /\b3\b|trzy/i,
};

const numberStated = (text: string, value: number) => {
  const shown = String(Math.abs(value)).replace(".", ",");
  return new RegExp(`(^|[^0-9,])${shown}([^0-9]|$)`).test(text);
};

const VALUE_WORDS: Record<AbilityValue, RegExp> = {
  damage: /obraże[nń]/i,
  // „Bariera Energii” prints its shield as "Wartość leczenia".
  healing: /lecz|uzdrow|przywraca|przywróci|wartość osłony/i,
  shield: /osłon/i,
};

const opIssues = (op: unknown, text: string): string[] => {
  if (!isObject(op)) return ["op must be an object"];
  const resourceOk = (value: unknown) =>
    typeof value === "string" &&
    (RESOURCE_IDS as readonly string[]).includes(value);
  switch (op.op) {
    case "convertCost":
      return [op.from, op.to].flatMap((resource) =>
        resourceOk(resource)
          ? []
          : [`convertCost: unknown resource ${String(resource)}`],
      );
    case "setCost":
    case "addCost": {
      if (!resourceOk(op.resource))
        return [`${op.op}: unknown resource ${String(op.resource)}`];
      if (typeof op.amount !== "number" || !Number.isFinite(op.amount))
        return [`${op.op}: amount must be a number`];
      if (op.op === "setCost" && op.amount < 0)
        return ["setCost: amount must be >= 0"];
      if (
        op.op === "addCost" &&
        op.minimum !== undefined &&
        (!Number.isSafeInteger(op.minimum) ||
          Number(op.minimum) < 0 ||
          !text.includes(`mniej niż ${op.minimum}`))
      )
        return ["addCost: minimum must be a stated non-negative integer"];
      if (op.op === "addCost" && op.amount === 0)
        return ["addCost: amount must not be 0"];
      if (!/koszt/i.test(text)) return [`${op.op}: text never says "koszt"`];
      if (op.op === "setCost" && op.amount === 0)
        return /usuwa koszt|bez kosztu|koszt\w* wynosi 0/i.test(text)
          ? []
          : ["setCost 0: text never removes a cost"];
      return numberStated(text, op.amount)
        ? []
        : [`${op.op}: text never states ${Math.abs(op.amount)}`];
    }
    case "setCooldown": {
      if (op.cooldown === null) return [];
      const cooldown = op.cooldown as { every?: unknown; unit?: unknown };
      if (!isObject(cooldown) || typeof cooldown.every !== "number")
        return ["setCooldown: cooldown needs every/unit or null"];
      return numberStated(text, cooldown.every) ||
        (cooldown.every === 1 && /raz (?:na|w) /i.test(text))
        ? []
        : [`setCooldown: text never states ${cooldown.every}`];
    }
    case "addCooldown":
      return typeof op.every === "number" && numberStated(text, op.every)
        ? []
        : [`addCooldown: text never states ${String(op.every)}`];
    case "setRange":
    case "addRange": {
      const value = op.op === "setRange" ? op.base : op.amount;
      if (typeof value !== "number") return [`${op.op}: needs a number`];
      if (!/zasięg/i.test(text)) return [`${op.op}: text never says "zasięg"`];
      if (op.op === "addRange" && op.per !== undefined) {
        const shape = scaleShapeIssue(op);
        if (shape) return [`addRange: ${shape}`];
        return scaleStated(text, op)
          ? []
          : ["addRange: text never states how it grows"];
      }
      return numberStated(text, value)
        ? []
        : [`${op.op}: text never states ${value}`];
    }
    case "setCastTime": {
      const castTime = op.castTime;
      if (!isObject(castTime)) return ["setCastTime: needs a castTime"];
      if (castTime.free === true)
        return /darmow/i.test(text) ? [] : ["setCastTime free: not stated"];
      const value = castTime.turns ?? castTime.minutes;
      return typeof value === "number" && numberStated(text, value)
        ? []
        : [`setCastTime: text never states ${String(value)}`];
    }
    case "addValue":
    case "setValue": {
      const { value, formula } = op;
      if (!(ABILITY_VALUES as readonly unknown[]).includes(value))
        return [`${op.op}: unknown value ${String(value)}`];
      if (
        typeof formula !== "string" ||
        // "-1" is written "zmniejszona o 1".
        !/^(?:-\d+|\d[\d+/dA-Z ]*)$/.test(formula) ||
        !new RegExp(
          `(^|[^0-9d])${formula.replace(/^-/, "").replace(/[+/]/g, "\\$&")}(?![0-9d/])`,
        ).test(text)
      )
        return [`${op.op}: text never states ${String(formula)}`];
      return VALUE_WORDS[value as AbilityValue].test(text)
        ? []
        : [`${op.op}: text never speaks of ${String(value)}`];
    }
    default:
      return [`unknown op ${String(op.op)}`];
  }
};

/**
 * One sentence speaks of the success chance ("szansę na sukces", "szansy na sukces") and states
 * `amount` as a whole number ("o 5", "o +5", "+ 5 bonusu", "+5 szansy").
 */
export const chanceClauseStates = (text: string, amount: number): boolean =>
  text
    .split(/[.;\n]/)
    .some(
      (clause) =>
        /szans/i.test(clause) &&
        new RegExp(`(^|[^0-9/])\\+?\\s?${amount}(?![0-9%/]|[.,][0-9])`).test(
          clause,
        ),
    );

// Ciemiężyciel uses the shorter wording for the same bonus as Mentalista (FORMAT.md).
const schoolChanceClauseStates = (text: string, amount: number): boolean =>
  chanceClauseStates(text, amount) ||
  new RegExp(
    `zwiększa szansę na sukces zdolności z Księgi [^.!?;,]+ o ${amount}%(?=[.!?;,\\s]*$|[.!?;,])`,
    "i",
  ).test(text) ||
  new RegExp(
    `\\bbonus\\s+\\+\\s*${amount}\\s+do wszystkich zdolności z tej(?:że)? księgi(?=[.!?;,\\s]*$|[.!?;,])`,
    "i",
  ).test(text);

/** An extra pick can name a whole class tier, whose talents are options of the choice. */
const namesTalentTier = (
  entry: HandbookEntry,
  talent: HandbookEntry,
  byId: Map<string, HandbookEntry>,
): boolean => {
  if (talent.kind !== "talent" || !talent.parentId) return false;
  const tier = byId.get(talent.parentId);
  const owner = tier?.parentId ? byId.get(tier.parentId) : undefined;
  if (owner?.kind !== "class") return false;

  const path =
    entry.kind === "pathOption" ? byId.get(entry.classPathId) : undefined;
  const ownClassId =
    entry.kind === "talent"
      ? entry.classId
      : path?.kind === "classPath"
        ? path.classId
        : undefined;
  const match =
    /(?:\bdodatkowy talent poziomu|\b1 z talentów|\b1 wybrany talent)\s+(\d+)(?:-?(?:tego|ego))?(?:\s+poziomu)?(?:\s+z drzewka (?:talentów )?([\p{L}]+))?(?=[\s.,;!?]|$)/iu.exec(
      plainText(entry),
    );
  if (!match || Number(match[1]) !== talent.level) return false;
  if (match[2]) {
    const classWords = wordsOf(match[2]);
    return wordsOf(owner.name).every((word) =>
      classWords.some((stated) => sameWord(word, stated)),
    );
  }
  return ownClassId === owner.id && /dodatkowy talent/i.test(match[0]);
};

const numbersOf = (text: string): string[] => text.match(/\d+(?:d\d+)?/g) ?? [];

/** What a `words` change can find on the target's card: its prose, its stat lines and the texts that replace its prose. */
const printedOn = (
  target: HandbookEntry,
  replacements: readonly string[],
): string => {
  const { fields = {} } = target as { fields?: Record<string, string> };
  return [
    stripLinks(target.text ?? ""),
    ...Object.entries(fields).map(
      ([label, value]) => `${label}: ${stripLinks(value)}`,
    ),
    ...replacements,
  ].join("\n");
};

const wordIssues = (
  { words = [], summons = [] }: Pick<ModifyAbilityGrant, "words" | "summons">,
  text: string,
  target: HandbookEntry,
  byId: Map<string, HandbookEntry>,
  replacements: readonly string[],
): string[] => {
  const printed = printedOn(target, replacements);
  return [
    ...words.flatMap(({ was, now }) => [
      ...(printed.includes(was) ? [] : [`words: "${was}" is not printed`]),
      ...numbersOf(now)
        .filter(
          (number) =>
            !numbersOf(was).includes(number) &&
            !numbersOf(text).includes(number),
        )
        .map((number) => `words: text never states ${number}`),
    ]),
    ...summons.flatMap(({ text: phrase, creatures }) => [
      ...(words.some(({ now }) => now.includes(phrase)) ||
      printed.includes(phrase)
        ? []
        : [`summons: "${phrase}" is not in the changed text`]),
      ...creatures
        .filter(
          (id) =>
            byId.get(id)?.kind !== "creature" &&
            !Object.hasOwn(CREATURE_VARIANTS, id),
        )
        .map((id) => `summons: ${id} is not a creature`),
    ]),
  ];
};

const normalizeQuotes = (s: string) =>
  s.replace(/[„”“"]/g, '"').replace(/\s+/g, " ");

const opsAndNoteIssues = (
  grant: Record<string, unknown>,
  text: string,
): string[] => {
  const issues: string[] = [];
  if (grant.ops !== undefined) {
    if (!Array.isArray(grant.ops) || grant.ops.length === 0)
      issues.push("ops must be a non-empty array");
    else for (const op of grant.ops) issues.push(...opIssues(op, text));
  }
  if (
    grant.note !== undefined &&
    (typeof grant.note !== "string" ||
      !normalizeQuotes(text).includes(normalizeQuotes(grant.note)))
  )
    issues.push("note is not verbatim from the text");
  return issues;
};

/** "Tracą karę …, a bonusy … podwajają się": the numbers are those of the ability it speaks of. */
const numbersFrom = (entry: HandbookEntry, ability?: HandbookEntry): string =>
  ability && /podwajają się/i.test(plainText(entry))
    ? `${plainText(entry)}\n${plainText(ability)}`
    : plainText(entry);

/**
 * Issues of one unlock, `ability` (on a class/path option/talent) or `modifyAbility` grant, or
 * undefined when `grant` is none of those kinds.
 */
export const unlockGrantIssues = (
  grant: unknown,
  entry: HandbookEntry,
  byId: Map<string, HandbookEntry>,
  allowTierReference = false,
  /** Texts of transformations by the ability they replace ("Forma Kobry" for „Forma Kota”). */
  replacements: ReadonlyMap<string, readonly string[]> = new Map(),
): string[] | undefined => {
  if (!isObject(grant)) return undefined;
  const text = plainText(entry);
  const kind = grant.kind;
  if (kind === "modifySchool" && grant.schoolId === undefined) {
    const at = `modifySchool ${String(grant.books)}`;
    if (grant.books !== "all" && grant.books !== "class")
      return [`${at}: needs a schoolId, or books "all" or "class"`];
    const issues = opsAndNoteIssues(grant, text).map(
      (issue) => `${at}: ${issue}`,
    );
    const named =
      grant.ofType === "totem"
        ? /totemu|totemów/i
        : /zdolności|wszystkie zadawane/i;
    if (!named.test(text)) issues.push(`${at}: text never speaks of abilities`);
    if (grant.books === "class" && !/klasy/i.test(text))
      issues.push(`${at}: text never names the character's class`);
    return issues;
  }
  if (
    kind === "schoolAccess" ||
    kind === "schoolCircle" ||
    kind === "schoolLoss" ||
    kind === "modifySchool"
  ) {
    const book = byId.get(String(grant.schoolId));
    if (book?.kind !== "abilitySchool")
      return [`${kind}: unknown book ${String(grant.schoolId)}`];
    const issues: string[] = [];
    if (!namesBook(entry, book, byId))
      issues.push(`${kind} ${book.id}: text does not name the book`);
    if (kind === "schoolAccess") {
      if (
        !ACCESS_WORDING.test(text) &&
        !(grant.maxCircle === 2 && RECEIVES_CIRCLE_II.test(text))
      )
        issues.push(`schoolAccess ${book.id}: text never speaks of access`);
      if (
        grant.maxCircle !== undefined &&
        ![1, 2].includes(grant.maxCircle as number)
      )
        issues.push(`schoolAccess ${book.id}: maxCircle must be 1 or 2`);
      if (grant.maxCircle === 1 && !CIRCLE_WORDS[1]!.test(text))
        issues.push(
          `schoolAccess ${book.id}: text never limits it to circle I`,
        );
    }
    if (kind === "schoolLoss") {
      if (
        !LOSS_WORDING.test(text) &&
        !/uniemożliwia (?:ci )?korzystanie ze zdolności/i.test(text)
      )
        issues.push(`schoolLoss ${book.id}: text never speaks of losing it`);
      if (grant.refund !== undefined && grant.refund !== true)
        issues.push(`schoolLoss ${book.id}: refund must be true`);
    }
    if (kind === "modifySchool") {
      issues.push(
        ...opsAndNoteIssues(grant, text).map(
          (issue) => `modifySchool ${book.id}: ${issue}`,
        ),
      );
    }
    if (kind === "schoolCircle") {
      if (grant.circle !== 3)
        issues.push(`schoolCircle ${book.id}: circle must be 3`);
      if (!CIRCLE_III.test(text))
        issues.push(`schoolCircle ${book.id}: text never names circle III`);
    }
    return issues;
  }
  if (kind === "abilityPoints") {
    if (
      grant.addTo !== undefined &&
      (typeof grant.addTo !== "string" ||
        byId.get(grant.addTo)?.kind !== "ability" ||
        grant.schoolIds ||
        grant.activeOnly ||
        grant.maxCircle ||
        grant.availableBooksOnly ||
        grant.exceptAbilityIds)
    )
      return [
        "abilityPoints: addTo must refer to an ability and inherit its restrictions",
      ];
    const issues: string[] = [];
    const shape = grant.per === undefined ? undefined : scaleShapeIssue(grant);
    if (shape) issues.push(`abilityPoints: ${shape}`);
    else if (
      grant.per === undefined &&
      (!Number.isInteger(grant.amount) || (grant.amount as number) <= 0)
    )
      issues.push("abilityPoints: amount must be positive");
    else if (!statStated(entry, grant))
      issues.push(
        `abilityPoints: text never states ${String(grant.amount)} PU`,
      );
    if (grant.schoolIds !== undefined) {
      if (!Array.isArray(grant.schoolIds))
        issues.push("abilityPoints: schoolIds must be an array");
      else
        for (const id of grant.schoolIds)
          if (typeof id !== "string" || byId.get(id)?.kind !== "abilitySchool")
            issues.push(`abilityPoints: unknown book ${String(id)}`);
    }
    if (
      grant.maxCircle !== undefined &&
      grant.maxCircle !== 1 &&
      grant.maxCircle !== 2
    )
      issues.push("abilityPoints: maxCircle must be 1 or 2");
    if (
      grant.availableBooksOnly !== undefined &&
      grant.availableBooksOnly !== true
    )
      issues.push("abilityPoints: availableBooksOnly must be true");
    if (
      grant.exceptAbilityIds !== undefined &&
      (!Array.isArray(grant.exceptAbilityIds) ||
        grant.exceptAbilityIds.some((id) => byId.get(id)?.kind !== "ability"))
    )
      issues.push("abilityPoints: invalid exceptAbilityIds");
    if (grant.activeOnly !== undefined && grant.activeOnly !== true)
      issues.push("abilityPoints: activeOnly must be true");
    return issues;
  }
  if (kind === "abilityLoss") {
    const ability = byId.get(String(grant.abilityId));
    if (ability?.kind !== "ability")
      return [`abilityLoss: unknown ability ${String(grant.abilityId)}`];
    const issues: string[] = [];
    if (!namesAll(entry, ability.name))
      issues.push(
        `abilityLoss ${ability.id}: text does not name "${ability.name}"`,
      );
    if (!LOSS_WORDING.test(text))
      issues.push(`abilityLoss ${ability.id}: text never speaks of losing it`);
    return issues;
  }
  if (kind === "abilityChance") {
    const amount = grant.amount;
    if (grant.abilityId !== undefined) {
      const ability = byId.get(String(grant.abilityId));
      if (ability?.kind !== "ability")
        return [`abilityChance: unknown ability ${String(grant.abilityId)}`];
      if (!namesAll(entry, ability.name))
        return [`abilityChance: text does not name "${ability.name}"`];
    }
    if (grant.per !== undefined) {
      const shape = scaleShapeIssue(grant);
      if (shape) return [`abilityChance: ${shape}`];
      return text.split(/[.;\n]/).some((it) => scaleStated(it, grant))
        ? []
        : ["abilityChance: text never states how it grows"];
    }
    if (!Number.isInteger(amount) || !amount)
      return ["abilityChance: amount must be a non-zero integer"];
    if (Number(amount) < 0 && !/spada|zmniejsz/i.test(text))
      return ["abilityChance: text never lowers a chance"];
    return chanceClauseStates(
      numbersFrom(entry, byId.get(String(grant.abilityId))),
      Math.abs(amount as number),
    )
      ? []
      : [
          `abilityChance: no clause speaks of success chance with +${String(amount)}`,
        ];
  }
  if (kind === "schoolChance") {
    const book = byId.get(String(grant.schoolId));
    if (book?.kind !== "abilitySchool")
      return [`schoolChance: unknown book ${String(grant.schoolId)}`];
    const amount = grant.amount;
    if (
      !Number.isInteger(amount) ||
      (amount as number) <= 0 ||
      (amount as number) > 50
    )
      return [`schoolChance ${book.id}: amount must be 1..50`];
    const issues: string[] = [];
    if (!namesBook(entry, book, byId))
      issues.push(`schoolChance ${book.id}: text does not name the book`);
    if (!schoolChanceClauseStates(text, amount as number))
      issues.push(
        `schoolChance ${book.id}: no clause speaks of success chance with +${String(amount)}`,
      );
    return issues;
  }
  if (kind === "alchemyFreeRecipes") {
    const { circle, count } = grant;
    if (typeof circle !== "number" || !(circle in CIRCLE_WORDS))
      return ["alchemyFreeRecipes: circle must be 0..3"];
    if (typeof count !== "number" || !(count in COUNT_WORDS))
      return ["alchemyFreeRecipes: count must be 1..3"];
    const issues: string[] = [];
    if (!/mikstur/i.test(text))
      issues.push("alchemyFreeRecipes: text never names a potion (mikstura)");
    if (!COUNT_WORDS[count]!.test(text))
      issues.push(`alchemyFreeRecipes: text never states ${count}`);
    if (!CIRCLE_WORDS[circle]!.test(text))
      issues.push(`alchemyFreeRecipes: text never states circle ${circle}`);
    return issues;
  }
  if (kind === "ability") {
    const ability = byId.get(String(grant.abilityId));
    if (!ability) return [`ability: unknown ${String(grant.abilityId)}`];
    return namesAll(entry, ability.name) ||
      quotesPart(entry, ability.name) ||
      namesTalentTier(entry, ability, byId)
      ? []
      : [`ability ${ability.id}: text does not name "${ability.name}"`];
  }
  if (kind === "abilityOrPoints") {
    const ability = byId.get(String(grant.abilityId));
    if (ability?.kind !== "ability" && ability?.kind !== "talent")
      return [`abilityOrPoints: unknown ability ${String(grant.abilityId)}`];
    const at = `abilityOrPoints ${ability.id}`;
    const issues: string[] = [];
    if (!namesAll(entry, ability.name))
      issues.push(`${at}: text does not name "${ability.name}"`);
    if (!(GRANT_POINT_POOLS as readonly string[]).includes(String(grant.pool)))
      issues.push(`${at}: unknown pool ${String(grant.pool)}`);
    const amount = grant.amount;
    if (!Number.isInteger(amount) || (amount as number) <= 0)
      issues.push(`${at}: amount must be positive`);
    else if (!new RegExp(`\\b${amount}\\s*PU\\b`).test(text))
      issues.push(`${at}: text never states ${amount} PU`);
    if (
      !/jeśli już (go|ją) posiadasz/i.test(text) &&
      !/jeśli (go|ją) posiada, refunduje \d+ PU\b/i.test(text)
    )
      issues.push(`${at}: text has no "jeśli już go posiadasz" condition`);
    return issues;
  }
  if (kind === "modifyAbility") {
    const ability = byId.get(String(grant.abilityId));
    const { words, summons } = grant as Partial<ModifyAbilityGrant>;
    if (
      !ability ||
      (ability.kind !== "ability" &&
        !(words && ["pathOption", "talent"].includes(ability.kind)))
    )
      return [`modifyAbility: unknown ability ${String(grant.abilityId)}`];
    const at = `modifyAbility ${ability.id}`;
    const issues: string[] = [];
    if (!namesAll(entry, ability.name) && !words)
      issues.push(`${at}: text does not name "${ability.name}"`);
    issues.push(
      ...wordIssues(
        { words, summons },
        text,
        ability,
        byId,
        replacements.get(ability.id) ?? [],
      ).map((issue) => `${at}: ${issue}`),
    );
    if (
      words === undefined &&
      grant.ops === undefined &&
      grant.rename === undefined &&
      grant.note === undefined &&
      grant.text === undefined
    )
      issues.push(`${at}: needs ops, a rename or a note`);
    issues.push(
      ...opsAndNoteIssues(grant, numbersFrom(entry, ability)).map(
        (issue) => `${at}: ${issue}`,
      ),
    );
    if (grant.rename !== undefined) {
      if (typeof grant.rename !== "string" || !namesAll(entry, grant.rename))
        issues.push(`${at}: text does not state the rename`);
    }
    if (grant.text !== undefined) {
      if (typeof grant.text !== "string" || grant.text.trim() === "")
        issues.push(`${at}: text must be a non-empty string`);
      else {
        if (grant.rename === undefined)
          issues.push(`${at}: a replacement text needs a rename`);
        if (grant.note !== undefined)
          issues.push(`${at}: a replacement text already holds the note`);
        if (/^[^\n:]{1,30}: /m.test(grant.text))
          issues.push(
            `${at}: replacement text holds stat lines (keep them in ops)`,
          );
      }
    }
    return issues;
  }
  return undefined;
};

/** Book access/loss and named ability loss wording that should be curated or explained. */
const BOOK_UNLOCK_WORDING =
  /dostęp\w* do [^.]{0,80}(księg|kręg)|wykupi\w* zdolności [^.]{0,20}kręgu|traci\w* (jednak |również )?dostęp\w* do księg|możliwość wykupywania zdolności z księgi/i;
const ABILITY_LOSS_WORDING =
  /traci\w* (jednak |również )?dostęp\w* do zdolności/i;

const SCHOOL_KINDS = new Set(["schoolAccess", "schoolCircle", "schoolLoss"]);

const hasUnlockGrant = (grants: readonly Grant[], book: boolean): boolean =>
  grants.some((grant) =>
    grant.kind === "choice"
      ? grant.options.some((option) => hasUnlockGrant(option.grants, book))
      : grant.kind === "talentAlternative"
        ? Array.isArray(grant.grants) && hasUnlockGrant(grant.grants, book)
        : SCHOOL_KINDS.has(grant.kind) ||
          (!book && grant.kind === "abilityLoss"),
  );

/** Entries that speak of book access but are neither granted nor listed (and stale listings). */
export const unlockCompletenessIssues = (
  grantsById: Record<string, unknown>,
  unlockNotGrants: Record<string, unknown>,
  byId: Map<string, HandbookEntry>,
): string[] => {
  const issues: string[] = [];
  for (const [entryId, reason] of Object.entries(unlockNotGrants)) {
    const entry = byId.get(entryId);
    if (!entry) {
      issues.push(`unlockNotGrants ${entryId}: entry not found`);
      continue;
    }
    if (typeof reason !== "string" || !reason.trim())
      issues.push(`unlockNotGrants ${entryId}: needs a reason`);
    const text = plainText(entry);
    if (!BOOK_UNLOCK_WORDING.test(text) && !ABILITY_LOSS_WORDING.test(text))
      issues.push(
        `unlockNotGrants ${entryId}: stale, text has no book access wording`,
      );
  }
  for (const entry of byId.values()) {
    if (!UNLOCK_ENTRY_KINDS.includes(entry.kind)) continue;
    const text = plainText(entry);
    const book = BOOK_UNLOCK_WORDING.test(text);
    if (!book && !ABILITY_LOSS_WORDING.test(text)) continue;
    const grants = grantsById[entry.id];
    const granted =
      Array.isArray(grants) && hasUnlockGrant(grants as Grant[], book);
    const listed = entry.id in unlockNotGrants;
    if (!granted && !listed)
      issues.push(
        `${entry.id}: text speaks of book access but has no school grant and no unlockNotGrants reason`,
      );
  }
  return issues;
};

/** "Otrzymujesz zdolność „Astrologia”…", "Zyskuje zdolności rasowe „X” i „Y”". */
const GIVES_ABILITY =
  /(?:otrzymujesz|zyskujesz|(?<!nie )otrzymuje|zyskuje) (?:za darmo |dodatkowe |również )*(?:zdolnoś(?:ć|ci)|zawartą w niej zdolność)(?: (?:pasywną|rasowe|maga))*:? ?[„"]([^„"”“]+)["”“](?:,? (?:i|oraz) [„"]([^„"”“]+)["”“])?/giu;

/**
 * An entry that says it gives a named ability must have the grant, or a reason in `abilityNotGrants`. Without this
 * check a path's ability is silently missing from the sheet.
 */
export const givenAbilityIssues = (
  grantsById: Record<string, unknown>,
  abilityNotGrants: Record<string, unknown>,
  byId: Map<string, HandbookEntry>,
): string[] => {
  const issues: string[] = [];
  const stated = new Set<string>();
  for (const entry of byId.values()) {
    if (!GRANT_ENTRY_KINDS.includes(entry.kind)) continue;
    // Only rows of a race, class or path, and passives: an activated ability gives things for a while.
    if (/aktywna/.test((entry as { activation?: string }).activation ?? ""))
      continue;
    const given = [
      ...stripLinks(entry.text ?? "").matchAll(GIVES_ABILITY),
    ].flatMap(([, ...names]) =>
      names
        .filter((name) => name !== undefined)
        .map((name) => name.replace(/ \(pasywna\)$/, "")),
    );
    if (!given.length) continue;
    stated.add(entry.id);
    if (entry.id in abilityNotGrants) continue;
    const granted = JSON.stringify(grantsById[entry.id] ?? []);
    const names = [
      ...granted.matchAll(
        /"kind":"(?:ability|abilityOrPoints)","abilityId":"([^"]+)"/g,
      ),
    ].map(([, id]) => wordsOf(byId.get(id!)?.name ?? ""));
    for (const name of given)
      if (
        !names.some(
          (words) =>
            sameName(wordsOf(name), words) || isPartOf(wordsOf(name), words),
        )
      )
        issues.push(
          `${entry.id}: text gives "${name}" but there is no ability grant and no abilityNotGrants reason`,
        );
  }
  for (const [id, reason] of Object.entries(abilityNotGrants)) {
    if (typeof reason !== "string" || !reason.trim())
      issues.push(`abilityNotGrants ${id}: needs a reason`);
    if (!stated.has(id))
      issues.push(`abilityNotGrants ${id}: stale, the text gives no ability`);
  }
  return issues;
};
