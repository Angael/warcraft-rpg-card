// Weapon entry
export interface Weapon {
  enabledBonuses?: number[];
  name: string;
  type: "melee" | "ranged" | "thrown" | "other";
  damage: string; // e.g., "1d6+2"
  hitModifier: number; // Additional modifier to calculated hit chance
  count: number;
  weight: number;
  notes: string;
}

// Combat statistics
export interface CombatStats {
  armorBonus: number; // Armor bonus from equipment
  armorBonusFromTalents: number; // Additional armor bonus from talent decisions
  resistance: number; // Magic resistance
  reactions: number; // Number of reactions per round
  initiative: number; // Initiative modifier
  // Movement ranges (calculated from AGY)
  movement: number; // Base movement
  charge: number; // Charge distance
  run: number; // Running distance
}

// Helper to create default combat stats
export const createDefaultCombatStats = (): CombatStats => ({
  armorBonus: 0,
  armorBonusFromTalents: 0,
  resistance: 0,
  reactions: 1,
  initiative: 0,
  movement: 2,
  charge: 4,
  run: 6,
});
