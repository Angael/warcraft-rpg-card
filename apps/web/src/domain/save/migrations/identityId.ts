/**
 * Resolves character identity IDs from older saves.
 * Use in save migration and when displaying summaries of stored characters.
 */
import { mapV1Id } from "@/domain/engine/idMap/idMap";

export type IdentityCategory = "races" | "origins" | "classes" | "classPaths";

export const storedIdentityId = (
  category: IdentityCategory,
  id: string,
): string => (id.includes(":") ? id : (mapV1Id(category, id) ?? id));
