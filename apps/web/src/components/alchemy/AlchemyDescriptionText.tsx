/**
 * Why: a potion's or ingredient's handbook text, as blocks, with or without the character's numbers.
 * Use in: RecipeCard, IngredientCard.
 */
import { AbilityProse } from "@/components/abilities/AbilityProse";
import { Text } from "@/ui";

interface AlchemyDescriptionTextProps {
  text: string;
  className?: string;
  shortcutAware?: boolean;
}

export function AlchemyDescriptionText({
  text,
  className,
  shortcutAware = false,
}: AlchemyDescriptionTextProps) {
  return (
    <Text as="div" size="sm" className={className}>
      <AbilityProse text={text} values={shortcutAware ? undefined : null} />
    </Text>
  );
}
