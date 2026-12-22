// Resource with current/max values
export interface Resource {
  current: number;
  max: number;
}

export interface NamedResource {
  name: string;
  current: number;
  max: number;
}

// All character resources
export interface Resources {
  health: Resource; // Zdrowie (Health Points)
  energy: Resource; // Energia (Energy Points)
  energyName: string; // Energia / Gniew (manual override allowed)
  /** Energia beside Gniew or Gniew beside Energia: only a character whose rules give both (name and max derived). */
  secondPool?: NamedResource;
  stamina: Resource; // Kondycja (Stamina Points)
  maxHealthBonus: number; // Stały bonus do maksymalnego Życia
  maxEnergyBonus: number; // Stały bonus do maksymalnej Energii
  maxStaminaBonus: number; // Stały bonus do maksymalnej Kondycji
  preparationPoints: number; // Punkty Przygotowania
  destinyPoints: number; // Punkty Przeznaczenia
  maxPreparationPoints: number; // Maksymalna liczba Punktów Przygotowania
  maxDestinyPoints: number; // Maksymalna liczba Punktów Przeznaczenia
  other: NamedResource; // Inny zasób użytkownika
}

// Helper to create default resources
export const createDefaultResources = (): Resources => ({
  health: { current: 10, max: 10 },
  energy: { current: 10, max: 10 },
  energyName: "Energia",
  stamina: { current: 10, max: 10 },
  maxHealthBonus: 0,
  maxEnergyBonus: 0,
  maxStaminaBonus: 0,
  preparationPoints: 1,
  destinyPoints: 3,
  maxPreparationPoints: 1,
  maxDestinyPoints: 3,
  other: { name: "", current: 0, max: 0 },
});
