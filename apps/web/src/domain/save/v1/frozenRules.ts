/**
 * Frozen v1 lookups for the save migrator. Keep sheet code on handbook rules.
 */
import { normalizeLabel } from "@/lib/idUtils";
import { UNMAPPED_V1_ABILITIES as unmapped } from "../migrations/unmappedV1Abilities";
import {
  type V1CatalogAbility,
  V1_CATALOG_ABILITIES as catalog,
} from "./v1CatalogAbilities";
import { V1_ORIGIN_IDS as ORIGINS } from "./v1OriginIds";

export const getV1CatalogAbility = (
  id: string | undefined,
): V1CatalogAbility | undefined =>
  id ? (catalog[id] ?? unmapped[id]) : undefined;

const CLASS_IDS = new Set([
  "czarnoksieznik",
  "druid",
  "kaplan",
  "lotr",
  "lowca",
  "mag",
  "majster",
  "mnich",
  "paladyn",
  "szaman",
  "wojownik",
]);

export const isV1ClassId = (id: string): boolean => CLASS_IDS.has(id);

export const getV1OriginId = (
  raceId: string,
  rawOrigin: string,
): string | undefined => {
  if (!Object.hasOwn(ORIGINS, raceId)) return undefined;
  const origins = ORIGINS[raceId];
  const label = normalizeLabel(rawOrigin);
  return Object.hasOwn(origins, label) ? origins[label] : undefined;
};
