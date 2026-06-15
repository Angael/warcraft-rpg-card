import { BetterTooltip } from "@/components/ui/BetterTooltip";
import { ShortcutAwareText } from "@/components/ui/ShortcutAwareText";
import { useCharacterStore } from "@/store/characterStore";
import type { AlchemyRecipeDefinition } from "@/types/alchemy";
import {
  ActionIcon,
  Badge,
  Button,
  Group,
  Image,
  Stack,
  Text,
} from "@mantine/core";
import { BookCheck, BookX, Minus, Plus } from "lucide-react";
import { useMemo, useState } from "react";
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
  const [imageMissing, setImageMissing] = useState(false);
  const recipeIconSrc = useMemo(() => {
    if (recipe.imageSrc) return recipe.imageSrc;
    const [, , suffix = ""] = recipe.id.split(":");
    return suffix ? `/potions/${suffix}.webp` : "";
  }, [recipe.id, recipe.imageSrc]);
  const iconInitials = recipe.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div className={classes.recipeCard} data-known={isKnown ? "yes" : "no"}>
      <Group justify="space-between" align="start" wrap="nowrap">
        <Group gap="sm" align="start" wrap="nowrap">
          <div className={classes.recipeImageWrap}>
            {recipeIconSrc && !imageMissing ? (
              <Image
                src={recipeIconSrc}
                alt={recipe.name}
                className={classes.recipeImage}
                onError={() => setImageMissing(true)}
              />
            ) : (
              <div className={classes.recipeImageFallback}>{iconInitials}</div>
            )}
          </div>

          <Stack gap={4} className={classes.recipeHeaderMain}>
            <Text fw={800} className={classes.inlineCountTitle}>
              {recipe.name}
              {!isKnown ? (
                <Badge
                  size="sm"
                  variant="light"
                  color="orange"
                  className={classes.inlinePuBadge}
                >
                  {recipe.puCost} PU
                </Badge>
              ) : null}
            </Text>
          </Stack>
        </Group>

        {!isAlwaysKnown && (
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
        )}
      </Group>

      <Text size="sm" className={classes.recipeDescription}>
        <ShortcutAwareText text={recipe.effect} />
      </Text>

      <Group className={classes.stockBar} justify="space-between" wrap="nowrap">
        <Group gap="sm" wrap="nowrap">
          <Text
            className={classes.stockCount}
            data-has={hasPotionStock ? "yes" : "no"}
          >
            x{craftedCount}
          </Text>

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
        </Group>

        {isKnown ? (
          <BetterTooltip label="Otwórz okno warzenia. Tam ustawisz ilość, zobaczysz wymagane składniki i wykonasz warzenie.">
            <Button size="xs" onClick={() => onOpenBrew(recipe.id)}>
              Uwarz
            </Button>
          </BetterTooltip>
        ) : null}
      </Group>
    </div>
  );
}
