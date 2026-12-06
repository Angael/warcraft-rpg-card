/**
 * Cleans `requirements` of abilities, talents and path options in data/*.json (idempotent): drops
 * PU leftovers already held by `puCost` ("2 PU", "Brak kosztu PU"; moved there when missing), a
 * "Wymagania: " prefix, "!…!" markers around a ban, a leading ", " and duplicates. Text otherwise
 * stays verbatim. entry-checks.ts (`requirements-hygiene`) fails on anything this would change.
 * Usage: node packages/handbook/scripts/clean-requirements.ts
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { cleanRequirements } from "./entry-checks.ts";

const dir = path.join(import.meta.dirname, "..", "data");
let changed = 0;
for (const f of readdirSync(dir)
  .filter((f) => f.endsWith(".json"))
  .sort()) {
  const fp = path.join(dir, f);
  const raw = readFileSync(fp, "utf8");
  const chunk = JSON.parse(raw);
  for (const e of chunk.entries) {
    if (!Array.isArray(e.requirements)) continue;
    const { requirements, puCost } = cleanRequirements(e.requirements);
    if (puCost !== undefined && e.puCost === undefined) e.puCost = puCost;
    if (JSON.stringify(requirements) === JSON.stringify(e.requirements))
      continue;
    changed++;
    if (requirements.length) e.requirements = requirements;
    else e.requirements = undefined;
  }
  const out = `${JSON.stringify(chunk, null, 2)}\n`;
  if (out !== raw) writeFileSync(fp, out);
}
console.log({ changed });
