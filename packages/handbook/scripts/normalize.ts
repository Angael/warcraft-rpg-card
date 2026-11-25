/**
 * Post-extraction normalizer for packages/handbook/data/*.json.
 * Why: scout-extracted chunks are inconsistent in small, mechanical ways (activation
 * "(aktywna)" vs "aktywna", stat blocks left only in text, PDF line-wrap "\n" inside
 * sentences). The web handbook and the engine read these files, so we fix it once here.
 * Deterministic and idempotent: running it twice changes nothing the second time.
 * Must stay lossless: `text` is only touched to undo wrap artifacts (whitespace),
 * structured fields are only ever copies of facts already in `text`.
 * Usage: node packages/handbook/scripts/normalize.ts [--dry]
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { HandbookChunk, HandbookEntry } from "../src/types.ts";

const pkg = path.resolve(import.meta.dirname, "..");
const dataDir = path.join(pkg, "data");
const pagesDir = path.join(pkg, ".pages");
const dry = process.argv.includes("--dry");

const counts: Record<string, number> = {};
const bump = (k: string) => {
  counts[k] = (counts[k] ?? 0) + 1;
};

// ---------- 1. activation ----------
const ACT_WORD: Record<string, string> = {
  aktywna: "aktywna",
  aktywne: "aktywna",
  aktywny: "aktywna",
  pasywna: "pasywna",
  pasywne: "pasywna",
  pasywny: "pasywna",
  pasywa: "pasywna",
  zadanie: "zadanie",
};
const normActivation = (a: string): string =>
  a
    .toLowerCase()
    .replace(/[()[\]]/g, "")
    .split("/")
    .map((p) => p.trim())
    .map((p) => ACT_WORD[p] ?? p)
    .join("/");

// ---------- 2. fields ----------
const LABEL_SRC =
  "Typ|Czas rzucania|Czas działania|Czas trwania|Czas przywołania|Koszt|Szansa(?: na [a-ząęółśżźćń]+)?|" +
  "Zasięg(?: [a-ząęółśżźćń]+)?|Obrażenia(?: dodatkowe| własne)?|Dodatkowe obrażenia|Odnowienie|" +
  "Wartość(?: [a-ząęółśżźćńA-ZŁŚ]+)?|Osłona|Leczenie|Obszar";
const LABEL_AT = new RegExp(`(^|[;,]\\s*)(${LABEL_SRC})\\s*:`, "giu");
const LABEL_LINE = new RegExp(`^(${LABEL_SRC})\\s*:\\s*(\\S.*)$`, "iu");
const capFirst = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const cleanValue = (v: string) =>
  v
    .trim()
    .replace(/[;,]\s*$/, "")
    .trim();

/** Top-level [...] groups (nesting-aware; an unterminated group runs to the end). */
const brackets = (text: string): string[] => {
  const out: string[] = [];
  let depth = 0;
  let start = -1;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === "[") {
      if (depth++ === 0) start = i + 1;
    } else if (text[i] === "]" && depth > 0) {
      if (--depth === 0) out.push(text.slice(start, i));
    }
  }
  if (depth > 0) out.push(text.slice(start));
  return out;
};

/** Split "Typ: a, b; Koszt: 2 Energii, Szansa: UM" on known labels only. */
const splitLabeled = (s: string): [string, string][] => {
  const hits = [...s.matchAll(LABEL_AT)];
  if (hits.length === 0 || hits[0].index !== 0) return [];
  return hits.map((m, i) => {
    const from = m.index + m[0].length;
    const to = i + 1 < hits.length ? hits[i + 1].index : s.length;
    return [capFirst(m[2]), cleanValue(s.slice(from, to))];
  });
};

const extractFields = (text: string): Record<string, string> | undefined => {
  const f: Record<string, string> = {};
  const add = (pairs: [string, string][]) => {
    for (const [k, v] of pairs) if (v && !(k in f)) f[k] = v;
  };
  for (const b of brackets(text)) add(splitLabeled(b.trim()));
  for (const line of text.split("\n")) {
    const m = line.trim().match(LABEL_LINE);
    if (m) add(splitLabeled(line.trim()));
  }
  return Object.keys(f).length ? f : undefined;
};

/** Existing fields with keys that are clearly mis-split prose (not labels). */
const junkKey = (k: string) =>
  /^[^\p{Lu}\p{N}]/u.test(k) || k.length > 45 || /[.„]/.test(k);

// ---------- 3. activation from source pages ----------
const pageCache = new Map<number, string>();
const pageText = (p: number): string => {
  if (!pageCache.has(p)) {
    const f = path.join(pagesDir, `${String(p).padStart(3, "0")}.txt`);
    pageCache.set(p, existsSync(f) ? readFileSync(f, "utf8") : "");
  }
  return pageCache.get(p)!;
};
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const activationFromPages = (e: HandbookEntry): string | undefined => {
  if (/^[+-]?\d/.test(e.name)) return undefined;
  let src = "";
  for (let p = e.page; p <= (e.pageEnd ?? e.page); p++)
    src += `${pageText(p)}\n`;
  const name = esc(e.name.trim()).replace(/\s+/g, "\\s+");
  const re = new RegExp(
    `(?:^|\\n)[ \\t]*(?:[\\uE000-\\uF8FF•-]|\\d+\\.)?\\s*„?${name}”?\\s*\\(([a-ząęółśżźćń/ ]+)\\)”?(?:\\s*[–-]|[ \\t]*(?:\\n|$))`,
    "u",
  );
  const m = src.match(re);
  if (!m) return undefined;
  const a = normActivation(m[1]);
  return a.split("/").every((p) => Object.values(ACT_WORD).includes(p))
    ? a
    : undefined;
};

// ---------- 4. wrap artifacts ----------
const LOWER = "a-ząęółśżźćń";
const LABELISH = /^[^\s:]+(?: [^\s:]+){0,3}:(\s|$)/u;
const joinWraps = (text: string): string => {
  const lines = text.split("\n");
  const out: string[] = [lines[0]];
  for (let i = 1; i < lines.length; i++) {
    const prev = out[out.length - 1];
    const cur = lines[i];
    const ok =
      prev !== "" &&
      cur !== "" &&
      !/^\s/.test(cur) &&
      !cur.startsWith("- ") &&
      !LABELISH.test(cur) &&
      // prose only: previous line ends mid-sentence and is not a short table/grid cell
      new RegExp(`[${LOWER},)”%]$`, "u").test(prev) &&
      prev.length >= 25 &&
      // lowercase/digit/quote continuation, or a long wrapped prose line before a capitalised word
      // never swallow a following "Name (pasywna) – ..." heading line
      !/^[^–.]{0,80}\((?:aktywn|pasywn|zadanie)/u.test(cur) &&
      (new RegExp(`^[${LOWER}]`, "u").test(cur) ||
        (/^[0-9„(]/u.test(cur) && new RegExp(`[${LOWER}]$`, "u").test(prev)) ||
        (new RegExp(`[${LOWER},]$`, "u").test(prev) &&
          prev.length >= 50 &&
          !LABELISH.test(prev.replace(/^- /, ""))));
    if (ok) out[out.length - 1] = `${prev} ${cur}`;
    else out.push(cur);
  }
  return out.join("\n");
};

// ---------- run ----------
const ACTIVE_KINDS = new Set(["ability", "talent", "pathOption"]);
const files = readdirSync(dataDir)
  .filter((f) => f.endsWith(".json"))
  .sort();
if (!existsSync(pagesDir))
  console.warn("warn: .pages missing (run scripts/pages.ts); step 3 skipped");

for (const file of files) {
  const fp = path.join(dataDir, file);
  const raw = readFileSync(fp, "utf8");
  const chunk = JSON.parse(raw) as HandbookChunk;
  for (const e of chunk.entries) {
    const x = e as HandbookEntry & {
      activation?: string;
      fields?: Record<string, string>;
    };
    const joined = joinWraps(e.text);
    if (joined !== e.text) {
      e.text = joined;
      bump(`text wraps joined (${e.kind})`);
    }
    if (!ACTIVE_KINDS.has(e.kind)) continue;
    if (x.activation !== undefined) {
      const n = normActivation(x.activation);
      if (n !== x.activation) {
        x.activation = n;
        bump(`activation normalized (${e.kind})`);
      }
    } else {
      const a = activationFromPages(e);
      if (a) {
        x.activation = a;
        bump(`activation from pages (${e.kind})`);
      }
    }
    if (x.fields) {
      for (const k of Object.keys(x.fields))
        if (junkKey(k)) {
          delete x.fields[k];
          bump(`junk field key removed (${e.kind})`);
        }
      if (Object.keys(x.fields).length === 0) x.fields = undefined;
    } else {
      const f = extractFields(e.text);
      if (f) {
        x.fields = f;
        bump(`fields filled (${e.kind})`);
      }
    }
  }
  const out = `${JSON.stringify(chunk, null, 2)}\n`;
  if (out !== raw) {
    bump("files changed");
    if (!dry) writeFileSync(fp, out);
  }
}
console.log(counts);
