/**
 * Why: expose runtime lookup helpers for class path metadata.
 * Use in: components and domain logic that need validated path names or class-to-path lists.
 * Keep out: source path names/IDs and full path decision definitions.
 */
import {
  CLASS_PATH_IDS_BY_CLASS,
  CLASS_PATH_ID_BY_CLASS_AND_PATH,
  CLASS_PATH_NAME,
} from "@/data/paths/classPathCatalog";
import { type ClassPathId, isClassId, isClassPathId } from "@/types/enums";

export const getClassPathNameById = (classPathId: string): string | null =>
  isClassPathId(classPathId) ? CLASS_PATH_NAME[classPathId] : null;

export const getClassPathIdsForClass = (
  classId: string,
): readonly ClassPathId[] => {
  if (!isClassId(classId)) return [];
  return CLASS_PATH_IDS_BY_CLASS[classId];
};

export const getClassPathNameByPathId = (
  classId: string,
  pathId: string,
): string | null => {
  const classPathId = CLASS_PATH_ID_BY_CLASS_AND_PATH[`${classId}::${pathId}`];
  if (!classPathId) return null;
  return CLASS_PATH_NAME[classPathId];
};
