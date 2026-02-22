import type { AbilitySchoolId } from "@/types/enums";

export interface ClassAbilityDefinition {
  id: string;
  name: string;
  description: string;
  isPassive: boolean;
  puCost: number;
  krag: number | null;
}

export interface AbilitySchoolDefinition {
  id: AbilitySchoolId;
  name: string;
  abilities: Record<string, ClassAbilityDefinition>;
}
