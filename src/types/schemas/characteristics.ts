import { type } from "arktype";

// Individual characteristic breakdown
export const characteristicValueSchema = type({
  base: "number", // Base value
  bonus: "number", // Racial/class bonus
  development: "number", // Points from leveling
  equipment: "number", // Equipment modifiers
  temporary: "number", // Temporary buffs/debuffs
});

export type CharacteristicValue = typeof characteristicValueSchema.infer;

// All 9 characteristics
export const characteristicsSchema = type({
  WS: characteristicValueSchema,
  BS: characteristicValueSchema,
  STR: characteristicValueSchema,
  AGY: characteristicValueSchema,
  STA: characteristicValueSchema,
  INT: characteristicValueSchema,
  SPT: characteristicValueSchema,
  PER: characteristicValueSchema,
  CHA: characteristicValueSchema,
});

export type Characteristics = typeof characteristicsSchema.infer;

// Helper function to create default characteristic value
export const createDefaultCharacteristic = (): CharacteristicValue => ({
  base: 10,
  bonus: 0,
  development: 0,
  equipment: 0,
  temporary: 0,
});

// Helper function to calculate total characteristic value
export const calculateCharacteristicTotal = (
  char: CharacteristicValue,
): number => {
  return (
    char.base + char.bonus + char.development + char.equipment + char.temporary
  );
};
