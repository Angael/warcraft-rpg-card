/**
 * Writes `mechanics` (cost, range, cast time, cooldown) into abilities, talents and path options of
 * packages/handbook/data/*.json, from their verbatim `fields`/`text`. Idempotent; rerun after editing
 * those. Usage: node packages/handbook/scripts/fill-mechanics.ts [--dry]
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { deriveMechanics } from "../src/mechanics.ts";
import type { HandbookChunk } from "../src/types.ts";

const dir = path.join(import.meta.dirname, "..", "data");
const dry = process.argv.includes("--dry");
const count = { entries: 0, cost: 0, range: 0, castTime: 0, cooldown: 0 };
for (const f of readdirSync(dir)
  .filter((f) => f.endsWith(".json"))
  .sort()) {
  const fp = path.join(dir, f);
  const raw = readFileSync(fp, "utf8");
  const chunk = JSON.parse(raw) as HandbookChunk;
  for (const e of chunk.entries) {
    if (e.kind !== "ability" && e.kind !== "talent" && e.kind !== "pathOption")
      continue;
    const m = deriveMechanics(e);
    if (m) {
      count.entries++;
      for (const k of Object.keys(m) as (keyof typeof m)[]) count[k]++;
    }
    e.mechanics = m;
  }
  const out = `${JSON.stringify(chunk, null, 2)}\n`;
  if (out !== raw && !dry) writeFileSync(fp, out);
}
console.log(count);
