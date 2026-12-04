/**
 * Why: the one picker for a Zandalari Troll's Loa ("Kraina Bogów"), shared by the
 * creation wizard and the sheet prompt for older characters without a pick.
 */
import {
  ZANDALARI_LOA,
  ZANDALARI_LOA_BY_ID,
  type ZandalariLoaId,
} from "@/domain/character/zandalariLoa";
import { ActionCard, Card, Stack, Text } from "@/ui";
import s from "./ZandalariLoaPicker.module.css";

interface ZandalariLoaPickerProps {
  value: ZandalariLoaId | null;
  onChange: (loaId: ZandalariLoaId) => void;
  /** Optional lead text above the options. */
  intro?: string;
}

export function ZandalariLoaPicker({
  value,
  onChange,
  intro = "Kraina Bogów: wybierz Loa, którego czcisz, a otrzymasz Jego błogosławieństwo.",
}: ZandalariLoaPickerProps) {
  const selected = value ? ZANDALARI_LOA_BY_ID[value] : null;
  return (
    <Stack gap="sm">
      <Text size="sm" color="muted">
        {intro}
      </Text>
      <div className={s.grid} role="radiogroup" aria-label="Loa">
        {ZANDALARI_LOA.map((loa) => (
          <ActionCard
            key={loa.id}
            size="sm"
            role="radio"
            aria-checked={loa.id === value}
            active={loa.id === value}
            title={loa.name}
            description={loa.title}
            onClick={() => onChange(loa.id)}
          />
        ))}
      </div>
      {selected ? (
        <Card surface="inset" padding="md">
          <Stack gap="xs">
            <Text size="sm" weight="semibold">
              {selected.name}, {selected.title}
            </Text>
            <Text size="sm" color="muted">
              {selected.summary}
            </Text>
          </Stack>
        </Card>
      ) : null}
    </Stack>
  );
}
