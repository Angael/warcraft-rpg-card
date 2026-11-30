/**
 * Why: one short "second line" per entry for lists and link cards (kind pages, ref grids, class rows):
 * key facts (race size/faction, creature life, table size, path levels…) or a trimmed text snippet.
 * Use in: WikiKindPage rows, entry-page link cards.
 * Keep out: React and rendering.
 */
import type { HandbookEntry } from "@wrpg/handbook";
import { bodyText, recipeIngredientLists } from "./entryText";
import type { HandbookIndex } from "./handbook";
import { countLabel, plural } from "./kinds";
import { stripMarkup } from "./linkify";

const SNIPPET_KINDS = new Set<HandbookEntry["kind"]>([
  "keyword",
  "rule",
  "ingredient",
  "supplement",
  "origin",
]);

/** First sentence-ish of the body, trimmed to `max` chars ("" when there is no text). */
export function snippet(e: HandbookEntry, max = 110): string {
  const t = stripMarkup(bodyText(e)).replace(/\s+/g, " ").trim();
  return t.length > max ? `${t.slice(0, max - 1).trimEnd()}…` : t;
}

const field = (e: HandbookEntry, ...keys: string[]) => {
  const f = "fields" in e ? e.fields : undefined;
  for (const k of keys) if (f?.[k]?.trim()) return f[k]!.trim();
  return "";
};

export function entryMetaLine(
  e: HandbookEntry,
  hb?: HandbookIndex,
): string | undefined {
  switch (e.kind) {
    case "race":
      return (
        [field(e, "Przynależność"), field(e, "Rozmiar")]
          .filter(Boolean)
          .join(" · ") || undefined
      );
    case "creature":
      return [e.size, e.stats?.Życie ? `Życie ${e.stats.Życie}` : ""]
        .filter(Boolean)
        .join(" · ");
    case "recipe": {
      const lists = recipeIngredientLists(e);
      const ingredients =
        lists.length > 1
          ? `Warianty składników (${lists.length})`
          : lists[0]?.slice(0, 3).join(", ");
      return [e.category, ingredients].filter(Boolean).join(" · ");
    }
    case "table":
      return e.rows.length
        ? `${plural(e.rows.length, ["wiersz", "wiersze", "wierszy"])} · ${e.columns.join(", ")}`
        : undefined;
    case "classPath":
    case "abilitySchool":
    case "class": {
      if (!hb) return undefined;
      const kids = hb.children.get(e.id) ?? [];
      const kind =
        e.kind === "classPath"
          ? "pathLevel"
          : e.kind === "class"
            ? "classPath"
            : "ability";
      const n = kids.filter((k) => k.kind === kind).length;
      return n ? countLabel(kind, n) : undefined;
    }
    default:
      if (!SNIPPET_KINDS.has(e.kind)) return undefined;
      return snippet(e) || undefined;
  }
}
