/**
 * Refreshes generated mechanics and purchase rules in the handbook content modules.
 * Run after editing handbook entries. Pass --dry to skip writes.
 */
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { entriesInFile, flattenContent } from "../src/content.ts";
import { deriveMechanics } from "../src/mechanics.ts";
import { parseRequirement } from "../src/requirements.ts";
import {
  contentDir,
  readContentFiles,
  serializeContentFile,
} from "./load-content.ts";

const dry = process.argv.includes("--dry");
const count = { entries: 0, cost: 0, range: 0, castTime: 0, cooldown: 0 };
const files = readContentFiles();
const { entries } = flattenContent(files);
const entriesById = new Map(entries.map((entry) => [entry.id, entry]));

const changedModules: string[] = [];

for (const { path, data } of files) {
  let changed = false;
  entriesInFile(data, (entry) => {
    const requirementRules = entry.requirements?.map((text) =>
      parseRequirement(text, { entry: entriesById.get(entry.id), entriesById }),
    );
    if (
      JSON.stringify(entry.requirementRules) !==
      JSON.stringify(requirementRules)
    ) {
      if (requirementRules === undefined) entry.requirementRules = undefined;
      else entry.requirementRules = requirementRules;
      changed = true;
    }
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

console.log(count);
