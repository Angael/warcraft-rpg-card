import { Group, Stack, Text } from "@/components/ui/primitives";
import {
  ALCHEMY_INGREDIENTS_BY_ID,
  ALCHEMY_RECIPES_BY_ID,
} from "@/data/alchemy";
import { useCharacterStore } from "@/store/characterStore";
import type {
  AlchemyIngredientDefinition,
  AlchemyRecipeDefinition,
} from "@/types/alchemy";
import { ActionIcon, Image } from "@mantine/core";
import { Minus, Plus } from "lucide-react";
import { memo, useMemo, useState } from "react";
import classes from "./AlchemyInventoryList.module.css";

type AlchemyInventoryEntry =
  | {
      kind: "potion";
      id: string;
      name: string;
      imageSrc?: string;
      count: number;
      recipe: AlchemyRecipeDefinition;
    }
  | {
      kind: "ingredient";
      id: string;
      name: string;
      imageSrc?: string;
      count: number;
      ingredient: AlchemyIngredientDefinition;
    };

type PotionInventoryEntry = Extract<AlchemyInventoryEntry, { kind: "potion" }>;
type IngredientInventoryEntry = Extract<
  AlchemyInventoryEntry,
  { kind: "ingredient" }
>;

const getRecipeIconSrc = (recipe: AlchemyRecipeDefinition): string => {
  if (recipe.imageSrc) return recipe.imageSrc;
  const [, , suffix = ""] = recipe.id.split(":");
  return suffix ? `/potions/${suffix}.webp` : "";
};

const InventoryIcon = memo(function InventoryIcon({
  name,
  imageSrc,
}: {
  name: string;
  imageSrc?: string;
}) {
  const [imageMissing, setImageMissing] = useState(false);
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div className={classes.imageWrap}>
      {imageSrc && !imageMissing ? (
        <Image
          src={imageSrc}
          alt={name}
          className={classes.image}
          onError={() => setImageMissing(true)}
        />
      ) : (
        <div className={classes.fallback}>{initials}</div>
      )}
    </div>
  );
});

export function AlchemyInventoryList() {
  const ingredientStockById = useCharacterStore(
    (state) => state.character.alchemy.ingredientStockById,
  );
  const brewedPotionStockByRecipeId = useCharacterStore(
    (state) => state.character.alchemy.brewedPotionStockByRecipeId,
  );
  const setAlchemyIngredientStock = useCharacterStore(
    (state) => state.setAlchemyIngredientStock,
  );
  const setAlchemyBrewedPotionStock = useCharacterStore(
    (state) => state.setAlchemyBrewedPotionStock,
  );

  const entries = useMemo<AlchemyInventoryEntry[]>(() => {
    const potions = Object.entries(brewedPotionStockByRecipeId)
      .map<PotionInventoryEntry | null>(([recipeId, count]) => {
        const recipe = ALCHEMY_RECIPES_BY_ID[recipeId];
        if (!recipe || count <= 0) return null;
        return {
          kind: "potion" as const,
          id: recipe.id,
          name: recipe.name,
          imageSrc: getRecipeIconSrc(recipe),
          count,
          recipe,
        };
      })
      .filter((entry): entry is PotionInventoryEntry => entry !== null);

    const ingredients = Object.entries(ingredientStockById)
      .map<IngredientInventoryEntry | null>(([ingredientId, count]) => {
        const ingredient = ALCHEMY_INGREDIENTS_BY_ID[ingredientId];
        if (!ingredient || count <= 0) return null;
        return {
          kind: "ingredient" as const,
          id: ingredient.id,
          name: ingredient.name,
          imageSrc: ingredient.imageSrc,
          count,
          ingredient,
        };
      })
      .filter((entry): entry is IngredientInventoryEntry => entry !== null);

    return [...potions, ...ingredients].sort((a, b) =>
      a.name.localeCompare(b.name, "pl"),
    );
  }, [brewedPotionStockByRecipeId, ingredientStockById]);

  if (entries.length === 0) return null;

  const updateEntryCount = (entry: AlchemyInventoryEntry, count: number) => {
    if (entry.kind === "potion") {
      setAlchemyBrewedPotionStock(entry.id, count);
      return;
    }
    setAlchemyIngredientStock(entry.id, count);
  };

  return (
    <Stack gap="xs">
      <Text size="xs" c="dimmed" fw={700} tt="uppercase">
        Alchemia w ekwipunku
      </Text>
      <div className={classes.list}>
        {entries.map((entry) => (
          <div key={`${entry.kind}:${entry.id}`} className={classes.row}>
            <Text className={classes.count}>x{entry.count}</Text>
            <InventoryIcon name={entry.name} imageSrc={entry.imageSrc} />
            <Text className={classes.name} truncate>
              {entry.name}
            </Text>
            <Group className={classes.actions} wrap="nowrap">
              <ActionIcon
                size="xs"
                variant="light"
                color="green"
                aria-label={`Dodaj ${entry.name}`}
                onClick={() => updateEntryCount(entry, entry.count + 1)}
              >
                <Plus size={12} />
              </ActionIcon>
              <ActionIcon
                size="xs"
                variant="light"
                color="red"
                aria-label={`Usuń ${entry.name}`}
                onClick={() => updateEntryCount(entry, entry.count - 1)}
              >
                <Minus size={12} />
              </ActionIcon>
            </Group>
          </div>
        ))}
      </div>
    </Stack>
  );
}
