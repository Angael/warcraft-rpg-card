import { BetterTooltip } from "@/components/ui/BetterTooltip";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import type { AlchemyIngredientDefinition } from "@/types/alchemy";
import { NumberInput, Stack, Text } from "@mantine/core";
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
        <Text fw={700} className={classes.inlineCountTitle}>
          {ingredient.name}
          <span
            className={classes.inlineCount}
            data-has={stock > 0 ? "yes" : "no"}
          >
            x{stock}
          </span>
        </Text>
      </Stack>

      <BetterTooltip label={GAME_TOOLTIPS.stanSkladnika}>
        <NumberInput
          label="Stan w ekwipunku"
          size="xs"
          min={0}
          value={stock}
          onChange={(value) =>
            setIngredientStock(ingredient.id, Number(value) || 0)
          }
        />
      </BetterTooltip>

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
    </div>
  );
}
