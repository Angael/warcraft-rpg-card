import { IngredientCard } from "@/components/alchemy/IngredientCard";
import { ALCHEMY_INGREDIENTS_BY_ID } from "@/data/alchemy";
import { Stack, TextInput } from "@mantine/core";
import { useMemo, useState, useTransition } from "react";
import classes from "./HerbalismHelperPanel.module.css";

const INGREDIENTS = Object.values(ALCHEMY_INGREDIENTS_BY_ID).sort((a, b) =>
  a.name.localeCompare(b.name, "pl-PL"),
);

export function IngredientsTab() {
  const [ingredientInput, setIngredientInput] = useState("");
  const [ingredientQuery, setIngredientQuery] = useState("");
  const [, startSearchTransition] = useTransition();

  const filteredIngredients = useMemo(() => {
    const query = ingredientQuery.trim().toLocaleLowerCase("pl-PL");
    if (!query) return INGREDIENTS;
    return INGREDIENTS.filter((ingredient) => {
      const source = `${ingredient.name} ${ingredient.sourceExcerpt} ${ingredient.whereToFind.join(" ")}`;
      return source.toLocaleLowerCase("pl-PL").includes(query);
    });
  }, [ingredientQuery]);

  return (
    <Stack gap="sm">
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

      <div className={classes.ingredientGrid}>
        {filteredIngredients.map((ingredient) => (
          <IngredientCard key={ingredient.id} ingredient={ingredient} />
        ))}
      </div>
    </Stack>
  );
}
