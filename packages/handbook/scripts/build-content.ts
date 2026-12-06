/**
 * Generate the domain files from the chapter entries and overlays during the
 * handbook layout migration. Run with node packages/handbook/scripts/build-content.ts.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { isDeepStrictEqual } from "node:util";
import type { ContentEntry, ContentFile, MetaFile } from "../src/content.ts";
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
const children = new Map<string, HandbookEntry[]>();
for (const entry of entries) {
  if (entry.parentId === undefined) continue;
  const siblings = children.get(entry.parentId);
  if (siblings) siblings.push(entry);
  else children.set(entry.parentId, [entry]);
}

const chapterMechanics: MetaFile["chapterMechanics"] = {};
const placed = new Set<string>();
const files = new Map<string, ContentFile>();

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

function slug(entry: HandbookEntry) {
  return entry.id.slice(entry.kind.length + 1);
}

for (const race of ofKind(entries, "race")) {
  files.set(`races/${slug(race)}.json`, {
    race: inline(race),
    abilities: childrenOf(race, "ability").map((ability) =>
      inline(ability, true),
    ),
    origins: childrenOf(race, "origin").map((origin) => ({
      origin: inline(origin, true),
      abilities: childrenOf(origin, "ability").map((ability) =>
        inline(ability, true),
      ),
    })),
  });
}

for (const cls of ofKind(entries, "class")) {
  const classSlug = slug(cls);
  files.set(`classes/${classSlug}.json`, {
    class: inline(cls),
    talentTiers: childrenOf(cls, "talentTier").map((tier) => ({
      tier: inline(tier, true),
      talents: childrenOf(tier, "talent").map((talent) => inline(talent, true)),
    })),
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
    });
  }
}

for (const school of ofKind(entries, "abilitySchool")) {
  files.set(`schools/${slug(school)}.json`, {
    school: inline(school),
    abilities: childrenOf(school, "ability").map((ability) =>
      inline(ability, true),
    ),
  });
}

for (const [file, kinds] of [
  ["skills", ["skill"]],
  ["keywords", ["keyword"]],
  ["rules", ["rule", "supplement"]],
  ["items", ["item"]],
  ["tables", ["table"]],
  ["creatures", ["creature"]],
] as const) {
  files.set(`${file}.json`, {
    entries: entries
      .filter((entry) => kinds.some((kind) => kind === entry.kind))
      .map((entry) => inline(entry)),
  });
}
files.set("crafting.json", {
  recipes: ofKind(entries, "recipe").map((entry) => inline(entry)),
  ingredients: ofKind(entries, "ingredient").map((entry) => inline(entry)),
});

const leftovers = entries.filter((entry) => !placed.has(entry.id));
const reasons: Record<string, number> = {};
for (const entry of leftovers) {
  const parent = entry.parentId ? byId.get(entry.parentId) : undefined;
  const relationship = parent
    ? `under ${placed.has(parent.id) ? "" : "unplaced "}${parent.kind}`
    : entry.parentId
      ? "with missing parent"
      : "without a parent";
  const reason = `${entry.kind} ${relationship}`;
  reasons[reason] = (reasons[reason] ?? 0) + 1;
}
files.set("leftovers.json", {
  entries: leftovers.map((entry) => inline(entry)),
});

files.set("meta.json", {
  chunks: Object.fromEntries(
    chunks.map(({ chunkId, entries, ...metadata }) => [
      chunkId,
      { ...metadata, entryIds: entries.map(({ id }) => id) },
    ]),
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
console.log(`Leftover entries: ${leftovers.length}`, reasons);
