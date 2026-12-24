/**
 * Why: class-step picker for the handbook starting equipment ("Ekwipunek początkowy").
 * Use in: the creation wizard class step. The kit is optional because the handbook
 * lets the campaign adjust it; skipping leaves equipment empty for manual entry.
 */
import type { ClassStarterKit, StarterKitSelections } from "@/data/starterKits";
import { resolveStarterKitItems } from "@/data/starterKits";
import { ChoiceList, Group, MarkerList, Segmented, Stack, Text } from "@/ui";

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
        <Segmented
          aria-label="Źródło ekwipunku"
          size="sm"
          value={included ? "kit" : "custom"}
          onChange={(v) => setIncluded(v === "kit")}
          options={[
            { value: "kit", label: "Z podręcznika" },
            { value: "custom", label: "Własny (kampania)" },
          ]}
        />
      </Group>
      {included ? (
        <>
          {kit.choices.map((choice) => (
            <Stack key={choice.choiceId} gap="xs">
              <Text size="xs" color="muted">
                {choice.label}:
              </Text>
              <ChoiceList
                aria-label={choice.label}
                minColumnWidth={180}
                value={selections[choice.choiceId]}
                onChange={(optionId) => setSelection(choice.choiceId, optionId)}
                options={choice.options.map((option) => ({
                  value: option.optionId,
                  label: option.label,
                }))}
              />
            </Stack>
          ))}
          <Stack gap="xs">
            <Text size="xs" color="muted">
              W plecaku:
            </Text>
            <MarkerList size="sm" tone="neutral" minColumnWidth={220}>
              {items.map((item, idx) => (
                <span key={`${item.name}-${idx}`}>
                  {item.count > 1 ? (
                    <Text as="span" weight="bold" color="muted">
                      {item.count}×{" "}
                    </Text>
                  ) : null}
                  <Text as="span" weight="medium" color="default">
                    {item.name}
                  </Text>
                  {(item.listNote ?? item.notes) ? (
                    <Text as="span" size="xs" color="muted">
                      {" "}
                      — {item.listNote ?? item.notes}
                    </Text>
                  ) : null}
                </span>
              ))}
            </MarkerList>
          </Stack>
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
