/**
 * Audits pathOption level assignment against the two-column PDF layout.
 * For each pathOption, finds its name in .pages/NNN.layout.txt, decides its column
 * (left/right by character offset), and takes the nearest "Poziom N" header above it
 * in the same column (or bottom of left column when at the top of the right column).
 * Reports options whose assigned level differs. Heuristic: review reported items manually.
 * Usage: node packages/handbook/scripts/audit-levels.ts [chunkId ...]
 */
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import type { HandbookChunk } from "../src/types.ts";

const pkg = path.resolve(import.meta.dirname, "..");
const only = new Set(process.argv.slice(2));
const norm = (s: string) => s.toLowerCase().replace(/\s+/g, " ").trim();

type Header = { line: number; col: number; level: number };
const parsePage = (page: number) => {
  const file = path.join(
    pkg,
    ".pages",
    `${String(page).padStart(3, "0")}.layout.txt`,
  );
  const lines = readFileSync(file, "utf8").split("\n");
  const width = Math.max(...lines.map((l) => l.length));
  const split = Math.floor(width / 2) - 6;
  const headers: Header[] = [];
  lines.forEach((l, i) => {
    for (const m of l.matchAll(/Poziom\s+(\d+)\s*:/g))
      headers.push({
        line: i,
        col: (m.index ?? 0) >= split ? 1 : 0,
        level: Number(m[1]),
      });
  });
  return { lines, split, headers };
};

let issues = 0;
for (const file of readdirSync(path.join(pkg, "data")).sort()) {
  const chunk: HandbookChunk = JSON.parse(
    readFileSync(path.join(pkg, "data", file), "utf8"),
  );
  if (only.size && !only.has(chunk.chunkId)) continue;
  for (const e of chunk.entries) {
    if (e.kind !== "pathOption" || e.id.includes(":opt_")) continue;
    const name = norm(e.name).slice(0, 24);
    if (name.length < 4) continue;
    let found = false;
    for (let p = e.page; p <= (e.pageEnd ?? e.page) + 1 && !found; p++) {
      let parsed: ReturnType<typeof parsePage>;
      try {
        parsed = parsePage(p);
      } catch {
        continue;
      }
      const { lines, split, headers } = parsed;
      for (let i = 0; i < lines.length && !found; i++) {
        const idx = norm(lines[i]).indexOf(name);
        if (idx < 0) continue;
        const rawIdx = lines[i]
          .toLowerCase()
          .indexOf(e.name.toLowerCase().split(" ")[0]);
        const col = rawIdx >= split ? 1 : 0;
        const above =
          headers.filter((h) => h.col === col && h.line <= i).at(-1) ??
          (col === 1 ? headers.filter((h) => h.col === 0).at(-1) : undefined);
        found = true;
        if (above && above.level !== e.level) {
          issues++;
          console.log(
            `${chunk.chunkId}: ${e.id} assigned level ${e.level}, layout suggests ${above.level} (page ${p})`,
          );
        }
      }
    }
  }
}
console.log(`${issues} suspected level mismatches`);
