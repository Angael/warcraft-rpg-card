/**
 * Generate the domain files from the chapter entries and overlays during the
 * handbook layout migration. Run with node packages/handbook/scripts/build-content.ts.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { isDeepStrictEqual } from "node:util";
import type {
  ContentData,
  ContentEntry,
  LeftoversFile,
  MetaFile,
  RulesFile,
} from "../src/content.ts";
import type { EngineAbilityIndex, HandbookGrants } from "../src/grants.ts";
import type { EntryKind, HandbookChunk, HandbookEntry } from "../src/types.ts";

const handbookDir = join(import.meta.dirname, "..");
const readJson = <T>(file: string): T =>
  JSON.parse(readFileSync(join(handbookDir, file), "utf8"));

const chunks = readdirSync(join(handbookDir, "data"))
  .filter((file) => file.endsWith(".json"))
  .sort()
  .map((file) => readJson<HandbookChunk>(join("data", file)));
const entries = chunks.flatMap((chunk) => chunk.entries);
const { grants } = readJson<HandbookGrants>("grants.json");
const { mechanics } = readJson<EngineAbilityIndex>("abilities.json");

const byId = new Map(entries.map((entry) => [entry.id, entry]));
// The PDF names these two path talent trees (pp. 405, 414). The
// Death Knight text explicitly names its path (p. 401), and the Demon
// Hunter path and tree both point to the Book of Chaos Magic (pp. 151, 414).
const advancedTalentOwners: Partial<Record<string, string>> = {
  "class:rycerz_smierci": "classPath:paladyn:rycerz_smierci",
  "class:lowca_demonow": "classPath:czarnoksieznik:lowca_demonow",
};

const children = new Map<string, HandbookEntry[]>();
for (const entry of entries) {
  const parentId =
    entry.parentId ??
    (entry.kind === "talentTier"
      ? advancedTalentOwners[entry.classId]
      : undefined);
  if (parentId === undefined) continue;
  const siblings = children.get(parentId);
  if (siblings) siblings.push(entry);
  else children.set(parentId, [entry]);
}

const chapterMechanics: MetaFile["chapterMechanics"] = {};
const placed = new Set<string>();
const files = new Map<string, ContentData>();

function inline<E extends HandbookEntry>(
  source: E,
  nested = false,
): ContentEntry<E> {
  if (placed.has(source.id)) throw new Error(`Duplicate entry: ${source.id}`);
  placed.add(source.id);

  const entry: ContentEntry<E> = { ...source };
  if (nested) entry.parentId = undefined;
  const effective = mechanics[entry.id];
  if (!isDeepStrictEqual(entry.mechanics, effective))
    chapterMechanics[entry.id] = entry.mechanics ?? null;

  // Removing the original key lets effective mechanics come after grants.
  Reflect.deleteProperty(entry, "mechanics");
  if (grants[entry.id] !== undefined) entry.grants = grants[entry.id];
  if (effective !== undefined) entry.mechanics = effective;
  return entry;
}

function ofKind<K extends EntryKind>(list: HandbookEntry[], kind: K) {
  return list.filter(
    (entry): entry is HandbookEntry & { kind: K } => entry.kind === kind,
  );
}

function childrenOf<K extends EntryKind>(parent: HandbookEntry, kind: K) {
  return ofKind(children.get(parent.id) ?? [], kind);
}

function nestedAbilities(parent: HandbookEntry) {
  return childrenOf(parent, "ability").map((ability) => inline(ability, true));
}

function nestedTiers(parent: HandbookEntry) {
  return childrenOf(parent, "talentTier").map((tier) => ({
    tier: inline(tier, true),
    talents: childrenOf(tier, "talent").map((talent) => inline(talent, true)),
  }));
}

function slug(entry: HandbookEntry) {
  return entry.id.slice(entry.kind.length + 1);
}

for (const race of ofKind(entries, "race")) {
  files.set(`races/${slug(race)}.json`, {
    race: inline(race),
    abilities: nestedAbilities(race),
    origins: childrenOf(race, "origin").map((origin) => ({
      origin: inline(origin, true),
      abilities: nestedAbilities(origin),
    })),
  });
}

for (const cls of ofKind(entries, "class")) {
  const classSlug = slug(cls);
  files.set(`classes/${classSlug}.json`, {
    class: inline(cls),
    talentTiers: nestedTiers(cls),
  });
  for (const path of childrenOf(cls, "classPath")) {
    if (path.classId !== cls.id || !slug(path).startsWith(`${classSlug}:`))
      continue;

    // The enclosing directory already supplies the class segment of the path ID.
    const pathSlug = slug(path).slice(classSlug.length + 1);
    files.set(`classes/${classSlug}/paths/${pathSlug}.json`, {
      path: inline(path, true),
      levels: childrenOf(path, "pathLevel").map((level) => ({
        level: inline(level, true),
        options: childrenOf(level, "pathOption").map((option) =>
          inline(option, true),
        ),
      })),
      talentTiers: nestedTiers(path),
    });
  }
}

for (const school of ofKind(entries, "abilitySchool")) {
  files.set(`schools/${slug(school)}.json`, {
    school: inline(school),
    abilities: nestedAbilities(school),
  });
}

files.set("skills.json", {
  entries: ofKind(entries, "skill").map((entry) => inline(entry)),
});
files.set("keywords.json", {
  entries: ofKind(entries, "keyword").map((entry) => inline(entry)),
});
files.set("items.json", {
  entries: ofKind(entries, "item").map((entry) => inline(entry)),
});
files.set("tables.json", {
  entries: ofKind(entries, "table").map((entry) => inline(entry)),
});
files.set("rules.json", {
  entries: entries.flatMap((entry): RulesFile["entries"] => {
    if (entry.kind === "supplement")
      return [
        {
          supplement: inline({ ...entry, kind: entry.kind }),
          abilities: nestedAbilities(entry),
        },
      ];
    if (entry.kind === "rule") return [inline({ ...entry, kind: entry.kind })];
    return [];
  }),
});
files.set("creatures.json", {
  creatures: ofKind(entries, "creature").map((creature) => ({
    creature: inline(creature),
    abilities: nestedAbilities(creature),
  })),
});
files.set("crafting.json", {
  recipes: ofKind(entries, "recipe").map((recipe) => ({
    recipe: inline(recipe),
    abilities: nestedAbilities(recipe),
  })),
  ingredients: ofKind(entries, "ingredient").map((entry) => inline(entry)),
});

const leftovers = entries.filter((entry) => !placed.has(entry.id));
const reasons: LeftoversFile["reasons"] = {};
const counts: Record<string, number> = {};
for (const entry of leftovers) {
  const parent = entry.parentId ? byId.get(entry.parentId) : undefined;
  const relationship = parent
    ? `under ${placed.has(parent.id) ? "" : "unplaced "}${parent.kind}`
    : entry.parentId
      ? "with missing parent"
      : entry.kind === "talentTier" &&
          entry.classId === "class:krwowego_kultysty"
        ? // The Book of Blood unlocks the tree (pp. 415, 419) and is accessible from multiple paths.
          "with no clear class or path owner"
        : "without a parent";
  const reason = `${entry.kind} ${relationship}`;
  reasons[entry.id] = reason;
  counts[reason] = (counts[reason] ?? 0) + 1;
}
files.set("leftovers.json", {
  entries: leftovers.map((entry) => inline(entry)),
  reasons,
});

files.set("meta.json", {
  chunks: Object.fromEntries(
    chunks.map(({ chunkId, entries, ...metadata }) => [chunkId, metadata]),
  ),
  chapterMechanics,
});

for (const [file, data] of files) {
  const output = join(handbookDir, "content", file);
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, `${JSON.stringify(data, null, 2)}\n`);
}

// Match the repository's JSON formatter so regeneration stays stable after lint:fix.
execFileSync(
  "pnpm",
  ["exec", "biome", "format", "--write", "packages/handbook/content"],
  {
    cwd: join(handbookDir, "..", ".."),
    stdio: "inherit",
  },
);
console.log(`Leftover entries: ${leftovers.length}`, counts);
