import { ShortcutAwareText } from "@/components/ui/ShortcutAwareText";
import { useCharacterStore } from "@/store/characterStore";
import type { AlchemyRecipeDefinition } from "@/types/alchemy";
import {
  ActionIcon,
  Badge,
  Button,
  Group,
  Stack,
  Text,
  Tooltip,
} from "@mantine/core";
import { BookCheck, BookX } from "lucide-react";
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
  const craftedCount = alchemy.brewedPotionStockByRecipeId[recipe.id] ?? 0;
  const isKnown = alchemy.knownRecipeIds.includes(recipe.id);

  return (
    <div className={classes.recipeCard} data-known={isKnown ? "yes" : "no"}>
      <Group justify="space-between" align="start" wrap="nowrap">
        <Stack gap={4} className={classes.recipeHeaderMain}>
          <Text fw={800} className={classes.inlineCountTitle}>
            {recipe.name}
            <span
              className={classes.inlineCount}
              data-has={craftedCount > 0 ? "yes" : "no"}
            >
              x{craftedCount}
            </span>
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

        <Group gap={6} align="end">
          <Tooltip
            withArrow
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
          </Tooltip>
        </Group>
      </Group>

      <Text size="sm" className={classes.recipeDescription}>
        <ShortcutAwareText text={recipe.effect} />
      </Text>

      <Group justify="flex-end" align="center" wrap="wrap">
        {isKnown ? (
          <Tooltip
            withArrow
            label="Otwórz okno warzenia. Tam ustawisz ilość, zobaczysz wymagane składniki i wykonasz warzenie."
          >
            <Button size="xs" onClick={() => onOpenBrew(recipe.id)}>
              Uwarz
            </Button>
          </Tooltip>
        ) : null}
      </Group>
    </div>
  );
}
