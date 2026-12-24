/**
 * Adapts the eager handbook alchemy index for the sheet, engine, and wiki.
 * Keep recipe inputs in the sheet's single-list format.
 */
import type {
  AlchemyIngredientDefinition,
  AlchemyQuestDefinition,
  AlchemyRecipeDefinition,
} from "@/types/alchemy";
import { ABILITY_TEXT_INDEX, stripLinks } from "@wrpg/handbook";

const { recipes, ingredients, quests } = ABILITY_TEXT_INDEX.alchemy;

export const ALCHEMY_RECIPES: readonly AlchemyRecipeDefinition[] =
  Object.entries(recipes).map(([id, recipe]) => ({
    id,
    name: recipe.name,
    circle: recipe.circle,
    puCost: recipe.puCost,
    imageSrc: recipe.imageSrc,
    effect: stripLinks(recipe.text),
    weight: recipe.weight,
    ingredients: recipe.ingredients.map(
      ({ ingredientId, recipeId, amount }) => ({
        ingredientId: ingredientId ?? recipeId,
        amount,
      }),
    ),
  }));

export const ALCHEMY_INGREDIENTS: readonly AlchemyIngredientDefinition[] =
  Object.entries(ingredients).map(([id, { text, ...ingredient }]) => ({
    id,
    ...ingredient,
    sourceExcerpt: stripLinks(text),
  }));

export const ALCHEMY_QUESTS: readonly AlchemyQuestDefinition[] = Object.entries(
  quests,
).map(([id, quest]) => ({
  id,
  name: quest.name,
  requirementText:
    quest.minLevel === undefined
      ? quest.task
      : `Wymagania: poziom ${quest.minLevel}. ${quest.task}`,
  rewardText: stripLinks(quest.reward),
  ...(quest.minLevel === undefined ? {} : { minLevel: quest.minLevel }),
}));

/** The free ability that gives the "Zielarz" quests. */
export const FIELD_EXPERIENCE_ID =
  "ability:ksiega_tajemnic_alchemicznych:doswiadczenie_polowe";

/** The "Zielarz" quests: how many Preparation Points spent on Herbalizm (in total) each one asks for. */
export const HERBALISM_QUESTS = ALCHEMY_QUESTS.flatMap((quest) => {
  const target = quest.requirementText.match(
    /Zużyj (\d+) Punktów Przygotowania w ramach „Herbalizmu”/,
  )?.[1];
  return target ? [{ ...quest, target: Number(target) }] : [];
}).sort((a, b) => a.target - b.target);

const indexById = <T extends { id: string }>(
  entries: readonly T[],
): Readonly<Partial<Record<string, T>>> =>
  Object.assign(
    Object.create(null),
    Object.fromEntries(entries.map((entry) => [entry.id, entry])),
  );

export const ALCHEMY_RECIPES_BY_ID = indexById(ALCHEMY_RECIPES);
export const ALCHEMY_INGREDIENTS_BY_ID = indexById(ALCHEMY_INGREDIENTS);
export const ALCHEMY_QUESTS_BY_ID = indexById(ALCHEMY_QUESTS);

export const ALCHEMY_RECIPES_BY_CIRCLE = {
  0: ALCHEMY_RECIPES.filter((recipe) => recipe.circle === 0),
  1: ALCHEMY_RECIPES.filter((recipe) => recipe.circle === 1),
  2: ALCHEMY_RECIPES.filter((recipe) => recipe.circle === 2),
  3: ALCHEMY_RECIPES.filter((recipe) => recipe.circle === 3),
} satisfies Record<
  AlchemyRecipeDefinition["circle"],
  readonly AlchemyRecipeDefinition[]
>;
