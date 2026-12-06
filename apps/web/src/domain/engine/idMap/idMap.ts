import GENERATED from "@/domain/save/v1/idMap.generated.json";
/**
 * Why: translate v1 persisted ids (abilities, races, paths, skills...) to the
 * handbook ids the new engine uses (#35 decision 3: ids follow the wiki).
 * Use in: save migration and compatibility lookups for persisted IDs.
 * The checked-in ID map is frozen and no longer regenerated.
 */
import { UNMAPPED } from "./curated";

export type IdMapCategory = Exclude<
  keyof typeof GENERATED,
  "$comment" | "pathOptions" | "unmatched"
>;

const MAPS: Record<IdMapCategory, Readonly<Record<string, string>>> = GENERATED;
const PATH_OPTIONS: Readonly<Record<string, readonly string[]>> =
  GENERATED.pathOptions;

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
): readonly string[] | undefined => PATH_OPTIONS[`${v1PathId}/${optionId}`];

/** Why a v1 id deliberately has no handbook counterpart, if it is known. */
export const unmappedReason = (
  category: IdMapCategory,
  v1Id: string,
): string | undefined => UNMAPPED[`${category}:${v1Id}`];
