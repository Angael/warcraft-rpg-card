/**
 * Why: the fields of a custom ability (one the rules don't list, e.g. granted by the GM): name,
 * description, PU cost (halves allowed) and passive/active. Catalog abilities are never edited here.
 * Use in: AbilityEditorModal. Keep out: store access (the modal saves).
 */
import type { AbilityDraft } from "@/domain/abilities/editor";
import { Group, Segmented, Stack, Text, TextInput, Textarea } from "@/ui";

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
        <Segmented
          aria-label="Rodzaj zdolności"
          value={draft.isPassive ? "passive" : "active"}
          onChange={(v) => onChange({ ...draft, isPassive: v === "passive" })}
          options={[
            { value: "active", label: "Aktywna" },
            { value: "passive", label: "Pasywna" },
          ]}
        />
      </Group>
    </Stack>
  );
}
