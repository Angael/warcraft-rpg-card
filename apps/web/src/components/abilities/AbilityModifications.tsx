/**
 * Why: shows an ability's effective mechanics and the per-source changes the engine applied (#35):
 * "Talent (poziom 5): raz na 5 tur; bez kosztu Energia" plus the handbook note, verbatim.
 * Use in: AbilityCard. Data comes from ./derivedAbilityView.ts.
 */
import type {
  AbilityModificationLine,
  MechanicsChip,
} from "@/components/abilities/derivedAbilityView";
import { Chip, Group, Stack, Text } from "@/ui";

interface AbilityModificationsProps {
  chips: MechanicsChip[];
  modifications: AbilityModificationLine[];
  /** Battle view: smaller text, no note lines. */
  compact?: boolean;
}

export function AbilityModifications({
  chips,
  modifications,
  compact = false,
}: AbilityModificationsProps) {
  if (chips.length === 0 && modifications.length === 0) return null;
  return (
    <Stack gap="xs" style={{ marginTop: "var(--sp-sm)" }}>
      {chips.length > 0 ? (
        <Group gap={6} wrap="wrap">
          {chips.map((chip) => (
            <Chip key={chip.key} size="sm" tone="accent" label={chip.label}>
              {chip.value}
            </Chip>
          ))}
        </Group>
      ) : null}
      {modifications.map((line) => (
        <Stack key={line.key} gap={2}>
          <Text size="xs" color="secondary">
            <Text as="span" weight="semibold">
              {line.source}
            </Text>
            {line.change ? `: ${line.change}` : null}
          </Text>
          {line.note && !compact ? (
            <Text size="xs" color="muted" style={{ fontStyle: "italic" }}>
              {line.note}
            </Text>
          ) : null}
          {line.unapplied.length > 0 ? (
            <Text size="xs" color="warning">
              Nie zastosowano (brak wartości bazowej):{" "}
              {line.unapplied.join("; ")}
            </Text>
          ) : null}
        </Stack>
      ))}
    </Stack>
  );
}
