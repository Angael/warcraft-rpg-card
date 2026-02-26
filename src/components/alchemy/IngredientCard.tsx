import { useCharacterStore } from "@/store/characterStore";
import type { AlchemyIngredientDefinition } from "@/types/alchemy";
import { NumberInput, Stack, Text, Tooltip } from "@mantine/core";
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
      <Tooltip
        withArrow
        multiline
        maw={360}
        label="Pospolitość to próg testu pomyślności poszukiwań. Wynik równy lub niższy od pospolitości daje możliwość znalezienia rośliny. Stopnie sukcesu określają liczbę znalezionych sztuk."
      >
        <Text className={classes.commonnessPill} ml="auto">
          Pospolitość: {ingredient.commonness}
        </Text>
      </Tooltip>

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

      <Tooltip
        label="Ilość składnika w Twoim ekwipunku. To pole wpływa na możliwość warzenia mikstur."
        withArrow
      >
        <NumberInput
          label="Stan w ekwipunku"
          size="xs"
          min={0}
          value={stock}
          onChange={(value) =>
            setIngredientStock(ingredient.id, Number(value) || 0)
          }
        />
      </Tooltip>

      <div className={classes.ingredientMeta}>
        <div className={classes.ingredientMetaBox}>
          <Text size="xs" fw={700} tt="uppercase" c="dimmed">
            Opis
          </Text>
          <Text size="sm" className={classes.metaValue}>
            {ingredient.sourceExcerpt}
          </Text>
        </div>

        <div className={classes.ingredientMetaBox}>
          <Text size="xs" fw={700} tt="uppercase" c="dimmed">
            Gdzie szukać
          </Text>
          <Text size="sm" className={classes.metaValue}>
            {ingredient.whereToFind.join("; ")}
          </Text>
        </div>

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
