/**
 * Why: pick one handbook origin, class or path from a short list as a grid of cards.
 * Use in: the creation wizard (lists too long for cards, like the 40 races, use Select).
 */
import { ActionCard, SimpleGrid } from "@/ui";

interface IdentityCardPickerProps {
  label: string;
  options: ReadonlyArray<{ id: string; name: string; description?: string }>;
  value: string;
  onChange: (id: string) => void;
}

export function IdentityCardPicker({
  label,
  options,
  value,
  onChange,
}: IdentityCardPickerProps) {
  return (
    <SimpleGrid
      minColWidth={170}
      keepEmptyColumns
      spacing="xs"
      role="radiogroup"
      aria-label={label}
    >
      {options.map((option) => (
        <ActionCard
          key={option.id}
          size="sm"
          role="radio"
          aria-checked={option.id === value}
          active={option.id === value}
          title={option.name}
          description={option.description}
          onClick={() => onChange(option.id)}
        />
      ))}
    </SimpleGrid>
  );
}
