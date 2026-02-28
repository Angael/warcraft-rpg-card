import { AlchemyBrewDialog } from "@/components/alchemy/AlchemyBrewDialog";
import { RecipeCard } from "@/components/alchemy/RecipeCard";
import { ALCHEMY_RECIPES_BY_ID } from "@/data/alchemy";
import { getAlchemyFreeRecipeSlots } from "@/lib/alchemy/freeRecipes";
import { useCharacterStore } from "@/store/characterStore";
import { Group, SegmentedControl, Stack, Text, TextInput } from "@mantine/core";
import { useMemo, useState, useTransition } from "react";
import classes from "./HerbalismHelperPanel.module.css";

const RECIPES = Object.values(ALCHEMY_RECIPES_BY_ID).sort((a, b) => {
  if (a.circle !== b.circle) return a.circle - b.circle;
  return a.name.localeCompare(b.name, "pl-PL");
});

const CIRCLE_GROUPS: Array<{ circle: 0 | 1 | 2 | 3; title: string }> = [
  { circle: 0, title: "Mikstury Specyficzne" },
  { circle: 1, title: "Mikstury Poziomu Pierwszego" },
  { circle: 2, title: "Mikstury Poziomu Drugiego" },
  { circle: 3, title: "Mikstury Poziomu Trzeciego" },
];

export function RecipesTab() {
  const character = useCharacterStore((state) => state.character);
  const { knownRecipeIds, brewedPotionStockByRecipeId } = character.alchemy;
  const [recipeInput, setRecipeInput] = useState("");
  const [recipeQuery, setRecipeQuery] = useState("");
  const [recipeVisibility, setRecipeVisibility] = useState<
    "known" | "owned" | "all"
  >("known");
  const [selectedBrewRecipeId, setSelectedBrewRecipeId] = useState<
    string | null
  >(null);
  const [, startSearchTransition] = useTransition();

  const filteredRecipes = useMemo(() => {
    const query = recipeQuery.trim().toLocaleLowerCase("pl-PL");
    return RECIPES.filter((recipe) => {
      const isKnown = knownRecipeIds.includes(recipe.id);
      const isOwned = (brewedPotionStockByRecipeId[recipe.id] ?? 0) > 0;
      if (recipeVisibility === "known" && !isKnown) return false;
      if (recipeVisibility === "owned" && !isOwned) return false;

      if (!query) return true;
      const source = `${recipe.name} ${recipe.effect}`;
      return source.toLocaleLowerCase("pl-PL").includes(query);
    });
  }, [
    brewedPotionStockByRecipeId,
    knownRecipeIds,
    recipeQuery,
    recipeVisibility,
  ]);

  const groupedRecipes = useMemo(() => {
    return CIRCLE_GROUPS.map((group) => ({
      ...group,
      recipes: filteredRecipes.filter(
        (recipe) => recipe.circle === group.circle,
      ),
    })).filter((group) => group.recipes.length > 0);
  }, [filteredRecipes]);

  const freeSlots = useMemo(
    () => getAlchemyFreeRecipeSlots(character),
    [character],
  );

  return (
    <Stack gap="sm">
      <Group justify="space-between" align="end" wrap="wrap">
        <TextInput
          className={classes.searchInput}
          placeholder="Szukaj mikstury po nazwie lub efekcie..."
          value={recipeInput}
          onChange={(event) => {
            const nextValue = event.currentTarget.value;
            setRecipeInput(nextValue);
            startSearchTransition(() => {
              setRecipeQuery(nextValue);
            });
          }}
        />
        <SegmentedControl
          value={recipeVisibility}
          onChange={(value) =>
            setRecipeVisibility((value as "known" | "owned" | "all") ?? "known")
          }
          data={[
            { label: "Tylko znane", value: "known" },
            { label: "Posiadane", value: "owned" },
            { label: "Wszystkie", value: "all" },
          ]}
        />
      </Group>

      {groupedRecipes.map((group) => (
        <Stack key={group.circle} gap="xs">
          <div className={classes.groupTitleWrap}>
            <Stack gap={2} align="center">
              <Text className={classes.groupTitle}>{group.title}</Text>
              <Text size="xs" c="dimmed">
                Darmowe receptury z grantów: {freeSlots[group.circle]}
              </Text>
            </Stack>
          </div>

          <div className={classes.recipeGrid}>
            {group.recipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onOpenBrew={(recipeId) => setSelectedBrewRecipeId(recipeId)}
              />
            ))}
          </div>
        </Stack>
      ))}

      <AlchemyBrewDialog
        recipeId={selectedBrewRecipeId}
        opened={Boolean(selectedBrewRecipeId)}
        onClose={() => setSelectedBrewRecipeId(null)}
      />
    </Stack>
  );
}
