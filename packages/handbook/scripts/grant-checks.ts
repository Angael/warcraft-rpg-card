import type { AbilityTextEntry } from "../src/abilityText.ts";
import { readAbilityUses } from "../src/abilityUses.ts";
/**
 * Why: checks inline grants against the handbook entries: shape and ids, that every curated
 * skill grant is stated in its entry's text (source check; for `skillChance`, a clause with the
 * amount that names the skill), that every skill rank mention in an
 * entry that can grant something is either curated or explained in `notGrants` (completeness),
 * and that race/origin `ability` grants equal the handbook's parentage (no invented ownership,
 * none missing).
 * Pure, so validate.ts (CLI) and grant-checks.test.ts (fixtures + real data) share one rule set.
 * Use in: packages/handbook/scripts only. Keep out: file IO.
 * Limits: mentions are found as "Name (N)", "Name (1 i 2)", "Name (1) i (2)", skill links before
 * "(N)", and quoted names in a "+N poziom" / "poziom wyżej" sentence. A grant worded any other way
 * is not detected, so its absence is not reported. The source check proves the number is in the
 * text next to the skill, not that the sentence grants it (a requirement reads the same); that
 * judgement is the curator's, recorded per mention in `notGrants`. Chance bonuses ("+5 do „X”")
 * have no completeness check: most of them are situational (a stance, a test for one purpose), so
 * only the curated ones are source-checked. Numeric bonuses (characteristic, resource maximum,
 * destiny points, movement, speed, PU, armor) get the same source check only (`statStated`): a
 * clause of the text must state the amount next to what it raises.
 */
import {
  ABILITY_GRANT_ENTRY_KINDS,
  ARMOR_SLOTS,
  ARMOR_SLOT_LOCATIVE,
  DERIVED_STATS,
  type DerivedStat,
  type DerivedStatGrant,
  GEAR_CONDITIONS,
  GRANT_CHARACTERISTICS,
  GRANT_ENTRY_KINDS,
  GRANT_POINT_POOLS,
  GRANT_RESOURCES,
  type Grant,
  type GrantCondition,
  type PoolGrant,
  STAT_GRANT_KINDS,
  type SkillGrant,
  choiceKey,
  mentionKey,
} from "../src/grants.ts";
import { stripLinks } from "../src/links.ts";
import type { SituationId } from "../src/situations.ts";
import type { HandbookEntry, LabeledFields, SkillEntry } from "../src/types.ts";
import { sameWord, wordsOf } from "../src/words.ts";
import {
  givenAbilityIssues,
  namesAll,
  plainText,
  unlockCompletenessIssues,
  unlockGrantIssues,
} from "./unlock-grant-checks.ts";

export interface SkillMention {
  skillId: string;
  /** Rank stated next to the name; undefined for a "+N poziom" / "poziom wyżej" increase. */
  rank?: number;
  /** Lowest rank stated next to the name: 1 for "(1 i 2)", 2 for "(2)". */
  firstRank?: number;
}

export interface SkillIndex {
  maxRank: Map<string, number>;
  /** Skill id → normalized words of its name. */
  words: Map<string, string[]>;
}

/** Handbook abbreviations used instead of the skill name. */
const ABBREVIATIONS: Record<string, string> = {
  MBB: "skill:mistrzostwo_broni_bialej",
  MBS: "skill:mistrzostwo_broni_strzeleckiej",
  SM: "skill:sztuka_magiczna",
};

export const skillIndex = (entries: Iterable<HandbookEntry>): SkillIndex => {
  const maxRank = new Map<string, number>();
  const words = new Map<string, string[]>();
  for (const entry of entries) {
    if (entry.kind !== "skill") continue;
    const skill = entry as SkillEntry;
    maxRank.set(skill.id, skill.ranks?.length ?? 0);
    words.set(skill.id, wordsOf(skill.name));
  }
  return { maxRank, words };
};

/**
 * Skill named at the end of `name`: the longest run of trailing words that equals the start of
 * exactly one skill name. "umiejętność Sztuka Przetrwania" → sztuka_przetrwania.
 * Returns null when the words fit several skills equally well (e.g. "Sztuka").
 */
export const matchSkillName = (
  name: string,
  skills: SkillIndex,
): string | null | undefined => {
  const lastWord = name.trim().split(/\s+/).pop() ?? "";
  if (ABBREVIATIONS[lastWord]) return ABBREVIATIONS[lastWord];
  const words = wordsOf(name);
  for (let size = Math.min(4, words.length); size >= 1; size -= 1) {
    const window = words.slice(-size);
    const found = [...skills.words].filter(
      ([, skillWords]) =>
        skillWords.length >= size &&
        window.every((word, i) => sameWord(word, skillWords[i]!)),
    );
    if (found.length === 1) return found[0]![0];
    if (found.length > 1) return null;
  }
  return undefined;
};

const RANK_GROUP = /\(\s*(\d+(?:\s*(?:i|,)\s*\d+)*)\s*\)(?:\s*i\s*\((\d+)\))?/g;
const SKILL_LINK_WITH_RANK =
  /\[\[[^|\]]+\|(skill:[a-z0-9_]+)\]\]”?\s*\(\s*(\d+(?:\s*(?:i|,)\s*\d+)*)\s*\)(?:\s*i\s*\((\d+)\))?/g;
const INCREASE_SENTENCE = /poziom wyżej|\+\s*\d+\s+poziom/i;
const NAME_DELIMITERS = /[„“"()\[\].:;,\n]/;

const statedRanks = (...groups: (string | undefined)[]) => {
  const ranks = groups.flatMap((group) =>
    (group?.match(/\d+/g) ?? []).map(Number),
  );
  return { rank: Math.max(...ranks), firstRank: Math.min(...ranks) };
};

/** Entry text a grant can be stated in (requirements never grant). */
const grantText = (entry: HandbookEntry): string[] => {
  const fields = (entry as { fields?: Record<string, string> }).fields ?? {};
  return [
    entry.text,
    ...Object.values(fields),
    entry.quest?.task ?? "",
    entry.quest?.reward ?? "",
  ].filter(Boolean);
};

export interface MentionScan {
  mentions: SkillMention[];
  /** Names before a rank that fit several skills. */
  ambiguous: string[];
}

/** Skill rank mentions in an entry's text (see the file header for the forms read). */
export const skillMentions = (
  entry: HandbookEntry,
  skills: SkillIndex,
): MentionScan => {
  const mentions: SkillMention[] = [];
  const ambiguous: string[] = [];
  for (const raw of grantText(entry)) {
    // Linked skills name their id; take them first and blank them out.
    const unlinked = raw.replace(
      SKILL_LINK_WITH_RANK,
      (_match, skillId: string, ranks: string, extra?: string) => {
        if (skills.maxRank.has(skillId)) {
          mentions.push({ skillId, ...statedRanks(ranks, extra) });
        }
        return " ";
      },
    );
    const text = stripLinks(unlinked);
    for (const match of text.matchAll(RANK_GROUP)) {
      const { rank, firstRank } = statedRanks(match[1], match[2]);
      if (!(rank > 0)) continue;
      let before = text.slice(Math.max(0, match.index - 80), match.index);
      before = before.trimEnd().replace(/”$/, "");
      const cut = [...before].findLastIndex((ch) => NAME_DELIMITERS.test(ch));
      const name = before.slice(cut + 1).trim();
      if (!name) continue;
      const skillId = matchSkillName(name, skills);
      if (skillId) mentions.push({ skillId, rank, firstRank });
      else if (skillId === null) ambiguous.push(`${name} (${rank})`);
    }
    for (const sentence of text.split(/(?<=[.!?])\s+(?=[A-ZĄĆĘŁŃÓŚŹŻ])|\n+/)) {
      if (!INCREASE_SENTENCE.test(sentence)) continue;
      for (const quoted of sentence.matchAll(/„([^„”]+)”/g)) {
        const skillId = matchSkillName(quoted[1]!, skills);
        if (skillId) mentions.push({ skillId });
        else if (skillId === null) ambiguous.push(quoted[1]!);
      }
    }
  }
  return { mentions, ambiguous };
};

const SLUG = /^[a-z0-9_]+$/;
const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const positiveInt = (value: unknown): value is number =>
  Number.isInteger(value) && (value as number) > 0;

/** Every skill grant of an entry, choice options included. */
const SKILL_GRANT_KINDS = new Set([
  "skillRank",
  "skillRankIncrease",
  "skillChance",
]);
const flatSkillGrants = (grants: Grant[]): SkillGrant[] =>
  grants.flatMap((grant): SkillGrant[] =>
    grant.kind === "choice"
      ? flatSkillGrants(grant.options.flatMap((option) => option.grants))
      : SKILL_GRANT_KINDS.has(grant.kind)
        ? [grant as SkillGrant]
        : [],
  );

// A rank mention is granted by that exact rank, or explained by an increase on
// the skill (its text states the resulting ranks: "SM (1) … zamiast tego SM (2)").
const isGranted = (mention: SkillMention, grants: SkillGrant[]) =>
  grants.some(
    (grant) =>
      grant.skillId === mention.skillId &&
      (grant.kind === "skillRankIncrease" ||
        (grant.kind === "skillRank" &&
          mention.rank !== undefined &&
          grant.rank === mention.rank)),
  );

/**
 * Whether one clause of the entry's text states the amount and names the skill ("Zwiększa szansę
 * na „Spostrzegawczość” o 5", "+10 do Koncentracji", "„Uniku” i „Parady” o 5").
 */
export const chanceStated = (
  entry: HandbookEntry,
  skillId: string,
  amount: number,
  skills: SkillIndex,
): boolean =>
  grantText(entry).some((raw) =>
    stripLinks(raw)
      .split(/[.;\n]|\s[-–]\s/)
      .some((clause) => {
        if (!new RegExp(`(^|[^0-9])${amount}%?([^0-9%]|$)`).test(clause))
          return false;
        const words = clause.split(/\s+/);
        return words.some(
          (_, end) =>
            matchSkillName(
              words
                .slice(Math.max(0, end - 3), end + 1)
                .join(" ")
                .replace(/[„”“"]/g, " "),
              skills,
            ) === skillId,
        );
      }),
  );

const MAX_CHANCE_BONUS = 50;

const skillGrantIssues = (
  grant: unknown,
  entry: HandbookEntry,
  skills: SkillIndex,
  mentions: SkillMention[],
): string[] => {
  if (!isObject(grant)) return ["grant must be an object"];
  const { kind, skillId } = grant;
  if (
    kind !== "skillRank" &&
    kind !== "skillRankIncrease" &&
    kind !== "skillChance"
  )
    return [`unknown grant kind ${String(kind)}`];
  if (typeof skillId !== "string" || !skills.maxRank.has(skillId))
    return [`${kind}: unknown skill ${String(skillId)}`];
  if (kind === "skillChance" && grant.per !== undefined) {
    const problem = scaleShapeIssue(grant);
    if (problem) return [`skillChance ${skillId}: ${problem}`];
    const named = clausesOf(entry).some(
      (clause) => namesSkill(clause, skillId) && scaleStated(clause, grant),
    );
    return named
      ? []
      : [`skillChance ${skillId}: no clause in the text states its formula`];
  }
  if (kind === "skillChance") {
    const size = Math.abs(Number(grant.amount));
    if (!positiveInt(size) || size > MAX_CHANCE_BONUS)
      return [`skillChance ${skillId}: amount must be 1..${MAX_CHANCE_BONUS}`];
    if (
      REACTION_SKILLS.includes(skillId) &&
      clausesOf(entry).some(
        (c) =>
          /(?:szans[ęy] na sukces|sukcesu) (?:(?:wszystkich )?akcji |umiejętności )?reakcji/i.test(
            c,
          ) && amountIn(c, grant.amount as number),
      )
    )
      return [];
    if (REACTION_SKILLS.includes(skillId) && everyAction(entry, grant))
      return [];
    const labels = Object.entries(
      (entry as { fields?: LabeledFields }).fields ?? {},
    ).filter(([label]) => namesSkill(label, skillId));
    if (labels.some(([, value]) => amountIn(value, Number(grant.amount))))
      return [];
    if (!chanceStated(entry, skillId, size, skills))
      return [
        `skillChance ${skillId} ${grant.amount}: no clause in the text names the skill with ${grant.amount}`,
      ];
    return [];
  }
  const max = skills.maxRank.get(skillId)!;
  if (kind === "skillRank") {
    if (!positiveInt(grant.rank) || grant.rank > max)
      return [`skillRank ${skillId}: rank must be 1..${max}`];
    if (
      !mentions.some(
        (mention) => mention.skillId === skillId && mention.rank === grant.rank,
      )
    )
      return [
        `skillRank ${skillId} ${grant.rank}: text has no "${skillId} (${grant.rank})" mention`,
      ];
    if (
      grant.firstRank !== undefined &&
      !mentions.some(
        (mention) =>
          mention.skillId === skillId &&
          mention.rank === grant.rank &&
          mention.firstRank === grant.firstRank,
      )
    )
      return [
        `skillRank ${skillId} ${grant.rank}: text does not start at firstRank ${String(grant.firstRank)}`,
      ];
    return [];
  }
  if (!positiveInt(grant.levels) || grant.levels > max)
    return [`skillRankIncrease ${skillId}: levels must be 1..${max}`];
  if (!mentions.some((mention) => mention.skillId === skillId))
    return [`skillRankIncrease ${skillId}: text does not mention the skill`];
  return [];
};

const REACTION_SKILLS = [
  "skill:unik",
  "skill:parada",
  "skill:wytrzymalosc",
  "skill:koncentracja",
];

/** "Szansa na sukces wszystkich akcji rośnie o 6": attacks, abilities and reactions, unless the rule leaves these out. */
const EVERY_ACTION = /wszystkich(?: innych)? akcji|wszystkie akcje/i;
const everyAction = (
  entry: HandbookEntry,
  { amount }: Record<string, unknown>,
): boolean =>
  clausesOf(entry).some(
    (clause) =>
      EVERY_ACTION.test(clause) &&
      !/nie licząc reakcji/i.test(clause) &&
      amountIn(clause, Number(amount)),
  );

/** Index the saved keys and allowed picks before checking cross-entry conditions. */
const choiceOptionsByKey = (grantsById: Record<string, unknown>) => {
  const choices = new Map<string, readonly string[]>();
  const register = (entryId: string, grant: unknown) => {
    if (!isObject(grant)) return;
    if (grant.kind === "talentAlternative" && Array.isArray(grant.grants)) {
      for (const inner of grant.grants) register(entryId, inner);
    }
    if (typeof grant.id !== "string") return;
    const key = choiceKey(entryId, grant.id);
    if (grant.kind === "characteristicChoice")
      choices.set(key, GRANT_CHARACTERISTICS);
    if (grant.kind === "choice" && Array.isArray(grant.options)) {
      const options = grant.options.filter(isObject);
      choices.set(
        key,
        options.flatMap(({ id }) => (typeof id === "string" ? [id] : [])),
      );
      for (const { grants } of options)
        if (Array.isArray(grants))
          for (const inner of grants)
            if (isObject(inner) && inner.kind === "characteristicChoice")
              register(entryId, inner);
    }
  };
  for (const [entryId, grants] of Object.entries(grantsById))
    if (Array.isArray(grants))
      for (const grant of grants) register(entryId, grant);
  return choices;
};

const usesOf = (entry: HandbookEntry) =>
  readAbilityUses(entry.id, entry as unknown as AbilityTextEntry, undefined);

/** Whether the "use" button leaves the ability switched on, so that a grant can wait for it. */
const canStayOn = (entry: HandbookEntry): boolean =>
  usesOf(entry).some(
    ({ stays, options }) => stays || options?.some((it) => it.stays),
  );

/** The words that make each situation of a rule. */
const SITUATION_WORDS: Record<SituationId, RegExp> = {
  land: /na lądzie/i,
  water: /w wodzie/i,
  air: /w powietrzu|w locie/i,
  hidden: /w Ukryciu/i,
  hiddenMagic: /„Ukrycie” magiczne|magicznym ukryciu/i,
  fromHiding: /zaczyna walkę przebywając w „Ukryciu”/i,
  daylight: /w świetle dnia|Słońce spogląda|przed zachodem słońca/i,
  daySky: /w dzień pod otwartym niebem|bonusy za porę dnia/i,
  night: /po zachodzie Słońca/i,
  nightSky: /w nocy pod otwartym niebem|bonusy za porę dnia/i,
  roofed: /zamkniętych przestrzeniach|zadaszonym miejscu/i,
  candleLit: /Świecunia pali się/i,
  fightStart3: /pierwsze 3 tury walki/i,
  fightStart5: /pierwszych 5 turach walki/i,
  alliesNear: /co najmniej 2 innych sojuszników/i,
  juggling: /Póki żonglujesz/i,
  onHolyGround: /znajduje się w tej strefie/i,
  farTarget: /oddalony o co najmniej 10 j/i,
  melee: /walki wręcz/i,
  charge: /„Szarża”/,
  chargeAlone: /„Szarża” wobec celu który nie sąsiaduje/,
  onlySwords: /samych mieczy/i,
  twoHandedShot: /dwuręcznej broni dystansowej/i,
  closeShot: /strzały oddane w zwarciu/i,
  daggerThrow: /strzał podstawowy sztyletem/i,
  poisoned: /efektem jednej z trucizn/i,
  barricade: /przyległym do „?Rozkładanej Barykady/i,
  beforeDamage: /nie wykonała jeszcze żadnej akcji wywołującej obrażenia/i,
  freeHand: /nie używasz w drugiej dłoni/i,
  againstEvil: /typów istot|Nieumarłym, Demonom i Istotom Pustki/i,
  againstLarge: /cel\S+ duż\S+ lub większy/i,
  againstElements: /Żywiołakom, Smokom i Demonom/i,
  fiveImps: /przynajmniej 5 Impów/i,
};

/** "Awanse (5)", "(3 Awanse)". */
const statesAdvances = (entry: HandbookEntry, count: number): boolean =>
  new RegExp(`Awans\\p{L}* \\(${count}\\)|\\(${count} Awans`, "u").test(
    plainText(entry),
  );

const conditionIssues = (
  grant: unknown,
  entry: HandbookEntry,
  byId: Map<string, HandbookEntry>,
  choices: ReadonlyMap<string, readonly string[]>,
): string[] => {
  if (!isObject(grant) || grant.when === undefined) return [];
  const { when } = grant;
  if (!isObject(when)) return ["when: must be an object"];
  const issues: string[] = [];
  if (
    when.minRage !== undefined &&
    (!positiveInt(when.minRage) ||
      !clausesOf(entry).some(
        (c) => /Gniewu/i.test(c) && amountIn(c, Number(when.minRage)),
      ))
  )
    issues.push("when.minRage: expected a stated rage threshold");
  const stance =
    typeof when.activeStance === "string"
      ? byId.get(when.activeStance)
      : undefined;
  if (
    when.activeStance !== undefined &&
    !(stance && usesOf(stance).some(({ isStance }) => isStance))
  )
    issues.push("when.activeStance: expected a stance");
  if (
    when.active !== undefined &&
    (typeof when.active !== "string" ||
      byId.get(when.active) === undefined ||
      !canStayOn(byId.get(when.active) as HandbookEntry))
  )
    issues.push("when.active: expected an ability that can be switched on");
  if (
    when.mounted !== undefined &&
    !/wierzchow|jeździec/i.test(plainText(entry))
  )
    issues.push("when.mounted: text never speaks of a mount");
  if (when.share !== undefined) {
    const share = when.share as NonNullable<GrantCondition["share"]>;
    const bounds = [share.below, share.upTo, share.from].filter(
      (it) => it !== undefined,
    );
    const word = share.of === "health" ? /Życi/ : /Energi/;
    const states = ([a, b]: readonly [number, number]) =>
      new RegExp(b === 100 || a === b ? `${(100 * a) / b}%` : `${a}/${b}`);
    if (
      !bounds.length ||
      !bounds.every((it) =>
        clausesOf(entry).some((c) => word.test(c) && states(it).test(c)),
      )
    )
      issues.push("when.share: text never states it");
  }
  if (
    when.gear !== undefined &&
    !(GEAR_CONDITIONS as readonly unknown[]).includes(when.gear)
  )
    issues.push("when.gear: unknown equipment condition");
  if (when.level !== undefined) {
    const level = when.level;
    if (!positiveInt(level))
      issues.push("when.level: must be a positive integer");
    else if (
      !grantText(entry).some((text) => amountIn(stripLinks(text), level))
    )
      issues.push(`when.level: text never states ${level}`);
  }
  if (
    when.advances !== undefined &&
    !(
      positiveInt(when.advances) && statesAdvances(entry, Number(when.advances))
    )
  )
    issues.push(
      `when.advances: text never states Awanse (${String(when.advances)})`,
    );
  if (when.situation !== undefined) {
    const words = Object.hasOwn(SITUATION_WORDS, String(when.situation))
      ? SITUATION_WORDS[when.situation as SituationId]
      : undefined;
    if (!words) issues.push("when.situation: unknown situation");
    else if (!grantText(entry).some((text) => words.test(stripLinks(text))))
      issues.push(
        `when.situation: text never speaks of ${String(when.situation)}`,
      );
  }
  if (
    when.has !== undefined &&
    (typeof when.has !== "string" || !byId.has(when.has))
  )
    issues.push(`when.has: unknown entry ${String(when.has)}`);
  if (
    when.lacks !== undefined &&
    (!Array.isArray(when.lacks) ||
      !when.lacks.length ||
      when.lacks.some((id) => !byId.has(String(id))) ||
      !/tylko|jedyn/i.test(plainText(entry)))
  )
    issues.push("when.lacks: unknown entry, or the text names no only one");
  for (const kind of ["pick", "notPick"] as const) {
    const pick = when[kind];
    if (pick === undefined) continue;
    if (
      !isObject(pick) ||
      typeof pick.key !== "string" ||
      typeof pick.option !== "string"
    ) {
      issues.push(`when.${kind}: needs a key and option`);
      continue;
    }
    const options = choices.get(pick.key);
    if (!options) issues.push(`when.${kind}: unknown choice key ${pick.key}`);
    else if (!options.includes(pick.option))
      issues.push(
        `when.${kind}: unknown option ${pick.option} for ${pick.key}`,
      );
  }
  return issues;
};

interface InnerGrantContext {
  entry: HandbookEntry;
  skills: SkillIndex;
  mentions: SkillMention[];
  byId: Map<string, HandbookEntry>;
  choices: ReadonlyMap<string, readonly string[]>;
  statSource?: HandbookEntry;
}

const innerGrantIssues = (
  grant: unknown,
  { entry, skills, mentions, byId, choices, statSource }: InnerGrantContext,
  allowTierReference = false,
): string[] => {
  if (
    isObject(grant) &&
    (grant.kind === "choice" ||
      grant.kind === "modifyAbility" ||
      grant.kind === "abilityOrPoints" ||
      grant.kind === "pool" ||
      isTalentProgressionKind(grant.kind))
  )
    return [`${grant.kind}: not allowed inside another grant`];
  return [
    ...conditionIssues(grant, entry, byId, choices),
    ...(unlockGrantIssues(grant, entry, byId, allowTierReference) ??
      (isObject(grant) && isStatKind(grant.kind)
        ? statGrantIssues(grant, statSource ?? entry)
        : skillGrantIssues(
            grant,
            statSource ?? entry,
            skills,
            statSource ? skillMentions(statSource, skills).mentions : mentions,
          ))),
  ];
};

const isTalentProgressionKind = (kind: unknown): boolean =>
  kind === "talentOption" ||
  kind === "talentAlternative" ||
  kind === "talentLoss";

// Require a level reference, including a list such as "na poziomie 15, 20 i 25".
const statedTalentLevels = (entry: HandbookEntry): Set<number> =>
  new Set(
    [
      ...plainText(entry).matchAll(
        /\bpoziom(?:ie|u|ach)?\s+(\d+(?:-?(?:tym|tego|ego))?(?:\s*(?:,|\bi\b)\s*\d+(?:-?(?:tym|tego|ego))?)*)/gi,
      ),
    ].flatMap(([, levels]) => (levels?.match(/\d+/g) ?? []).map(Number)),
  );

const talentProgressionIssues = (
  grant: Record<string, unknown>,
  context: InnerGrantContext,
): string[] => {
  const { entry, byId } = context;
  const kind = String(grant.kind);
  const issues: string[] = [];
  if (entry.kind !== "pathOption")
    issues.push(`${kind}: requires a path option`);
  if (grant.when !== undefined)
    issues.push(`${kind}: does not accept a condition`);
  const stated = statedTalentLevels(entry);
  const levels = kind === "talentLoss" ? grant.levels : [grant.level];
  if (!Array.isArray(levels) || levels.length === 0)
    issues.push(`${kind}: needs at least one level`);
  else
    for (const level of levels) {
      if (![5, 10, 15, 20, 25].includes(level))
        issues.push(`${kind}: invalid talent level ${String(level)}`);
      else if (!stated.has(level))
        issues.push(`${kind}: text never states level ${level}`);
    }
  if (kind === "talentOption") {
    if (!Array.isArray(grant.talentIds) || grant.talentIds.length === 0)
      issues.push("talentOption: needs at least one talent id");
    else {
      const ids =
        grant.replaces === undefined
          ? grant.talentIds
          : [...grant.talentIds, grant.replaces];
      for (const id of ids) {
        const talent = typeof id === "string" ? byId.get(id) : undefined;
        if (talent?.kind !== "talent")
          issues.push(`talentOption: unknown talent ${String(id)}`);
        else if (!namesAll(entry, talent.name))
          issues.push(`talentOption: text does not name "${talent.name}"`);
      }
      if (grant.replaces !== undefined && entry.kind === "pathOption") {
        const replaced = byId.get(String(grant.replaces));
        const path = byId.get(entry.classPathId);
        if (
          replaced?.kind === "talent" &&
          (path?.kind !== "classPath" ||
            replaced.classId !== path.classId ||
            replaced.level !== grant.level ||
            (replaced.parentId &&
              byId.get(replaced.parentId)?.parentId !== path.classId))
        )
          issues.push(
            "talentOption: replaces must be a talent from the class tree at this level",
          );
      }
    }
  }
  if (kind === "talentAlternative") {
    if (!Array.isArray(grant.grants) || grant.grants.length === 0)
      issues.push("talentAlternative: needs at least one grant");
    else
      for (const inner of grant.grants)
        for (const msg of innerGrantIssues(inner, context))
          issues.push(`talentAlternative: ${msg}`);
  }
  return issues;
};

const talentTreeIssues = (
  grant: Record<string, unknown>,
  entry: HandbookEntry,
  byId: ReadonlyMap<string, HandbookEntry>,
): string[] => {
  const issues: string[] = [];
  if (entry.kind !== "ability")
    issues.push("talentTree: requires an ability of a book");
  if (!plainText(entry).includes("dostęp do Drzewka talentów"))
    issues.push("talentTree: text gives no access to a tree");
  const isTree = [...byId.values()].some(
    (it) =>
      it.kind === "talentTier" &&
      (it.classId === grant.tree || it.parentId === grant.tree),
  );
  if (!isTree) issues.push(`talentTree: unknown tree ${String(grant.tree)}`);
  return issues;
};

// Only the two entries that explicitly grant character blessings read this table column.
/** A form whose numbers are in its creature box ("Życie: forma bazowa +2"). */
const formStatSource = (
  { id }: HandbookEntry,
  byId: Map<string, HandbookEntry>,
): HandbookEntry | undefined => {
  if (id !== "pathOption:druid:mowca_lasu:1:forma_drzewca") return undefined;
  const box = byId.get("creature:forma_drzewca:forma_drzewca");
  if (box?.kind !== "creature") return undefined;
  const lines = Object.entries(box.stats ?? {}).map(
    ([name, value]) => `${name}: ${value}`,
  );
  return { ...box, text: lines.join("\n") };
};

/** An option of "wybierz z tabeli": its row says what it gives. */
const metamorphosisSource = (
  entry: HandbookEntry,
  optionId: string,
  byId: Map<string, HandbookEntry>,
): HandbookEntry | undefined => {
  if (entry.id !== "ability:aqir_mantydzi:metamorfoza") return undefined;
  const table = byId.get("table:metamorfoz");
  if (table?.kind !== "table") return undefined;
  const row = table.rows.find(
    ([name]) => wordsOf(name ?? "").join("_") === optionId,
  );
  return row?.[1] ? { ...entry, text: row[1] } : undefined;
};

const dragonBlessingStatSource = (
  entry: HandbookEntry,
  choiceId: unknown,
  optionId: string,
  byId: Map<string, HandbookEntry>,
): HandbookEntry | undefined => {
  if (
    choiceId !== "stado" ||
    (entry.id !== "ability:smoczy_sluzebnicy:moc_aspektow" &&
      entry.id !== "pathOption:kaplan:zawierzony_smokom:1:stado") ||
    !/Smocze Stado z tabeli/i.test(entry.text) ||
    !/błogosławieństw\w* postaci/i.test(entry.text)
  )
    return undefined;
  const table = byId.get("table:tabela_smoczych_blogoslawienstw");
  if (table?.kind !== "table") return undefined;
  const row = table.rows.find(
    ([flight]) => wordsOf(flight ?? "").join("_") === optionId,
  );
  const blessing = row?.[table.columns.indexOf("Błogosławieństwo Postaci")];
  return blessing ? { ...entry, text: blessing } : undefined;
};

const choiceIssues = (
  grant: Record<string, unknown>,
  entry: HandbookEntry,
  skills: SkillIndex,
  mentions: SkillMention[],
  byId: Map<string, HandbookEntry>,
  choices: ReadonlyMap<string, readonly string[]>,
): string[] => {
  const issues: string[] = [];
  if (typeof grant.id !== "string" || !SLUG.test(grant.id))
    issues.push("choice: id must be a slug");
  const options = grant.options;
  if (!Array.isArray(options) || options.length < 2)
    return [...issues, `choice ${String(grant.id)}: needs 2+ options`];
  const optionIds = new Set<string>();
  for (const option of options) {
    if (!isObject(option) || typeof option.id !== "string") {
      issues.push(`choice ${String(grant.id)}: option needs an id`);
      continue;
    }
    if (!SLUG.test(option.id) || optionIds.has(option.id))
      issues.push(
        `choice ${String(grant.id)}: option id ${option.id} must be a unique slug`,
      );
    optionIds.add(option.id);
    if (!Array.isArray(option.grants)) {
      issues.push(
        `choice ${String(grant.id)}/${option.id}: grants must be an array`,
      );
      continue;
    }
    const statSource =
      metamorphosisSource(entry, option.id, byId) ??
      dragonBlessingStatSource(entry, grant.id, option.id, byId);
    for (const inner of option.grants) {
      for (const msg of innerGrantIssues(
        inner,
        { entry, skills, mentions, byId, choices, statSource },
        true,
      ))
        issues.push(`choice ${String(grant.id)}/${option.id}: ${msg}`);
    }
  }
  return issues;
};

const sortedList = (values: Iterable<string>) => [...values].sort().join(", ");

/** Issues in the grant index built from handbook entries. */
export const grantIssues = (
  data: unknown,
  byId: Map<string, HandbookEntry>,
): string[] => {
  if (!isObject(data) || !isObject(data.grants) || !isObject(data.notGrants))
    return ["grant index needs `grants` and `notGrants` objects"];
  if (data.unlockNotGrants !== undefined && !isObject(data.unlockNotGrants))
    return ["grant index `unlockNotGrants` must be an object"];
  if (data.abilityNotGrants !== undefined && !isObject(data.abilityNotGrants))
    return ["grant index `abilityNotGrants` must be an object"];
  const skills = skillIndex(byId.values());
  const issues: string[] = [];
  const grantsById = data.grants as Record<string, unknown>;
  const notGrants = data.notGrants as Record<string, unknown>;
  const choices = choiceOptionsByKey(grantsById);
  const replacements = new Map<string, string[]>();
  for (const grant of Object.values(grantsById).flat())
    if (isObject(grant) && typeof grant.text === "string")
      replacements.set(String(grant.abilityId), [
        ...(replacements.get(String(grant.abilityId)) ?? []),
        grant.text,
      ]);

  for (const [entryId, grants] of Object.entries(grantsById)) {
    const at = `grants ${entryId}`;
    const entry = byId.get(entryId);
    if (!entry) {
      issues.push(`${at}: entry not found`);
      continue;
    }
    if (!GRANT_ENTRY_KINDS.includes(entry.kind)) {
      issues.push(`${at}: ${entry.kind} entries can't grant`);
      continue;
    }
    if (!Array.isArray(grants) || grants.length === 0) {
      issues.push(`${at}: needs a non-empty array`);
      continue;
    }
    const { mentions } = skillMentions(entry, skills);
    const choiceIds = new Set<string>();
    const keys = new Set<string>();
    let hasTalentAlternative = false;
    for (const raw of grants) {
      // "wzrasta do +6" states the resulting bonus. Check the increment together
      // with the matching stance grant. A new effect (throws) has no base.
      let grant = raw;
      if (
        isObject(raw) &&
        isObject(raw.when) &&
        typeof (raw.when.activeStance ?? raw.when.active) === "string" &&
        typeof raw.amount === "number" &&
        raw.amount > 0 &&
        /(?:wzrasta|zwiększa się|rosną) do \+\d|bonus .+ do \+?\d/i.test(
          entry.text,
        )
      ) {
        const stance = String(raw.when.activeStance ?? raw.when.active);
        // „Forma Cienia” raises its own bonus with "Awanse".
        const base =
          stance === entryId && raw.when.advances === undefined
            ? undefined
            : grantsById[stance];
        const match =
          Array.isArray(base) &&
          base.find(
            (g) =>
              isObject(g) &&
              isObject(g.when) &&
              g.when.advances === undefined &&
              g.kind === raw.kind &&
              (g.when?.activeStance ?? g.when?.active) === stance &&
              g.stat === raw.stat &&
              g.skillId === raw.skillId &&
              g.strikeOnly === raw.strikeOnly,
          );
        if (match) grant = { ...raw, amount: raw.amount + match.amount };
      }
      // The same for a damage bonus: "Zwiększa bonus do obrażeń … do +3".
      if (
        isObject(raw) &&
        isObject(raw.when) &&
        raw.when.advances !== undefined &&
        raw.kind === "modifySchool" &&
        /bonus .+ do \+\d/i.test(entry.text)
      ) {
        const plus = (it: unknown) =>
          isObject(it) && it.kind === "modifySchool" && Array.isArray(it.ops)
            ? Number(it.ops[0]?.formula)
            : Number.NaN;
        const base = grants.find((it) => it !== raw && !Number.isNaN(plus(it)));
        grant = {
          ...raw,
          ops: [
            {
              op: "addValue",
              value: "damage",
              formula: String(plus(raw) + plus(base)),
            },
          ],
        };
      }
      for (const msg of conditionIssues(grant, entry, byId, choices))
        issues.push(`${at}: ${msg}`);
      if (isObject(grant) && grant.kind === "talentTree") {
        for (const msg of talentTreeIssues(grant, entry, byId))
          issues.push(`${at}: ${msg}`);
        continue;
      }
      if (isObject(grant) && isTalentProgressionKind(grant.kind)) {
        if (grant.kind === "talentAlternative") {
          if (hasTalentAlternative)
            issues.push(`${at}: duplicate talentAlternative`);
          hasTalentAlternative = true;
        }
        for (const msg of talentProgressionIssues(grant, {
          entry,
          skills,
          mentions,
          byId,
          choices,
        }))
          issues.push(`${at}: ${msg}`);
        continue;
      }
      if (isObject(grant) && grant.kind === "choice") {
        if (choiceIds.has(String(grant.id)))
          issues.push(`${at}: duplicate choice ${String(grant.id)}`);
        choiceIds.add(String(grant.id));
        for (const msg of choiceIssues(
          grant,
          entry,
          skills,
          mentions,
          byId,
          choices,
        ))
          issues.push(`${at}: ${msg}`);
        continue;
      }
      if (isObject(grant) && isStatKind(grant.kind)) {
        if (grant.kind === "characteristicChoice") {
          if (choiceIds.has(String(grant.id)))
            issues.push(`${at}: duplicate choice ${String(grant.id)}`);
          choiceIds.add(String(grant.id));
        }
        for (const msg of statGrantIssues(
          grant,
          formStatSource(entry, byId) ?? entry,
        ))
          issues.push(`${at}: ${msg}`);
        continue;
      }
      if (
        isObject(grant) &&
        grant.kind === "ability" &&
        ABILITY_GRANT_ENTRY_KINDS.includes(entry.kind)
      ) {
        if (typeof grant.abilityId !== "string")
          issues.push(`${at}: ability grant needs an abilityId`);
        // Existence and parentage: checked below against the handbook.
        continue;
      }
      if (isObject(grant) && grant.kind === "pool") {
        for (const msg of poolGrantIssues(grant, entry, byId))
          issues.push(`${at}: ${msg}`);
        continue;
      }
      // Unlocks, ability modifications and abilities of a class/path option/talent.
      const unlockIssues = unlockGrantIssues(
        grant,
        entry,
        byId,
        false,
        replacements,
      );
      if (unlockIssues) {
        for (const msg of unlockIssues) issues.push(`${at}: ${msg}`);
        continue;
      }
      for (const msg of skillGrantIssues(grant, entry, skills, mentions))
        issues.push(`${at}: ${msg}`);
      if (isObject(grant)) {
        const { when } = grant;
        const key = [
          String(grant.kind),
          String(grant.skillId),
          ...(isObject(when) && when.situation ? [String(when.situation)] : []),
        ].join(" ");
        if (keys.has(key)) issues.push(`${at}: duplicate ${key}`);
        keys.add(key);
      }
    }
  }

  // Race/origin abilities: exactly the entry's child abilities in the handbook.
  const childAbilities = new Map<string, Set<string>>();
  for (const entry of byId.values()) {
    if (entry.kind !== "ability" || !entry.parentId) continue;
    const parent = byId.get(entry.parentId);
    if (!parent || !ABILITY_GRANT_ENTRY_KINDS.includes(parent.kind)) continue;
    const children = childAbilities.get(parent.id) ?? new Set<string>();
    children.add(entry.id);
    childAbilities.set(parent.id, children);
  }
  for (const entry of byId.values()) {
    if (!ABILITY_GRANT_ENTRY_KINDS.includes(entry.kind)) continue;
    const listed = Array.isArray(grantsById[entry.id])
      ? (grantsById[entry.id] as Grant[]).flatMap((grant) =>
          grant.kind === "ability" ? [grant.abilityId] : [],
        )
      : [];
    const children = childAbilities.get(entry.id) ?? new Set<string>();
    const missing = [...children].filter((id) => !listed.includes(id));
    const extra = listed.filter((id) => !children.has(id));
    if (missing.length)
      issues.push(
        `grants ${entry.id}: child abilities not listed as ability grants: ${sortedList(missing)}`,
      );
    if (extra.length)
      issues.push(
        `grants ${entry.id}: ability grants that are not its child abilities: ${sortedList(extra)}`,
      );
    if (new Set(listed).size !== listed.length)
      issues.push(`grants ${entry.id}: duplicate ability grant`);
  }

  for (const [entryId, value] of Object.entries(notGrants)) {
    const entry = byId.get(entryId);
    if (!entry) issues.push(`notGrants ${entryId}: entry not found`);
    else if (!GRANT_ENTRY_KINDS.includes(entry.kind))
      issues.push(`notGrants ${entryId}: ${entry.kind} entries can't grant`);
    if (
      !isObject(value) ||
      typeof value.reason !== "string" ||
      !value.reason.trim() ||
      !Array.isArray(value.mentions) ||
      value.mentions.length === 0
    )
      issues.push(`notGrants ${entryId}: needs a reason and its mentions`);
  }

  // Completeness: every mention is granted by its entry or listed in notGrants.
  for (const entry of byId.values()) {
    if (!GRANT_ENTRY_KINDS.includes(entry.kind)) continue;
    const { mentions, ambiguous } = skillMentions(entry, skills);
    for (const name of ambiguous)
      issues.push(`${entry.id}: "${name}" fits several skills`);
    const curated = Array.isArray(grantsById[entry.id])
      ? flatSkillGrants(grantsById[entry.id] as Grant[])
      : [];
    const unexplained = new Set(
      mentions
        .filter((mention) => !isGranted(mention, curated))
        .map((mention) => mentionKey(mention.skillId, mention.rank)),
    );
    const note = notGrants[entry.id];
    const listed = new Set(
      isObject(note) && Array.isArray(note.mentions)
        ? note.mentions.map(String)
        : [],
    );
    const missing = [...unexplained].filter((key) => !listed.has(key));
    const stale = [...listed].filter((key) => !unexplained.has(key));
    if (missing.length)
      issues.push(
        `${entry.id}: ${sortedList(missing)} not granted; add the grant or list it in notGrants`,
      );
    if (stale.length)
      issues.push(
        `notGrants ${entry.id}: stale ${sortedList(stale)} (granted or no longer in the text)`,
      );
  }
  for (const msg of unlockCompletenessIssues(
    grantsById,
    (data.unlockNotGrants ?? {}) as Record<string, unknown>,
    byId,
  ))
    issues.push(msg);
  issues.push(
    ...givenAbilityIssues(
      grantsById,
      (data.abilityNotGrants ?? {}) as Record<string, unknown>,
      byId,
    ),
  );
  return issues;
};

// ---------------------------------------------------------------------------------------------
// Numeric bonuses (characteristics and resources area of #35). Separate from the skill checks
// above so parallel work on other grant kinds merges cleanly.
// ---------------------------------------------------------------------------------------------

const isStatKind = (kind: unknown): boolean =>
  typeof kind === "string" &&
  (STAT_GRANT_KINDS as readonly string[]).includes(kind);

/** Words that name each characteristic next to its id ("Siłę (STR)"). */
const STAT_WORDS: Record<string, RegExp> = {
  WS: /\bWS\b|Walk\w* Wręcz/,
  BS: /\bBS\b|Umiejętnoś\w* Strzelec/,
  STR: /\bSTR\b|\bSił\w*/,
  AGY: /\bAGY\b|Zręcznoś\w*/,
  STA: /\bSTA\b|Żywotnoś\w*/,
  INT: /\bINT\b|Inteligencj\w*/,
  SPT: /\bSPT\b|\bDuch\w*/,
  CHA: /\bCHA\b|Charyzm\w*/,
  PER: /\bPER\b|Percepcj\w*/,
};
const ALL_STATS_DECREASE = /wszystkie twoje Cechy spadają o /i;
const ALL_STATS = /wszystki\w* Cech/i;

const RESOURCE_WORDS: Record<string, RegExp> = {
  health: /Życi|Zdrowi/i,
  energy: /Energi/i,
  stamina: /Kondycj/i,
  preparationPoints: /Przygotowani/i,
  triumph: /Triumf/i,
  runicPower: /Mocy Runicznej/i,
};

const POOL_WORDS: Record<PoolGrant["resource"], readonly RegExp[]> = {
  energy: [/Energi/],
  rage: [/Gniew/],
  energyOrRage: [/Energi/, /Gniew/],
  triumph: [/Triumf/],
  runicPower: [/Mocy? Runiczn/],
};

/** A `pool` grant quotes its maximum from the text, which also names the resource and the class that swaps its own. */
export const poolGrantIssues = (
  grant: Record<string, unknown>,
  entry: HandbookEntry,
  byId: ReadonlyMap<string, HandbookEntry>,
): string[] => {
  const { resource, formula, replacesEnergyOf } = grant;
  const label = `pool ${String(resource)}`;
  const text = grantText(entry).map(stripLinks).join("\n");
  const words = Object.hasOwn(POOL_WORDS, String(resource))
    ? POOL_WORDS[resource as PoolGrant["resource"]]
    : undefined;
  if (!words) return [`${label}: unknown resource`];
  if (typeof formula !== "string" || !formula)
    return [`${label}: needs a formula`];
  const issues: string[] = [];
  // "6" must not pass on the 6 of "16" or "6+1/5".
  const quote = formula.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  if (!new RegExp(`(?<![\\d/+])${quote}(?!\\d|/|\\s*\\+)`).test(text))
    issues.push(`${label}: the text does not state "${formula}"`);
  if (!words.every((word) => word.test(text)))
    issues.push(`${label}: the text does not name the resource`);
  if (grant.replacesHealth && !/nie masz wartości Punktów Życia/.test(text))
    issues.push(`${label}: the text does not take Życie away`);
  if (grant.onlyWithout && !/Jeśli nie (masz|posiadasz)/i.test(text))
    issues.push(`${label}: the text has no "jeśli nie masz"`);
  if (
    replacesEnergyOf !== undefined &&
    (byId.get(String(replacesEnergyOf))?.kind !== "class" ||
      !/zamienia się w/.test(text))
  )
    issues.push(`${label}: the text does not turn a class's Energia into it`);
  return issues;
};

const DECREASE = /zmniejsz|spada|traci|mniej/i;
const ONE_WORD = /dodatkow|jednorazowo|jeden|jedn[ąa]/i;

/** Whether `text` states `amount` as a standalone number with the right sign. */
export const amountIn = (text: string, amount: number): boolean => {
  const abs = String(Math.abs(amount)).replace(".", ",");
  const re = new RegExp(
    `(^|[^0-9/.,])([+\\-−]?)\\s?${abs}(?![0-9%/]|[.,][0-9])`,
    "g",
  );
  for (const match of text.matchAll(re)) {
    const minus = match[2] === "-" || match[2] === "−";
    if (amount < 0 ? minus || DECREASE.test(text) : !minus) return true;
  }
  return false;
};

/**
 * Sentence clauses of the entry's name and text, and their comma / "lub" / "i" atoms. The name
 * counts: a path option such as "+3 AGY, +4 INT" often has no other text.
 */
const clausesOf = (entry: HandbookEntry): string[] =>
  [
    entry.name,
    ...grantText(entry),
    // "Dodatkowy pancerz: +2": the label names what the number raises.
    ...Object.entries((entry as { fields?: LabeledFields }).fields ?? {}).map(
      ([label, value]) => `${label}: ${value}`,
    ),
  ].flatMap((raw) =>
    stripLinks(raw)
      .replace(/(\d)\.(?=\d)/g, "$1,")
      .replace(/\bpodst\./gi, "podstawowych")
      // "Zasięg Ruchów – 5/8/13" is one clause: the dash leads to its number.
      .split(/[.;\n]|\s[-–]\s(?!\d+\/\d+\/\d)|\|/),
  );
const atomsOf = (clause: string): string[] =>
  clause.split(
    /,(?!\d|\s+wybran)|\s+lub\s+|\s+i\s+(?!strzałów)|\s+oraz\s+(?!otrzymywane)|\s+a\s+/,
  );

const DERIVED_STAT_WORDS: Record<DerivedStat, RegExp> = {
  criticalChance: /krytyczn/i,
  courage: /Odwa[gd]/i,
  chargeDamage: /Szarż/i,
  chargeHit: /Szarż/i,
  maxLoad: /Obciążeni/i,
  resistance: /Odporności? na Magię|Odporność na Magię/i,
  blockChance: /blok|szans[ęy] na sukces (?:akcji )?reakcji/i,
  shotHit: /trafienie Strzałem podstawowym|ataków i strzałów podstawowych/i,
  throwHit: /strzałów podstawowych bronią miotaną/i,
  reactions: /dodatkow.+akcj.+reakcji|dodatkow\S+ reakcj/i,
  meleeHit: /atak/i,
  meleeDamage:
    /(?=.*atak)(?=.*obraże[ńn])|zadawane .*obrażenia|bonus do obrażeń/i,
  shotDamage:
    /(?=.*strzał)(?=.*obraże[ńn])|zadawane .*obrażenia|bonus do obrażeń/i,
  enchantedDamage: /obrażeni/i,
  magicSkills: /\bUM\b|Umiejętnoś\w* Magiczn/,
};

/** Every word of the skill's id is in the text, inflected or not. */
const namesSkill = (text: string, skillId: string): boolean => {
  const words = wordsOf(text);
  return wordsOf(skillId.slice("skill:".length).replaceAll("_", " ")).every(
    (part) => words.some((word) => sameWord(word, part)),
  );
};

const SCALE_WORDS: Record<string, RegExp> = {
  ...STAT_WORDS,
  level: /poziom/i,
  madness: /Szaleństw/i,
  magicalItems: /przedmiot magiczny/i,
  leatherPieces: /skóra/i,
  baseCHA: /bazowej Charyzmy/i,
  boughtRecipes: /wykupion\S* (?:>\d+ )?mikstur/i,
  clothPieces: /tkanina/i,
  criticalChance: /krytyczn/i,
  movement: /Ruchu/i,
  basicSkillsAt3: /podstawow\S* podniesion\S* na poziom 3/i,
  boughtAbilities: /wykupion\S* zdolno/i,
  knownAbilities: /poznan\S* zdolno|unikatową „Formę”/i,
  basicSkillsAt5: /podstawow\S* rozwinięt\S* na poziom 5/i,
};

export const scaleShapeIssue = (
  grant: Record<string, unknown>,
): string | undefined => {
  const { per, amount } = grant;
  if (!isObject(per)) return "per must be an object";
  if (!Number.isInteger(amount) || Math.abs(Number(amount)) > MAX_STAT_AMOUNT)
    return "amount must be an integer";
  const { of, every, times, max, abilities } = per;
  if (
    typeof of !== "string" ||
    !(Object.hasOwn(SCALE_WORDS, of) || /^skill:[a-z0-9_]+$/.test(of))
  )
    return `per: unknown source ${String(of)}`;
  if (!positiveInt(every)) return "per: every must be a positive integer";
  if (
    abilities !== undefined &&
    of !== "boughtAbilities" &&
    of !== "knownAbilities"
  )
    return `per: ${of} takes no abilities filter`;
  for (const value of [times, max])
    if (value !== undefined && !positiveInt(value))
      return "per: times and max must be positive integers";
  return undefined;
};

/** Whether a clause states a growing bonus: its printed formula, or each of its numbers beside what is counted. */
export const scaleStated = (
  clause: string,
  grant: Record<string, unknown>,
): boolean => {
  const { of, every, times, max } = grant.per as {
    of: string;
    every: number;
    times?: number;
    max?: number;
  };
  const amount = Number(grant.amount);
  const names = SCALE_WORDS[of];
  // A single reward above a strict threshold (">20 mikstur") starts at the next integer.
  if (of === "boughtRecipes" && clause.includes(">"))
    return (
      names.test(clause) &&
      amount === 0 &&
      max === 1 &&
      times === undefined &&
      new RegExp(`>\\s*${every - 1}\\s+mikstur`, "i").test(clause) &&
      amountIn(clause, 1)
    );
  if (names && times === undefined && max === undefined && every > 1) {
    const start = amount ? `(^|[^0-9])${amount}\\s*\\+\\s*` : "(^|[^0-9]\\+?)";
    const formula = new RegExp(
      `${start}1/${every}\\s+(?:\\S+\\s+){0,2}?\\(?(${names.source})`,
      names.flags,
    );
    if (formula.test(clause)) return true;
  }
  return (
    (names ? names.test(clause) : namesSkill(clause, of)) &&
    [amount, every === 1 ? 0 : every, times === 1 ? 0 : (times ?? 0)].every(
      (value) =>
        !value || new RegExp(`(^|[^0-9])${value}([^0-9]|$)`).test(clause),
    )
  );
};

/**
 * Whether the entry's text states a numeric grant: an atom of a clause (a comma, "lub", "i"
 * part) holds the amount and names what it raises ("+2 STA", "zwiększa Siłę (STR) o 4",
 * "+1 [[Punkt Przeznaczenia|…]]"). A clause with a single number also counts when it names the
 * target anywhere ("Zwiększa Życie, Energię … i Szybkość o 1").
 */
export const statStated = (
  entry: HandbookEntry,
  grant: Record<string, unknown>,
): boolean => {
  const amount = Number(grant.amount);
  let names: RegExp;
  let allowOneWord = false;
  switch (grant.kind) {
    case "characteristic":
      names = STAT_WORDS[String(grant.stat)] ?? /$^/;
      break;
    case "characteristicChoice":
      names = /wybran\w*\s+(\w+\s+)?Cech/i;
      break;
    case "resourceMax":
      names = RESOURCE_WORDS[String(grant.resource)] ?? /$^/;
      break;
    case "destinyPoints":
      names = /Przeznaczeni/i;
      allowOneWord = true;
      break;
    case "speed":
      names = /Szybkoś/i;
      break;
    case "derivedStat":
      // "zwiększa bonus do szansy na sukces „Szarży” do 15 [zamiast 10]": the grant is the difference.
      if (grant.stat === "chargeHit") {
        const [, to, from] =
          /Szarży” do (\d+) \[zamiast (\d+)\]/.exec(plainText(entry)) ?? [];
        return Number(to) - Number(from) === amount;
      }
      allowOneWord = grant.stat === "reactions";
      names = DERIVED_STAT_WORDS[grant.stat as DerivedStat] ?? /$^/;
      break;
    case "abilityPoints":
      names = /\bPU\b|Punkt[\wó]* Umiejętności/;
      break;
    case "points":
      names = /\bPU\b|Punkt[\wó]* Umiejętności/;
      allowOneWord = true;
      break;
    case "armor":
      if (entry.kind === "ability" && entry.fields?.Pancerz === `+${amount}`)
        return true;
      names = /Pancerz/i;
      break;
    case "movement": {
      if (
        grant.movement === grant.charge &&
        grant.charge === grant.run &&
        clausesOf(entry).some(
          (c) =>
            /zasięg wszystkich ruchów/i.test(c) &&
            amountIn(c, grant.movement as number),
        )
      )
        return true;
      // A misprinted "+/1" and "-", no change, are read as they are meant.
      const part = (value: unknown) =>
        Number(value) < 0
          ? `-${Math.abs(Number(value))}`
          : value === 0
            ? "(?:\\+?0|-)"
            : `\\+?/?${value}`;
      const m = [grant.movement, grant.charge, grant.run]
        .map(part)
        .join("\\s*/\\s*");
      if (
        clausesOf(entry).some(
          (clause) =>
            /ruch/i.test(clause) && new RegExp(`${m}(?![0-9])`).test(clause),
        )
      )
        return true;
      // "zasięg jego Szarży i Biegu jest zwiększony o 1", "zwiększa zasięg akcji „Szarża” o 1".
      return clausesOf(entry).some((clause) =>
        (
          [
            [grant.movement, /Ruch/],
            [grant.charge, /Szarż/],
            [grant.run, /Bieg/],
          ] as const
        ).every(([value, word]) =>
          value === 0
            ? !word.test(clause)
            : /zasięg/i.test(clause) &&
              word.test(clause) &&
              amountIn(clause, Number(value)),
        ),
      );
    }
    default:
      return false;
  }
  if (grant.per !== undefined)
    return clausesOf(entry).some(
      (clause) =>
        (names.test(clause) ||
          (grant.kind === "characteristic" && ALL_STATS.test(clause))) &&
        scaleStated(clause, grant),
    );
  const states = (raw: string) => {
    // "o 3%" is the whole number here, not a share of something.
    const text =
      grant.kind === "derivedStat" ? raw.replace(/(\d)\s?%/g, "$1") : raw;
    return (
      names.test(text) &&
      (amountIn(text, amount) ||
        (allowOneWord && amount === 1 && ONE_WORD.test(text)))
    );
  };
  return clausesOf(entry).some((clause) => {
    if (atomsOf(clause).some(states)) return true;
    // "ataków i strzałów podstawowych rośnie o +5, a ich obrażenia o +1": the second half names them as "ich".
    if (
      grant.kind === "derivedStat" &&
      names.test(clause) &&
      atomsOf(clause).some(
        (atom) => /\bich\b/.test(atom) && states(`${atom} ataków strzałów`),
      )
    )
      return true;
    if (
      grant.kind === "derivedStat" &&
      /Hit$/.test(String(grant.stat)) &&
      /akcji ofensywnych|akcje ofensywne|sukces akcji przeciwko|ataków .*strzałów/i.test(
        clause.replace(/(\d)\s?%/g, "$1"),
      )
    )
      return amountIn(clause.replace(/(\d)\s?%/g, "$1"), amount);
    if (
      grant.kind === "derivedStat" &&
      (/Hit$/.test(String(grant.stat)) || grant.stat === "blockChance") &&
      EVERY_ACTION.test(clause) &&
      !(grant.stat === "blockChance" && /nie licząc reakcji/i.test(clause))
    )
      return amountIn(clause, amount);
    if (
      grant.kind === "characteristic" &&
      (ALL_STATS.test(clause) ||
        (amount < 0 && ALL_STATS_DECREASE.test(clause)))
    )
      return amountIn(clause, amount);
    if (grant.kind === "characteristic") {
      // "oraz 1 Siły (STR) i Żywotności (STA)" shares a single amount.
      const shared = clause.match(
        /(?:^|\soraz\s)([+−-]?\d+)\s+\p{L}+\s*\([A-Z]{2,3}\)\s+i\s+\p{L}+\s*\([A-Z]{2,3}\)\s*$/u,
      );
      if (shared && names.test(shared[0]) && amountIn(shared[1]!, amount))
        return true;
      const pair = clause.match(
        /(\p{L}+\s*\([A-Z]{2,3}\))\s+i\s+(\p{L}+\s*\([A-Z]{2,3}\))\s+rosną o\s+([+−-]?\d+)\s*$/u,
      );
      if (pair?.slice(1, 3).some((stat) => names.test(stat!)))
        return amountIn(pair[3]!, amount);
    }
    const numbers = new Set(clause.match(/\d+/g) ?? []);
    return numbers.size === 1 && states(clause);
  });
};

/** "może zastąpić swoją Żywotnością (STA) wartość Ducha (SPT) we wzorze": both are named in one clause. */
const useHigherOfProblem = (
  entry: HandbookEntry,
  grant: Record<string, unknown>,
): string | undefined => {
  const { useHigherOf, stat, per } = grant as unknown as DerivedStatGrant;
  if (
    stat === "chargeDamage" &&
    per &&
    (!GRANT_CHARACTERISTICS.includes(per.of) ||
      per.times !== undefined ||
      per.max !== undefined)
  )
    return "charge damage requires a characteristic divided by every";
  if (
    useHigherOf &&
    (stat !== "courage" ||
      useHigherOf.from !== "SPT" ||
      !GRANT_CHARACTERISTICS.includes(useHigherOf.to))
  )
    return "only courage can replace SPT";
  return !useHigherOf ||
    clausesOf(entry).some((text) =>
      [useHigherOf.from, useHigherOf.to].every((name) => text.includes(name)),
    )
    ? undefined
    : "no clause in the text states the swap";
};

const MAX_STAT_AMOUNT = 50;
const nonZeroInt = (value: unknown): value is number =>
  Number.isInteger(value) &&
  value !== 0 &&
  Math.abs(value as number) <= MAX_STAT_AMOUNT;

/** Shape and source check of one numeric grant. */
export const statGrantIssues = (
  grant: Record<string, unknown>,
  entry: HandbookEntry,
): string[] => {
  const kind = String(grant.kind);
  if (kind === "derivedStat") {
    const problem = useHigherOfProblem(entry, grant);
    if (problem) return [`${kind} ${JSON.stringify(grant)}: ${problem}`];
  }
  const label = `${kind} ${JSON.stringify({ ...grant, kind: undefined })}`;
  const shape = (): string | undefined => {
    if (
      grant.kind === "derivedStat" &&
      !(DERIVED_STATS as readonly string[]).includes(String(grant.stat))
    )
      return "unknown sheet stat";
    if (grant.per !== undefined) return scaleShapeIssue(grant);
    switch (kind) {
      case "characteristic":
        if (
          !(GRANT_CHARACTERISTICS as readonly string[]).includes(
            String(grant.stat),
          )
        )
          return "unknown characteristic";
        return nonZeroInt(grant.amount)
          ? undefined
          : "amount must be a non-zero integer";
      case "characteristicChoice":
        if (typeof grant.id !== "string" || !SLUG.test(grant.id))
          return "id must be a slug";
        return positiveInt(grant.amount)
          ? undefined
          : "amount must be positive";
      case "armor": {
        const slot = grant.unlessArmorInSlot;
        if (
          slot !== undefined &&
          !ARMOR_SLOTS.some(
            (key) =>
              key === slot && entry.text?.includes(ARMOR_SLOT_LOCATIVE[key]),
          )
        )
          return "unknown armor slot or missing condition in text";
        return nonZeroInt(Number(grant.amount) * 2)
          ? undefined
          : "amount must be a non-zero whole or half number";
      }
      case "resourceMax":
        if (
          !(GRANT_RESOURCES as readonly string[]).includes(
            String(grant.resource),
          )
        )
          return "unknown resource";
        return nonZeroInt(grant.amount)
          ? undefined
          : "amount must be a non-zero integer";
      case "points":
        if (
          grant.perLevelUp !== undefined &&
          (grant.perLevelUp !== true || !/awans/i.test(entry.text))
        )
          return "perLevelUp requires an advance in the text";
        if (
          !(GRANT_POINT_POOLS as readonly string[]).includes(String(grant.pool))
        )
          return "unknown pool";
        return (
          grant.perLevelUp
            ? nonZeroInt(grant.amount)
            : positiveInt(grant.amount)
        )
          ? undefined
          : "amount must be positive";
      case "movement": {
        const parts = [grant.movement, grant.charge, grant.run];
        if (!parts.every((part) => Number.isInteger(part)))
          return "movement, charge and run must be integers";
        return parts.some((part) => part !== 0)
          ? undefined
          : "one of movement, charge, run must not be 0";
      }
      default:
        return nonZeroInt(grant.amount)
          ? undefined
          : "amount must be a non-zero integer";
    }
  };
  const problem = shape();
  if (problem) return [`${label}: ${problem}`];
  if (!statStated(entry, grant))
    return [`${label}: no clause in the text states it`];
  return [];
};
