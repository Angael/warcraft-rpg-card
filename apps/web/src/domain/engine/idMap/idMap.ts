/**
 * Why: translate v1 persisted ids (abilities, races, paths, skills...) to the
 * handbook ids the new engine uses (#35 decision 3: ids follow the wiki).
 * Use in: the engine shadow comparison now, the save migrator later.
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
): string | undefined => MAPS[category][v1Id];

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
