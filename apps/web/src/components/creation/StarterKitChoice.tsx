/**
 * Why: class-step picker for the handbook starting equipment ("Ekwipunek początkowy").
 * Use in: the creation wizard class step. The kit is optional because the handbook
 * lets the campaign adjust it; skipping leaves equipment empty for manual entry.
 */
import type {
  ClassStarterKit,
  StarterKitSelections,
} from "@/data/starting/classStarterKits";
import { resolveStarterKitItems } from "@/data/starting/classStarterKits";
import { Chip, Group, Stack, Text } from "@/ui";

interface StarterKitChoiceProps {
  kit: ClassStarterKit;
  included: boolean;
  setIncluded: (value: boolean) => void;
  selections: StarterKitSelections;
  setSelection: (choiceId: string, optionId: string) => void;
}

export function StarterKitChoice({
  kit,
  included,
  setIncluded,
  selections,
  setSelection,
}: StarterKitChoiceProps) {
  const items = resolveStarterKitItems(kit, selections);
  return (
    <Stack gap="sm">
      <Group gap="xs" justify="space-between">
        <Text size="sm" weight="medium">
          Ekwipunek początkowy
        </Text>
        <Group gap="xs">
          <Chip active={included} onClick={() => setIncluded(true)}>
            Z podręcznika
          </Chip>
          <Chip active={!included} onClick={() => setIncluded(false)}>
            Własny (kampania)
          </Chip>
        </Group>
      </Group>
      {included ? (
        <>
          {kit.choices.map((choice) => (
            <Stack key={choice.choiceId} gap="xs">
              <Text size="xs" color="muted">
                {choice.label}:
              </Text>
              <Group gap="xs">
                {choice.options.map((option) => (
                  <Chip
                    key={option.optionId}
                    active={selections[choice.choiceId] === option.optionId}
                    onClick={() =>
                      setSelection(choice.choiceId, option.optionId)
                    }
                  >
                    {option.label}
                  </Chip>
                ))}
              </Group>
            </Stack>
          ))}
          <Group gap="xs">
            {items.map((item, idx) => (
              <Chip key={`${item.name}-${idx}`} size="sm">
                {item.quantity > 1 ? `${item.quantity}x ` : ""}
                {item.name}
                {item.description ? ` [${item.description}]` : ""}
              </Chip>
            ))}
          </Group>
        </>
      ) : (
        <Text size="xs" color="muted">
          Ekwipunek startowy może być dostosowany na potrzeby kampanii — dodasz
          go ręcznie w zakładce ekwipunku.
        </Text>
      )}
    </Stack>
  );
}
