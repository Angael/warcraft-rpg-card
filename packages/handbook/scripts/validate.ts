/**
 * Validates domain handbook entries, their inline grants and the generated
 * indexes. Source coverage and alignment use the PDF page ranges in meta.ts.
 * Usage: node packages/handbook/scripts/validate.ts [chunkId ...]
 * HANDBOOK_SOURCE and HANDBOOK_CONTENT override the source text and content
 * directory for fixtures (a directory with an index.ts exporting CONTENT_FILES). Coverage compares word and number sets per page.
 */
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { buildGrantsIndex } from "../src/catalog.ts";
import { flattenContent } from "../src/content.ts";
import { linkTargets } from "../src/links.ts";
import { deriveMechanics } from "../src/mechanics.ts";
import { parseRequirement } from "../src/requirements.ts";
import {
  CHARACTERISTICS,
  type Characteristic,
  RESOURCE_IDS,
  type ResourceId,
} from "../src/types.ts";
import type { HandbookEntry, HandbookImage } from "../src/types.ts";
import { contentIssues } from "./content-checks.ts";
import { selfDescriptionIssues } from "./describes-itself.ts";
import {
  ALIGN_MIN,
  alignment,
  endsInsideBracket,
  entryIssues,
  misleadingLinks,
  numberTokens,
  siblingDuplicates,
  splitSentenceNames,
  words,
} from "./entry-checks.ts";
import { grantIssues } from "./grant-checks.ts";
import {
  contentModulePaths,
  importContentFiles,
  readContentFiles,
} from "./load-content.ts";

const COVERAGE_MIN = 0.9;
/** Legal notice pages, intentionally not extracted. */
const SKIP_PAGES = new Set([1, 573]);
/**
 * Reviewed number-coverage gaps (page → numbers): navigation or ordinal numbers with no rules
 * meaning. Add only after checking the PDF; anything else missing stays a warning.
 */
const REVIEWED_NUMBER_GAPS: Record<
  number,
  { numbers: string[] | "all"; reason: string }
> = {
  194: { numbers: "all", reason: "summons table of contents numbering" },
  195: { numbers: "all", reason: "summons table of contents numbering" },
  309: {
    numbers: ["10"],
    reason:
      "source lists „Szansa: UM + 10” and „Szansa: 91%” for Chmurka; data keeps 91% — unresolved source ambiguity",
  },
  317: { numbers: ["4"], reason: "talent list ordinal „4.”" },
  505: {
    numbers: ["99100"],
    reason: "PDF text layer glues the 99-100 table range",
  },
  537: {
    numbers: ["7", "8", "9"],
    reason: "L.p. ordinals of mad-scientist upgrades (stored as recipes)",
  },
  538: {
    numbers: ["11", "12", "13", "14"],
    reason: "L.p. ordinals of mad-scientist upgrades (stored as recipes)",
  },
  539: {
    numbers: ["16", "17", "18", "19"],
    reason: "L.p. ordinals of mad-scientist upgrades (stored as recipes)",
  },
};
/** Entries whose source text itself leaves a "[" unclosed (checked against the PDF). */
const SOURCE_UNCLOSED_BRACKETS = new Set([
  "ability:ziemia:rozzarzone_skaly", // PDF: "[raz na turę}"
  "ability:czarna_ksiega_smierci:mroczne_porazenie", // PDF: "[redukcja … obrażeń od tej zdolności)"
  "ability:ksiega_krwi:krwawe_ozywienie", // PDF: "[nie otrzymuje ich …" never closed
]);
const pkg = path.resolve(import.meta.dirname, "..");
const root = path.resolve(pkg, "../..");
const publicDir = path.join(root, "apps/web/public");
const only = new Set(process.argv.slice(2));

const sourcePath =
  process.env.HANDBOOK_SOURCE ??
  path.join(root, "apps/web/public/warcraft-rpg-10.1.0.txt");
if (!existsSync(sourcePath)) {
  console.error(`error source handbook text not found: ${sourcePath}`);
  process.exit(1);
}
const pages = readFileSync(sourcePath, "utf8").split("\f");
if (!pages.some((p) => words(p).length)) {
  console.error(`error source handbook text is empty: ${sourcePath}`);
  process.exit(1);
}
const IMAGE_SRC = /^\/wiki\/images\/[a-zA-Z]+\/[a-z0-9_]+\.avif$/;
const KINDS = new Set([
  "rule",
  "keyword",
  "race",
  "origin",
  "class",
  "classPath",
  "pathLevel",
  "pathOption",
  "skill",
  "abilitySchool",
  "ability",
  "talentTier",
  "talent",
  "creature",
  "table",
  "item",
  "recipe",
  "ingredient",
  "supplement",
]);

const errors: string[] = [];
const warnings: string[] = [];
const files = process.env.HANDBOOK_CONTENT
  ? await importContentFiles(process.env.HANDBOOK_CONTENT)
  : readContentFiles();
const layoutIssues = contentIssues(files);
if (!process.env.HANDBOOK_CONTENT) {
  const listed = new Set(files.map((file) => file.path));
  for (const file of contentModulePaths())
    if (!listed.has(file))
      layoutIssues.push(`${file}: not listed in content/index.ts`);
}
if (layoutIssues.length) {
  for (const issue of layoutIssues) console.error(`error ${issue}`);
  process.exit(1);
}
const content = flattenContent(files);
const chunks = Object.entries(content.meta?.chunks ?? {}).map(
  ([chunkId, range]) => ({ chunkId, ...range }),
);
const byId = new Map(content.entries.map((entry) => [entry.id, entry]));
const sourceChunk = new Map<string, string>();
for (const chunk of chunks) {
  if (
    !Number.isInteger(chunk.pageStart) ||
    !Number.isInteger(chunk.pageEnd) ||
    chunk.pageStart < 1 ||
    chunk.pageEnd < chunk.pageStart ||
    chunk.pageEnd > pages.length
  ) {
    errors.push(`meta.ts: invalid page range for ${chunk.chunkId}`);
    continue;
  }
  for (const id of chunk.entryOrder ?? []) {
    if (!byId.has(id))
      errors.push(`meta.ts: unknown entry in source order: ${id}`);
    if (sourceChunk.has(id))
      errors.push(`meta.ts: duplicate entry in source order: ${id}`);
    sourceChunk.set(id, chunk.chunkId);
  }
}
if (errors.length) {
  for (const error of errors) console.error(`error ${error}`);
  process.exit(1);
}
const allEntries = content.entries.map((e) => {
  const chunk =
    sourceChunk.get(e.id) ??
    chunks.find(
      ({ pageStart, pageEnd }) => e.page >= pageStart && e.page <= pageEnd,
    )?.chunkId;
  if (!chunk) errors.push(`${e.id}: page ${e.page} outside all source ranges`);
  return { chunk: chunk ?? "<no source range>", e };
});
const chunkRange = new Map(
  chunks.map((c) => [c.chunkId, [c.pageStart, c.pageEnd]]),
);
let alignChecked = 0;
let alignSkipped = 0;
for (const { chunk, e } of allEntries) {
  if (only.size && !only.has(chunk)) continue;
  const at = `${chunk}: ${e.id ?? "<no id>"}`;
  if (!KINDS.has(e.kind)) errors.push(`${at}: unknown kind ${e.kind}`);
  if (typeof e.id !== "string" || !e.id.startsWith(`${e.kind}:`))
    errors.push(`${at}: id must start with "${e.kind}:"`);
  else if (!/^[a-zA-Z]+(:[a-z0-9_]+)+$/.test(e.id))
    errors.push(`${at}: id segments must be slugs [a-z0-9_]`);
  if (typeof e.name !== "string" || !e.name.trim())
    errors.push(`${at}: missing name`);
  if (typeof e.text !== "string") errors.push(`${at}: text must be a string`);
  if (!Number.isInteger(e.page)) errors.push(`${at}: page must be an integer`);
  if (
    e.pageEnd !== undefined &&
    (!Number.isInteger(e.pageEnd) || e.pageEnd < e.page)
  )
    errors.push(`${at}: bad pageEnd`);
  // Manual `[[label|id]]` links anywhere in the entry must point at existing ids.
  for (const id of linkTargets(JSON.stringify(e)))
    if (!byId.has(id)) errors.push(`${at}: link target ${id} not found`);
  for (const msg of entryIssues(e, byId)) errors.push(`${at}: ${msg}`);
  for (const msg of selfDescriptionIssues(e, content.grants[e.id]))
    errors.push(`${at}: ${msg}`);
  const seen = new Set<string>();
  const checkImage = (image: HandbookImage | undefined) => {
    if (typeof image?.src !== "string" || !IMAGE_SRC.test(image.src)) {
      errors.push(`${at}: invalid illustration path`);
      return;
    }
    if (seen.has(image.src))
      errors.push(`${at}: duplicate illustration ${image.src}`);
    seen.add(image.src);
    if (
      !statSync(path.join(publicDir, image.src), {
        throwIfNoEntry: false,
      })?.isFile()
    )
      errors.push(`${at}: illustration ${image.src} not found`);
    if (
      !Number.isInteger(image.page) ||
      image.page < 1 ||
      image.page > pages.length
    )
      errors.push(`${at}: invalid PDF page for illustration ${image.src}`);
    if (
      !(Number.isInteger(image.width) && image.width > 0) ||
      !(Number.isInteger(image.height) && image.height > 0)
    )
      errors.push(`${at}: illustration ${image.src} needs width/height`);
  };
  if (e.images !== undefined) {
    if (!Array.isArray(e.images) || e.images.length === 0)
      errors.push(`${at}: images must be a non-empty array`);
    else for (const image of e.images) checkImage(image);
  }
  // Class crest printed before the class's ability-school chapter.
  if (e.kind === "class" && e.emblem !== undefined) checkImage(e.emblem);
  for (const msg of misleadingLinks(e)) errors.push(`${at}: ${msg}`);
  for (const [where, t] of [
    ["text", e.text],
    ...Object.entries(
      (e as { circleNotes?: Record<string, string> }).circleNotes ?? {},
    ).map(([c, v]) => [`circleNotes.${c}`, v]),
  ] as [string, unknown][])
    if (
      typeof t === "string" &&
      endsInsideBracket(t) &&
      !SOURCE_UNCLOSED_BRACKETS.has(e.id)
    )
      warnings.push(
        `${at}: ${where} ends inside an unclosed "[" — truncated note?`,
      );
  for (const msg of splitSentenceNames(e, pages)) errors.push(`${at}: ${msg}`);
  const al = alignment(e, pages);
  if (al) {
    alignChecked++;
    if (al.ratio < ALIGN_MIN)
      warnings.push(
        `${at}: only ${(al.ratio * 100).toFixed(0)}% of ${al.size} text words occur on its cited pages — possible extraction or page mismatch. Missing e.g.: ${al.missing.slice(0, 8).join(", ")}`,
      );
  } else alignSkipped++;
  const range = chunkRange.get(chunk);
  if (range && (e.page < range[0] || (e.pageEnd ?? e.page) > range[1]))
    errors.push(
      `${at}: pages ${e.page}-${e.pageEnd ?? e.page} outside chunk range ${range[0]}-${range[1]}`,
    );
  if (e.kind === "table") {
    if (!Array.isArray(e.columns) || !Array.isArray(e.rows))
      errors.push(`${at}: table needs columns and rows`);
    else {
      if (!e.columns.every((column) => typeof column === "string"))
        errors.push(`${at}: table headings must be strings`);
      e.rows.forEach((r, i) => {
        if (!Array.isArray(r) || r.length !== e.columns.length)
          errors.push(
            `${at}: row ${i} has ${r?.length} cells, expected ${e.columns.length}`,
          );
        else if (!r.every((cell) => typeof cell === "string"))
          errors.push(`${at}: row ${i} cells must be strings`);
      });
    }
  }
  if (
    (e.kind === "pathLevel" ||
      e.kind === "pathOption" ||
      e.kind === "talentTier" ||
      e.kind === "talent") &&
    !Number.isInteger(e.level)
  )
    errors.push(`${at}: level must be an integer`);
  if (
    e.kind === "skill" &&
    !["basic", "battle", "advanced"].includes(e.category)
  )
    errors.push(`${at}: bad skill category`);
  if ("puCost" in e && e.puCost !== undefined && typeof e.puCost !== "number")
    errors.push(`${at}: puCost must be a number`);
  if (e.kind === "ability" || e.kind === "talent" || e.kind === "pathOption") {
    // `mechanics` is a generated copy of fields/text; it must not drift from them.
    const want = JSON.stringify(deriveMechanics(e) ?? null);
    if (JSON.stringify(e.mechanics ?? null) !== want)
      errors.push(
        `${at}: mechanics out of date (run node packages/handbook/scripts/fill-mechanics.ts)`,
      );
    if (e.mechanicsCurated !== undefined)
      for (const msg of mechanicsShapeErrors(e.mechanicsCurated))
        errors.push(`${at}: mechanicsCurated ${msg}`);
  } else if ("mechanics" in e || "mechanicsCurated" in e)
    errors.push(`${at}: mechanics only on ability/talent/pathOption`);
  if (e.kind === "ability" && e.puDiscount) {
    const { boughtId, amount } = e.puDiscount;
    if (
      byId.get(boughtId)?.kind !== "ability" ||
      boughtId === e.id ||
      !Number.isInteger(amount) ||
      amount <= 0 ||
      !e.requirements?.some((note) => note.includes(`o ${amount} PU`))
    )
      errors.push(`${at}: invalid puDiscount or missing discount note`);
  }
  const requirementRules = e.requirements?.map((text) =>
    parseRequirement(text, { entry: e, entriesById: byId }),
  );
  if (JSON.stringify(e.requirementRules) !== JSON.stringify(requirementRules))
    errors.push(
      `${at}: requirementRules out of date (run node packages/handbook/scripts/fill-mechanics.ts)`,
    );
  for (const rules of e.requirementRules ?? []) {
    for (const rule of rules ?? []) {
      const ids =
        "entryIds" in rule
          ? rule.entryIds
          : "skillId" in rule
            ? [rule.skillId]
            : "schoolId" in rule
              ? [rule.schoolId]
              : [];
      for (const id of ids)
        if (!byId.has(id))
          errors.push(`${at}: requirementRules references unknown id ${id}`);
    }
  }
  if ("minLevel" in e) {
    const lvl = (e as { minLevel?: unknown }).minLevel;
    const reqs = (e as { requirements?: string[] }).requirements ?? [];
    if (e.kind !== "ability") errors.push(`${at}: minLevel only on abilities`);
    else if (!Number.isInteger(lvl) || (lvl as number) < 1)
      errors.push(`${at}: minLevel must be a positive integer`);
    else if (
      !reqs.some((r) => new RegExp(`poziom\\D{0,6}\\b${lvl}\\b`, "i").test(r))
    )
      errors.push(`${at}: minLevel ${lvl} not stated in requirements`);
  }
}

/** Shape of a hand-curated AbilityMechanics: known keys, units, resource and characteristic ids. */
function mechanicsShapeErrors(m: unknown): string[] {
  const out: string[] = [];
  const isNum = (v: unknown) =>
    typeof v === "number" && Number.isFinite(v) && v >= 0;
  if (!m || typeof m !== "object") return ["must be an object"];
  const o = m as Record<string, unknown>;
  for (const k of Object.keys(o))
    if (!["cost", "range", "castTime", "cooldown"].includes(k))
      out.push(`unknown key ${k}`);
  if ("cost" in o && o.cost !== null) {
    const ok =
      Array.isArray(o.cost) &&
      o.cost.every(
        (c: { resource?: unknown; amount?: unknown }) =>
          RESOURCE_IDS.includes(c?.resource as ResourceId) && isNum(c?.amount),
      );
    if (!ok) out.push("cost must be [{ resource: ResourceId, amount }]");
  }
  if ("range" in o && o.range !== null) {
    const r = o.range as {
      base?: unknown;
      scale?: Record<string, unknown> | null;
    };
    const scale = r?.scale;
    const ok =
      isNum(r?.base) &&
      (scale === undefined ||
        (!!scale &&
          typeof scale === "object" &&
          CHARACTERISTICS.includes(scale.characteristic as Characteristic) &&
          isNum(scale.add) &&
          Number.isInteger(scale.per) &&
          (scale.per as number) > 0));
    if (!ok)
      out.push("range must be { base, scale?: { characteristic, add, per } }");
  }
  if ("castTime" in o && o.castTime !== null) {
    const c = o.castTime as Record<string, unknown>;
    const keys = c && typeof c === "object" ? Object.keys(c) : [];
    const ok =
      keys.length === 1 &&
      ((keys[0] === "free" && c.free === true) ||
        ((keys[0] === "turns" || keys[0] === "minutes") && isNum(c[keys[0]])));
    if (!ok)
      out.push("castTime must be { free: true } | { turns } | { minutes }");
  }
  if ("cooldown" in o && o.cooldown !== null) {
    const c = o.cooldown as { every?: unknown; unit?: unknown };
    if (
      !(
        isNum(c?.every) &&
        ["turn", "minute", "hour", "day"].includes(c?.unit as string)
      )
    )
      out.push("cooldown must be { every, unit: turn|minute|hour|day }");
  }
  return out;
}

for (const msg of siblingDuplicates(allEntries.map(({ e }) => e)))
  errors.push(msg);

// Grant checks need the whole handbook because effects can reference other domains.
if (!only.size)
  for (const msg of grantIssues(buildGrantsIndex(content), byId))
    errors.push(`inline grants: ${msg}`);

// Granularity: catch "page dump" extractions that pass coverage but don't split entries.
const childCount = new Map<string, number>();
for (const { e } of allEntries)
  if (e.parentId)
    childCount.set(e.parentId, (childCount.get(e.parentId) ?? 0) + 1);
const ABILITY_MARKER = /\((aktywna|pasywna|zadanie)\)/g;
for (const { chunk, e } of allEntries) {
  if (only.size && !only.has(chunk)) continue;
  const at = `${chunk}: ${e.id}`;
  const text = typeof e.text === "string" ? e.text : "";
  const kids = childCount.get(e.id) ?? 0;
  if (e.kind === "pathLevel" && kids === 0)
    errors.push(
      `${at}: pathLevel has no pathOption children — split each option into its own pathOption entry`,
    );
  if (e.kind === "talentTier" && kids === 0)
    errors.push(
      `${at}: talentTier has no talent children — split each talent into its own talent entry`,
    );
  if (
    !["ability", "talent", "pathOption", "creature", "class", "skill"].includes(
      e.kind,
    )
  ) {
    const markers = text.match(ABILITY_MARKER)?.length ?? 0;
    if (markers >= 2)
      errors.push(
        `${at}: text contains ${markers} "(aktywna/pasywna/zadanie)" markers — each ability/talent must be its own entry`,
      );
  }
  if (text.length > 6000 && e.kind !== "table")
    errors.push(
      `${at}: text is ${text.length} chars — too large, split into proper child entries`,
    );
  if (/strona\s*\d+|część\s*\d+|page\s*\d+/i.test(e.name))
    errors.push(
      `${at}: name "${e.name}" looks like a page/part dump — entries must follow handbook headings, not pages`,
    );
  if (
    e.kind === "table" &&
    (!Array.isArray(e.columns) ||
      e.columns.length < 2 ||
      !Array.isArray(e.rows) ||
      e.rows.length === 0)
  )
    errors.push(
      `${at}: table must have >= 2 columns and >= 1 row (split cells using the .layout.txt page)`,
    );
  if (e.kind === "recipe" && e.ingredientVariants !== undefined) {
    const variants = e.ingredientVariants;
    if (
      e.ingredients !== undefined ||
      !Array.isArray(variants) ||
      variants.length < 2 ||
      variants.some(
        (list) =>
          !Array.isArray(list) ||
          !list.length ||
          list.some(
            (ingredient) =>
              typeof ingredient !== "string" || !ingredient.trim(),
          ),
      )
    )
      errors.push(
        `${at}: ingredientVariants must contain at least two nonempty ingredient lists and replace ingredients`,
      );
  }
  if (
    !text.trim() &&
    kids === 0 &&
    !(e as { quest?: unknown }).quest &&
    !(e as { refs?: unknown[] }).refs?.length &&
    !(e as { actions?: unknown[] }).actions?.length &&
    !(
      "fields" in e &&
      Object.entries(e.fields ?? {}).some(
        ([label, value]) =>
          label !== "Nazwa" && typeof value === "string" && value.trim(),
      )
    ) &&
    !["table", "pathLevel", "pathOption"].includes(e.kind)
  )
    errors.push(
      `${at}: no text, structured content or children — move its source content here`,
    );
}

// Coverage: words of each source page must appear in the extracted content of entries touching that page.
const contentByPage = new Map<number, Set<string>>();
const numbersByPage = new Map<number, Set<string>>();
const addContent = (page: number, s: string) => {
  const set = contentByPage.get(page) ?? new Set<string>();
  for (const w of words(s)) set.add(w);
  contentByPage.set(page, set);
  const nums = numbersByPage.get(page) ?? new Set<string>();
  for (const n of numberTokens(s)) nums.add(n);
  numbersByPage.set(page, nums);
};
const nameById = new Map(allEntries.map(({ e }) => [e.id, e.name]));
const entryContent = (e: HandbookEntry): string => {
  const parts: string[] = [e.name, e.text];
  const anyE = e as unknown as Record<string, unknown>;
  for (const key of ["fields", "stats", "circleNotes"]) {
    const f = anyE[key] as Record<string, string> | undefined;
    if (f) for (const [k, v] of Object.entries(f)) parts.push(k, v);
  }
  for (const key of [
    "requirements",
    "ingredients",
    "columns",
    "characteristics",
  ]) {
    const arr = anyE[key] as string[] | undefined;
    if (Array.isArray(arr)) parts.push(...arr);
  }
  if (e.kind === "recipe" && Array.isArray(e.ingredientVariants))
    parts.push(
      e.ingredientVariants
        .filter(Array.isArray)
        .map((list) => list.join(" "))
        .join(" lub "),
    );
  if (Array.isArray(anyE.rows))
    for (const r of anyE.rows) {
      if (Array.isArray(r)) parts.push(...r);
    }
  if (Array.isArray(anyE.ranks))
    for (const r of anyE.ranks as { rank?: number; text: string }[])
      parts.push(String(r?.rank ?? ""), r?.text);
  if (typeof anyE.level === "number") parts.push(String(anyE.level));
  if (Array.isArray(anyE.actions))
    for (const a of anyE.actions as {
      name: string;
      text: string;
      activation?: string;
      fields?: Record<string, string>;
    }[]) {
      if (!a) continue;
      parts.push(a.name, a.text, a.activation ?? "");
      for (const [k, v] of Object.entries(a.fields ?? {})) parts.push(k, v);
    }
  if (typeof anyE.group === "string") parts.push(anyE.group);
  if (typeof anyE.size === "string") parts.push(anyE.size);
  if (typeof anyE.type === "string") parts.push(anyE.type);
  if (typeof anyE.activation === "string") parts.push(anyE.activation);
  if (typeof anyE.puCost === "number") parts.push(String(anyE.puCost), "PU");
  const quest = anyE.quest as { task: string; reward: string } | undefined;
  if (quest) parts.push(quest.task, quest.reward);
  // Index entries (empty text + refs) list the referenced entries by name.
  if (typeof e.text === "string" && !e.text.trim() && Array.isArray(anyE.refs))
    for (const id of anyE.refs as string[]) parts.push(nameById.get(id) ?? "");
  return parts.join(" ");
};
for (const { e } of allEntries) {
  const end = e.pageEnd ?? e.page;
  if (
    !Number.isInteger(e.page) ||
    !Number.isInteger(end) ||
    e.page < 1 ||
    end > pages.length
  )
    continue;
  const content = entryContent(e);
  for (let p = e.page; p <= end; p++) addContent(p, content);
}
// Leftovers are extracted but invisible in the wiki: list them for review, never count them.
for (const c of chunks) {
  if (only.size && !only.has(c.chunkId)) continue;
  for (const l of c.leftovers ?? [])
    if (!SKIP_PAGES.has(l.page))
      warnings.push(
        `${c.chunkId}: unpublished leftover on page ${l.page} (${l.reason}) — move it into an entry or confirm it is not content`,
      );
}

let checkedPages = 0;
for (const c of chunks) {
  if (only.size && !only.has(c.chunkId)) continue;
  for (let p = c.pageStart; p <= c.pageEnd; p++) {
    if (SKIP_PAGES.has(p)) continue;
    const src = new Set(words(pages[p - 1] ?? ""));
    if (src.size === 0) continue;
    checkedPages++;
    const have = contentByPage.get(p) ?? new Set<string>();
    const missing = [...src].filter((w) => !have.has(w));
    const cov = 1 - missing.length / src.size;
    if (cov < COVERAGE_MIN)
      errors.push(
        `${c.chunkId}: page ${p} coverage ${(cov * 100).toFixed(0)}% < ${COVERAGE_MIN * 100}% — missing e.g.: ${missing.slice(0, 15).join(", ")}`,
      );
    const haveNums = numbersByPage.get(p) ?? new Set<string>();
    const lostNums = [...new Set(numberTokens(pages[p - 1] ?? ""))].filter(
      (n) =>
        !haveNums.has(n) &&
        REVIEWED_NUMBER_GAPS[p]?.numbers !== "all" &&
        !REVIEWED_NUMBER_GAPS[p]?.numbers.includes(n),
    );
    if (lostNums.length)
      warnings.push(
        `${c.chunkId}: page ${p} numbers missing from published content: ${lostNums.slice(0, 12).join(", ")}`,
      );
  }
}

// Honest totals: pages the coverage check could not or did not look at.
const sourcePages = pages.filter((p) => words(p).length).length;
const inChunk = new Set<number>();
for (const c of chunks)
  for (let p = c.pageStart; p <= c.pageEnd; p++) inChunk.add(p);
const unchunked = pages
  .map((p, i) => i + 1)
  .filter(
    (n) => words(pages[n - 1]!).length && !inChunk.has(n) && !SKIP_PAGES.has(n),
  );
if (!checkedPages)
  errors.push("no source pages were coverage-checked — wrong source or data?");
if (!only.size && unchunked.length)
  errors.push(`source pages with text but no chunk: ${unchunked.join(", ")}`);

for (const w of warnings) console.warn(`warn  ${w}`);
for (const e of errors) console.error(`error ${e}`);
console.log(
  `${chunks.length} chunks, ${allEntries.length} entries, ${checkedPages}/${sourcePages} source pages coverage-checked (${SKIP_PAGES.size} legal pages skipped), ${alignChecked} entries alignment-checked (${alignSkipped} too short or invalid), ${errors.length} errors, ${warnings.length} warnings`,
);
process.exit(errors.length ? 1 : 0);
