/** Mirror of one alchemy stock entry, kept by domain/character/mutations/alchemy.ts. */
export interface Item {
  name: string;
  quantity: number;
  weight: number;
  description: string;
}

// Currency
export interface Currency {
  gold: number;
  silver: number;
  copper: number;
}

/** Money and the alchemy mirror. Everything else the character owns is in `Character.gear`. */
export interface Equipment {
  items: Item[];
  currency: Currency;
  encumbrance: number;
}

// Helper to create default equipment
export const createDefaultEquipment = (): Equipment => ({
  items: [],
  currency: { gold: 0, silver: 0, copper: 0 },
  encumbrance: 0,
});
