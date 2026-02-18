import type { AbilitySchoolId } from "@/types/enums";

export interface ClassAbilityDefinition {
  id: string;
  name: string;
  description: string;
  isPassive: boolean;
  puCost: number;
  krag: number | null;
  /** Ability granted for free at character creation. true = always given, "choice" = pick one from a group */
  isStarter?: true | "choice";
}

export interface AbilitySchoolDefinition {
  id: AbilitySchoolId;
  name: string;
  abilities: Record<string, ClassAbilityDefinition>;
}
