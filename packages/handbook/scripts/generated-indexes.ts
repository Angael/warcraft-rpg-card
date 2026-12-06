/**
 * Builds the serialized indexes that eager sheet code imports. Used by the
 * generator and validator so both check the same output byte for byte.
 */
import { flattenContent, sourceEntries } from "../src/content.ts";
import type { HandbookGrants } from "../src/grants.ts";
import {
  buildAbilityTextIndex,
  serializeAbilityTextIndex,
} from "./ability-text.ts";
import { buildEngineAbilityIndex, serializeIndex } from "./engine-abilities.ts";

// Retain the published JSON comment for byte compatibility.
const GRANTS_COMMENT =
  "Engine rule data, hand-curated. Types and semantics: src/grants.ts; rules: FORMAT.md › Grants; checked by scripts/grant-checks.ts.";

export function buildGrantsIndex({
  grants,
  meta,
}: ReturnType<typeof flattenContent>): HandbookGrants {
  const ids = new Set([
    ...(meta?.grantOrder ?? []),
    ...Object.keys(grants).sort(),
  ]);
  return {
    $comment: GRANTS_COMMENT,
    grants: Object.fromEntries(
      [...ids].flatMap((id) =>
        Object.hasOwn(grants, id) ? [[id, grants[id]]] : [],
      ),
    ),
    notGrants: meta?.notGrants ?? {},
    unlockNotGrants: meta?.unlockNotGrants ?? {},
  };
}

function serializeGrantsIndex(grants: HandbookGrants): string {
  // The published file uses compact mention arrays when they fit on a line.
  return `${JSON.stringify(grants, null, 2).replace(
    / {6}"mentions": \[\n([\s\S]*?)\n {6}\]/g,
    (block, items: string) => {
      const line = `      "mentions": [${items.trim().split(/\n +/).join(" ")}]`;
      return line.length <= 80 ? line : block;
    },
  )}\n`;
}

export function generatedIndexes(content: ReturnType<typeof flattenContent>) {
  const grants = buildGrantsIndex(content);
  const entries = sourceEntries(content.entries, content.meta);
  return {
    "grants.json": serializeGrantsIndex(grants),
    "abilities.json": serializeIndex(buildEngineAbilityIndex(entries, grants)),
    "ability-text.json": serializeAbilityTextIndex(
      buildAbilityTextIndex(entries),
    ),
  };
}
