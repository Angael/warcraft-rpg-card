/**
 * Rebuilds true reading order for two-column handbook pages.
 * Why: NNN.txt (pdftotext reading order) interleaves lines of the left and right column on many
 * pages, which garbled extracted entries. This reads NNN.layout.txt, detects the column gutter
 * and writes NNN.columns.txt = left column, then right column (per region between full-width
 * lines). Single-column pages and tables are copied as-is. Deterministic; output is gitignored.
 * Used by: scripts/audit-order.ts, scripts/fix-order.ts (and extraction agents as a source).
 * Usage: node packages/handbook/scripts/columns.ts [page...]
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const out = path.resolve(import.meta.dirname, "../.pages");

/** Blank for layout purposes; PUA bullet glyphs (U+E000-F8FF) sit in the gutter edge, so count them too. */
const avg = (a: number[]) =>
  a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
const trimBlank = (a: string[]) => {
  while (a.length && !a[a.length - 1].trim()) a.pop();
  while (a.length && !a[0].trim()) a.shift();
  return a;
};

/** Prose-like cell: no inner wide gap (tables have them), at least two words. */
const proseCell = (s: string) =>
  !/\S {3,}\S/.test(s.trim()) && s.trim().split(/\s+/).length >= 2;

const isSp = (c: string | undefined) =>
  c === undefined || c === " " || (c >= "\uE000" && c <= "\uF8FF");

/**
 * Gutter position g (a character column that is blank on nearly every line, with text on both
 * sides on many lines), or undefined when the page is not two-column prose.
 */
export const detectGutter = (lines: string[]): number | undefined => {
  const nonEmpty = lines.filter((l) => l.trim());
  if (nonEmpty.length < 8) return undefined;
  const maxLen = Math.max(...nonEmpty.map((l) => l.trimEnd().length));
  const lo = Math.floor(maxLen * 0.3);
  const hi = Math.ceil(maxLen * 0.72);
  // occupancy: lines with a non-space char at c (text bridging c counts too)
  const occ: number[] = [];
  const bothSides: number[] = [];
  for (let c = lo; c <= hi; c++) {
    let o = 0;
    let b = 0;
    for (const l of nonEmpty) {
      if (!isSp(l[c])) o++;
      else if (/\S/.test(l.slice(0, c)) && /\S/.test(l.slice(c))) b++;
    }
    occ.push(o);
    bothSides.push(b);
  }
  // best = lowest occupancy, then most two-sided lines; prefer the middle of a blank valley
  let best: number | undefined;
  let bestKey = Number.POSITIVE_INFINITY;
  for (let i = 0; i < occ.length; i++) {
    const key = occ[i] * 1000 - bothSides[i];
    if (key < bestKey) {
      bestKey = key;
      best = lo + i;
    }
  }
  if (best === undefined) return undefined;
  const i = best - lo;
  if (occ[i] > Math.max(2, nonEmpty.length * 0.08) || bothSides[i] < 4)
    return undefined;
  // prose check: tables / TOCs / key-value grids have inner wide gaps, dot leaders or short cells
  let both = 0;
  let prose = 0;
  let dots = 0;
  const lens = { left: [] as number[], right: [] as number[] };
  for (const l of nonEmpty) {
    const sp = splitLine(l, best);
    if (sp.kind === "left" || sp.kind === "split")
      lens.left.push(sp.left.trim().length);
    if (sp.kind === "right" || sp.kind === "split")
      lens.right.push(sp.right.trim().length);
    if (sp.kind !== "split") continue;
    both++;
    if (/\.{4}/.test(l)) dots++;
    if (proseCell(sp.left) && proseCell(sp.right)) prose++;
  }
  if (both < 4 || prose / both < 0.6 || dots >= 3) return undefined;
  if (avg(lens.left) < 20 || avg(lens.right) < 20) return undefined;
  return best;
};

type Split =
  | { kind: "empty" }
  | { kind: "left"; left: string }
  | { kind: "right"; right: string }
  | { kind: "split"; left: string; right: string }
  | { kind: "cross" };

export const splitLine = (l: string, g: number): Split => {
  if (!l.trim()) return { kind: "empty" };
  if (l.trimEnd().length <= g) return { kind: "left", left: l };
  /** Blank run [a, b) containing c, if it is a real gap (>= 2 wide, or the line indent). */
  const gapAt = (c: number): [number, number] | undefined => {
    if (!isSp(l[c])) return undefined;
    let a = c;
    while (a > 0 && isSp(l[a - 1])) a--;
    let b = c;
    while (b < l.length && isSp(l[b])) b++;
    if (b >= l.length) return undefined;
    return a === 0 || b - a >= 2 ? [a, b] : undefined;
  };
  // column edges jitter by a few chars: use the nearest gap around g
  let gap = gapAt(g);
  for (let d = 1; d <= 6 && !gap; d++) gap = gapAt(g + d) ?? gapAt(g - d);
  // "...text Poziom 22:" / "...text  Name" with a single blank before the right column
  for (let d = 0; d <= 6 && !gap; d++)
    for (const c of [g + d, g - d])
      if (l[c - 1] === " " && /^(Poziom \d|[\uE000-\uF8FF])/.test(l.slice(c))) {
        gap = [c - 1, c];
        break;
      }
  if (!gap) {
    // a left-column line that just runs a bit past g; real full-width lines run much further
    const end = l.trimEnd().length;
    return end <= g + 12 && !/\S {2,}\S/.test(l.trim())
      ? { kind: "left", left: l }
      : { kind: "cross" };
  }
  const [a, b] = gap;
  // keep a bullet glyph with the text it introduces
  let r = a;
  while (r < b && l[r] === " ") r++;
  const left = l.slice(0, a);
  // keep the right column's relative indentation (bullets vs wrapped lines)
  const right = " ".repeat(Math.max(0, r - g)) + l.slice(r);
  if (!left.trim()) return { kind: "right", right };
  return { kind: "split", left, right };
};

const dedent = (ls: string[]): string[] => {
  const ind = Math.min(
    ...ls.filter((l) => l.trim()).map((l) => l.length - l.trimStart().length),
  );
  return ls.map((l) =>
    l.trim() ? l.slice(Number.isFinite(ind) ? ind : 0).trimEnd() : "",
  );
};

/** Reading-order text of one layout page. */
export const columnsText = (layout: string): string => {
  const lines = layout.replace(/\n+$/, "").split("\n");
  const x = detectGutter(lines);
  if (x === undefined) return `${lines.map((l) => l.trimEnd()).join("\n")}\n`;
  const outLines: string[] = [];
  let L: string[] = [];
  let R: string[] = [];
  const flush = () => {
    const l = trimBlank(dedent(L));
    const r = trimBlank(dedent(R));
    if (l.length) outLines.push(...l);
    if (l.length && r.length) outLines.push("");
    if (r.length) outLines.push(...r);
    L = [];
    R = [];
  };
  for (const l of lines) {
    const s = splitLine(l, x);
    if (s.kind === "empty") {
      L.push("");
      R.push("");
    } else if (s.kind === "left") L.push(s.left);
    else if (s.kind === "right") R.push(s.right);
    else if (s.kind === "split") {
      L.push(s.left);
      R.push(s.right);
    } else {
      flush();
      outLines.push(l.trim());
    }
  }
  flush();
  return `${outLines.join("\n").replace(/\n{3,}/g, "\n\n")}\n`;
};

if (process.argv[1]?.endsWith("columns.ts")) {
  const only = process.argv.slice(2).map(Number);
  const files = readdirSync(out)
    .filter((f) => /^\d{3}\.layout\.txt$/.test(f))
    .sort();
  let two = 0;
  for (const f of files) {
    const n = Number(f.slice(0, 3));
    if (only.length && !only.includes(n)) continue;
    const layout = readFileSync(path.join(out, f), "utf8");
    const txt = columnsText(layout);
    if (detectGutter(layout.split("\n")) !== undefined) two++;
    writeFileSync(path.join(out, `${f.slice(0, 3)}.columns.txt`), txt);
  }
  if (!existsSync(out)) console.warn("no .pages");
  console.log(`columns: ${files.length} pages, ${two} two-column`);
}
