/**
 * Types for the domain-grouped handbook files and a pure adapter for consumers of
 * the flat entry and overlay maps. File loading belongs to the caller.
 */
import type { Grant } from "./grants.ts";
import type {
  AbilityEntry,
  AbilityMechanics,
  AbilitySchoolEntry,
  ClassEntry,
  ClassPathEntry,
  CreatureEntry,
  HandbookChunk,
  HandbookEntry,
  IngredientEntry,
  ItemEntry,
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
  /** Effective mechanics, including any chapter entry's curated adjustments. */
  mechanics?: AbilityMechanics;
};

type NestedEntry<E extends HandbookEntry> = Omit<ContentEntry<E>, "parentId">;

export interface RaceFile {
  race: ContentEntry<RaceEntry & { kind: "race" }>;
  abilities: NestedEntry<AbilityEntry>[];
  origins: {
    origin: NestedEntry<RaceEntry & { kind: "origin" }>;
    abilities: NestedEntry<AbilityEntry>[];
  }[];
}

export interface ClassFile {
  class: ContentEntry<ClassEntry>;
  talentTiers: {
    tier: NestedEntry<TalentTierEntry>;
    talents: NestedEntry<TalentEntry>[];
  }[];
}

export interface PathFile {
  /** The classId also identifies the enclosing class directory. */
  path: NestedEntry<ClassPathEntry>;
  levels: {
    level: NestedEntry<PathLevelEntry>;
    options: NestedEntry<PathOptionEntry>[];
  }[];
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
export type RulesFile = EntryListFile<
  RuleEntry & { kind: "rule" | "supplement" }
>;
export type ItemsFile = EntryListFile<ItemEntry>;
export type TablesFile = EntryListFile<TableEntry>;
export type CreaturesFile = EntryListFile<CreatureEntry>;
export type LeftoversFile = EntryListFile<HandbookEntry>;

export interface CraftingFile {
  recipes: ContentEntry<RecipeEntry>[];
  ingredients: ContentEntry<IngredientEntry>[];
}

export interface MetaFile {
  /** Source chunk IDs and ranges, with entry IDs in original within-chunk order. */
  chunks: Record<
    string,
    Pick<HandbookChunk, "pageStart" | "pageEnd" | "leftovers"> & {
      entryIds: string[];
    }
  >;
  /** Original chapter mechanics where they differed from the effective overlay. */
  chapterMechanics: Record<string, AbilityMechanics | null>;
}

export type ContentFile =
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

export function flattenContent(files: readonly ContentFile[]): {
  entries: HandbookEntry[];
  grants: Record<string, Grant[]>;
  mechanics: Record<string, AbilityMechanics>;
} {
  const entries: HandbookEntry[] = [];
  const grants: Record<string, Grant[]> = {};
  const mechanics: Record<string, AbilityMechanics> = {};
  const meta = files.find((file) => "chunks" in file);

  function add(source: ContentEntry, parentId?: string) {
    const { grants: entryGrants, mechanics: entryMechanics, ...entry } = source;
    if (entryGrants !== undefined) grants[entry.id] = entryGrants;
    if (entryMechanics !== undefined) mechanics[entry.id] = entryMechanics;

    const chapterMechanics = meta?.chapterMechanics[entry.id];
    const originalMechanics =
      chapterMechanics === undefined ? entryMechanics : chapterMechanics;
    if (parentId !== undefined) entry.parentId = parentId;
    if (originalMechanics)
      Object.assign(entry, { mechanics: originalMechanics });
    entries.push(entry);
  }

  for (const file of files) {
    if ("race" in file) {
      add(file.race);
      for (const ability of file.abilities) add(ability, file.race.id);
      for (const { origin, abilities } of file.origins) {
        add(origin, file.race.id);
        for (const ability of abilities) add(ability, origin.id);
      }
    } else if ("class" in file) {
      add(file.class);
      for (const { tier, talents } of file.talentTiers) {
        add(tier, file.class.id);
        for (const talent of talents) add(talent, tier.id);
      }
    } else if ("path" in file) {
      add(file.path, file.path.classId);
      for (const { level, options } of file.levels) {
        add(level, file.path.id);
        for (const option of options) add(option, level.id);
      }
    } else if ("school" in file) {
      add(file.school);
      for (const ability of file.abilities) add(ability, file.school.id);
    } else if ("entries" in file) {
      for (const entry of file.entries) add(entry);
    } else if ("recipes" in file) {
      for (const entry of file.recipes) add(entry);
      for (const entry of file.ingredients) add(entry);
    }
  }

  if (meta) {
    const ids = Object.values(meta.chunks).flatMap(({ entryIds }) => entryIds);
    const order = new Map(ids.map((id, index) => [id, index]));
    entries.sort(
      (a, b) =>
        (order.get(a.id) ?? ids.length) - (order.get(b.id) ?? ids.length),
    );
  }
  return { entries, grants, mechanics };
}
