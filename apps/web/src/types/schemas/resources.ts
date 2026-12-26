import type { CustomResource as Pool } from "@wrpg/campaign";

export interface CustomResource extends Pool {
  icon?:
    | "gem"
    | "flame"
    | "moon"
    | "skull"
    | "leaf"
    | "shield"
    | "sword"
    | "drop"
    | "eye"
    | "potion";
  /** Charges gathered in play ("Gwiezdny Pył"): at rest there are none. */
  startsEmpty?: true;
  color?: "slate" | "teal" | "rose" | "indigo" | "umber";
}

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
  /** Energia i Gniew: każde tylko wtedy, gdy postać je ma (domain/engine/pools.ts). */
  energy?: Resource;
  rage?: Resource;
  stamina: Resource; // Kondycja (Stamina Points)
  maxHealthBonus: number; // Stały bonus do maksymalnego Życia
  maxStaminaBonus: number; // Stały bonus do maksymalnej Kondycji
  preparationPoints: number; // Punkty Przygotowania
  destinyPoints: number; // Punkty Przeznaczenia
  maxPreparationPoints: number; // Maksymalna liczba Punktów Przygotowania
  maxDestinyPoints: number; // Maksymalna liczba Punktów Przeznaczenia
  /** Zasoby klasowe, które zna podręcznik: każdy tylko wtedy, gdy postać go ma (domain/engine/classResources.ts). */
  triumph?: Resource;
  runicPower?: Resource;
  /** Własne zasoby gracza, w jego kolejności. */
  custom: CustomResource[];
}

// Helper to create default resources
export const createDefaultResources = (): Resources => ({
  health: { current: 10, max: 10 },
  energy: { current: 10, max: 10 },
  stamina: { current: 10, max: 10 },
  maxHealthBonus: 0,
  maxStaminaBonus: 0,
  preparationPoints: 1,
  destinyPoints: 3,
  maxPreparationPoints: 1,
  maxDestinyPoints: 3,
  custom: [],
});
