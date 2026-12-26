/**
 * Why: per-entry shape, reference, extraction-structure (struct-*) and source-alignment checks for
 * handbook chunks, kept pure so validate.ts (CLI) and entry-checks.test.ts (fixtures + real-data
 * regression) share one rule set.
 * Use in: packages/handbook/scripts only. Keep out: file IO, page coverage, text hygiene (see
 * text-hygiene.test.ts).
 */
import { stripLinks } from "../src/links.ts";
import type { AlchemyRecipeInput, HandbookEntry } from "../src/types.ts";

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

function alchemyIssues(e: HandbookEntry, byId: Index): string[] {
  const issues: string[] = [];
  if (e.kind === "ability") {
    const isHerbalismQuest =
      e.id.startsWith("ability:ksiega_tajemnic_alchemicznych:zielarz_") &&
      e.activation === "zadanie";
    if (
      isHerbalismQuest
        ? !e.quest ||
          !isStr(e.alchemyPerkId) ||
          !/^alchemy:perk:[a-z0-9_]+$/.test(e.alchemyPerkId)
        : e.alchemyPerkId !== undefined
    )
      issues.push(
        "shape-alchemy-quest: only Herbalizm quests need an alchemyPerkId",
      );
  }
  if (
    e.kind === "ingredient" &&
    (e.alchemy !== undefined || e.fields?.Pospolitość)
  ) {
    const data = e.alchemy;
    if (
      !isStr(data?.imageSrc) ||
      !/^\/ingredients\/[a-z0-9_]+\.webp$/.test(data.imageSrc)
    )
      issues.push(
        "shape-alchemy-ingredient: expected an ingredients asset path",
      );
    const commonness = Number.parseInt(e.fields?.Pospolitość ?? "", 10);
    if (!Number.isInteger(data?.commonness) || data?.commonness !== commonness)
      issues.push(
        "shape-alchemy-commonness: commonness must match Pospolitość",
      );
    for (const key of ["whereToFind", "harvestChecks"] as const) {
      const list = data?.[key];
      if (
        list !== undefined &&
        (!isStrArray(list) || !list.length || list.some((item) => !item.trim()))
      )
        issues.push(
          `shape-alchemy-ingredient: ${key} must be a nonempty string array`,
        );
    }
  }
  if (
    e.kind !== "recipe" ||
    (e.category !== "mikstura" && e.alchemy === undefined)
  )
    return issues;

  const data = e.alchemy;
  if (!data || e.category !== "mikstura") {
    issues.push("shape-alchemy-recipe: potions require alchemy data");
    return issues;
  }
  if (
    ![0, 1, 2, 3].includes(data.circle) ||
    data.circle !== Number(e.fields?.Krąg ?? 0) ||
    e.puCost === undefined ||
    !isStr(data.imageSrc) ||
    !/^\/potions\/[a-z0-9_]+\.webp$/.test(data.imageSrc) ||
    (data.weight !== undefined &&
      !(Number.isFinite(data.weight) && data.weight > 0))
  )
    issues.push(
      "shape-alchemy-recipe: expected circle matching Krąg, PU cost, potion asset path and positive optional weight",
    );

  if (
    data.alternativeIngredients !== undefined &&
    !Array.isArray(data.alternativeIngredients)
  ) {
    issues.push(
      "shape-alchemy-inputs: alternativeIngredients must be an array of complete lists",
    );
    return issues;
  }
  const lists = [data.ingredients, ...(data.alternativeIngredients ?? [])];
  const sourceLists = e.ingredientVariants ?? [e.ingredients];
  if (lists.length !== sourceLists.length)
    issues.push(
      "shape-alchemy-inputs: need a structured list for each printed ingredient list",
    );
  lists.forEach((list: AlchemyRecipeInput[], index) => {
    const source = sourceLists[index];
    if (
      !Array.isArray(list) ||
      !list.length ||
      list.length !== source?.length
    ) {
      issues.push(
        "shape-alchemy-inputs: ingredient list must match the printed list length",
      );
      return;
    }
    const seen = new Set<string>();
    list.forEach((input, position) => {
      const amount = /^(\d+)x /i.exec(source[position] ?? "")?.[1];
      const id = input?.ingredientId ?? input?.recipeId;
      if (
        !input ||
        !isStr(id) ||
        "ingredientId" in input === "recipeId" in input ||
        !(Number.isSafeInteger(input.amount) && input.amount > 0) ||
        input.amount !== Number(amount)
      ) {
        issues.push(
          "shape-alchemy-inputs: expected one ingredientId or recipeId and the printed amount",
        );
        return;
      }
      const target = byId.get(id);
      const expectedKind =
        input.recipeId === undefined ? "ingredient" : "recipe";
      if (
        id === e.id ||
        target?.kind !== expectedKind ||
        !target.alchemy ||
        !e.refs?.includes(id) ||
        seen.has(id)
      )
        issues.push(
          `ref-alchemy-input: invalid, missing or repeated input ${id}`,
        );
      seen.add(id);
    });
  });
  return issues;
}

/**
 * Shape + reference problems of one entry. Each message starts with a stable rule slug
 * ("ref-parent", "shape-circle", ...) so the CLI and tests can identify failed rules.
 */
const PU_ONLY = /^(\d+(?:[.,]\d+)?) PU$/;
const NO_PU = /^brak kosztu PU$/i;

/**
 * `requirements` without extraction leftovers: PU prices (returned as `puCost`), a "Wymagania: "
 * prefix, "!…!" ban markers, a leading ", ", duplicates. Wording otherwise verbatim.
 */
export function cleanRequirements(items: readonly string[]): {
  requirements: string[];
  puCost?: number;
} {
  let puCost: number | undefined;
  const out: string[] = [];
  for (const item of items) {
    const text = item
      .trim()
      .replace(/^,\s*/, "")
      .replace(/^Wymagania:\s*/i, "")
      .replace(/^!\s*/, "")
      .replace(/\s*!$/, "")
      .trim();
    const price = PU_ONLY.exec(text);
    if (price) {
      puCost ??= Number(price[1].replace(",", "."));
      continue;
    }
    if (NO_PU.test(text)) {
      puCost ??= 0;
      continue;
    }
    if (text && !out.includes(text)) out.push(text);
  }
  return { requirements: out, ...(puCost !== undefined ? { puCost } : {}) };
}

export function entryIssues(e: HandbookEntry, byId: Index): string[] {
  const out = alchemyIssues(e, byId);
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
  if (isStrArray(a.requirements)) {
    const clean = cleanRequirements(a.requirements);
    if (
      JSON.stringify(clean.requirements) !== JSON.stringify(a.requirements) ||
      (clean.puCost !== undefined && a.puCost === undefined)
    )
      out.push(
        "requirements-hygiene: PU price, 'Wymagania:' prefix, '!' markers, leading ', ' or duplicates in requirements; edit requirements in the entry",
      );
  }
  if (
    a.activation !== undefined &&
    !(isStr(a.activation) && ACTIVATION.test(a.activation))
  )
    out.push(
      `shape-activation: activation ${JSON.stringify(a.activation)} is not a bare lowercase word`,
    );
  for (const key of ["group", "size", "type", "category"])
    if (a[key] !== undefined && !isStr(a[key]))
      out.push(`shape-${key}: ${key} must be a string`);

  if (e.summons) {
    if (!["ability", "talent", "pathOption"].includes(e.kind))
      out.push(`summons-kind: a ${e.kind} cannot summon`);
    const printed = stripLinks(`${e.text}\n${e.quest?.reward ?? ""}`);
    for (const { text, creatures, count = 1, moreAtLevels = [] } of e.summons) {
      if (!text || !printed.includes(text))
        out.push(`summons-text: "${text}" is not in the text`);
      if (!creatures.length) out.push(`summons-creatures: "${text}" has none`);
      for (const id of creatures)
        if (byId.get(id)?.kind !== "creature")
          out.push(`summons-creatures: ${id} is not a creature`);
      if (!/^[1-9]\d*(d[1-9]\d*)?$/.test(String(count)))
        out.push(`summons-count: ${count} is neither a number nor "1d4"`);
      if (!moreAtLevels.every((level) => Number.isInteger(level) && level > 1))
        out.push(`summons-levels: "${text}" has a wrong level`);
    }
  }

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

  out.push(...structureIssues(e, parent));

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
          e.ranks.every(
            (r) =>
              Number.isInteger(r?.rank) &&
              isStr(r?.text) &&
              (r.bonus === undefined ||
                (Number.isFinite(r.bonus) && r.bonus >= 0)),
          )
        )
      )
        out.push(
          "shape-ranks: ranks must be { rank: integer, text: string, bonus?: non-negative number }[]",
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

const CORE_STATS = new Set([
  "WS",
  "BS",
  "STR",
  "AGY",
  "STA",
  "PER",
  "INT",
  "SPT",
  "CHA",
]);
const CONTINUATION = /ci[aą]g dalszy|dalszy ci[aą]g|\(cd\.?\)/i;
const ACTIVATION_SUFFIX = /\((?:aktywna|pasywna|zadanie)\)\s*$/;

/**
 * Name cut off mid-sentence: the text repeats the name and goes straight on with the same sentence
 * ("Grell utrzymuje się" + " 2 tury…"). Unnamed traits must use a generic name ("Cecha") instead.
 */
export function truncatedName(name: string, text: string): boolean {
  const plain = stripLinks(text);
  if (name.trim().split(/\s+/).length < 2 || !plain.startsWith(name))
    return false;
  return /^[ ,]+[\p{Ll}\d„]/u.test(plain.slice(name.length));
}

/** "Heading – opis…" pasted whole into a name: the description belongs in `text`. */
const nameWithDescription = (name: string) =>
  /\s[–—]\s*\p{Ll}/u.test(name) ||
  (name.length > 50 && /\S\s*-\s+\p{Ll}\p{L}*\s+\p{L}/u.test(name));

/**
 * Extraction-structure problems: fragments of one handbook element split into separate entries or
 * pasted into the wrong field. These shipped as confusing wiki pages (a creature's WS–CHA row as a
 * standalone "table", "ciąg dalszy" halves, trait sentences as ability names).
 */
function structureIssues(
  e: HandbookEntry,
  parent: HandbookEntry | undefined,
): string[] {
  const out: string[] = [];
  if (e.kind === "table") {
    const core = (e.columns ?? []).filter((c) => CORE_STATS.has(c.trim()));
    if (core.length >= (parent?.kind === "creature" ? 1 : 6))
      out.push(
        "struct-statblock-table: characteristics row of a stat block — put WS…CHA into the creature's stats",
      );
  }
  if (CONTINUATION.test(e.name))
    out.push(
      `struct-continuation: "${e.name}" continues another entry across a page break — merge it into that entry`,
    );
  const named: Array<{ name: string; text: string; where: string }> = [];
  if (["ability", "talent", "pathOption"].includes(e.kind))
    named.push({ name: e.name, text: e.text ?? "", where: "name" });
  if (e.kind === "creature")
    for (const a of e.actions ?? [])
      named.push({ name: a.name, text: a.text, where: `action "${a.name}"` });
  for (const n of named) {
    if (n.where !== "name" && ACTIVATION_SUFFIX.test(n.name))
      out.push(
        `struct-activation-in-name: ${n.where} — move "(aktywna/pasywna)" into activation`,
      );
    if (truncatedName(n.name, n.text))
      out.push(
        `struct-truncated-name: ${n.where} is the start of its own sentence — unnamed traits use "Cecha" (creatures) or the full sentence (path options)`,
      );
    if (nameWithDescription(n.name))
      out.push(
        `struct-name-description: ${n.where} holds "Name – description" — keep only the name`,
      );
  }
  return out;
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * One sentence split between `name` and `text` at a PDF line break ("…Trucizny na Bronie” z" +
 * "księgi Zabójstwa Łotra."). A real "Name – opis" has a dash between them in the source; a split
 * sentence runs straight on. Needs the source pages, so validate.ts calls it, not entryIssues.
 */
export function splitSentenceNames(
  e: HandbookEntry,
  pages: readonly string[],
): string[] {
  const items: Array<{ name: string; text: string; where: string }> = [];
  if (["ability", "talent", "pathOption"].includes(e.kind))
    items.push({ name: e.name, text: e.text ?? "", where: "name" });
  if (e.kind === "creature")
    for (const a of e.actions ?? [])
      items.push({ name: a.name, text: a.text, where: `action "${a.name}"` });
  const candidates = items.filter(
    (x) => x.name.length >= 4 && /^\p{Ll}/u.test(stripLinks(x.text)),
  );
  if (!candidates.length) return [];
  const src = pages
    .slice(e.page - 1, e.pageEnd ?? e.page)
    .join(" ")
    .replace(/\s+/g, " ");
  return candidates
    .filter((x) => {
      const head = stripLinks(x.text).split(/\s+/).slice(0, 3).join(" ");
      return new RegExp(
        `${escapeRe(x.name.replace(/\s+/g, " "))} ${escapeRe(head)}`,
      ).test(src);
    })
    .map(
      (x) =>
        `struct-split-sentence: ${x.where} and text are one source sentence cut at a line break — rejoin them`,
    );
}

/**
 * Siblings of one kind sharing a name under one parent (e.g. a path's talent tiers hung under the
 * class next to the class's own "Poziom 5"). The wiki shows them as indistinguishable duplicates.
 */
export function siblingDuplicates(entries: Iterable<HandbookEntry>): string[] {
  const seen = new Map<string, string>();
  const out: string[] = [];
  for (const e of entries) {
    if (!e.parentId) continue;
    const key = `${e.kind}|${e.parentId}|${e.name.trim().toLocaleLowerCase("pl")}`;
    const first = seen.get(key);
    if (first)
      out.push(
        `${e.id}: struct-sibling-duplicate: same ${e.kind} name "${e.name}" as ${first} under ${e.parentId}`,
      );
    else seen.set(key, e.id);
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

/**
 * Numeric tokens of a string ("1x" → "1", "0,5" → "0.5"), footers removed. `words()` drops tokens
 * under 3 chars, so word coverage can't see lost costs or table cells like "1x Magiczny Pył".
 */
export const numberTokens = (s: string): string[] =>
  (s.replace(/strona\s*\|\s*\d+/gi, " ").match(/\d+(?:[.,]\d+)?/g) ?? []).map(
    (n) => n.replace(",", "."),
  );

/**
 * True when prose ends inside an unclosed `[...]` (manual `[[links]]` ignored) — the signature of
 * a note cut mid-sentence, e.g. "KRĄG III [dostęp … a zamiast tego są one".
 */
export function endsInsideBracket(text: string): boolean {
  const plain = text.replace(/\[\[[^\]]*\]\]/g, "");
  return plain.lastIndexOf("[") > plain.lastIndexOf("]");
}

/**
 * Known false-positive wiki links: the label matches a rules term, but the source uses the plain
 * word. Each pattern matches the raw link with its context; add an entry (with a reason) whenever a
 * review finds a new one, instead of trying to infer semantics automatically.
 */
export const MISLEADING_LINKS: { pattern: RegExp; reason: string }[] = [
  {
    pattern: /\[\[[^\]|]*\|keyword:prawdziwe\]\]\s+ekspert/iu,
    reason: "„prawdziwych ekspertów” is an ordinary adjective, not true damage",
  },
  {
    pattern: /całkowite\s+\[\[[^\]|]*\|skill:ukrycie\]\]\s+całego/iu,
    reason:
      "transmogrification hides an equipment item cosmetically, not the Ukrycie skill",
  },
];

/** Messages for links in `e` that match MISLEADING_LINKS. */
export function misleadingLinks(e: HandbookEntry): string[] {
  const raw = JSON.stringify(e);
  return MISLEADING_LINKS.filter(({ pattern }) => pattern.test(raw)).map(
    ({ reason }) => `misleading link: ${reason}`,
  );
}
