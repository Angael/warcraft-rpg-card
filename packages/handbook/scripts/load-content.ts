/**
 * Reads the domain files for Node scripts and tests. Browser callers load the
 * same files through their bundler and use the pure flattener.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { type ContentFile, flattenContent } from "../src/content.ts";

export const contentDir = join(import.meta.dirname, "../content");

export function readContentFiles(dir = contentDir): ContentFile[] {
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((file) => file.isFile() && file.name.endsWith(".json"))
    .map((file) => relative(dir, join(file.parentPath, file.name)))
    .sort()
    .map((file) => {
      try {
        return {
          path: file.split(sep).join("/"),
          data: JSON.parse(readFileSync(join(dir, file), "utf8")),
        };
      } catch (error) {
        throw new Error(`${file}: ${(error as Error).message}`, {
          cause: error,
        });
      }
    });
}

export function loadContent(dir = contentDir) {
  return flattenContent(readContentFiles(dir));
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
