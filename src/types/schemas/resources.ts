import { type } from "arktype";

// Resource with current/max values
export const resourceSchema = type({
  current: "number>=0",
  max: "number>=0",
});

export type Resource = typeof resourceSchema.infer;

// All character resources
export const resourcesSchema = type({
  health: resourceSchema, // Zdrowie (Health Points)
  energy: resourceSchema, // Energia (Energy Points)
  stamina: resourceSchema, // Wytrzymałość (Stamina Points)
  preparationPoints: "number>=0", // Punkty Przygotowania
  destinyPoints: "number>=0", // Punkty Przeznaczenia
});

export type Resources = typeof resourcesSchema.infer;

// Helper to create default resources
export const createDefaultResources = (): Resources => ({
  health: { current: 10, max: 10 },
  energy: { current: 10, max: 10 },
  stamina: { current: 10, max: 10 },
  preparationPoints: 0,
  destinyPoints: 0,
});
