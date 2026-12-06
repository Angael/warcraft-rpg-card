/**
 * Refreshes the parsed mechanics in each domain file and generates the
 * wiki indexes (the sheet catalog is computed at import, src/catalog.ts). Run after editing handbook entries. Pass --dry to skip writes.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { entriesInFile } from "../src/content.ts";
import { deriveMechanics } from "../src/mechanics.ts";
import { generatedIndexes } from "./generated-indexes.ts";
import {
  contentDir,
  readContentFiles,
  readSearchAliases,
  serializeContentFile,
} from "./load-content.ts";

const dry = process.argv.includes("--dry");
const count = { entries: 0, cost: 0, range: 0, castTime: 0, cooldown: 0 };
const files = readContentFiles();

function writeChanged(file: string, value: string) {
  if (!dry && (!existsSync(file) || readFileSync(file, "utf8") !== value)) {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, value);
  }
}
const changedModules: string[] = [];

for (const { path, data } of files) {
  let changed = false;
  entriesInFile(data, (entry) => {
    if (
      entry.kind !== "ability" &&
      entry.kind !== "talent" &&
      entry.kind !== "pathOption"
    )
      return;
    const mechanics = deriveMechanics(entry);
    if (mechanics) {
      count.entries++;
      for (const key of Object.keys(mechanics) as (keyof typeof mechanics)[])
        count[key]++;
    }
    if (JSON.stringify(entry.mechanics) !== JSON.stringify(mechanics)) {
      entry.mechanics = mechanics;
      changed = true;
    }
  });
  if (changed && !dry) {
    const file = join(contentDir, path);
    writeFileSync(file, serializeContentFile(path, data));
    changedModules.push(file);
  }
}
if (changedModules.length)
  execFileSync(
    "pnpm",
    ["exec", "biome", "format", "--write", ...changedModules],
    {
      stdio: "inherit",
    },
  );

for (const [file, value] of Object.entries(
  generatedIndexes(files, readSearchAliases()),
))
  writeChanged(join(contentDir, "..", file), value);
console.log(count);
