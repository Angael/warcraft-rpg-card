/**
 * Why: provide normalized Warcraft race/class name lookup tables.
 * Use in: import flows and UI that maps external names back to canonical IDs.
 * Keep out: gameplay calculations and persisted character state changes.
 */
import { CLASS_NAME } from "@/data/classes";
import { RACE_NAME } from "@/data/races";
import { normalizeLabel } from "@/lib/idUtils";
import {
  CLASS_ID,
  type ClassId,
  type RaceId,
  isClassId,
  isRaceId,
} from "@/types/enums";

export const WOW_CLASSES = Object.values(CLASS_NAME);
export const WOW_RACES = Object.values(RACE_NAME);

export type WowClass = ClassId;

export const WOW_CLASS_NAMES_BY_ID: Record<ClassId, string> =
  CLASS_NAME as Record<ClassId, string>;

export const WOW_RACE_NAMES_BY_ID: Record<RaceId, string> = Object.fromEntries(
  Object.entries(RACE_NAME),
) as Record<RaceId, string>;

const WOW_CLASS_ID_BY_NAME: Record<string, ClassId> = Object.fromEntries(
  Object.entries(CLASS_NAME).map(([id, name]) => [name, id]),
) as Record<string, ClassId>;

const WOW_RACE_ID_BY_NAME: Record<string, RaceId> = Object.fromEntries(
  Object.entries(RACE_NAME).map(([id, name]) => [name, id]),
) as Record<string, RaceId>;

export const WOW_CLASSES_WITH_GNIEW: readonly ClassId[] = [CLASS_ID.wojownik];

export const getWowClassId = (className: string): string | null => {
  const target = normalizeLabel(className);
  for (const [knownName, knownId] of Object.entries(WOW_CLASS_ID_BY_NAME)) {
    if (normalizeLabel(knownName) === target) return knownId;
  }
  return null;
};

export const getWowClassNameById = (classId: string): string | null =>
  isClassId(classId) ? WOW_CLASS_NAMES_BY_ID[classId] : null;

export const getWowRaceId = (raceName: string): string | null => {
  const target = normalizeLabel(raceName);
  for (const [knownName, knownId] of Object.entries(WOW_RACE_ID_BY_NAME)) {
    if (normalizeLabel(knownName) === target) return knownId;
  }
  return null;
};

export const getWowRaceNameById = (raceId: string): string | null =>
  isRaceId(raceId) ? WOW_RACE_NAMES_BY_ID[raceId] : null;

export const isKnownWowClass = (value: string): value is WowClass => {
  const normalized = normalizeLabel(value);
  return WOW_CLASSES.some(
    (className) => normalizeLabel(className) === normalized,
  );
};

export const isKnownWowRace = (value: string): boolean => {
  const normalized = normalizeLabel(value);
  return WOW_RACES.some((raceName) => normalizeLabel(raceName) === normalized);
};

export const getDefaultEnergyResourceNameForClass = (
  classId: string,
): string =>
  isClassId(classId) && WOW_CLASSES_WITH_GNIEW.includes(classId)
    ? "Gniew"
    : "Energia";
