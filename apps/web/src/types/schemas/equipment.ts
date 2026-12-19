// Armor piece
export interface ArmorPiece {
  slot: string; // e.g., "Głowa", "Tors", "Ręce"
  name: string;
  armorValue: number;
  weight: number;
  notes: string;
}

// General item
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

// Equipment type
export interface Equipment {
  armor: ArmorPiece[];
  items: Item[];
  inventoryNotes: string;
  enabledBonuses?: number[];
  currency: Currency;
  encumbrance: number;
}

// Helper to create default equipment
export const createDefaultEquipment = (): Equipment => ({
  armor: [],
  items: [],
  inventoryNotes: "",
  currency: { gold: 0, silver: 0, copper: 0 },
  encumbrance: 0,
});
