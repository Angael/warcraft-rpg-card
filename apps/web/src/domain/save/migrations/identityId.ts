/**
 * Resolves character identity IDs from older saves.
 * Use when migrating saves or reading stored identity metadata.
 */
import { mapV1Id } from "@/domain/engine/idMap/idMap";

export type IdentityCategory = "races" | "origins" | "classes" | "classPaths";

export const storedIdentityId = (
  category: IdentityCategory,
  id: string,
): string => (id.includes(":") ? id : (mapV1Id(category, id) ?? id));
