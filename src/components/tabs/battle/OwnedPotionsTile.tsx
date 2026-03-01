import { UiTile } from "@/components/UiTile";
import { PanelHeader } from "@/components/ui/PanelHeader";
import { ShortcutAwareText } from "@/components/ui/ShortcutAwareText";
import { ALCHEMY_RECIPES_BY_ID } from "@/data/alchemy";
import { useCharacterStore } from "@/store/characterStore";
import type { AlchemyRecipeDefinition } from "@/types/alchemy";
import { Image, Stack, Text } from "@mantine/core";
import { FlaskConical } from "lucide-react";
import { memo, useMemo, useState } from "react";
import classes from "../BattleTab.module.css";

interface OwnedPotionEntry {
  amount: number;
  recipe: AlchemyRecipeDefinition;
}

const getRecipeIconSrc = (recipe: AlchemyRecipeDefinition): string => {
  if (recipe.imageSrc) return recipe.imageSrc;
  const [, , suffix = ""] = recipe.id.split(":");
  return suffix ? `/potions/${suffix}.webp` : "";
};

const OwnedPotionCard = memo(function OwnedPotionCard({
  entry,
}: {
  entry: OwnedPotionEntry;
}) {
  const [imageMissing, setImageMissing] = useState(false);
  const recipeIconSrc = getRecipeIconSrc(entry.recipe);
  const iconInitials = entry.recipe.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div className={classes.potionCard}>
      <div className={classes.potionHeader}>
        <div className={classes.potionImageWrap}>
          {recipeIconSrc && !imageMissing ? (
            <Image
              src={recipeIconSrc}
              alt={entry.recipe.name}
              className={classes.potionImage}
              onError={() => setImageMissing(true)}
            />
          ) : (
            <div className={classes.potionImageFallback}>{iconInitials}</div>
          )}
        </div>

        <Text fw={800} size="sm" className={classes.potionTitle}>
          {entry.recipe.name}
        </Text>

        <div className={classes.potionCount}>
          <Text className={classes.potionCountValue}>{entry.amount}</Text>
          <Text className={classes.potionCountLabel}>szt.</Text>
        </div>
      </div>

      <Text size="sm" className={classes.potionDescription}>
        <ShortcutAwareText text={entry.recipe.effect} />
      </Text>
    </div>
  );
});

export function OwnedPotionsTile() {
  const brewedPotionStockByRecipeId = useCharacterStore(
    (state) => state.character.alchemy.brewedPotionStockByRecipeId,
  );

  const ownedPotions = useMemo(() => {
    return Object.entries(brewedPotionStockByRecipeId)
      .map(([recipeId, amount]) => ({
        amount,
        recipe: ALCHEMY_RECIPES_BY_ID[recipeId],
      }))
      .filter(
        (entry): entry is OwnedPotionEntry =>
          entry.amount > 0 && entry.recipe !== undefined,
      )
      .sort(
        (a, b) =>
          a.recipe.name.localeCompare(b.recipe.name, "pl") ||
          a.recipe.circle - b.recipe.circle,
      );
  }, [brewedPotionStockByRecipeId]);

  if (ownedPotions.length === 0) {
    return null;
  }

  return (
    <UiTile collapsible={false}>
      <Stack gap="md">
        <PanelHeader icon={<FlaskConical size={16} />} title="Mikstury" />
        <Stack gap="sm">
          {ownedPotions.map((entry) => (
            <OwnedPotionCard key={entry.recipe.id} entry={entry} />
          ))}
        </Stack>
      </Stack>
    </UiTile>
  );
}
