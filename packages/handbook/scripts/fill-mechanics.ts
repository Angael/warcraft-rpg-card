/**
 * Writes `mechanics` (cost, range, cast time, cooldown) into abilities, talents and path options of
 * packages/handbook/data/*.json, from their verbatim `fields`/`text`. Idempotent; rerun after editing
 * those. Also writes ../abilities.json (the engine's eager mechanics index, ./engine-abilities.ts)
 * and ../ability-text.json (the sheet's eager ability text index, ./ability-text.ts).
 * Usage: node packages/handbook/scripts/fill-mechanics.ts [--dry]
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { HandbookGrants } from "../src/grants.ts";
import { deriveMechanics } from "../src/mechanics.ts";
import type { HandbookChunk, HandbookEntry } from "../src/types.ts";
import {
  buildAbilityTextIndex,
  serializeAbilityTextIndex,
} from "./ability-text.ts";
import { buildEngineAbilityIndex, serializeIndex } from "./engine-abilities.ts";

const dir = path.join(import.meta.dirname, "..", "data");
const dry = process.argv.includes("--dry");
const count = { entries: 0, cost: 0, range: 0, castTime: 0, cooldown: 0 };
const all: HandbookEntry[] = [];
for (const f of readdirSync(dir)
  .filter((f) => f.endsWith(".json"))
  .sort()) {
  const fp = path.join(dir, f);
  const raw = readFileSync(fp, "utf8");
  const chunk = JSON.parse(raw) as HandbookChunk;
  for (const e of chunk.entries) {
    all.push(e);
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
const grantsFile = JSON.parse(
  readFileSync(path.join(dir, "..", "grants.json"), "utf8"),
) as HandbookGrants;
const indexOut = serializeIndex(buildEngineAbilityIndex(all, grantsFile));
if (!dry) writeFileSync(path.join(dir, "..", "abilities.json"), indexOut);
const textOut = serializeAbilityTextIndex(buildAbilityTextIndex(all));
if (!dry) writeFileSync(path.join(dir, "..", "ability-text.json"), textOut);
console.log(count);
