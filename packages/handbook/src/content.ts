/**
 * Types for the domain-grouped handbook files and a pure adapter for consumers of
 * the flat entry and overlay maps. File loading belongs to the caller.
 */
import type { CombatData } from "./combat.ts";
import type { Grant, HandbookGrants } from "./grants.ts";
import { effectiveMechanics } from "./mechanics.ts";
import type {
  AbilityEntry,
  AbilityMechanics,
  AbilitySchoolEntry,
  ClassEntry,
  ClassPathEntry,
  CreatureEntry,
  HandbookEntry,
  IngredientEntry,
  ItemEntry,
  Page,
  PathLevelEntry,
  PathOptionEntry,
  RaceEntry,
  RecipeEntry,
  RuleEntry,
  SkillEntry,
  TableEntry,
  TalentEntry,
  TalentTierEntry,
} from "./types.ts";

export type ContentEntry<E extends HandbookEntry = HandbookEntry> = E & {
  grants?: Grant[];
  combat?: CombatData;
};

export function isCombatEntry(
  entry: HandbookEntry,
): entry is AbilityEntry | TalentEntry | PathOptionEntry {
  return (
    entry.kind === "ability" ||
    entry.kind === "talent" ||
    entry.kind === "pathOption"
  );
}

type NestedEntry<E extends HandbookEntry> = Omit<ContentEntry<E>, "parentId">;

export interface RaceFile {
  race: ContentEntry<RaceEntry & { kind: "race" }>;
  abilities: NestedEntry<AbilityEntry>[];
  origins: {
    origin: NestedEntry<RaceEntry & { kind: "origin" }>;
    abilities: NestedEntry<AbilityEntry>[];
  }[];
}

export interface ContentTalentTier {
  tier: NestedEntry<TalentTierEntry>;
  talents: NestedEntry<TalentEntry>[];
}

export interface ClassFile {
  class: ContentEntry<ClassEntry>;
  talentTiers: ContentTalentTier[];
}

export interface PathFile {
  /** The classId also identifies the enclosing class directory. */
  path: NestedEntry<ClassPathEntry>;
  levels: {
    level: NestedEntry<PathLevelEntry>;
    options: NestedEntry<PathOptionEntry>[];
  }[];
  talentTiers: ContentTalentTier[];
}

export interface SchoolFile {
  school: ContentEntry<AbilitySchoolEntry>;
  abilities: NestedEntry<AbilityEntry>[];
}

export interface EntryListFile<E extends HandbookEntry> {
  entries: ContentEntry<E>[];
}

export type SkillsFile = EntryListFile<SkillEntry>;
export type KeywordsFile = EntryListFile<RuleEntry & { kind: "keyword" }>;
export interface RulesFile {
  entries: (
    | ContentEntry<RuleEntry & { kind: "rule" }>
    | {
        supplement: ContentEntry<RuleEntry & { kind: "supplement" }>;
        abilities: NestedEntry<AbilityEntry>[];
      }
  )[];
}
export type ItemsFile = EntryListFile<ItemEntry>;
export type TablesFile = EntryListFile<TableEntry>;
export interface CreaturesFile {
  creatures: {
    creature: ContentEntry<CreatureEntry>;
    abilities: NestedEntry<AbilityEntry>[];
  }[];
}
export interface LeftoversFile extends EntryListFile<HandbookEntry> {
  reasons: Record<string, string>;
}

export interface CraftingFile {
  recipes: {
    recipe: ContentEntry<RecipeEntry>;
    abilities: NestedEntry<AbilityEntry>[];
  }[];
  ingredients: ContentEntry<IngredientEntry>[];
}

export interface SourceRange {
  pageStart: Page;
  pageEnd: Page;
  /** PDF text excluded from the entries and tracked for coverage review. */
  leftovers?: { page: Page; text: string; reason: string }[];
  /** Established reading order for the wiki and the generated text index. */
  entryOrder?: string[];
}

export interface MetaFile {
  chunks: Record<string, SourceRange>;
  /** Established serialization order for the generated grants index. */
  grantOrder?: string[];
  notGrants?: HandbookGrants["notGrants"];
  unlockNotGrants?: HandbookGrants["unlockNotGrants"];
}

export type ContentData =
  | RaceFile
  | ClassFile
  | PathFile
  | SchoolFile
  | SkillsFile
  | KeywordsFile
  | RulesFile
  | ItemsFile
  | TablesFile
  | CreaturesFile
  | LeftoversFile
  | CraftingFile
  | MetaFile;

export interface ContentFile {
  /** Path relative to the content directory, used as the page-order tiebreaker. */
  path: string;
  data: ContentData;
}

export function entriesInFile(
  file: ContentData,
  visit?: (entry: ContentEntry) => void,
): ContentEntry[] {
  const entries: ContentEntry[] = [];

  function add(entry: ContentEntry, parentId?: string) {
    visit?.(entry);
    entries.push(parentId === undefined ? entry : { ...entry, parentId });
  }

  function addAbilities(
    parent: ContentEntry,
    abilities: NestedEntry<AbilityEntry>[],
  ) {
    for (const ability of abilities) add(ability, parent.id);
  }

  function addTiers(parentId: string, tiers: ContentTalentTier[]) {
    for (const { tier, talents } of tiers) {
      add(tier, parentId);
      for (const talent of talents) add(talent, tier.id);
    }
  }

  if ("race" in file) {
    add(file.race);
    addAbilities(file.race, file.abilities);
    for (const { origin, abilities } of file.origins) {
      add(origin, file.race.id);
      addAbilities(origin, abilities);
    }
  } else if ("class" in file) {
    add(file.class);
    addTiers(file.class.id, file.talentTiers);
  } else if ("path" in file) {
    add(file.path, file.path.classId);
    for (const { level, options } of file.levels) {
      add(level, file.path.id);
      for (const option of options) add(option, level.id);
    }
    addTiers(file.path.id, file.talentTiers);
  } else if ("school" in file) {
    add(file.school);
    addAbilities(file.school, file.abilities);
  } else if ("entries" in file) {
    for (const entry of file.entries) {
      if ("supplement" in entry) {
        add(entry.supplement);
        addAbilities(entry.supplement, entry.abilities);
      } else {
        add(entry);
      }
    }
  } else if ("creatures" in file) {
    for (const { creature, abilities } of file.creatures) {
      add(creature);
      addAbilities(creature, abilities);
    }
  } else if ("recipes" in file) {
    for (const { recipe, abilities } of file.recipes) {
      add(recipe);
      addAbilities(recipe, abilities);
    }
    for (const ingredient of file.ingredients) add(ingredient);
  }
  return entries;
}

export function flattenContent(files: readonly ContentFile[]): {
  entries: HandbookEntry[];
  grants: Record<string, Grant[]>;
  combat: Record<string, CombatData>;
  mechanics: Record<string, AbilityMechanics>;
  meta: MetaFile | undefined;
} {
  const grants: Record<string, Grant[]> = {};
  const combat: Record<string, CombatData> = {};
  const mechanics: Record<string, AbilityMechanics> = {};
  const meta = files.map(({ data }) => data).find((data) => "chunks" in data);
  const groups = files.map(({ path, data }) => {
    const entries = entriesInFile(data);
    return {
      path,
      entries,
      firstPage: entries.reduce<Page>(
        (lowest, entry) => Math.min(lowest, entry.page),
        Number.POSITIVE_INFINITY,
      ),
    };
  });
  groups.sort((a, b) => {
    if (a.firstPage !== b.firstPage) return a.firstPage - b.firstPage;
    if (a.path === b.path) return 0;
    return a.path < b.path ? -1 : 1;
  });

  const entries = groups.flatMap((group) =>
    group.entries.map(
      ({ grants: entryGrants, combat: entryCombat, ...entry }) => {
        if (entryGrants !== undefined) grants[entry.id] = entryGrants;
        if (isCombatEntry(entry)) {
          if (entryCombat !== undefined) combat[entry.id] = entryCombat;
          const effective = effectiveMechanics(entry);
          if (effective) mechanics[entry.id] = effective;
        } else if (entryCombat !== undefined) {
          throw new Error(
            `${entry.id}: ${entry.kind} cannot carry combat data`,
          );
        }
        return entry;
      },
    ),
  );
  return { entries, grants, combat, mechanics, meta };
}

/**
 * Preserve the published reading order within each source range. New entries
 * fall into their page's position, keeping domain order for ties.
 */
export function sourceEntries(
  entries: readonly HandbookEntry[],
  meta: MetaFile | undefined,
): HandbookEntry[] {
  const ranges = Object.values(meta?.chunks ?? {}).sort(
    (a, b) => a.pageStart - b.pageStart,
  );
  const byId = new Map(entries.map((entry) => [entry.id, entry]));
  const placed = new Set(ranges.flatMap((range) => range.entryOrder ?? []));
  const pending = entries
    .filter((entry) => !placed.has(entry.id))
    .sort((a, b) => a.page - b.page);
  let next = 0;
  const ordered: HandbookEntry[] = [];
  for (const range of ranges) {
    for (const id of range.entryOrder ?? []) {
      const entry = byId.get(id);
      if (!entry) continue;
      while (pending[next] && pending[next].page < entry.page)
        ordered.push(pending[next++]);
      ordered.push(entry);
    }
    while (pending[next] && pending[next].page <= range.pageEnd)
      ordered.push(pending[next++]);
  }
  return ordered.concat(pending.slice(next));
}
