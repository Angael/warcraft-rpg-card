import { IngredientCard } from "@/components/alchemy/IngredientCard";
import { Group, Stack } from "@/components/ui/primitives";
import { ALCHEMY_INGREDIENTS } from "@/data/alchemy";
import { useCharacterStore } from "@/store/characterStore";
import type { AlchemyIngredientDefinition } from "@/types/alchemy";
import { SegmentedControl, TextInput } from "@mantine/core";
import { useMemo, useState, useTransition } from "react";
import classes from "./HerbalismHelperPanel.module.css";

const INGREDIENTS: AlchemyIngredientDefinition[] =
  Object.values(ALCHEMY_INGREDIENTS);

export function IngredientsTab() {
  const ingredientStockById = useCharacterStore(
    (state) => state.character.alchemy.ingredientStockById,
  );
  const [ingredientInput, setIngredientInput] = useState("");
  const [ingredientQuery, setIngredientQuery] = useState("");
  const [ingredientVisibility, setIngredientVisibility] = useState<
    "owned" | "all"
  >("all");
  const [, startSearchTransition] = useTransition();

  const filteredIngredients = useMemo(() => {
    const query = ingredientQuery.trim().toLocaleLowerCase("pl-PL");
    return INGREDIENTS.filter((ingredient) => {
      const stock = ingredientStockById[ingredient.id] ?? 0;
      if (ingredientVisibility === "owned" && stock <= 0) return false;
      if (!query) return true;
      const whereToFind = Array.isArray(ingredient.whereToFind)
        ? ingredient.whereToFind.join(" ")
        : "";
      const source = `${ingredient.name} ${ingredient.sourceExcerpt} ${whereToFind}`;
      return source.toLocaleLowerCase("pl-PL").includes(query);
    });
  }, [ingredientQuery, ingredientStockById, ingredientVisibility]);

  return (
    <Stack gap="sm">
      <Group justify="space-between" align="end" wrap="wrap">
        <TextInput
          className={classes.searchInput}
          placeholder="Szukaj składnika, biomu, opisu..."
          value={ingredientInput}
          onChange={(event) => {
            const nextValue = event.currentTarget.value;
            setIngredientInput(nextValue);
            startSearchTransition(() => {
              setIngredientQuery(nextValue);
            });
          }}
        />
        <SegmentedControl
          value={ingredientVisibility}
          onChange={(value) =>
            setIngredientVisibility((value as "owned" | "all") ?? "all")
          }
          data={[
            { label: "Posiadane", value: "owned" },
            { label: "Wszystkie", value: "all" },
          ]}
        />
      </Group>

      <div className={classes.ingredientGrid}>
        {filteredIngredients.map((ingredient) => (
          <IngredientCard key={ingredient.id} ingredient={ingredient} />
        ))}
      </div>
    </Stack>
  );
}
