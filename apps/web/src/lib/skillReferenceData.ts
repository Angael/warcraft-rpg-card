/**
 * Why: adapt the eager handbook skill index to the sheet’s skill reference API.
 * Use in: skill tables, chance calculations, and creation/progression logic.
 * Keep out: UI state and persisted character mutations.
 */
import { ruleNumber, tableRows } from "@/lib/handbookRules";
import { CHARACTERISTICS, type Characteristic } from "@/types/enums";
import type { SkillKey } from "@/types/grants/unified";
import type { SkillsByKey } from "@/types/schemas/skills";
import { ABILITY_TEXT_INDEX, stripLinks } from "@wrpg/handbook";

export type SkillCategory = "battle" | "basic" | "advanced";

export interface SkillReference {
  id: SkillKey;
  name: string;
  characteristics: Characteristic[];
  category: SkillCategory;
  description: string;
  // Index = skill rank. Example: [0, 10, 20, 30] => rank 0..3 bonuses.
  bonusByRank: number[];
  // Index = skill rank - 1. Stores level-specific effect text for a given rank.
  effectByRank?: string[];
}

// Keep the sheet's familiar abbreviations alongside the handbook names.
const DISPLAY_ABBREVIATIONS: Partial<Record<SkillKey, string>> = {
  "skill:mistrzostwo_broni_bialej": "MBB",
  "skill:mistrzostwo_broni_strzeleckiej": "MBS",
  "skill:sztuka_magiczna": "SM",
};

const CHANCE_PREFIX = /^\+\s*\d+(?:[.,]\d+)?\s+szansy na sukces\b\s*[;,]?\s*/u;
const skills = ABILITY_TEXT_INDEX.skills;

export const SKILL_REFERENCES: SkillReference[] = Object.entries(skills).map(
  ([key, entry]) => {
    const id = key as SkillKey;
    const abbreviation = DISPLAY_ABBREVIATIONS[id];
    const characteristics = entry.characteristics.filter(
      (stat): stat is Characteristic =>
        (CHARACTERISTICS as readonly string[]).includes(stat),
    );
    const bonusByRank = [0];
    const effectByRank: string[] = [];
    let cumulativeBonus = 0;
    for (const { rank, bonus, text } of entry.ranks) {
      cumulativeBonus += bonus ?? 0;
      bonusByRank[rank] = cumulativeBonus;
      effectByRank[rank - 1] = stripLinks(
        text.replace(CHANCE_PREFIX, ""),
      ).trim();
    }
    return {
      id,
      name: abbreviation ? `${entry.name} (${abbreviation})` : entry.name,
      category: entry.category,
      characteristics,
      description: stripLinks(entry.text),
      bonusByRank,
      ...(effectByRank.some(Boolean) ? { effectByRank } : {}),
    };
  },
);

export const SKILL_REFERENCE_BY_NAME = new Map(
  SKILL_REFERENCES.map((skill) => [skill.name, skill]),
);
export const SKILL_REFERENCE_BY_KEY = new Map<string, SkillReference>(
  SKILL_REFERENCES.map((skill) => [skill.id, skill]),
);

export const getSkillReferenceByName = (name: string): SkillReference | null =>
  SKILL_REFERENCE_BY_NAME.get(name) ?? null;
export const getSkillReferenceByKey = (key: string): SkillReference | null =>
  SKILL_REFERENCE_BY_KEY.get(key) ?? null;
export const getSkillNameByKey = (key: string): string =>
  getSkillReferenceByKey(key)?.name ?? key;

export const createDefaultSkillsByKey = (): SkillsByKey =>
  Object.fromEntries(SKILL_REFERENCES.map((skill) => [skill.id, { rank: 0 }]));

export const getSkillRankByKey = (skills: SkillsByKey, key: string): number =>
  Math.max(0, Math.floor(skills[key]?.rank ?? 0));

export const getSkillRankByName = (
  skills: SkillsByKey,
  name: string,
): number => {
  const reference = getSkillReferenceByName(name);
  if (!reference) return 0;
  return getSkillRankByKey(skills, reference.id);
};

export const clampSkillRank = (
  reference: SkillReference,
  rank: number,
): number => {
  const maxRank = Math.max(0, reference.bonusByRank.length - 1);
  return Math.min(maxRank, Math.max(0, Math.floor(rank)));
};

const RANK_TABLES: Record<SkillCategory, string> = {
  battle: "table:wykupienie_umiejetnosci_bitewnej",
  basic: "table:wykupienie_umiejetnosci_podstawowej",
  advanced: "table:wykupienie_umiejetnosci_zaawansowanej",
};

const rankPurchases = (category: SkillCategory) =>
  tableRows(RANK_TABLES[category]).map(([, cost, level]) => ({
    cost: ruleNumber(cost),
    minLevel: level === "Brak" ? 0 : ruleNumber(level),
  }));

/** Price and required character level of each rank, from the handbook's purchase tables. */
export const SKILL_RANK_PURCHASES = {
  battle: rankPurchases("battle"),
  basic: rankPurchases("basic"),
  advanced: rankPurchases("advanced"),
} as const;

/** The highest rank PU can buy at the given character level. */
export const getMaxRankForLevel = (
  category: SkillCategory,
  level: number,
): number =>
  SKILL_RANK_PURCHASES[category].filter(({ minLevel }) => level >= minLevel)
    .length;

export const getSkillBonusForRank = (
  reference: SkillReference,
  rank: number,
): number => {
  const normalizedRank = clampSkillRank(reference, rank);
  return reference.bonusByRank[normalizedRank] ?? 0;
};

export const getSkillEffectForRank = (
  reference: SkillReference,
  rank: number,
): string => {
  const normalizedRank = clampSkillRank(reference, rank);
  if (normalizedRank <= 0) {
    return "";
  }

  const effects: string[] = [];
  for (
    let currentLevel = 1;
    currentLevel <= normalizedRank;
    currentLevel += 1
  ) {
    const levelEffect = getSkillEffectAtRank(reference, currentLevel);
    if (levelEffect) {
      effects.push(`Poziom ${currentLevel}: ${levelEffect}`);
    }
  }
  return effects.join("\n");
};

export const getSkillEffectAtRank = (
  reference: SkillReference,
  rank: number,
): string => {
  const normalizedRank = clampSkillRank(reference, rank);
  if (normalizedRank <= 0) {
    return "";
  }

  const rawEffect = reference.effectByRank?.[normalizedRank - 1] ?? "";
  if (!rawEffect) {
    return "";
  }

  const levelSectionMatch = rawEffect.match(
    new RegExp(
      `(?:^|\\n)Poziom\\s+${normalizedRank}:\\s*([\\s\\S]*?)(?=\\nPoziom\\s+\\d+:|$)`,
      "i",
    ),
  );
  if (levelSectionMatch?.[1]) {
    return levelSectionMatch[1].trim();
  }

  return rawEffect.replace(/^Poziom\s+\d+:\s*/i, "").trim();
};

/** Some ranks (MBB, MBS, SM) only state their purchase price and required level. */
const PURCHASE_TERMS = /^\d+ PUNKTY UMIEJĘTNOŚCI; WYMAGANY POZIOM POSTACI:/u;

/** What a single rank adds, "" when its text is only purchase terms. */
export const getSkillRuleTextAtRank = (
  reference: SkillReference,
  rank: number,
): string => {
  const effect = getSkillEffectAtRank(reference, rank);
  return PURCHASE_TERMS.test(effect) ? "" : effect;
};

/** Effects of the owned ranks, without ranks whose text is only purchase terms. */
export const getUnlockedSkillEffects = (
  reference: SkillReference,
  rank: number,
): string[] =>
  (reference.effectByRank ?? [])
    .slice(0, rank)
    .filter((effect) => effect && !PURCHASE_TERMS.test(effect));
