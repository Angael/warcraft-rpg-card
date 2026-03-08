/**
 * Why: validate and resolve implemented class path definitions at runtime.
 * Use in: path decision logic and screens that need a concrete path definition.
 * Keep out: raw path metadata and UI-specific formatting.
 */
import {
  CLASS_PATH_DEFINITIONS,
  type ClassPathDefinition,
} from "@/data/paths/classPathData";
import { isClassId, isClassPathId } from "@/types/enums";

export const getClassPathDefinitionById = (
  classPathId: string,
): ClassPathDefinition | null =>
  isClassPathId(classPathId)
    ? (CLASS_PATH_DEFINITIONS[classPathId] ?? null)
    : null;

export const getClassPathDefinition = (
  classId: string,
  pathId: string,
): ClassPathDefinition | null => {
  if (!isClassId(classId)) return null;
  const definition = getClassPathDefinitionById(pathId);
  if (!definition) return null;
  return definition.classId === classId ? definition : null;
};
