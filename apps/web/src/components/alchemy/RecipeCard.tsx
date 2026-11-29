/**
 * Why: display a recipe and expose the character's learning and stock actions.
 * Use in: the recipe list in the character sheet's alchemy tab.
 */
import { canLearnAlchemyRecipe } from "@/lib/alchemy/access";
import { useCharacterStore } from "@/store/characterStore";
import type { AlchemyRecipeDefinition } from "@/types/alchemy";
import { Badge, Button, Group, IconButton, Tooltip } from "@/ui";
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
  const isLocked = useCharacterStore(
    (state) => !isKnown && !canLearnAlchemyRecipe(state.character, recipe.id),
  );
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
            tone="accent"
            className={classes.inlinePuBadge}
          >
            {recipe.puCost} PU
          </Badge>
        ) : null
      }
      headerAction={
        !isAlwaysKnown ? (
          <Group gap={6} align="end">
            <IconButton
              variant={isKnown ? "filled" : "default"}
              tone={isKnown ? "success" : "neutral"}
              aria-label={
                isKnown ? "Oznacz jako nieznaną" : "Oznacz jako znaną"
              }
              disabled={isLocked}
              onClick={() => setRecipeKnown(recipe.id, !isKnown)}
              tooltip={
                isLocked
                  ? `Brak dostępu do ${recipe.circle}. Kręgu Księgi Tajemnic Alchemicznych.`
                  : isKnown
                    ? "Kliknij, aby oznaczyć jako nieznaną."
                    : "Kliknij, aby oznaczyć jako znaną."
              }
            >
              {isKnown ? <BookCheck size={16} /> : <BookX size={16} />}
            </IconButton>
          </Group>
        ) : null
      }
      stockCount={`x${craftedCount}`}
      hasStock={hasPotionStock}
      stockActions={
        <>
          <IconButton
            variant="light"
            tone="success"
            size="lg"
            aria-label={`Dodaj 1 miksturę: ${recipe.name}`}
            onClick={() => setPotionStock(recipe.id, craftedCount + 1)}
            tooltip="Dodaj 1 miksturę do ekwipunku."
          >
            <Plus size={18} />
          </IconButton>
          <IconButton
            variant="light"
            tone="accent"
            size="lg"
            disabled={!hasPotionStock}
            aria-label={`Odejmij 1 miksturę: ${recipe.name}`}
            onClick={() => setPotionStock(recipe.id, craftedCount - 1)}
            tooltip="Odejmij 1 miksturę."
          >
            <Minus size={18} />
          </IconButton>
          {isKnown ? (
            <Tooltip label="Otwórz okno warzenia. Tam ustawisz ilość, zobaczysz wymagane składniki i wykonasz warzenie.">
              <Button size="xs" onClick={() => onOpenBrew(recipe.id)}>
                Uwarz
              </Button>
            </Tooltip>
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
