import { type } from "arktype";

// Weapon entry
export const weaponSchema = type({
  name: "string",
  type: '"melee"|"ranged"|"thrown"|"other"',
  damage: "string", // e.g., "1d6+2"
  hitModifier: "number", // Additional modifier to calculated hit chance
  count: "number>=0",
  weight: "number>=0",
  notes: "string",
});

export type Weapon = typeof weaponSchema.infer;

// Combat statistics
export const combatStatsSchema = type({
  baseArmor: "number>=0", // Base armor class
  armorBonus: "number", // Armor bonus from equipment
  armorBonusFromTalents: "number", // Additional armor bonus from talent decisions
  shieldBonus: "number", // Shield bonus
  resistance: "number", // Magic resistance
  reactions: "number", // Number of reactions per round
  initiative: "number", // Initiative modifier
  // Movement ranges (calculated from AGY)
  movement: "number>=0", // Base movement
  charge: "number>=0", // Charge distance
  run: "number>=0", // Running distance
});

export type CombatStats = typeof combatStatsSchema.infer;

// Helper to create default combat stats
export const createDefaultCombatStats = (): CombatStats => ({
  baseArmor: 10,
  armorBonus: 0,
  armorBonusFromTalents: 0,
  shieldBonus: 0,
  resistance: 0,
  reactions: 1,
  initiative: 0,
  movement: 2,
  charge: 4,
  run: 6,
});
