import { BetterTooltip } from "@/components/ui/BetterTooltip";
import { Text } from "@/components/ui/primitives";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import type { AlchemyIngredientDefinition } from "@/types/alchemy";
import { ActionIcon } from "@mantine/core";
import { Minus, Plus } from "lucide-react";
import { AlchemyDescriptionText } from "./AlchemyDescriptionText";
import { AlchemyItemCard } from "./AlchemyItemCard";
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
    <AlchemyItemCard
      name={ingredient.name}
      imageSrc={ingredient.imageSrc}
      scaleImage
      commonness={
        <BetterTooltip multiline maw={360} label={GAME_TOOLTIPS.pospolitosc}>
          <Text className={classes.commonnessPill}>
            Pospolitość: {ingredient.commonness}
          </Text>
        </BetterTooltip>
      }
      stockCount={`x${stock}`}
      hasStock={hasStock}
      stockActions={
        <>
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
        </>
      }
    >
      <div className={classes.ingredientMeta}>
        <div className={classes.ingredientMetaBox}>
          <AlchemyDescriptionText
            text={ingredient.sourceExcerpt}
            className={classes.metaValue}
          />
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
    </AlchemyItemCard>
  );
}
