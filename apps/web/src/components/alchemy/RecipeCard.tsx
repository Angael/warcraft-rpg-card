/**
 * Why: display a recipe (effect, ingredients with the owned amounts, throwing rule of a "(T)" potion)
 * and expose the character's learning and stock actions.
 * Use in: the recipe list in the character sheet's alchemy tab.
 */
import { FormulaText } from "@/components/shared/FormulaText";
import { circleLabel } from "@/domain/abilities/abilityBook";
import { alchemyStock } from "@/domain/character/alchemyStock";
import { recipeWarning } from "@/lib/alchemy/access";
import { recipeIngredients } from "@/lib/alchemy/recipeIngredients";
import { useCharacterStore } from "@/store/characterStore";
import type { AlchemyRecipeDefinition } from "@/types/alchemy";
import { Badge, Button, Group, IconButton, Text, Tooltip } from "@/ui";
import { BookCheck, BookX, Minus, Plus, TriangleAlert } from "lucide-react";
import { AlchemyDescriptionText } from "./AlchemyDescriptionText";
import { AlchemyItemCard, AlchemyStockCount } from "./AlchemyItemCard";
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
  const gear = useCharacterStore((state) => state.character.gear);
  const addAlchemy = useCharacterStore((state) => state.addAlchemy);
  const takeAlchemy = useCharacterStore((state) => state.takeAlchemy);
  const stock = alchemyStock(gear, recipe.id);
  const hasPotionStock = stock.carried > 0;
  const isKnown = alchemy.knownRecipeIds.includes(recipe.id);
  const isAlwaysKnown = recipe.puCost === 0;
  const warning = useCharacterStore((state) =>
    recipeWarning(state.character, recipe.id),
  );

  return (
    <AlchemyItemCard
      name={recipe.name}
      imageSrc={recipe.imageSrc}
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
      commonness={
        warning ? (
          <Text size="xs" weight="bold" className={classes.accessWarning}>
            <TriangleAlert size={12} aria-hidden />
            {recipe.circle
              ? `${circleLabel(recipe.circle)} niedostępny`
              : warning}
          </Text>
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
              onClick={() => setRecipeKnown(recipe.id, !isKnown)}
              tooltip={
                isKnown
                  ? `${warning ? `${warning} ` : ""}Kliknij, aby oznaczyć jako nieznaną.`
                  : warning
                    ? `${warning} Możesz oznaczyć ją mimo to.`
                    : "Kliknij, aby oznaczyć jako znaną."
              }
            >
              {isKnown ? <BookCheck size={16} /> : <BookX size={16} />}
            </IconButton>
          </Group>
        ) : null
      }
      stockCount={<AlchemyStockCount {...stock} />}
      hasStock={hasPotionStock}
      stockActions={
        <>
          <IconButton
            variant="light"
            tone="success"
            size="lg"
            aria-label={`Dodaj 1 miksturę: ${recipe.name}`}
            onClick={() => addAlchemy(recipe.id, 1)}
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
            onClick={() => takeAlchemy(recipe.id, 1)}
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
      <dl className={classes.recipeFacts}>
        <div>
          <dt>Składniki</dt>
          <dd>
            {recipeIngredients(recipe, gear).map((ingredient, index) => (
              <span key={ingredient.id}>
                {index > 0 ? ", " : null}
                {ingredient.amount}× {ingredient.name} (masz {ingredient.owned})
              </span>
            ))}
          </dd>
        </div>
        {recipe.name.endsWith("(T)") ? (
          <div>
            <dt>Rzucana (T)</dt>
            <dd>
              szansa <FormulaText text="60+poziom" standalone />, zasięg{" "}
              <FormulaText text="5+1/20 STR" standalone /> j.; przy porażce
              trafia o 1 j. bliżej Ciebie za każdy stopień porażki
            </dd>
          </div>
        ) : null}
      </dl>
    </AlchemyItemCard>
  );
}
