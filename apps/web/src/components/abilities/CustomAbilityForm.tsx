/**
 * Why: the fields of a custom ability (one the rules don't list, e.g. granted by the GM): name,
 * description, PU cost (halves allowed) and passive/active. Catalog abilities are never edited here.
 * Use in: AbilityEditorModal. Keep out: store access (the modal saves).
 */
import type { AbilityDraft } from "@/domain/abilities/editor";
import { Chip, Group, Stack, Text, TextInput, Textarea } from "@/ui";

export interface CustomAbilityFormProps {
  draft: AbilityDraft;
  onChange: (draft: AbilityDraft) => void;
}

export function CustomAbilityForm({ draft, onChange }: CustomAbilityFormProps) {
  return (
    <Stack gap="md">
      <Text size="sm" color="muted">
        Własna zdolność, np. przyznana przez MG. Zmiany w zdolności z
        podręcznika zapisuje się w jej notatce na karcie.
      </Text>
      <TextInput
        label="Nazwa"
        value={draft.name}
        onChange={(event) =>
          onChange({ ...draft, name: event.currentTarget.value })
        }
      />
      <Textarea
        label="Opis"
        minRows={4}
        maxRows={14}
        value={draft.description}
        onChange={(event) =>
          onChange({ ...draft, description: event.currentTarget.value })
        }
      />
      <Group gap="md" align="flex-end" wrap="wrap">
        <TextInput
          label="Koszt PU"
          type="number"
          inputMode="decimal"
          min={0}
          step={0.5}
          style={{ width: 120 }}
          value={String(draft.puCost)}
          onChange={(event) =>
            onChange({
              ...draft,
              puCost: Math.max(
                0,
                Math.round((Number(event.currentTarget.value) || 0) * 2) / 2,
              ),
            })
          }
        />
        <Group gap="xs" role="group" aria-label="Rodzaj">
          <Chip
            active={!draft.isPassive}
            onClick={() => onChange({ ...draft, isPassive: false })}
          >
            Aktywna
          </Chip>
          <Chip
            active={draft.isPassive}
            onClick={() => onChange({ ...draft, isPassive: true })}
          >
            Pasywna
          </Chip>
        </Group>
      </Group>
    </Stack>
  );
}
