import { type } from "arktype";

// Resource with current/max values
export const resourceSchema = type({
  current: "number>=0",
  max: "number>=0",
});

export type Resource = typeof resourceSchema.infer;

export const namedResourceSchema = type({
  name: "string",
  current: "number>=0",
  max: "number>=0",
});

export type NamedResource = typeof namedResourceSchema.infer;

// All character resources
export const resourcesSchema = type({
  health: resourceSchema, // Zdrowie (Health Points)
  energy: resourceSchema, // Energia (Energy Points)
  energyName: "string", // Energia / Gniew (manual override allowed)
  stamina: resourceSchema, // Kondycja (Stamina Points)
  maxHealthBonus: "number", // Stały bonus do maksymalnego Życia
  maxEnergyBonus: "number", // Stały bonus do maksymalnej Energii
  maxStaminaBonus: "number", // Stały bonus do maksymalnej Kondycji
  preparationPoints: "number>=0", // Punkty Przygotowania
  destinyPoints: "number>=0", // Punkty Przeznaczenia
  maxPreparationPoints: "number>=0", // Maksymalna liczba Punktów Przygotowania
  maxDestinyPoints: "number>=0", // Maksymalna liczba Punktów Przeznaczenia
  other: namedResourceSchema, // Inny zasób użytkownika
});

export type Resources = typeof resourcesSchema.infer;

// Helper to create default resources
export const createDefaultResources = (): Resources => ({
  health: { current: 10, max: 10 },
  energy: { current: 10, max: 10 },
  energyName: "Energia",
  stamina: { current: 10, max: 10 },
  maxHealthBonus: 0,
  maxEnergyBonus: 0,
  maxStaminaBonus: 0,
  preparationPoints: 1.5,
  destinyPoints: 3,
  maxPreparationPoints: 1.5,
  maxDestinyPoints: 3,
  other: { name: "", current: 0, max: 0 },
});
