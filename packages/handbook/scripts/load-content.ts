/**
 * Gives Node scripts and tests the domain files from content/index.ts, plus the
 * helpers that read a fixture directory and write a content module back.
 * Browser callers import the modules through their bundler and use the pure flattener.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { CONTENT_FILES } from "../content/index.ts";
import { type ContentFile, flattenContent } from "../src/content.ts";

export const contentDir = join(import.meta.dirname, "../content");

export function readContentFiles(): ContentFile[] {
  return [...CONTENT_FILES];
}

/** Fixture directories hold one `index.ts` exporting CONTENT_FILES. */
export async function importContentFiles(dir: string): Promise<ContentFile[]> {
  const module: { CONTENT_FILES: readonly ContentFile[] } = await import(
    pathToFileURL(join(dir, "index.ts")).href
  );
  return [...module.CONTENT_FILES];
}

export function loadContent() {
  return flattenContent(readContentFiles());
}

/** Content modules on disk (paths relative to the content directory), except the index. */
export function contentModulePaths(dir = contentDir): string[] {
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((file) => file.isFile())
    .map((file) => relative(dir, join(file.parentPath, file.name)))
    .map((file) => file.split(sep).join("/"))
    .filter((file) => file !== "index.ts")
    .sort();
}

const ROOT_FILE_TYPES: Record<string, string> = {
  "skills.ts": "SkillsFile",
  "keywords.ts": "KeywordsFile",
  "rules.ts": "RulesFile",
  "items.ts": "ItemsFile",
  "tables.ts": "TablesFile",
  "creatures.ts": "CreaturesFile",
  "crafting.ts": "CraftingFile",
  "leftovers.ts": "LeftoversFile",
  "meta.ts": "MetaFile",
};

/** The src/content.ts type a content module is annotated with. */
export function contentFileType(path: string): string {
  if (/^races\/[^/]+\.ts$/.test(path)) return "RaceFile";
  if (/^classes\/[^/]+\.ts$/.test(path)) return "ClassFile";
  if (/^classes\/[^/]+\/paths\/[^/]+\.ts$/.test(path)) return "PathFile";
  if (/^schools\/[^/]+\.ts$/.test(path)) return "SchoolFile";
  const type = ROOT_FILE_TYPES[path];
  if (!type) throw new Error(`${path}: unknown content file layout`);
  return type;
}

/** Module source for a content file; run biome format on the result. */
export function serializeContentFile(path: string, data: unknown): string {
  const type = contentFileType(path);
  const src = `${"../".repeat(path.split("/").length)}src/content.ts`;
  return `import type { ${type} } from "${src}";\n\nconst data: ${type} = ${JSON.stringify(data, null, 2)};\n\nexport default data;\n`;
}

/** Optional hidden aliases, shared with the browser's full handbook loader. */
export function readSearchAliases(): Record<string, string[]> {
  const file = join(contentDir, "../search-aliases.json");
  if (!existsSync(file)) return {};
  const data: Record<string, unknown> = JSON.parse(readFileSync(file, "utf8"));
  return Object.fromEntries(
    Object.entries(data).flatMap(([id, list]) =>
      Array.isArray(list)
        ? [
            [
              id,
              list.filter(
                (alias): alias is string => typeof alias === "string",
              ),
            ],
          ]
        : [],
    ),
  );
}
