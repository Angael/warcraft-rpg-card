export interface RaceAbilityBookEntry {
  id?: string;
  name: string;
  description: string;
  isPassive: boolean;
  puCost: null;
  krag: null;
  school: null;
}

export interface RaceOriginAbilityBook {
  originId?: string;
  originName: string;
  abilities: readonly RaceAbilityBookEntry[];
}

export interface RaceAbilityBook {
  raceId?: string;
  baseAbilities: readonly RaceAbilityBookEntry[];
  origins: readonly RaceOriginAbilityBook[];
}

export type RaceAbilityBookById = Record<string, RaceAbilityBook>;
