/**
 * Why: one short "second line" per entry for lists and link cards (kind pages, ref grids, class rows):
 * key facts (race size/faction, creature life, table size, path levels…) or a trimmed text snippet.
 * Use in: WikiKindPage rows, entry-page link cards.
 * Keep out: React and rendering.
 */
import { type WikiSummary, clipWikiSnippet } from "@wrpg/handbook/wikiManifest";
import { countLabel, plural } from "./kinds";
import type { ManifestIndex } from "./manifest";

const SNIPPET_KINDS = new Set<WikiSummary["kind"]>([
  "keyword",
  "rule",
  "ingredient",
  "supplement",
  "origin",
]);

/** First sentence-ish of the body, trimmed to `max` chars ("" when there is no text). */
export function snippet(e: WikiSummary, max = 110): string {
  return clipWikiSnippet(e.snippet ?? "", max);
}

export function entryMetaLine(
  e: WikiSummary,
  hb: ManifestIndex,
): string | undefined {
  switch (e.kind) {
    case "race":
      return (
        [e.fields?.Przynależność?.trim(), e.fields?.Rozmiar?.trim()]
          .filter(Boolean)
          .join(" · ") || undefined
      );
    case "creature":
      return [e.size, e.life ? `Życie ${e.life}` : ""]
        .filter(Boolean)
        .join(" · ");
    case "recipe":
      return [e.category, e.ingredientTeaser].filter(Boolean).join(" · ");
    case "table":
      return e.rowCount
        ? `${plural(e.rowCount, ["wiersz", "wiersze", "wierszy"])} · ${e.columns?.join(", ")}`
        : undefined;
    case "classPath":
    case "abilitySchool":
    case "class": {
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
