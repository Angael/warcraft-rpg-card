/** Migrator-only lookups between frozen v1 sheet skill keys and handbook IDs. */
import type { SkillKey } from "@/types/grants/unified";
import SKILL_KEYS from "./skillKeys.json";

export const handbookSkillIdFromV1 = (key: string): SkillKey | undefined =>
  Object.hasOwn(SKILL_KEYS, key)
    ? (SKILL_KEYS[key as keyof typeof SKILL_KEYS] as SkillKey)
    : undefined;

const V1_KEYS_BY_ID = new Map(
  Object.entries(SKILL_KEYS).map(([key, id]) => [id, key]),
);

export const v1SkillKeyFromHandbook = (id: string): string =>
  V1_KEYS_BY_ID.get(id) ?? id;
