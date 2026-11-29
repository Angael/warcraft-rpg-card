/**
 * Why: calculate free and paid alchemy recipe spending from the grant ledger; restricted alchemy PU (pointsBonuses.alchemyRecipePu) pays before general PU.
 * Use in: PU spending summaries and alchemy progression displays.
 * Keep out: brewing execution and UI-only formatting.
 */
import { ALCHEMY_RECIPES_BY_ID } from "@/data/alchemy";
import type { AlchemyRecipeDefinition } from "@/types/alchemy";
import type { Character } from "@/types/character";
import type { UnifiedAlchemyRecipeCircle } from "@/types/grants/unified";

type AlchemyRecipeCircle = AlchemyRecipeDefinition["circle"];
type FreeRecipeSlots = Record<UnifiedAlchemyRecipeCircle, number>;

const EMPTY_SLOTS: FreeRecipeSlots = {
  0: 0,
  1: 0,
  2: 0,
  3: 0,
};

export const getAlchemyFreeRecipeSlots = (
  character: Character,
): FreeRecipeSlots => {
  const slots: FreeRecipeSlots = { ...EMPTY_SLOTS };
  for (const [circleKey, sourceMap] of Object.entries(
    character.grantLedger.alchemyFreeRecipeSlotsByCircle,
  )) {
    const circle = Number(circleKey);
    if (circle < 0 || circle > 3) continue;
    const grantedCount = Object.values(sourceMap ?? {}).reduce(
      (sum, amount) => sum + Math.max(0, Math.floor(amount)),
      0,
    );
    if (!grantedCount) continue;
    slots[circle as UnifiedAlchemyRecipeCircle] += grantedCount;
  }

  return slots;
};

export const getAppliedFreeRecipeIds = (character: Character): string[] => {
  const freeSlotsByCircle = getAlchemyFreeRecipeSlots(character);
  const knownRecipes = character.alchemy.knownRecipeIds
    .map((recipeId) => ALCHEMY_RECIPES_BY_ID[recipeId])
    .filter((recipe): recipe is AlchemyRecipeDefinition => Boolean(recipe))
    .sort((a, b) => a.name.localeCompare(b.name, "pl-PL"));

  const applied: string[] = [];
  const appliedCounts: FreeRecipeSlots = { ...EMPTY_SLOTS };

  for (const recipe of knownRecipes) {
    if (appliedCounts[recipe.circle] >= freeSlotsByCircle[recipe.circle]) {
      continue;
    }
    applied.push(recipe.id);
    appliedCounts[recipe.circle] += 1;
  }

  return applied;
};

export const getAlchemyRestrictedPu = (character: Character): number =>
  Object.values(
    character.grantLedger.pointsBonuses.alchemyRecipePu ?? {},
  ).reduce((sum, amount) => sum + Math.max(0, Math.floor(amount)), 0);

export interface AlchemyRecipePuEntry {
  recipeId: string;
  name: string;
  circle: AlchemyRecipeCircle;
  puCost: number;
  paidCost: number;
  restrictedCost: number;
  isFree: boolean;
}

export interface AlchemyRecipePuSpending {
  /** General PU spent on recipes (after the restricted alchemy pool). */
  totalSpentPU: number;
  /** Restricted alchemy-only PU granted and how much of it is used. */
  restrictedPU: { total: number; spent: number };
  entries: AlchemyRecipePuEntry[];
}

export const calculateAlchemyRecipePuSpending = (
  character: Character,
): AlchemyRecipePuSpending => {
  const appliedFreeIds = new Set(getAppliedFreeRecipeIds(character));
  const entries = character.alchemy.knownRecipeIds
    .map((recipeId) => {
      const recipe = ALCHEMY_RECIPES_BY_ID[recipeId];
      if (!recipe) return null;
      const isFree = appliedFreeIds.has(recipeId);
      return {
        recipeId,
        name: recipe.name,
        circle: recipe.circle,
        puCost: recipe.puCost,
        paidCost: isFree ? 0 : recipe.puCost,
        restrictedCost: 0,
        isFree,
      } satisfies AlchemyRecipePuEntry;
    })
    .filter((entry): entry is AlchemyRecipePuEntry => entry !== null)
    .sort((a, b) => {
      if (a.circle !== b.circle) return a.circle - b.circle;
      return a.name.localeCompare(b.name, "pl-PL");
    });

  const restrictedTotal = getAlchemyRestrictedPu(character);
  let available = restrictedTotal;
  for (const entry of entries) {
    entry.restrictedCost = Math.min(entry.paidCost, available);
    entry.paidCost -= entry.restrictedCost;
    available -= entry.restrictedCost;
  }
  return {
    totalSpentPU: entries.reduce((sum, entry) => sum + entry.paidCost, 0),
    restrictedPU: {
      total: restrictedTotal,
      spent: restrictedTotal - available,
    },
    entries,
  };
};
