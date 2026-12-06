/**
 * Why: read character identity names and relationships from the eager handbook index.
 * Use in: the sheet, creation wizard and stored character summaries.
 */
import { storedIdentityId } from "@/domain/save/migrations/identityId";
import { normalizeLabel } from "@/lib/idUtils";
import {
  CHARACTER_IDENTITIES,
  type ClassId,
  type RaceId,
  isClassId,
  isRaceId,
} from "@/types/enums";

const identityNames = <Id extends string>(
  isId: (value: string) => value is Id,
) =>
  Object.fromEntries(
    Object.entries(CHARACTER_IDENTITIES)
      .filter(([id]) => isId(id))
      .map(([id, entry]) => [id, entry.name]),
  ) as Record<Id, string>;

export const WOW_CLASS_NAMES_BY_ID = identityNames(isClassId);
export const WOW_RACE_NAMES_BY_ID = identityNames(isRaceId);

export const WOW_CLASSES = Object.values(WOW_CLASS_NAMES_BY_ID);
export const WOW_RACES = Object.values(WOW_RACE_NAMES_BY_ID);
export type WowClass = ClassId;

export const getWowClassId = (name: string): ClassId | null =>
  (Object.keys(WOW_CLASS_NAMES_BY_ID).find(
    (id) =>
      normalizeLabel(CHARACTER_IDENTITIES[id].name) === normalizeLabel(name),
  ) as ClassId | undefined) ?? null;

export const getWowRaceId = (name: string): RaceId | null =>
  (Object.keys(WOW_RACE_NAMES_BY_ID).find(
    (id) =>
      normalizeLabel(CHARACTER_IDENTITIES[id].name) === normalizeLabel(name),
  ) as RaceId | undefined) ?? null;

export const getWowClassNameById = (id: string): string | null => {
  const classId = storedIdentityId("classes", id);
  return isClassId(classId) ? WOW_CLASS_NAMES_BY_ID[classId] : null;
};

export const getWowRaceNameById = (id: string): string | null => {
  const raceId = storedIdentityId("races", id);
  return isRaceId(raceId) ? WOW_RACE_NAMES_BY_ID[raceId] : null;
};

export const getWowOriginNameById = (id: string): string | undefined =>
  CHARACTER_IDENTITIES[id]?.kind === "origin"
    ? CHARACTER_IDENTITIES[id].name
    : undefined;

export const originOptionsForRace = (
  raceId: string,
): Array<{ id: string; name: string }> =>
  Object.entries(CHARACTER_IDENTITIES).flatMap(([id, entry]) =>
    entry.kind === "origin" && entry.parentId === raceId
      ? [{ id, name: entry.name }]
      : [],
  );

export const isKnownWowClass = (value: string): value is WowClass =>
  getWowClassId(value) !== null;

export const isKnownWowRace = (value: string): boolean =>
  getWowRaceId(value) !== null;

export const getDefaultEnergyResourceNameForClass = (
  classId: string,
): string => (classId === "class:wojownik" ? "Gniew" : "Energia");
