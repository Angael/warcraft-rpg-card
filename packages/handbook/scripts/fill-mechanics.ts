/**
 * Refreshes the parsed mechanics in each domain file and generates the
 * sheet and wiki indexes. Run after editing handbook entries. Pass --dry to skip writes.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { entriesInFile } from "../src/content.ts";
import { deriveMechanics } from "../src/mechanics.ts";
import { generatedIndexes } from "./generated-indexes.ts";
import {
  contentDir,
  readContentFiles,
  readSearchAliases,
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
  if (changed)
    writeChanged(join(contentDir, path), `${JSON.stringify(data, null, 2)}\n`);
}

for (const [file, value] of Object.entries(
  generatedIndexes(files, readSearchAliases()),
))
  writeChanged(join(contentDir, "..", file), value);
console.log(count);
