/**
 * Re-derives path option text from the true column order (NNN.columns.txt).
 * Why: path pages are two-column; extraction from NNN.txt (interleaved order) garbled or truncated
 * many pathOption texts. For each pathOption on a two-column page we locate its "• Name – ..."
 * heading in the column text and take the lines up to the next bullet / "Poziom N" heading.
 * Only rewrites when the boundaries are unambiguous and the entry is flagged by audit-order.ts
 * (interleaved) or its current text is a strict prefix of the derived one (truncated);
 * everything else that differs is listed for manual re-extraction. Deterministic, idempotent.
 * Usage: node packages/handbook/scripts/fix-order.ts [--dry]
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { HandbookChunk, HandbookEntry } from "../src/types.ts";
import {
  auditEntry,
  isGarbled,
  isTwoColumn,
  pageFile,
  words,
} from "./audit-order.ts";

const pkg = path.resolve(import.meta.dirname, "..");
const dataDir = path.join(pkg, "data");

const PUA = "\\uE000-\\uF8FF";
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const indent = (l: string) => l.length - l.trimStart().length;
const isBullet = (l: string) => new RegExp(`^\\s*[${PUA}]`, "u").test(l);
/** Sub-list item: "\uF0B7 ..." (options use \uF0A7), or "o Name ..." indented deeper than the option. */
const isSub = (l: string, base: number) =>
  /^\s*\uF0B7/u.test(l) ||
  (indent(l) >= base + 3 && /^\s*o\s+[\p{Lu}„"]/u.test(l));
const isLevel = (l: string) => /^\s*Poziom \d+/u.test(l);
const isFooter = (l: string) => /^\s*Strona \|/u.test(l);
const TERMINAL = /[.!?)\]”"%]$/u;

export type Derived = { text: string } | { error: string };

/** Body text of a path option from the column-ordered text of its page (and the next one). */
export const deriveOptionText = (e: HandbookEntry): Derived => {
  const own = pageFile(e.page, "columns.txt").split("\n");
  const name = esc(e.name.trim()).replace(/\s+/g, "\\s+");
  const head = new RegExp(
    `^\\s*[${PUA}]?\\s*„?${name}”?\\s*(?:[–-]\\s*(.*))?$`,
    "u",
  );
  const hits = own.flatMap((l, i) => (head.test(l) ? [i] : []));
  if (hits.length !== 1) return { error: `heading found ${hits.length}x` };
  const at = hits[0];
  const lines = [...own, ...pageFile(e.page + 1, "columns.txt").split("\n")];
  const m = lines[at].match(head)!;
  // "Name – text"; a dash-less heading is either a stat line ("+2 STR") or a title above its text
  const parts: string[] = [
    m[1] ??
      (/^[+-]?\d/u.test(e.name)
        ? lines[at].trim().replace(new RegExp(`^[${PUA}]\\s*`, "u"), "")
        : ""),
  ];
  const baseIndent = indent(lines[at]);
  let contIndent: number | undefined;
  for (let i = at + 1; i < lines.length; i++) {
    const l = lines[i];
    const cur = parts.join(" ").trim();
    if (i === own.length) {
      // crossing to the next page: only continue an unfinished sentence
      if (TERMINAL.test(cur)) break;
    }
    if (!l.trim() || isFooter(l)) {
      // blank / footer: continue only into a lowercase continuation of an unfinished sentence
      // (column / page break inside an option: the next block is plain text, not a heading or title)
      const next = lines.slice(i + 1).find((x) => x.trim() && !isFooter(x));
      if (
        !next ||
        isLevel(next) ||
        (isBullet(next) && !isSub(next, baseIndent)) ||
        indent(next) >= 10
      )
        break;
      if (!/^\s*[a-ząęółśżźćń0-9(„]/u.test(next)) break;
      contIndent = undefined; // the next column has its own indentation
      continue;
    }
    if (isLevel(l)) break;
    if (isSub(l, baseIndent)) {
      parts.push(
        `\n- ${l.trim().replace(new RegExp(`^(?:[${PUA}]|o)\\s+`, "u"), "")}`,
      );
      continue;
    }
    if (isBullet(l)) break;
    // a note outdented from the option's wrapped lines (e.g. a path-level remark) is not part of it
    if (
      i < own.length &&
      isBullet(lines[at]) &&
      contIndent !== undefined &&
      indent(l) < contIndent - 1
    )
      break;
    contIndent ??= indent(l);
    parts.push(l.trim());
  }
  const text = parts
    .join(" ")
    .replace(/ \n- /g, "\n- ")
    .replace(/[ \t]+/g, " ")
    .trim();
  if (!text) return { error: "empty" };
  if (!TERMINAL.test(text) && !/[\p{L}\p{N}]$/u.test(text))
    return { error: "unterminated" };
  return { text };
};

const sameWords = (a: string, b: string) =>
  words(a).join(" ") === words(b).join(" ");
const isPrefix = (a: string, b: string) => {
  const x = words(a).join(" ");
  const y = words(b).join(" ");
  return y.length > x.length && y.startsWith(x);
};

if (process.argv[1]?.endsWith("fix-order.ts")) {
  const dry = process.argv.includes("--dry");
  const fixed: Record<string, string[]> = {};
  const manual: Record<string, string> = {};
  for (const f of readdirSync(dataDir)
    .filter((x) => x.endsWith(".json"))
    .sort()) {
    const fp = path.join(dataDir, f);
    const raw = readFileSync(fp, "utf8");
    const chunk = JSON.parse(raw) as HandbookChunk;
    for (const e of chunk.entries) {
      if (e.kind !== "pathOption" || !isTwoColumn(e.page)) continue;
      const a = auditEntry(e);
      const garbled = a ? isGarbled(a) : false;
      const d = deriveOptionText(e);
      if ("error" in d) {
        if (garbled) manual[e.id] = d.error;
        continue;
      }
      if (sameWords(e.text, d.text) || !e.text.trim()) continue;
      const truncated = isPrefix(e.text, d.text);
      if (!garbled && !truncated) {
        manual[e.id] = "differs from column order (not flagged)";
        continue;
      }
      // confidence: same anchor (first word after the heading) and a finished sentence
      const stat = /^[+-]?\d/u.test(e.name);
      if (
        words(e.text)[0] !== words(d.text)[0] ||
        (!stat && !TERMINAL.test(d.text))
      ) {
        manual[e.id] =
          "derived text does not share the start or is unterminated";
        continue;
      }
      fixed[chunk.chunkId] ??= [];
      fixed[chunk.chunkId].push(
        `${e.id} (${garbled ? "interleaved" : "truncated"})`,
      );
      e.text = d.text;
    }
    const out = `${JSON.stringify(chunk, null, 2)}\n`;
    if (out !== raw && !dry) writeFileSync(fp, out);
  }
  console.log(JSON.stringify({ fixed, manual }, null, 2));
}
