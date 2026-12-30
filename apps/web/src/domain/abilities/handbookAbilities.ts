import type { Ability } from "@/types/schemas/abilities";
/**
 * Why: the sheet's ability catalog, read from the handbook's eager text index
 * (`ABILITY_TEXT_INDEX` from `@wrpg/handbook`, verbatim text) by handbook
 * id: name, card text, passive/active, purchase requirements, PU price, book
 * and source line.
 * - Card text = the entry's prose (link markup stripped, like every card
 *   text) plus its labelled stat fields as "Label: value" lines, which the
 *   card splits into parameters (components/abilities/abilityText.ts).
 * - PU price of a book ability: the handbook rule (`abilityPuPrice`: printed
 *   price, else Krąg I 1 PU, Krąg II 2 PU).
 * Use in: ability cards and lists, the buy book, PU spending, analytics.
 * Keep out: engine rules (domain/engine), renames and transformed text (the
 * engine's DerivedAbility), React.
 */
import {
  ABILITY_TEXT_INDEX,
  type AbilityParentEntry,
  type AbilitySchoolTextEntry,
  type AbilitySummon,
  type AbilityTable,
  type AbilityTextEntry,
  type RequirementRule,
  abilityPuPrice,
  stripLinks,
} from "@wrpg/handbook";

const INDEX = ABILITY_TEXT_INDEX;

export type { HandbookSchoolId } from "@/domain/engine/derive";
import type {
  DerivedCharacter,
  HandbookSchoolId,
} from "@/domain/engine/derive";

export type SourceCategory =
  | "race"
  | "origin"
  | "path"
  | "school"
  | "talent"
  | "custom";

export interface AbilityQuestText {
  task: string;
  reward: string;
}

export interface HandbookAbility {
  id: string;
  kind: AbilityTextEntry["kind"];
  name: string;
  /** Prose plus "Label: value" stat lines (see the header). */
  description: string;
  isPassive: boolean;
  /** Tables the text refers to ("z tabeli poniżej"), links stripped. */
  tables?: readonly AbilityTable[];
  /** A quest ability's task and reward (links stripped); its `description` may be empty. */
  quest?: AbilityQuestText;
  /** The printed activation ("pasywna", "aktywna", "pasywna/aktywna"…). */
  activation?: string;
  /** PU price when bought from a book (handbook rule, see abilityPuPrice); 0 for others or unprinted. */
  puCost: number;
  puDiscount?: AbilityTextEntry["puDiscount"];
  /** Purchase requirements, verbatim: for the buy book's "Przy wykupie" box. */
  requirements: readonly string[];
  requirementRules?: readonly (RequirementRule[] | null)[];
  circle?: number;
  minLevel?: number;
  /** The book it is in, if any. */
  schoolId?: HandbookSchoolId;
  /** Phrases of the text that call creatures. */
  summons?: readonly AbilitySummon[];
  source: { category: SourceCategory; label: string };
}

export interface HandbookSchool {
  id: HandbookSchoolId;
  name: string;
  /** Handbook class id (`class:mag`) of a class book. */
  classId?: string;
  circleNotes: AbilitySchoolTextEntry["circleNotes"];
}

const isSchoolId = (id: string | undefined): id is HandbookSchoolId =>
  Boolean(id?.startsWith("abilitySchool:"));

const sourceOf = (
  entry: AbilityTextEntry,
): { category: SourceCategory; label: string } => {
  const parentId = entry.parentId;
  if (isSchoolId(parentId))
    return {
      category: "school",
      label: INDEX.schools[parentId]?.name ?? parentId,
    };
  const parent: AbilityParentEntry | undefined = parentId
    ? INDEX.parents[parentId]
    : undefined;
  if (!parent) return { category: "custom", label: "" };
  switch (parent.kind) {
    case "race":
      return { category: "race", label: parent.name };
    case "origin":
      return { category: "origin", label: parent.name };
    case "pathLevel":
      return { category: "path", label: parent.name };
    case "talentTier":
      return { category: "talent", label: `Talenty: ${parent.name}` };
    default:
      return { category: "custom", label: parent.name };
  }
};

/** Prose (links stripped) and the stat fields as lines. */
export const handbookCardText = (
  entry: Pick<AbilityTextEntry, "text" | "fields">,
): string => {
  const prose = stripLinks(entry.text).trim();
  const stats = Object.entries(entry.fields ?? {}).map(
    ([label, value]) =>
      `${label.charAt(0).toUpperCase()}${label.slice(1)}: ${stripLinks(value)}`,
  );
  return [prose, stats.join("\n")].filter(Boolean).join("\n\n");
};

// An entry without a printed activation is passive unless it has stats
// (race and origin traits have neither). So is a quest: the handbook prints
// "(pasywna/zadanie)", the reward just works once the task is done.
const isPassiveEntry = (entry: AbilityTextEntry) =>
  entry.activation && entry.activation !== "zadanie"
    ? entry.activation.trim().toLowerCase() === "pasywna"
    : !entry.fields;

const CACHE = new Map<string, HandbookAbility | null>();

/** The sheet view of a handbook ability, talent or path option; undefined for an unknown id. */
export const handbookAbility = (
  id: string | undefined,
): HandbookAbility | undefined => {
  if (!id) return undefined;
  const cached = CACHE.get(id);
  if (cached !== undefined) return cached ?? undefined;
  const entry = INDEX.abilities[id];
  if (!entry) {
    CACHE.set(id, null);
    return undefined;
  }
  const schoolId = isSchoolId(entry.parentId) ? entry.parentId : undefined;
  const ability: HandbookAbility = {
    id,
    kind: entry.kind,
    name: entry.name,
    description: handbookCardText(entry),
    isPassive: isPassiveEntry(entry),
    ...(entry.tables
      ? {
          tables: entry.tables.map(({ name, columns, rows }) => ({
            name,
            columns: columns.map(stripLinks),
            rows: rows.map((row) => row.map(stripLinks)),
          })),
        }
      : {}),
    ...(entry.quest
      ? {
          quest: {
            task: stripLinks(entry.quest.task),
            reward: stripLinks(entry.quest.reward),
          },
        }
      : {}),
    ...(entry.activation ? { activation: entry.activation } : {}),
    ...(entry.puDiscount ? { puDiscount: entry.puDiscount } : {}),
    puCost: schoolId ? (abilityPuPrice(entry) ?? 0) : 0,
    requirements: (entry.requirements ?? []).map(stripLinks),
    ...(entry.requirementRules
      ? { requirementRules: entry.requirementRules }
      : {}),
    ...(entry.circle !== undefined ? { circle: entry.circle } : {}),
    ...(entry.minLevel !== undefined ? { minLevel: entry.minLevel } : {}),
    ...(schoolId ? { schoolId } : {}),
    ...(entry.summons ? { summons: entry.summons } : {}),
    source: sourceOf(entry),
  };
  CACHE.set(id, ability);
  return ability;
};

export const isHandbookAbilityId = (id: string | undefined): boolean =>
  Boolean(id && INDEX.abilities[id]);

/** Every ability, talent and path option id in the index. */
export const handbookAbilityIds = (): string[] => Object.keys(INDEX.abilities);

export const handbookSchool = (
  id: string | undefined,
): HandbookSchool | undefined => {
  if (!isSchoolId(id)) return undefined;
  const entry = INDEX.schools[id];
  return entry
    ? {
        id,
        name: entry.name,
        ...(entry.classId ? { classId: entry.classId } : {}),
        circleNotes: entry.circleNotes,
      }
    : undefined;
};

let BY_SCHOOL: Map<HandbookSchoolId, HandbookAbility[]> | undefined;

/** A book's abilities, by circle then handbook order (the index keeps it). */
export const schoolAbilities = (
  schoolId: HandbookSchoolId,
): readonly HandbookAbility[] => {
  if (!BY_SCHOOL) {
    BY_SCHOOL = new Map();
    for (const [id, entry] of Object.entries(INDEX.abilities)) {
      if (!isSchoolId(entry.parentId)) continue;
      const list = BY_SCHOOL.get(entry.parentId) ?? [];
      list.push(handbookAbility(id) as HandbookAbility);
      BY_SCHOOL.set(entry.parentId, list);
    }
    for (const list of BY_SCHOOL.values())
      list.sort((a, b) => (a.circle ?? 0) - (b.circle ?? 0));
  }
  return BY_SCHOOL.get(schoolId) ?? [];
};

export const allSchoolIds = Object.keys(
  INDEX.schools,
) as readonly HandbookSchoolId[];

/** Class books (handbook class id → its book ids), in index order. */
export const classSchoolIds = (handbookClassId: string): HandbookSchoolId[] =>
  allSchoolIds.filter((id) => INDEX.schools[id].classId === handbookClassId);

/** An owned ability as the sheet shows it (catalog text, or a custom ability's own). */
export interface ResolvedAbility {
  abilityId: string | undefined;
  name: string;
  description: string;
  isPassive: boolean;
  tables?: readonly AbilityTable[];
  quest?: AbilityQuestText;
  summons?: readonly AbilitySummon[];
  puCost: number;
  helperNote: string;
  favorite?: boolean;
  source: string;
  sourceCategory: SourceCategory;
}

/**
 * A saved ability with its handbook text: a catalog ability (`abilityId`)
 * shows the rule text, a custom one its own. Granted abilities cost nothing.
 */
export const resolveAbility = (
  ability: Ability,
  derived?: DerivedCharacter,
): ResolvedAbility => {
  const entry = handbookAbility(ability.abilityId);
  const granted = (ability.grantedBySourceIds ?? []).some((id) => id.trim());
  return {
    abilityId: ability.abilityId,
    name: entry?.name ?? ability.name ?? "",
    description: entry?.description ?? ability.description ?? "",
    isPassive: entry?.isPassive ?? ability.isPassive ?? false,
    ...(entry?.tables ? { tables: entry.tables } : {}),
    ...(entry?.quest ? { quest: entry.quest } : {}),
    ...(entry?.summons ? { summons: entry.summons } : {}),
    puCost: granted
      ? 0
      : Math.max(
          0,
          entry ? purchasePrice(entry, derived) : (ability.puCost ?? 0),
        ),
    helperNote: ability.helperNote ?? "",
    ...(ability.favorite ? { favorite: true } : {}),
    source: entry?.source.label ?? "",
    sourceCategory: entry?.source.category ?? "custom",
  };
};

/** Current choices determine the price, including when a prerequisite is removed. */
export function purchasePrice(
  ability: HandbookAbility,
  derived?: DerivedCharacter,
) {
  const discount = ability.puDiscount;
  return discount && derived?.abilities[discount.boughtId]?.bought
    ? Math.max(0, ability.puCost - discount.amount)
    : ability.puCost;
}
