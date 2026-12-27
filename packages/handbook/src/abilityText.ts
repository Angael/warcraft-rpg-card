/**
 * Why: the shape of ABILITY_TEXT_INDEX (src/catalog.ts), the sheet's index of every ability, talent and
 * path option text (verbatim) plus skills, alchemy, ability book names and the level-up structure (class paths,
 * path levels, talent tiers), so the character sheet and the buy book
 * read compact projections instead of walking the entries. Computed at import from content.
 * Use in: apps/web sheet ability, skill and alchemy code (`ABILITY_TEXT_INDEX` from `@wrpg/handbook`).
 */
import type { RequirementRule } from "./requirements.ts";
import type {
  AbilityEntry,
  AbilitySummon,
  AlchemyIngredientData,
  AlchemyRecipeData,
  LabeledFields,
  SkillEntry,
  TableEntry,
} from "./types.ts";

export interface AbilityTextEntry {
  kind: "ability" | "talent" | "pathOption";
  name: string;
  /** Verbatim text, may hold `[[text|kind:id]]` link markup (see links.ts). */
  text: string;
  activation?: string;
  fields?: LabeledFields;
  requirementRules?: (RequirementRule[] | null)[];
  requirements?: string[];
  puCost?: number;
  puDiscount?: AbilityEntry["puDiscount"];
  circle?: number;
  parentId?: string;
  quest?: { task: string; reward: string };
  minLevel?: number;
  /** Phrases of the text that call creatures. */
  summons?: AbilitySummon[];
  /** Tables printed inside the ability ("z tabeli poniżej"), cells verbatim. */
  tables?: AbilityTable[];
}

export type AbilityTable = Pick<TableEntry, "name" | "columns" | "rows">;

export interface AbilitySchoolTextEntry {
  name: string;
  classId?: string;
  circleNotes?: Partial<Record<"1" | "2" | "3", string>>;
}

/** The entry an ability sits under (its card's source line). */
export interface AbilityParentEntry {
  kind: string;
  /** Its name; a path level's is its class path's ("Rycerz"). */
  name: string;
}

/** A class path (`classPath:<class>:<slug>`) and its levels in level order. */
export interface ClassPathIndexEntry {
  name: string;
  /** Handbook class id (`class:<slug>`). */
  classId: string;
  /** `pathLevel:` ids, by level. */
  levels: string[];
}

/** One "Poziom N" block of a class path. */
export interface PathLevelIndexEntry {
  classPathId: string;
  level: number;
  /** "Wybierz N z poniższych"; omitted when every option is granted. */
  choose?: number;
  /** `pathOption:` ids, in handbook order (texts in `abilities`). */
  options: string[];
}

/**
 * One talent tier: a class's own ("TALENTY WOJOWNIKA, POZIOM 5") or a path's extra tree
 * (Tarczownik, Grzybomanta; the player picks one talent per level from all tiers they have).
 */
export interface TalentTierIndexEntry {
  classId: string;
  /** The class, or the class path whose tree it is. */
  parentId: string;
  level: number;
  /** `talent:` ids, in handbook order (texts in `abilities`). */
  talents: string[];
}

/** A character identity entry, keyed in the index by its handbook id. */
export interface CharacterIdentityEntry {
  kind: "race" | "origin" | "class" | "classPath";
  name: string;
  parentId?: string;
}

export type SkillTextEntry = Pick<
  SkillEntry,
  "name" | "category" | "characteristics" | "text"
> & { ranks: NonNullable<SkillEntry["ranks"]> };

export interface AlchemyRecipeTextEntry extends AlchemyRecipeData {
  name: string;
  puCost: number;
  text: string;
  weight: number;
}

export interface AlchemyIngredientTextEntry extends AlchemyIngredientData {
  name: string;
  text: string;
}

export interface AlchemyQuestTextEntry {
  name: string;
  task: string;
  reward: string;
  perkId: NonNullable<AbilityEntry["alchemyPerkId"]>;
  minLevel?: number;
}

export interface AbilityTextIndex {
  abilities: Record<string, AbilityTextEntry>;
  schools: Record<string, AbilitySchoolTextEntry>;
  skills: Record<`skill:${string}`, SkillTextEntry>;
  /** Every `parentId` the abilities use, other than books. */
  parents: Record<string, AbilityParentEntry>;
  identities: Record<string, CharacterIdentityEntry>;
  /** Level-up structure (#35 PR B): paths, their levels and talent tiers. */
  classPaths: Record<string, ClassPathIndexEntry>;
  pathLevels: Record<string, PathLevelIndexEntry>;
  talentTiers: Record<string, TalentTierIndexEntry>;
  alchemy: {
    recipes: Record<`recipe:${string}`, AlchemyRecipeTextEntry>;
    ingredients: Record<`ingredient:${string}`, AlchemyIngredientTextEntry>;
    quests: Record<`ability:${string}`, AlchemyQuestTextEntry>;
  };
}
