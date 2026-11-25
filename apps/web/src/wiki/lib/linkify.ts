/**
 * Why: turn handbook rules text into blocks and segments with entry links (quoted names that match a
 * linkable entry, plus first mentions of the entry's own `refs`); pure so it is unit-testable.
 * Use in: wiki RichText rendering (pages, previews, quick find).
 * Keep out: React and data loading.
 */
import type { EntryKind, HandbookEntry } from "@wrpg/handbook";
import { type HandbookIndex, normalizeName } from "./handbook";

export type Segment = { text: string; id?: string };

const LINK_KIND_ORDER: EntryKind[] = [
  "ability",
  "keyword",
  "skill",
  "talent",
  "recipe",
  "ingredient",
  "item",
  "race",
  "class",
  "classPath",
  "origin",
  "creature",
  "rule",
];

export function resolveName(
  index: HandbookIndex,
  name: string,
  selfId?: string,
): HandbookEntry | undefined {
  const list = index.byName.get(normalizeName(name));
  if (!list) return undefined;
  let best: HandbookEntry | undefined;
  let bestRank = Number.POSITIVE_INFINITY;
  for (const e of list) {
    if (e.id === selfId) continue;
    const rank = LINK_KIND_ORDER.indexOf(e.kind);
    if (rank >= 0 && rank < bestRank) {
      best = e;
      bestRank = rank;
    }
  }
  return best;
}

export function linkify(
  index: HandbookIndex | undefined,
  text: string,
  refs?: string[],
  selfId?: string,
): Segment[] {
  if (!index || !text) return [{ text }];
  const spans: Array<{ start: number; end: number; id: string }> = [];
  const quoted = /[„"“]([^„”"“\n]{2,60})[”"]/g;
  for (const m of text.matchAll(quoted)) {
    const target = resolveName(index, m[1] ?? "", selfId);
    if (target)
      spans.push({ start: m.index, end: m.index + m[0].length, id: target.id });
  }
  const lower = text.toLocaleLowerCase("pl");
  for (const ref of refs ?? []) {
    const e = index.byId.get(ref);
    if (!e || e.id === selfId || e.name.length < 3) continue;
    if (spans.some((s) => s.id === ref)) continue;
    const at = lower.indexOf(e.name.toLocaleLowerCase("pl"));
    if (at >= 0) spans.push({ start: at, end: at + e.name.length, id: ref });
  }
  spans.sort((a, b) => a.start - b.start);
  const out: Segment[] = [];
  let pos = 0;
  for (const s of spans) {
    if (s.start < pos) continue;
    if (s.start > pos) out.push({ text: text.slice(pos, s.start) });
    out.push({ text: text.slice(s.start, s.end), id: s.id });
    pos = s.end;
  }
  if (pos < text.length) out.push({ text: text.slice(pos) });
  return out;
}

export type Block =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

const BULLET = /^\s*(?:[-•–]\s+|\uF0B7\s*)(?=\S)/;
const NUMBERED = /^\s*\d{1,2}[.)]\s+/;
/** "Rozmiar: średni" — short capitalised label then a colon (a field line, not prose). */
const FIELD = /^\s*[A-ZĄĆĘŁŃÓŚŹŻ][^.:!?„"]{0,28}:(\s|$)/;
/** "BONUSY RASOWE" — all-caps heading line. */
const HEADING = /^[A-ZĄĆĘŁŃÓŚŹŻ0-9 ,/()-]{3,}$/;

/** Line starts a new visual line (never joined onto the previous one). */
function isHardStart(line: string): boolean {
  return (
    NUMBERED.test(line) ||
    FIELD.test(line) ||
    /^\s+\S/.test(line) ||
    (HEADING.test(line.trim()) && /[A-ZĄĆĘŁŃÓŚŹŻ]{3}/.test(line))
  );
}
/** Line ends its visual line (the next one is not joined onto it). */
function isHardEnd(line: string): boolean {
  const t = line.trim();
  return (
    t.endsWith(":") ||
    (HEADING.test(t) && /[A-ZĄĆĘŁŃÓŚŹŻ]{3}/.test(t)) ||
    FIELD.test(line)
  );
}
/** Joins a PDF-wrapped continuation line ("Energii/" + "Gniewu" → "Energii/Gniewu"). */
function joinWrapped(prev: string, next: string): string {
  const a = prev.trimEnd();
  const b = next.trim();
  return a.endsWith("/") ? a + b : `${a} ${b}`;
}

/**
 * Splits handbook text into blocks. The extracted text keeps the PDF's hard line breaks mid-sentence, so
 * single newlines are unwrapped into spaces; blank lines separate paragraphs; "- "/"• " lines become list
 * items (wrapped continuation lines are joined onto the item); numbered, indented, heading and
 * "Label: value" field lines keep their own line (as "\n" inside the paragraph).
 */
export function toBlocks(text: string): Block[] {
  const blocks: Block[] = [];
  for (const para of text.split(/\n\s*\n/)) {
    const lines = para.split("\n").filter((l) => l.trim() !== "");
    let buf: string[] = [];
    let items: string[] | undefined;
    const flushP = () => {
      if (buf.length) blocks.push({ type: "p", text: buf.join("\n") });
      buf = [];
    };
    const flushUl = () => {
      if (items) blocks.push({ type: "ul", items });
      items = undefined;
    };
    let prevLine: string | undefined;
    for (const line of lines) {
      if (BULLET.test(line)) {
        flushP();
        items ??= [];
        items.push(line.replace(BULLET, "").trim());
      } else if (
        items &&
        !isHardStart(line) &&
        prevLine &&
        !isHardEnd(prevLine)
      ) {
        const last = items.length - 1;
        items[last] = joinWrapped(items[last] ?? "", line);
      } else {
        flushUl();
        const last = buf.length - 1;
        if (last >= 0 && prevLine && !isHardStart(line) && !isHardEnd(prevLine))
          buf[last] = joinWrapped(buf[last] ?? "", line);
        else buf.push(line.trim());
      }
      prevLine = line;
    }
    flushP();
    flushUl();
  }
  return blocks;
}
