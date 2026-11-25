/**
 * Audits extracted entries for two-column interleaving damage.
 * Why: entries were extracted from NNN.txt (pdftotext reading order), which mixes the lines of
 * left and right columns on many pages. For each entry we compare its word 3-grams against
 * NNN.columns.txt (true order, see columns.ts) and against NNN.txt. Entries better explained by
 * the interleaved order, or poorly matched by the column order, are flagged.
 * Writes packages/handbook/.pages/order-audit.json (gitignored); used by scripts/fix-order.ts.
 * Usage: node packages/handbook/scripts/audit-order.ts
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { HandbookChunk, HandbookEntry } from "../src/types.ts";
import { detectGutter } from "./columns.ts";

const pkg = path.resolve(import.meta.dirname, "..");
const pagesDir = path.join(pkg, ".pages");

const round = (x: number) => Math.round(x * 100) / 100;

export const words = (s: string): string[] =>
  s
    .toLowerCase()
    .replace(/[-]/g, " ")
    .replace(/([\p{L}\p{N}])-\s+(\p{L})/gu, "$1$2")
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);

const grams = (w: string[]): string[] => {
  const g: string[] = [];
  for (let i = 0; i + 2 < w.length; i++)
    g.push(`${w[i]} ${w[i + 1]} ${w[i + 2]}`);
  return g;
};

const cache = new Map<string, string>();
export const pageFile = (p: number, ext: string): string => {
  const f = path.join(pagesDir, `${String(p).padStart(3, "0")}.${ext}`);
  if (!cache.has(f)) cache.set(f, existsSync(f) ? readFileSync(f, "utf8") : "");
  return cache.get(f)!;
};

const gramSet = (e: HandbookEntry, ext: string): Set<string> => {
  let s = "";
  for (let p = e.page; p <= (e.pageEnd ?? e.page) + 1; p++)
    s += `${pageFile(p, ext)}\n`;
  return new Set(grams(words(s)));
};

const twoColCache = new Map<number, boolean>();
export const isTwoColumn = (p: number): boolean => {
  if (!twoColCache.has(p))
    twoColCache.set(
      p,
      detectGutter(pageFile(p, "layout.txt").split("\n")) !== undefined,
    );
  return twoColCache.get(p)!;
};

export interface AuditRow {
  id: string;
  kind: string;
  page: number;
  cols: number;
  txt: number;
}

export const auditEntry = (e: HandbookEntry): AuditRow | undefined => {
  const g = grams(words(e.text));
  if (g.length < 6) return undefined;
  let two = false;
  for (let p = e.page; p <= (e.pageEnd ?? e.page); p++) two ||= isTwoColumn(p);
  if (!two) return undefined;
  const c = gramSet(e, "columns.txt");
  const t = gramSet(e, "txt");
  const score = (s: Set<string>) => g.filter((x) => s.has(x)).length / g.length;
  return {
    id: e.id,
    kind: e.kind,
    page: e.page,
    cols: score(c),
    txt: score(t),
  };
};

/** Garbled = the interleaved order explains it clearly better than the column order. */
export const isGarbled = (r: AuditRow) => r.txt - r.cols > 0.05;
/** Not interleaved, but the column order still explains it poorly (worth a manual look). */
export const isLowMatch = (r: AuditRow) => !isGarbled(r) && r.cols < 0.85;
export const isFlagged = (r: AuditRow) => isGarbled(r) || isLowMatch(r);

if (process.argv[1]?.endsWith("audit-order.ts")) {
  const dataDir = path.join(pkg, "data");
  const report: Record<string, (AuditRow & { reason: string })[]> = {};
  const perKind: Record<string, number> = {};
  let checked = 0;
  for (const f of readdirSync(dataDir)
    .filter((x) => x.endsWith(".json"))
    .sort()) {
    const chunk = JSON.parse(
      readFileSync(path.join(dataDir, f), "utf8"),
    ) as HandbookChunk;
    for (const e of chunk.entries) {
      if (e.text.split(/\s+/).length < 8) continue;
      const r = auditEntry(e);
      if (!r) continue;
      checked++;
      if (!isFlagged(r)) continue;
      const reason = isGarbled(r) ? "interleaved" : "lowMatch";
      report[chunk.chunkId] ??= [];
      report[chunk.chunkId].push({
        ...r,
        cols: round(r.cols),
        txt: round(r.txt),
        reason,
      });
      const k = `${e.kind} (${reason})`;
      perKind[k] = (perKind[k] ?? 0) + 1;
    }
  }
  writeFileSync(
    path.join(pagesDir, "order-audit.json"),
    `${JSON.stringify(report, null, 2)}\n`,
  );
  const total = Object.values(report).reduce((a, b) => a + b.length, 0);
  console.log(
    `checked ${checked} entries on two-column pages, flagged ${total}`,
  );
  console.log(
    "per chunk:",
    Object.fromEntries(Object.entries(report).map(([k, v]) => [k, v.length])),
  );
  console.log("per kind:", perKind);
}
