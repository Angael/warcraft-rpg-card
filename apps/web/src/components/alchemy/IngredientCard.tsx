import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import type { AlchemyIngredientDefinition } from "@/types/alchemy";
import { IconButton, Text, Tooltip } from "@/ui";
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
        <Tooltip width={360} label={GAME_TOOLTIPS.pospolitosc}>
          <Text className={classes.commonnessPill}>
            Pospolitość: {ingredient.commonness}
          </Text>
        </Tooltip>
      }
      stockCount={`x${stock}`}
      hasStock={hasStock}
      stockActions={
        <>
          <IconButton
            variant="light"
            tone="success"
            size="lg"
            aria-label={`Dodaj 1 składnik: ${ingredient.name}`}
            onClick={() => setIngredientStock(ingredient.id, stock + 1)}
            tooltip="Dodaj 1 składnik."
          >
            <Plus size={18} />
          </IconButton>
          <IconButton
            variant="light"
            tone="accent"
            size="lg"
            disabled={!hasStock}
            aria-label={`Odejmij 1 składnik: ${ingredient.name}`}
            onClick={() => setIngredientStock(ingredient.id, stock - 1)}
            tooltip="Odejmij 1 składnik."
          >
            <Minus size={18} />
          </IconButton>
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
            <Text size="xs" weight="bold" uppercase color="muted">
              Gdzie szukać
            </Text>
            <Text size="sm" className={classes.metaValue}>
              {ingredient.whereToFind.join("; ")}
            </Text>
          </div>
        )}

        {ingredient.harvestChecks?.length ? (
          <div className={classes.ingredientMetaBox}>
            <Text size="xs" weight="bold" uppercase color="muted">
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
