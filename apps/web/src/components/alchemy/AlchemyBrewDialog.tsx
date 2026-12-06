import {
  ALCHEMY_INGREDIENTS_BY_ID,
  ALCHEMY_RECIPES_BY_ID,
} from "@/domain/alchemy/handbookAlchemy";
import { useCharacterStore } from "@/store/characterStore";
import { Button, Group, Stack, Text } from "@/ui";
import { Modal, NumberInput } from "@mantine/core";
import { useEffect, useMemo, useState } from "react";

interface AlchemyBrewDialogProps {
  recipeId: string | null;
  opened: boolean;
  onClose: () => void;
}

export function AlchemyBrewDialog({
  recipeId,
  opened,
  onClose,
}: AlchemyBrewDialogProps) {
  const alchemy = useCharacterStore((state) => state.character.alchemy);
  const brewRecipe = useCharacterStore((state) => state.brewAlchemyRecipe);
  const [quantity, setQuantity] = useState(1);
  const [feedback, setFeedback] = useState("");

  const recipe = useMemo(
    () => (recipeId ? ALCHEMY_RECIPES_BY_ID[recipeId] : null),
    [recipeId],
  );

  useEffect(() => {
    if (!opened) return;
    setQuantity(1);
    setFeedback("");
  }, [opened]);

  if (!recipe) return null;

  const hasEnoughIngredients = recipe.ingredients.every((ingredient) => {
    const available =
      alchemy.ingredientStockById[ingredient.ingredientId] ??
      alchemy.brewedPotionStockByRecipeId[ingredient.ingredientId] ??
      0;
    const required = ingredient.amount * quantity;
    return available >= required;
  });

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      centered
      size="lg"
      title={
        <Group gap="xs">
          <Text weight="black">{recipe.name}</Text>
        </Group>
      }
    >
      <Stack gap="sm">
        <Stack gap={6}>
          <Text size="xs" weight="bold" uppercase color="muted">
            Wymagane składniki
          </Text>
          {recipe.ingredients.map((ingredient) => {
            const ingredientLabel =
              ALCHEMY_INGREDIENTS_BY_ID[ingredient.ingredientId]?.name ??
              ALCHEMY_RECIPES_BY_ID[ingredient.ingredientId]?.name ??
              ingredient.ingredientId;
            const available =
              alchemy.ingredientStockById[ingredient.ingredientId] ??
              alchemy.brewedPotionStockByRecipeId[ingredient.ingredientId] ??
              0;
            const required = ingredient.amount * quantity;
            const isEnough = available >= required;

            return (
              <Text
                key={`${recipe.id}-${ingredient.ingredientId}`}
                size="sm"
                color={isEnough ? "success" : "danger"}
              >
                {required}x {ingredientLabel} (masz: {available})
              </Text>
            );
          })}
        </Stack>

        <Group align="end" gap="xs" wrap="wrap">
          <NumberInput
            label="Ilość do warzenia"
            min={1}
            value={quantity}
            onChange={(value) => setQuantity(Math.max(1, Number(value) || 1))}
            w={180}
          />

          <Button
            disabled={!hasEnoughIngredients}
            onClick={() => {
              const result = brewRecipe(recipe.id, quantity);
              setFeedback(
                result.success
                  ? "Warzenie zakończone powodzeniem."
                  : (result.error ?? "Nie udało się uwarzyć mikstury."),
              );
            }}
          >
            Uwarz
          </Button>
        </Group>

        {feedback ? (
          <Text
            size="sm"
            color={feedback.includes("powodzeniem") ? "success" : "danger"}
          >
            {feedback}
          </Text>
        ) : null}
      </Stack>
    </Modal>
  );
}
