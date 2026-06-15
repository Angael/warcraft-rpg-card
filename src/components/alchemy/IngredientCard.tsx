import { BetterTooltip } from "@/components/ui/BetterTooltip";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import type { AlchemyIngredientDefinition } from "@/types/alchemy";
import { ActionIcon, Group, Stack, Text } from "@mantine/core";
import { Minus, Plus } from "lucide-react";
import classes from "./HerbalismHelperPanel.module.css";

interface IngredientCardProps {
  ingredient: AlchemyIngredientDefinition;
}

export function IngredientCard({ ingredient }: IngredientCardProps) {
  const stock = useCharacterStore(
    (state) => state.character.alchemy.ingredientStockById[ingredient.id] ?? 0,
  );
  const setIngredientStock = useCharacterStore(
    (state) => state.setAlchemyIngredientStock,
  );
  const hasStock = stock > 0;

  return (
    <div
      className={classes.ingredientCard}
      data-has-image={ingredient.imageSrc ? "yes" : "no"}
      style={{
        ["--ingredient-image" as string]: `url("${ingredient.imageSrc}")`,
      }}
    >
      <BetterTooltip multiline maw={360} label={GAME_TOOLTIPS.pospolitosc}>
        <Text className={classes.commonnessPill} ml="auto">
          Pospolitość: {ingredient.commonness}
        </Text>
      </BetterTooltip>

      <div className={classes.ingredientBanner} aria-hidden="true" />

      <Stack gap={2} className={classes.ingredientTitleWrap}>
        <Text fw={700}>{ingredient.name}</Text>
      </Stack>

      <div className={classes.ingredientMeta}>
        <div className={classes.ingredientMetaBox}>
          <Text size="sm" className={classes.metaValue}>
            {ingredient.sourceExcerpt}
          </Text>
        </div>

        {ingredient.whereToFind && (
          <div className={classes.ingredientMetaBox}>
            <Text size="xs" fw={700} tt="uppercase" c="dimmed">
              Gdzie szukać
            </Text>
            <Text size="sm" className={classes.metaValue}>
              {ingredient.whereToFind.join("; ")}
            </Text>
          </div>
        )}

        {ingredient.harvestChecks?.length ? (
          <div className={classes.ingredientMetaBox}>
            <Text size="xs" fw={700} tt="uppercase" c="dimmed">
              Wymagania
            </Text>
            <Text size="sm" className={classes.metaValueAlert}>
              {ingredient.harvestChecks.join("; ")}
            </Text>
          </div>
        ) : null}
      </div>

      <Group
        className={`${classes.stockBar} ${classes.ingredientStockBar}`}
        justify="space-between"
        wrap="nowrap"
      >
        <Text className={classes.stockCount} data-has={hasStock ? "yes" : "no"}>
          x{stock}
        </Text>

        <Group gap="sm" wrap="nowrap">
          <BetterTooltip label="Dodaj 1 składnik.">
            <ActionIcon
              variant="light"
              color="teal"
              size="lg"
              radius="md"
              aria-label={`Dodaj 1 składnik: ${ingredient.name}`}
              onClick={() => setIngredientStock(ingredient.id, stock + 1)}
            >
              <Plus size={18} />
            </ActionIcon>
          </BetterTooltip>
          <BetterTooltip label="Odejmij 1 składnik.">
            <ActionIcon
              variant="light"
              color="orange"
              size="lg"
              radius="md"
              disabled={!hasStock}
              aria-label={`Odejmij 1 składnik: ${ingredient.name}`}
              onClick={() => setIngredientStock(ingredient.id, stock - 1)}
            >
              <Minus size={18} />
            </ActionIcon>
          </BetterTooltip>
        </Group>
      </Group>
    </div>
  );
}
