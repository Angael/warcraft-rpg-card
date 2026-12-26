/**
 * Why: one short "second line" per entry for lists and link cards (kind pages, ref grids, class rows):
 * key facts (race size/faction, creature life, table size, path levels…) or a trimmed text snippet.
 * Use in: WikiKindPage rows, entry-page link cards.
 * Keep out: React and rendering.
 */
import { getCatalogCreature } from "@/domain/companions/creatureCatalog";
import { countLabel, countOf } from "./kinds";
import {
  type WikiIndex,
  type WikiSummary,
  clipWikiSnippet,
} from "./wikiSummary";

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

/** "Bojowy · średni" for a mount, else the book's type or size. */
const creatureType = (e: WikiSummary): string | undefined => {
  const creature = getCatalogCreature(e.id);
  if (creature?.mount)
    return [creature.mount.role, creature.block.size.toLocaleLowerCase("pl")]
      .filter(Boolean)
      .join(" · ");
  return e.type ?? e.size;
};

export function entryMetaLine(
  e: WikiSummary,
  hb: WikiIndex,
): string | undefined {
  switch (e.kind) {
    case "race":
      return (
        [e.fields?.Przynależność?.trim(), e.fields?.Rozmiar?.trim()]
          .filter(Boolean)
          .join(" · ") || undefined
      );
    case "creature":
      return [creatureType(e), e.life ? `Życie ${e.life}` : ""]
        .filter(Boolean)
        .join(" · ");
    case "recipe":
      return [e.category, e.ingredientTeaser].filter(Boolean).join(" · ");
    case "table":
      return e.rowCount
        ? `${countOf(e.rowCount, ["wiersz", "wiersze", "wierszy"])} · ${e.columns?.join(", ")}`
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
