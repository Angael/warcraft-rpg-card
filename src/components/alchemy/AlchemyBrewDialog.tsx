import { ShortcutAwareText } from "@/components/ui/ShortcutAwareText";
import {
  ALCHEMY_INGREDIENTS_BY_ID,
  ALCHEMY_RECIPES_BY_ID,
} from "@/data/alchemy";
import { useCharacterStore } from "@/store/characterStore";
import {
  Button,
  Divider,
  Group,
  Modal,
  NumberInput,
  Stack,
  Text,
} from "@mantine/core";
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
  const setPotionStock = useCharacterStore(
    (state) => state.setAlchemyBrewedPotionStock,
  );
  const [quantity, setQuantity] = useState(1);
  const [feedback, setFeedback] = useState("");

  const recipe = useMemo(
    () => (recipeId ? ALCHEMY_RECIPES_BY_ID[recipeId] : null),
    [recipeId],
  );

  const craftedAmount = recipe
    ? (alchemy.brewedPotionStockByRecipeId[recipe.id] ?? 0)
    : 0;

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
          <Text fw={800}>{recipe.name}</Text>
        </Group>
      }
    >
      <Stack gap="sm">
        <Text size="sm" c="dimmed">
          <ShortcutAwareText text={recipe.effect} />
        </Text>

        <Stack gap={6}>
          <Text size="xs" fw={700} tt="uppercase" c="dimmed">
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
                c={isEnough ? "teal" : "red"}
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

        <Divider
          label="Zarządzanie stanem gotowych mikstur"
          labelPosition="center"
        />

        <Group align="end" gap="xs" wrap="wrap">
          <NumberInput
            label="Uwarzone w ekwipunku"
            min={0}
            value={craftedAmount}
            onChange={(value) => setPotionStock(recipe.id, Number(value) || 0)}
            w={210}
          />
        </Group>

        {feedback ? (
          <Text size="sm" c={feedback.includes("powodzeniem") ? "teal" : "red"}>
            {feedback}
          </Text>
        ) : null}
      </Stack>
    </Modal>
  );
}
