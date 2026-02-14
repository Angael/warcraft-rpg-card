import { type } from "arktype";

// Armor piece
export const armorPieceSchema = type({
  slot: "string", // e.g., "Głowa", "Tors", "Ręce"
  name: "string",
  armorValue: "number>=0",
  weight: "number>=0",
  notes: "string",
});

export type ArmorPiece = typeof armorPieceSchema.infer;

// General item
export const itemSchema = type({
  name: "string",
  quantity: "number>=0",
  weight: "number>=0",
  description: "string",
});

export type Item = typeof itemSchema.infer;

// Currency
export const currencySchema = type({
  gold: "number>=0",
  silver: "number>=0",
  copper: "number>=0",
});

export type Currency = typeof currencySchema.infer;

// Equipment type
export interface Equipment {
  armor: ArmorPiece[];
  items: Item[];
  inventoryNotes: string;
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
