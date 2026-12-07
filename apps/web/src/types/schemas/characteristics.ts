// Individual characteristic breakdown
export interface CharacteristicValue {
  base: number; // Base value
  bonus: number; // Racial/class bonus
  development: number; // Points from leveling
  equipment: number; // Equipment modifiers
  temporary: number; // Temporary buffs/debuffs
}

// All 9 characteristics
export interface Characteristics {
  WS: CharacteristicValue;
  BS: CharacteristicValue;
  STR: CharacteristicValue;
  AGY: CharacteristicValue;
  STA: CharacteristicValue;
  INT: CharacteristicValue;
  SPT: CharacteristicValue;
  PER: CharacteristicValue;
  CHA: CharacteristicValue;
}

// Helper function to create default characteristic value
export const createDefaultCharacteristic = (): CharacteristicValue => ({
  base: 10,
  bonus: 0,
  development: 0,
  equipment: 0,
  temporary: 0,
});
