import { PATH_DRUID_DRUID_KLA } from "@/data/paths/druid/druid_kla";
import { PATH_LOTR_TRUCICIEL } from "@/data/paths/lotr/truciciel";
import type { ClassPathDefinition } from "@/data/paths/types";
import { PATH_WOJOWNIK_GLADIATOR } from "@/data/paths/wojownik/gladiator";

const normalize = (value: string): string =>
  value.trim().toLocaleLowerCase("pl-PL");

export const CLASS_PATH_DEFINITIONS: Record<string, ClassPathDefinition> = {
  [PATH_WOJOWNIK_GLADIATOR.id]: PATH_WOJOWNIK_GLADIATOR,
  [PATH_LOTR_TRUCICIEL.id]: PATH_LOTR_TRUCICIEL,
  [PATH_DRUID_DRUID_KLA.id]: PATH_DRUID_DRUID_KLA,
};

const CLASS_PATH_ID_BY_CLASS_AND_NAME = Object.values(
  CLASS_PATH_DEFINITIONS,
).reduce<Record<string, string>>((acc, definition) => {
  acc[`${normalize(definition.className)}::${normalize(definition.pathName)}`] =
    definition.id;
  return acc;
}, {});

export const getClassPathId = (
  className: string,
  pathName: string,
): string | null =>
  CLASS_PATH_ID_BY_CLASS_AND_NAME[
    `${normalize(className)}::${normalize(pathName)}`
  ] ?? null;

export const getClassPathDefinitionById = (
  pathId: string,
): ClassPathDefinition | null => CLASS_PATH_DEFINITIONS[pathId] ?? null;

export type {
  ClassPathDefinition,
  ClassPathDecisionDefinition,
} from "@/data/paths/types";
