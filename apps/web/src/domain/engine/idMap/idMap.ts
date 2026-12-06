/**
 * Why: translate v1 persisted ids (abilities, races, paths, skills...) to the
 * handbook ids the new engine uses (#35 decision 3: ids follow the wiki).
 * Use in: save migration and compatibility lookups for the v1 catalogs.
 * Keep out: matching logic (./buildIdMap.ts) and hand curation (./curated.ts).
 */
import type { IdMapCategory } from "./buildIdMap";
import { UNMAPPED } from "./curated";
import GENERATED from "./idMap.generated.json";

export type { IdMapCategory };

const MAPS = GENERATED as unknown as Record<
  IdMapCategory,
  Readonly<Record<string, string>>
> & { pathOptions: Readonly<Record<string, readonly string[]>> };

/** Handbook id for a v1 id, or undefined (see `unmappedReason`). */
export const mapV1Id = (
  category: IdMapCategory,
  v1Id: string,
): string | undefined =>
  Object.hasOwn(MAPS[category], v1Id) ? MAPS[category][v1Id] : undefined;

/** Handbook pathOption ids for a v1 path option. */
export const mapV1PathOption = (
  v1PathId: string,
  optionId: string,
): readonly string[] | undefined => MAPS.pathOptions[`${v1PathId}/${optionId}`];

/** Why a v1 id deliberately has no handbook counterpart, if it is known. */
export const unmappedReason = (
  category: IdMapCategory,
  v1Id: string,
): string | undefined => UNMAPPED[`${category}:${v1Id}`];

const REVERSE = new Map<IdMapCategory, Map<string, string[]>>();

/**
 * Every v1 id that maps to a handbook id (v1 has duplicates of some entries), in map order; []
 * when none does. Used where the engine (handbook ids) meets v1 data (the sheet's catalogs).
 */
export const v1IdsFor = (
  category: IdMapCategory,
  handbookId: string,
): readonly string[] => {
  let reverse = REVERSE.get(category);
  if (!reverse) {
    reverse = new Map();
    for (const [v1Id, mapped] of Object.entries(MAPS[category])) {
      const list = reverse.get(mapped) ?? [];
      list.push(v1Id);
      reverse.set(mapped, list);
    }
    REVERSE.set(category, reverse);
  }
  return reverse.get(handbookId) ?? [];
};
