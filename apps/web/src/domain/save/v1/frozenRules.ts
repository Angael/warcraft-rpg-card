/**
 * Frozen v1 lookups for the save migrator. Keep sheet code on handbook rules.
 */
import { normalizeLabel } from "@/lib/idUtils";
import UNMAPPED from "../migrations/unmappedV1Abilities.json";
import ABILITIES from "./v1CatalogAbilities.json";
import ORIGINS from "./v1OriginIds.json";

interface V1CatalogAbility {
  name: string;
  description: string;
  isPassive: boolean;
  puCost: number;
}

const catalog: Readonly<Record<string, V1CatalogAbility>> = ABILITIES;
const unmapped: Readonly<Record<string, V1CatalogAbility>> = UNMAPPED.abilities;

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
  const origins: Readonly<Record<string, string>> =
    ORIGINS[raceId as keyof typeof ORIGINS];
  const label = normalizeLabel(rawOrigin);
  return Object.hasOwn(origins, label) ? origins[label] : undefined;
};
