/**
 * Why: says which rules changed an ability (#35), one line per source: "Talent (poziom 5): zmienia:
 * koszt, odnowienie" plus the handbook note, verbatim. The new values themselves are in the stat
 * rows (./AbilityStats.tsx), so they are shown once.
 * Use in: AbilityCard. Data comes from ./derivedAbilityView.ts.
 */
import type { AbilityModificationLine } from "@/components/abilities/derivedAbilityView";
import { Stack, Text } from "@/ui";

interface AbilityModificationsProps {
  modifications: AbilityModificationLine[];
  /** Battle view: smaller text, no note lines. */
  compact?: boolean;
}

export function AbilityModifications({
  modifications,
  compact = false,
}: AbilityModificationsProps) {
  if (modifications.length === 0) return null;
  return (
    <Stack gap="xs" style={{ marginTop: "var(--sp-sm)" }}>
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
