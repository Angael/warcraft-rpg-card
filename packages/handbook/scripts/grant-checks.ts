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
  GRANT_CHARACTERISTICS,
  GRANT_DERIVED_STATS,
  GRANT_ENTRY_KINDS,
  GRANT_FORMULA,
  GRANT_POINT_POOLS,
  GRANT_RESOURCES,
  type Grant,
  STAT_GRANT_KINDS,
  type SkillGrant,
  choiceKey,
  mentionKey,
} from "../src/grants.ts";
import { stripLinks } from "../src/links.ts";
import type { HandbookEntry, SkillEntry } from "../src/types.ts";
import {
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

const SLUG_MAP: Record<string, string> = {
  ą: "a",
  ć: "c",
  ę: "e",
  ł: "l",
  ń: "n",
  ó: "o",
  ś: "s",
  ź: "z",
  ż: "z",
};

// Normalized words of 3+ letters ("Sztukę Przetrwania" → ["sztuke", "przetrwania"]).
export const wordsOf = (name: string): string[] =>
  name
    .toLowerCase()
    .replace(/[ąćęłńóśźż]/g, (ch) => SLUG_MAP[ch] ?? ch)
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length >= 3);

// At most one inserted, removed or replaced letter (handbook typos: "Koncentacja", "Zastraszenie").
const oneEditApart = (a: string, b: string) => {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i += 1;
  return (
    a.slice(i + 1) === b.slice(i + 1) ||
    a.slice(i) === b.slice(i + 1) ||
    a.slice(i + 1) === b.slice(i)
  );
};

// Same word up to an inflected ending ("koncentracje" ~ "koncentracja", "sztuke" ~ "sztuka") or a
// one-letter typo, but not merely the same start ("przeszycie" ≁ "przeszukiwanie").
export const sameWord = (a: string, b: string) => {
  const shorter = Math.min(a.length, b.length);
  let common = 0;
  while (common < shorter && a[common] === b[common]) common += 1;
  return (
    common >= Math.max(Math.min(5, shorter), shorter - 3) ||
    (shorter >= 6 && oneEditApart(a, b))
  );
};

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
        if (!new RegExp(`(^|[^0-9])${amount}([^0-9%]|$)`).test(clause))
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
  if (kind === "skillChance") {
    if (!positiveInt(grant.amount) || grant.amount > MAX_CHANCE_BONUS)
      return [`skillChance ${skillId}: amount must be 1..${MAX_CHANCE_BONUS}`];
    if (!chanceStated(entry, skillId, grant.amount, skills))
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
    when.has !== undefined &&
    (typeof when.has !== "string" || !byId.has(when.has))
  )
    issues.push(`when.has: unknown entry ${String(when.has)}`);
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
      isTalentProgressionKind(grant.kind))
  )
    return [`${grant.kind}: not allowed inside another grant`];
  return [
    ...conditionIssues(grant, entry, byId, choices),
    ...(unlockGrantIssues(grant, entry, byId, allowTierReference) ??
      (isObject(grant) && isStatKind(grant.kind)
        ? statGrantIssues(grant, statSource ?? entry)
        : skillGrantIssues(grant, entry, skills, mentions))),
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

// Only the two entries that explicitly grant character blessings read this table column.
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
    const statSource = dragonBlessingStatSource(
      entry,
      grant.id,
      option.id,
      byId,
    );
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
  const skills = skillIndex(byId.values());
  const issues: string[] = [];
  const grantsById = data.grants as Record<string, unknown>;
  const notGrants = data.notGrants as Record<string, unknown>;
  const choices = choiceOptionsByKey(grantsById);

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
    for (const grant of grants) {
      for (const msg of conditionIssues(grant, entry, byId, choices))
        issues.push(`${at}: ${msg}`);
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
        for (const msg of statGrantIssues(grant, entry))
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
      // Unlocks, ability modifications and abilities of a class/path option/talent.
      const unlockIssues = unlockGrantIssues(grant, entry, byId);
      if (unlockIssues) {
        for (const msg of unlockIssues) issues.push(`${at}: ${msg}`);
        continue;
      }
      for (const msg of skillGrantIssues(grant, entry, skills, mentions))
        issues.push(`${at}: ${msg}`);
      if (isObject(grant)) {
        const key = `${String(grant.kind)} ${String(grant.skillId)}`;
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
  classResource: /Triumf|Gniew|Furi|Ekscytacj/i,
};

/** Names of the derived stats (`derivedStat`) as the handbook writes them. */
const DERIVED_STAT_WORDS: Record<string, RegExp> = {
  magicResistance: /Odporno\p{L}* na Magi/iu,
  insanityThreshold: /Prog\p{L}* Obłęd|Próg\p{L}* Obłęd/iu,
  courage: /Odwag/i,
  carryCapacity: /Obciążeni/i,
  longJump: /Skok\p{L}* w dal|skoków/iu,
  highJump: /Skok\p{L}* wzwyż|skoków/iu,
  experienceRate: /Współczynnik\p{L}* Doświadczeni/iu,
};

/** Formula text without spaces, "poziomu" read as "poziom": what a formula amount is matched by. */
const formulaKey = (text: string): string =>
  text.replace(/\s+/g, "").replace(/poziomu/g, "poziom");

const DECREASE = /zmniejsz|spada|traci/i;
const ONE_WORD = /dodatkow|jednorazowo|jeden|jedn[ąa]/i;

/** Whether `text` states `amount` as a standalone number with the right sign. */
export const amountIn = (text: string, amount: number): boolean => {
  const abs = Math.abs(amount);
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
  [entry.name, ...grantText(entry)].flatMap((raw) =>
    stripLinks(raw).split(/[.;\n]|\s[-–]\s|\|/),
  );
const atomsOf = (clause: string): string[] =>
  clause.split(/,|\s+lub\s+|\s+i\s+|\s+oraz\s+|\s+a\s+/);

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
  const formula = typeof grant.amount === "string" ? grant.amount : undefined;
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
    case "abilityPoints":
      names = /\bPU\b/;
      break;
    case "points":
      names = /\bPU\b|Punkt\w* Umiejętności/;
      allowOneWord = true;
      break;
    case "armor":
      names = /Pancerz/i;
      break;
    case "derivedStat":
      names = DERIVED_STAT_WORDS[String(grant.stat)] ?? /$^/;
      allowOneWord = true;
      break;
    case "movement": {
      const m = `\\+?${grant.movement}\\s*/\\s*\\+?${grant.charge}\\s*/\\s*\\+?${grant.run}(?![0-9])`;
      return clausesOf(entry).some(
        (clause) => /ruch/i.test(clause) && new RegExp(m).test(clause),
      );
    }
    default:
      return false;
  }
  if (formula !== undefined) {
    const key = formulaKey(formula);
    return clausesOf(entry).some(
      (clause) =>
        (names.test(clause) ||
          (grant.kind === "characteristic" && ALL_STATS.test(clause))) &&
        formulaKey(clause).includes(key),
    );
  }
  // "+10% do Współczynnika Doświadczenia": the rate is in percent points.
  const plain = (text: string) =>
    grant.stat === "experienceRate" ? text.replace(/%/g, "") : text;
  const states = (raw: string) => {
    const text = plain(raw);
    return (
      names.test(text) &&
      (amountIn(text, amount) ||
        (allowOneWord && amount === 1 && ONE_WORD.test(text)))
    );
  };
  return clausesOf(entry).some((clause) => {
    if (atomsOf(clause).some(states)) return true;
    if (
      grant.kind === "characteristic" &&
      (ALL_STATS.test(clause) ||
        (amount < 0 && ALL_STATS_DECREASE.test(clause)))
    )
      return amountIn(clause, amount);
    if (grant.kind === "characteristic") {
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

const MAX_STAT_AMOUNT = 50;
/** A formula amount (`GrantAmount`); characteristic formulas may only read the level. */
const formulaAmount = (value: unknown, levelOnly = false): boolean =>
  typeof value === "string" &&
  GRANT_FORMULA.test(value) &&
  /\//.test(value) &&
  (!levelOnly || !/[A-Z]{2,3}/.test(value));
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
  const label = `${kind} ${JSON.stringify({ ...grant, kind: undefined })}`;
  const shape = (): string | undefined => {
    switch (kind) {
      case "characteristic":
        if (
          !(GRANT_CHARACTERISTICS as readonly string[]).includes(
            String(grant.stat),
          )
        )
          return "unknown characteristic";
        return nonZeroInt(grant.amount) || formulaAmount(grant.amount, true)
          ? undefined
          : "amount must be a non-zero integer or a level formula";
      case "characteristicChoice":
        if (typeof grant.id !== "string" || !SLUG.test(grant.id))
          return "id must be a slug";
        return positiveInt(grant.amount)
          ? undefined
          : "amount must be positive";
      case "resourceMax":
        if (
          !(GRANT_RESOURCES as readonly string[]).includes(
            String(grant.resource),
          )
        )
          return "unknown resource";
        return nonZeroInt(grant.amount) || formulaAmount(grant.amount)
          ? undefined
          : "amount must be a non-zero integer or a formula";
      case "derivedStat":
        if (
          !(GRANT_DERIVED_STATS as readonly string[]).includes(
            String(grant.stat),
          )
        )
          return "unknown derived stat";
        return nonZeroInt(grant.amount) || formulaAmount(grant.amount)
          ? undefined
          : "amount must be a non-zero integer or a formula";
      case "points":
        if (
          !(GRANT_POINT_POOLS as readonly string[]).includes(String(grant.pool))
        )
          return "unknown pool";
        return positiveInt(grant.amount)
          ? undefined
          : "amount must be positive";
      case "movement": {
        const parts = [grant.movement, grant.charge, grant.run];
        if (
          !parts.every(
            (part) => Number.isInteger(part) && (part as number) >= 0,
          )
        )
          return "movement, charge and run must be integers >= 0";
        return parts.some((part) => (part as number) > 0)
          ? undefined
          : "one of movement, charge, run must be positive";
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
