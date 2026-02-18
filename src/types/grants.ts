import type { Characteristic } from "@/types/enums";

export type GrantSource = "race" | "origin" | "class" | "path";

export interface AbilityGrant {
  abilityId?: string;
  name: string;
  description: string;
  isPassive: boolean;
}

export interface SkillGrant {
  name: string;
  rank: number;
}

export interface GrantManifest {
  source: GrantSource;
  sourceValue: string;
  statBonuses: Partial<Record<Characteristic, number>>;
  skills: SkillGrant[];
  abilities: AbilityGrant[];
}
