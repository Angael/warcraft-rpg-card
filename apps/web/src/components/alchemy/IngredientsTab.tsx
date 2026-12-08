import { IngredientCard } from "@/components/alchemy/IngredientCard";
import { ALCHEMY_INGREDIENTS } from "@/domain/alchemy/handbookAlchemy";
import { fuzzySearch } from "@/lib/fuzzy";
import { useCharacterStore } from "@/store/characterStore";
import { Group, Segmented, Stack, TextInput } from "@/ui";
import { Search } from "lucide-react";
import { useMemo, useState, useTransition } from "react";
import classes from "./HerbalismHelperPanel.module.css";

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
    const visible = ALCHEMY_INGREDIENTS.filter(
      (ingredient) =>
        ingredientVisibility !== "owned" ||
        (ingredientStockById[ingredient.id] ?? 0) > 0,
    );
    return fuzzySearch(visible, ingredientQuery, (ingredient) => [
      ingredient.name,
      ingredient.sourceExcerpt,
      Array.isArray(ingredient.whereToFind)
        ? ingredient.whereToFind.join(" ")
        : "",
    ]);
  }, [ingredientQuery, ingredientStockById, ingredientVisibility]);

  return (
    <Stack gap="sm">
      <Group justify="space-between" gap="sm" wrap="wrap">
        <TextInput
          className={classes.searchInput}
          type="search"
          aria-label="Szukaj składnika"
          leftSection={<Search size={16} />}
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
        <Segmented
          aria-label="Stan składników"
          value={ingredientVisibility}
          onChange={setIngredientVisibility}
          options={[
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
