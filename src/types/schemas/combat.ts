import { type } from "arktype";

// Weapon entry
export const weaponSchema = type({
  name: "string",
  damage: "string", // e.g., "1d6+2"
  hitBonus: "number", // Bonus to hit
  critical: "string", // Critical range, e.g., "19-20/x2"
  range: "string", // Range (for ranged weapons)
  notes: "string",
});

export type Weapon = typeof weaponSchema.infer;

// Combat statistics
export const combatStatsSchema = type({
  baseArmor: "number>=0", // Base armor class
  armorBonus: "number", // Armor bonus from equipment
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
  shieldBonus: 0,
  resistance: 0,
  reactions: 1,
  initiative: 0,
  movement: 6,
  charge: 12,
  run: 18,
});
