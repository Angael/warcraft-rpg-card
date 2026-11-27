/**
 * Why: turn handbook rules text into blocks and segments with entry links — manual `[[label|id]]` markup
 * (wins), quoted names that match a linkable entry, plus first mentions of the entry's own `refs`; pure so
 * it is unit-testable.
 * Use in: wiki RichText rendering (pages, previews, quick find).
 * Keep out: React and data loading.
 */
import {
  type EntryKind,
  type HandbookEntry,
  LINK_MARKUP,
  stripLinks,
} from "@wrpg/handbook";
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

/**
 * Manual `[[label|id]]` links (packages/handbook/FORMAT.md) become fixed segments; the text between them
 * is auto-linked. Unknown ids render as plain label.
 */
export function linkify(
  index: HandbookIndex | undefined,
  text: string,
  refs?: string[],
  selfId?: string,
): Segment[] {
  if (!text) return [{ text }];
  if (!text.includes("[[")) return autoLink(index, text, refs, selfId);
  const out: Segment[] = [];
  const manual = new Set<string>();
  for (const m of text.matchAll(LINK_MARKUP)) manual.add(m[2]!);
  const rest = refs?.filter((r) => !manual.has(r));
  let pos = 0;
  for (const m of text.matchAll(LINK_MARKUP)) {
    if (m.index > pos)
      out.push(...autoLink(index, text.slice(pos, m.index), rest, selfId));
    const id = m[2]!;
    out.push(
      index?.byId.has(id) && id !== selfId
        ? { text: m[1]!, id }
        : { text: m[1]! },
    );
    pos = m.index + m[0].length;
  }
  if (pos < text.length)
    out.push(...autoLink(index, text.slice(pos), rest, selfId));
  return out;
}

function autoLink(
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
    // Whole words only; an inflected ending stays inside the link („Herbalizmu”).
    if (at < 0 || (at > 0 && /\p{L}/u.test(text[at - 1]!))) continue;
    let end = at + e.name.length;
    while (end < text.length && /\p{L}/u.test(text[end]!)) end++;
    spans.push({ start: at, end, id: ref });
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
  | { type: "h"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[]; start: number };

/** "- item", "• item", "– item" or a PDF private-use bullet glyph (old extraction). */
const BULLET = /^\s*(?:[-•–]\s+|[\uE000-\uF8FF]\s*)(?=\S)/;
const NUMBERED = /^\s*(\d{1,2})[.)]\s+(?=\S)/;
/** FORMAT.md inline sub-heading: "### Heading" on its own line. */
const SUBHEADING = /^\s*#{2,4}\s+(?=\S)/;
/** "Rozmiar: średni" — short capitalised label then a colon (a field line, not prose). */
const FIELD = /^\s*[A-ZĄĆĘŁŃÓŚŹŻ][^.:!?„"]{0,28}:(\s|$)/;
/** "BONUSY RASOWE" — all-caps heading line. */
const HEADING = /^[A-ZĄĆĘŁŃÓŚŹŻ0-9 ,/()-]{3,}$/;

/** Line starts a new visual line (never joined onto the previous one). */
function isHardStart(line: string): boolean {
  return (
    NUMBERED.test(line) ||
    SUBHEADING.test(line) ||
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
 * Splits handbook text into blocks, per packages/handbook/FORMAT.md: blank lines separate paragraphs,
 * "- " lines are bullet items, "1. " lines numbered items, "### X" lines sub-headings (`**bold**` is
 * handled inline by the renderer). Old-format text keeps the PDF's hard line breaks mid-sentence, so
 * single newlines are unwrapped into spaces (wrapped continuation lines are joined onto list items too);
 * indented, all-caps heading and "Label: value" field lines keep their own line ("\n" inside the paragraph).
 */
export function toBlocks(text: string): Block[] {
  const blocks: Block[] = [];
  for (const para of text.split(/\n\s*\n/)) {
    const lines = para.split("\n").filter((l) => l.trim() !== "");
    let buf: string[] = [];
    let list: Extract<Block, { type: "ul" | "ol" }> | undefined;
    const flushP = () => {
      if (buf.length) blocks.push({ type: "p", text: buf.join("\n") });
      buf = [];
    };
    const flushList = () => {
      if (list) blocks.push(list);
      list = undefined;
    };
    let prevLine: string | undefined;
    for (const line of lines) {
      const num = NUMBERED.exec(line);
      if (SUBHEADING.test(line)) {
        flushP();
        flushList();
        blocks.push({ type: "h", text: line.replace(SUBHEADING, "").trim() });
      } else if (BULLET.test(line)) {
        flushP();
        if (list?.type !== "ul") {
          flushList();
          list = { type: "ul", items: [] };
        }
        list.items.push(line.replace(BULLET, "").trim());
      } else if (num) {
        flushP();
        if (list?.type !== "ol") {
          flushList();
          list = { type: "ol", items: [], start: Number(num[1]) };
        }
        list.items.push(line.slice(num[0].length).trim());
      } else if (
        list &&
        !isHardStart(line) &&
        prevLine &&
        !isHardEnd(prevLine)
      ) {
        const last = list.items.length - 1;
        list.items[last] = joinWrapped(list.items[last] ?? "", line);
      } else {
        flushList();
        const last = buf.length - 1;
        if (last >= 0 && prevLine && !isHardStart(line) && !isHardEnd(prevLine))
          buf[last] = joinWrapped(buf[last] ?? "", line);
        else buf.push(line.trim());
      }
      prevLine = line;
    }
    flushP();
    flushList();
  }
  return blocks;
}

export type Emphasis = { text: string; bold?: boolean };

/** Splits "**term** rest" markup into bold / plain runs (unmatched "**" stays literal). */
export function splitBold(text: string): Emphasis[] {
  if (!text.includes("**")) return [{ text }];
  const out: Emphasis[] = [];
  let pos = 0;
  for (const m of text.matchAll(/\*\*(.+?)\*\*/g)) {
    if (m.index > pos) out.push({ text: text.slice(pos, m.index) });
    out.push({ text: m[1] ?? "", bold: true });
    pos = m.index + m[0].length;
  }
  if (pos < text.length) out.push({ text: text.slice(pos) });
  return out;
}

/** Plain text without markup (for snippets, search previews and length checks). */
export function stripMarkup(text: string): string {
  return stripLinks(text)
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/^\s*#{2,4}\s+/gm, "");
}
