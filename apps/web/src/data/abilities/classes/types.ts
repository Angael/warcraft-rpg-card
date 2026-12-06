import type { AbilitySchoolId } from "@/types/enums";

export interface ClassAbilityDefinition {
  id: string;
  name: string;
  description: string;
  isPassive: boolean;
  puCost: number;
  krag: number | null;
  /** What buying it needs (stats, other abilities, exclusions): shown only where it can be bought. */
  requirements?: readonly string[];
}

export interface AbilitySchoolDefinition {
  id: AbilitySchoolId;
  name: string;
  abilities: Record<string, ClassAbilityDefinition>;
}
