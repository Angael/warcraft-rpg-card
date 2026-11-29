/**
 * Why: per-entry shape, reference and source-alignment checks for handbook chunks, kept pure so
 * validate.ts (CLI) and entry-checks.test.ts (fixtures + real-data regression) share one rule set.
 * Use in: packages/handbook/scripts only. Keep out: file IO, page coverage, granularity heuristics.
 */
import { stripLinks } from "../src/links.ts";
import type { HandbookEntry } from "../src/types.ts";

/** Lowercase words (>= 3 chars) of a string, with "Strona | N" footers removed. */
export const words = (s: string): string[] =>
  s
    .toLowerCase()
    .replace(/strona\s*\|\s*\d+/g, " ")
    .split(/[^\p{L}\p{N}]+/u)
    .filter((w) => w.length >= 3);

/**
 * Advanced-book talent trees with no class entry: their `classId` deliberately points at a missing
 * `class:<slug>` and the wiki falls back to a classPath with that slug or the slug itself
 * (apps/web/src/wiki/pages/kindFinders.ts › classLabel). Any other dangling classId is an error.
 */
export const ADVANCED_CLASS_IDS = new Set([
  "class:rycerz_smierci",
  "class:lowca_demonow",
  "class:krwowego_kultysty",
]);

/** Allowed parent kinds per child kind (handbook hierarchy). */
const PARENT_KINDS: Partial<Record<string, readonly string[]>> = {
  origin: ["race"],
  classPath: ["class"],
  pathLevel: ["classPath"],
  pathOption: ["pathLevel"],
  talentTier: ["class", "classPath"],
  talent: ["talentTier"],
  abilitySchool: ["class"],
  keyword: ["rule"],
  rule: ["rule"],
};

/** Bare lowercase activation word(s); "aktywna/pasywna" is verbatim in the source (p. 19152 etc.). */
const ACTIVATION = /^\p{Ll}+(\/\p{Ll}+)*$/u;

type Index = ReadonlyMap<string, HandbookEntry>;
const isStr = (v: unknown): v is string => typeof v === "string";
const isStrArray = (v: unknown) => Array.isArray(v) && v.every(isStr);
const isStrMap = (v: unknown) =>
  !!v &&
  typeof v === "object" &&
  !Array.isArray(v) &&
  Object.values(v).every(isStr);

/**
 * Shape + reference problems of one entry. Each message starts with a stable rule slug
 * ("ref-parent", "shape-circle", ...) so the CLI and tests can identify failed rules.
 */
export function entryIssues(e: HandbookEntry, byId: Index): string[] {
  const out: string[] = [];
  const a = e as unknown as Record<string, unknown>;
  const get = (id: unknown) => (isStr(id) ? byId.get(id) : undefined);

  for (const key of ["refs", "tags", "aliases", "requirements"])
    if (a[key] !== undefined && !isStrArray(a[key]))
      out.push(`shape-${key}: ${key} must be a string array`);
  for (const key of ["fields", "stats"])
    if (a[key] !== undefined && !isStrMap(a[key]))
      out.push(`shape-${key}: ${key} must map labels to strings`);
  if (a.quest !== undefined) {
    const q = a.quest as Record<string, unknown> | null;
    if (!q || !isStr(q.task) || !isStr(q.reward))
      out.push("shape-quest: quest needs string task and reward");
  }
  if (
    a.puCost !== undefined &&
    !(
      typeof a.puCost === "number" &&
      Number.isFinite(a.puCost) &&
      a.puCost >= 0
    )
  )
    out.push(
      "shape-puCost: puCost must be a non-negative number (0.5 / 0.25 PU exist)",
    );
  if (
    a.activation !== undefined &&
    !(isStr(a.activation) && ACTIVATION.test(a.activation))
  )
    out.push(
      `shape-activation: activation ${JSON.stringify(a.activation)} is not a bare lowercase word`,
    );
  for (const key of ["group", "size", "category"])
    if (a[key] !== undefined && !isStr(a[key]))
      out.push(`shape-${key}: ${key} must be a string`);

  if (Array.isArray(e.refs))
    for (const id of e.refs)
      if (!byId.has(id)) out.push(`ref-refs: refs target ${id} not found`);

  const parent = get(e.parentId);
  if (e.parentId !== undefined) {
    if (!parent) out.push(`ref-parent: parentId ${e.parentId} not found`);
    else if (parent.id === e.id)
      out.push("ref-parent: entry is its own parent");
    else {
      const allowed = PARENT_KINDS[e.kind];
      if (allowed && !allowed.includes(parent.kind))
        out.push(
          `ref-parent-kind: ${e.kind} cannot have a ${parent.kind} parent`,
        );
    }
  }

  const classRef = (required: boolean) => {
    const id = a.classId;
    if (id === undefined) {
      if (required) out.push("ref-classId: classId is required");
      return;
    }
    const target = get(id);
    if (target) {
      if (target.kind !== "class")
        out.push(
          `ref-classId: classId ${String(id)} is a ${target.kind}, not a class`,
        );
    } else if (
      !(e.kind === "talentTier" || e.kind === "talent") ||
      !ADVANCED_CLASS_IDS.has(id as string)
    )
      out.push(`ref-classId: classId ${String(id)} not found`);
  };
  const pathRef = () => {
    const target = get(a.classPathId);
    if (a.classPathId === undefined)
      out.push("ref-classPathId: classPathId is required");
    else if (target?.kind !== "classPath")
      out.push(
        `ref-classPathId: classPathId ${String(a.classPathId)} is not a classPath`,
      );
  };

  switch (e.kind) {
    case "classPath":
      classRef(true);
      if (e.parentId !== e.classId)
        out.push("ref-align: parentId must equal classId");
      break;
    case "pathLevel":
      pathRef();
      if (e.parentId !== e.classPathId)
        out.push("ref-align: parentId must equal classPathId");
      if (
        e.choose !== undefined &&
        !(Number.isInteger(e.choose) && e.choose > 0)
      )
        out.push("shape-choose: choose must be a positive integer");
      break;
    case "pathOption":
      pathRef();
      if (parent?.kind === "pathLevel") {
        if (parent.classPathId !== e.classPathId)
          out.push("ref-align: classPathId differs from its pathLevel");
        if (parent.level !== e.level)
          out.push("ref-align: level differs from its pathLevel");
      }
      break;
    case "talentTier":
      classRef(true);
      break;
    case "talent":
      classRef(true);
      if (parent?.kind === "talentTier") {
        if (parent.classId !== e.classId)
          out.push("ref-align: classId differs from its talentTier");
        if (parent.level !== e.level)
          out.push("ref-align: level differs from its talentTier");
      }
      break;
    case "abilitySchool":
      classRef(false);
      break;
    case "ability":
      if (e.circle !== undefined && ![1, 2, 3].includes(e.circle as number))
        out.push(
          `shape-circle: circle ${JSON.stringify(e.circle)} must be 1, 2 or 3 (omit when none)`,
        );
      break;
    case "skill":
      if (!isStrArray(e.characteristics) || !e.characteristics.length)
        out.push(
          "shape-characteristics: skill needs characteristic abbreviations",
        );
      if (
        e.ranks !== undefined &&
        !(
          Array.isArray(e.ranks) &&
          e.ranks.every((r) => Number.isInteger(r?.rank) && isStr(r?.text))
        )
      )
        out.push(
          "shape-ranks: ranks must be { rank: integer, text: string }[]",
        );
      break;
    case "creature":
      if (
        e.actions !== undefined &&
        !(
          Array.isArray(e.actions) &&
          e.actions.every(
            (x) =>
              isStr(x?.name) &&
              isStr(x?.text) &&
              (x.activation === undefined || isStr(x.activation)) &&
              (x.fields === undefined || isStrMap(x.fields)),
          )
        )
      )
        out.push(
          "shape-actions: actions must be { name, text, activation?, fields? }[] of strings",
        );
      break;
    case "recipe":
      if (e.ingredients !== undefined && !isStrArray(e.ingredients))
        out.push("shape-ingredients: ingredients must be a string array");
      break;
  }
  return out;
}

/** Entries with fewer distinct words are too short for a meaningful alignment ratio. */
export const ALIGN_MIN_WORDS = 8;
/** Share of an entry's own text words that must appear on its claimed source pages. */
export const ALIGN_MIN = 0.7;

/**
 * Semantic alignment: page coverage is a union over all entries, so text placed under the wrong
 * entry or with the wrong page still "covers" the page. This checks the reverse direction — the
 * entry's own `text` must come from pages page..pageEnd. Returns null when too short to judge.
 */
export function alignment(
  e: HandbookEntry,
  pages: readonly string[],
): { ratio: number; size: number; missing: string[] } | null {
  const own = new Set(
    words(stripLinks(typeof e.text === "string" ? e.text : "")),
  );
  const end = e.pageEnd ?? e.page;
  if (
    own.size < ALIGN_MIN_WORDS ||
    !Number.isInteger(e.page) ||
    !Number.isInteger(end) ||
    e.page < 1 ||
    end < e.page ||
    end > pages.length
  )
    return null;
  const src = new Set<string>();
  for (let p = e.page; p <= end; p++)
    for (const w of words(pages[p - 1] ?? "")) src.add(w);
  const missing = [...own].filter((w) => !src.has(w));
  return { ratio: 1 - missing.length / own.size, size: own.size, missing };
}
