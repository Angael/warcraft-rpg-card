/**
 * Why: calculate free and paid alchemy recipe spending; free recipe slots come from the engine (#35, rebuilt from the handbook), restricted alchemy PU (engine points.alchemyRecipePu) pays before general PU.
 * Use in: PU spending summaries and alchemy progression displays.
 * Keep out: brewing execution and UI-only formatting.
 */
import { ALCHEMY_RECIPES_BY_ID } from "@/domain/alchemy/handbookAlchemy";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import type { DerivedCharacter } from "@/domain/engine/derive";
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
  derived: DerivedCharacter = deriveCharacter(character),
): FreeRecipeSlots => {
  const slots: FreeRecipeSlots = { ...EMPTY_SLOTS };
  for (const [circleKey, breakdown] of Object.entries(
    derived.alchemyFreeRecipeSlots,
  )) {
    const circle = Number(circleKey);
    if (circle < 0 || circle > 3 || !breakdown) continue;
    slots[circle as UnifiedAlchemyRecipeCircle] += Math.max(
      0,
      Math.floor(breakdown.total),
    );
  }

  return slots;
};

export const getAppliedFreeRecipeIds = (
  character: Character,
  derived: DerivedCharacter = deriveCharacter(character),
): string[] => {
  const freeSlotsByCircle = getAlchemyFreeRecipeSlots(character, derived);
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

export const getAlchemyRestrictedPu = (
  character: Character,
  derived: DerivedCharacter = deriveCharacter(character),
): number =>
  Math.max(0, Math.floor(derived.points.alchemyRecipePu?.total ?? 0));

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
  derived: DerivedCharacter = deriveCharacter(character),
): AlchemyRecipePuSpending => {
  const appliedFreeIds = new Set(getAppliedFreeRecipeIds(character, derived));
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

  const restrictedTotal = getAlchemyRestrictedPu(character, derived);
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
