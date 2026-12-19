/**
 * Why: the one form for a weapon, new or owned. Works on a draft: nothing reaches the character before "Zapisz",
 * so a cancelled new weapon leaves no empty entry behind.
 * Use in: WeaponsTile. Mount it only while open; the draft starts from `weapon`.
 */
import { remapBonuses } from "@/domain/character/backpackBonuses";
import type { Weapon } from "@/types/schemas";
import {
  Button,
  Dialog,
  Group,
  NumberInput,
  Select,
  SimpleGrid,
  Stack,
  TextInput,
  Textarea,
} from "@/ui";
import { Trash2 } from "lucide-react";
import { useState } from "react";
import { WEAPON_TYPE_LABELS } from "./weaponTypes";

export function WeaponEditorDialog({
  weapon,
  onSave,
  onRemove,
  onClose,
}: {
  weapon: Weapon;
  onSave: (weapon: Weapon) => void;
  /** Only for a weapon the character already has. */
  onRemove?: () => void;
  onClose: () => void;
}) {
  const [draft, setDraft] = useState(weapon);
  const change = (update: Partial<Weapon>) =>
    setDraft((current) => ({ ...current, ...update }));

  return (
    <Dialog
      opened
      onClose={onClose}
      title={onRemove ? "Edytuj broń" : "Nowa broń"}
      size="sm"
    >
      <Stack gap="sm">
        <TextInput
          label="Nazwa"
          placeholder="Np. Miecz długi"
          autoFocus={!onRemove}
          value={draft.name}
          onChange={(event) => change({ name: event.currentTarget.value })}
        />
        <SimpleGrid cols={2} spacing="sm">
          <Select
            label="Typ broni"
            options={Object.entries(WEAPON_TYPE_LABELS).map(
              ([value, label]) => ({ value, label }),
            )}
            value={draft.type}
            onChange={(type) => change({ type: type as Weapon["type"] })}
          />
          <TextInput
            label="Obrażenia"
            placeholder="d6 + 1/20 STR"
            value={draft.damage}
            onChange={(event) => change({ damage: event.currentTarget.value })}
          />
          <NumberInput
            label="Ilość"
            min={0}
            value={draft.count}
            onChange={(count) => change({ count })}
          />
          <NumberInput
            label="Waga (j)"
            min={0}
            step={0.1}
            decimals={1}
            value={draft.weight}
            onChange={(weight) => change({ weight })}
          />
        </SimpleGrid>
        <Textarea
          label="Opis"
          placeholder="Np. +4 AGY, obrażenia 1d10+1/10 STR"
          minRows={5}
          maxRows={12}
          value={draft.notes}
          onChange={({ currentTarget }) =>
            change({
              notes: currentTarget.value,
              enabledBonuses: remapBonuses(
                draft.notes,
                currentTarget.value,
                draft.enabledBonuses,
                currentTarget.selectionStart,
              ),
            })
          }
        />
        <Group justify="flex-end" gap="xs">
          {onRemove ? (
            <Button
              variant="subtle"
              tone="danger"
              leftSection={<Trash2 size={15} />}
              style={{ marginRight: "auto" }}
              onClick={onRemove}
            >
              Usuń
            </Button>
          ) : null}
          <Button variant="default" onClick={onClose}>
            Anuluj
          </Button>
          <Button onClick={() => onSave(draft)}>Zapisz</Button>
        </Group>
      </Stack>
    </Dialog>
  );
}
