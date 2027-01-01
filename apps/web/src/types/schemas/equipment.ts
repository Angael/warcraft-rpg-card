// Currency
export interface Currency {
  gold: number;
  silver: number;
  copper: number;
}

/** Money. Everything else the character owns is in `Character.gear`. */
export interface Equipment {
  currency: Currency;
  encumbrance: number;
}

// Helper to create default equipment
export const createDefaultEquipment = (): Equipment => ({
  currency: { gold: 0, silver: 0, copper: 0 },
  encumbrance: 0,
});
