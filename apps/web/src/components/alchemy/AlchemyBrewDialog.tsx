/**
 * Why: brew one known recipe: what it takes against what the character has, how many, and the result.
 * Use in: RecipesTab.
 */
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import { ALCHEMY_RECIPES_BY_ID } from "@/domain/alchemy/handbookAlchemy";
import { recipeIngredients } from "@/lib/alchemy/recipeIngredients";
import { useCharacterStore } from "@/store/characterStore";
import { Button, Group, NumberStepper, Stack, Text } from "@/ui";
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
  const [result, setResult] = useState<ReturnType<typeof brewRecipe> | null>(
    null,
  );

  const recipe = useMemo(
    () => (recipeId ? ALCHEMY_RECIPES_BY_ID[recipeId] : null),
    [recipeId],
  );

  useEffect(() => {
    if (!opened) return;
    setQuantity(1);
    setResult(null);
  }, [opened]);

  if (!recipe) return null;

  const ingredients = recipeIngredients(recipe, alchemy);
  const hasEnoughIngredients = ingredients.every(
    ({ available, amount }) => available >= amount * quantity,
  );

  return (
    <ResponsiveDialog
      opened={opened}
      onClose={onClose}
      size="sm"
      title={recipe.name}
    >
      <Stack gap="sm">
        <Stack gap={6}>
          <Text size="xs" weight="bold" uppercase color="muted">
            Wymagane składniki
          </Text>
          {ingredients.map(({ id, name, amount, available }) => {
            const required = amount * quantity;
            const isEnough = available >= required;

            return (
              <Text key={id} size="sm" color={isEnough ? "success" : "danger"}>
                {required}x {name} (masz: {available})
              </Text>
            );
          })}
        </Stack>

        <Group justify="space-between" gap="sm">
          <Group gap="xs">
            <Text as="span" size="sm" weight="semibold">
              Ilość
            </Text>
            <NumberStepper
              label="Ilość do warzenia"
              min={1}
              value={quantity}
              onChange={setQuantity}
            />
          </Group>

          <Button
            disabled={!hasEnoughIngredients}
            onClick={() => setResult(brewRecipe(recipe.id, quantity))}
          >
            Uwarz
          </Button>
        </Group>

        {result ? (
          <Text size="sm" color={result.success ? "success" : "danger"}>
            {result.success
              ? "Warzenie zakończone powodzeniem."
              : (result.error ?? "Nie udało się uwarzyć mikstury.")}
          </Text>
        ) : null}
      </Stack>
    </ResponsiveDialog>
  );
}
