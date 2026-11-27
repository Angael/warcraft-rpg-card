import { BetterTooltip } from "@/components/ui/BetterTooltip";
import { Group } from "@/components/ui/primitives";
import { useCharacterStore } from "@/store/characterStore";
import type { AlchemyRecipeDefinition } from "@/types/alchemy";
import { ActionIcon, Badge, Button } from "@mantine/core";
import { BookCheck, BookX, Minus, Plus } from "lucide-react";
import { useMemo } from "react";
import { AlchemyDescriptionText } from "./AlchemyDescriptionText";
import { AlchemyItemCard } from "./AlchemyItemCard";
import classes from "./HerbalismHelperPanel.module.css";

interface RecipeCardProps {
  recipe: AlchemyRecipeDefinition;
  onOpenBrew: (recipeId: string) => void;
}

export function RecipeCard({ recipe, onOpenBrew }: RecipeCardProps) {
  const alchemy = useCharacterStore((state) => state.character.alchemy);
  const setRecipeKnown = useCharacterStore(
    (state) => state.setAlchemyRecipeKnown,
  );
  const setPotionStock = useCharacterStore(
    (state) => state.setAlchemyBrewedPotionStock,
  );
  const craftedCount = alchemy.brewedPotionStockByRecipeId[recipe.id] ?? 0;
  const hasPotionStock = craftedCount > 0;
  const isKnown = alchemy.knownRecipeIds.includes(recipe.id);
  const isAlwaysKnown = recipe.puCost === 0;
  const recipeIconSrc = useMemo(() => {
    if (recipe.imageSrc) return recipe.imageSrc;
    const [, , suffix = ""] = recipe.id.split(":");
    return suffix ? `/potions/${suffix}.webp` : "";
  }, [recipe.id, recipe.imageSrc]);

  return (
    <AlchemyItemCard
      name={recipe.name}
      imageSrc={recipeIconSrc}
      dimmed={!isKnown}
      headerBadge={
        !isKnown ? (
          <Badge
            size="sm"
            variant="light"
            color="orange"
            className={classes.inlinePuBadge}
          >
            {recipe.puCost} PU
          </Badge>
        ) : null
      }
      headerAction={
        !isAlwaysKnown ? (
          <Group gap={6} align="end">
            <BetterTooltip
              events={{ hover: true, focus: true, touch: true }}
              label={
                isKnown
                  ? "Kliknij, aby oznaczyć jako nieznaną."
                  : "Kliknij, aby oznaczyć jako znaną."
              }
            >
              <ActionIcon
                variant={isKnown ? "filled" : "default"}
                color={isKnown ? "teal" : "gray"}
                aria-label={
                  isKnown ? "Oznacz jako nieznaną" : "Oznacz jako znaną"
                }
                onClick={() => setRecipeKnown(recipe.id, !isKnown)}
              >
                {isKnown ? <BookCheck size={16} /> : <BookX size={16} />}
              </ActionIcon>
            </BetterTooltip>
          </Group>
        ) : null
      }
      stockCount={`x${craftedCount}`}
      hasStock={hasPotionStock}
      stockActions={
        <>
          <BetterTooltip label="Dodaj 1 miksturę do ekwipunku.">
            <ActionIcon
              variant="light"
              color="teal"
              size="lg"
              radius="md"
              aria-label={`Dodaj 1 miksturę: ${recipe.name}`}
              onClick={() => setPotionStock(recipe.id, craftedCount + 1)}
            >
              <Plus size={18} />
            </ActionIcon>
          </BetterTooltip>
          <BetterTooltip label="Odejmij 1 miksturę.">
            <ActionIcon
              variant="light"
              color="orange"
              size="lg"
              radius="md"
              disabled={!hasPotionStock}
              aria-label={`Odejmij 1 miksturę: ${recipe.name}`}
              onClick={() => setPotionStock(recipe.id, craftedCount - 1)}
            >
              <Minus size={18} />
            </ActionIcon>
          </BetterTooltip>
          {isKnown ? (
            <BetterTooltip label="Otwórz okno warzenia. Tam ustawisz ilość, zobaczysz wymagane składniki i wykonasz warzenie.">
              <Button size="xs" onClick={() => onOpenBrew(recipe.id)}>
                Uwarz
              </Button>
            </BetterTooltip>
          ) : null}
        </>
      }
    >
      <AlchemyDescriptionText
        text={recipe.effect}
        className={classes.recipeDescription}
        shortcutAware
      />
    </AlchemyItemCard>
  );
}
