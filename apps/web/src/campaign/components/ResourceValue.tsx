/**
 * Why: one resource of a participant (health, energy…) as the bar from the character sheet, without its
 * buttons and label: the icon names it, the tooltip explains it. With `onEdit` (GM) it is dragged like on the
 * sheet, and a click opens a small dialog to type the number. A character's maximum comes from its sheet, so
 * only a creature (`editableMax`) has it in the dialog. Everyone else reads the same bar.
 * Use in: ParticipantRow and PartySheetDialog.
 * Keep out: how an edit is sent (campaignStore).
 */
import {
  Button,
  Dialog,
  Group,
  NudgeSlider,
  PlainButton,
  Stack,
  Text,
  TextInput,
  Tooltip,
} from "@/ui";
import { type FormEvent, useState } from "react";
import type { ResourceFace, ResourceNumbers } from "../characterResources";
import s from "./ResourceValue.module.css";

const MAX_VALUE = 99_999;

const numberIn = (text: string, min: number): number | null => {
  const number = Number.parseInt(text, 10);
  return Number.isNaN(number)
    ? null
    : Math.min(MAX_VALUE, Math.max(min, number));
};

function ResourceDialog({
  title,
  label,
  lowest,
  numbers,
  editableMax,
  onSave,
  onClose,
}: {
  title: string;
  label: string;
  lowest: number;
  numbers: ResourceNumbers | null;
  editableMax: boolean;
  onSave: (next: ResourceNumbers | null) => void;
  onClose: () => void;
}) {
  const [currentText, setCurrent] = useState(String(numbers?.current ?? ""));
  const [maxText, setMax] = useState(String(numbers?.max ?? ""));

  const submit = (event: FormEvent) => {
    event.preventDefault();
    onClose();
    const typed = numberIn(currentText, lowest);
    if (!editableMax) {
      if (numbers && typed !== null)
        onSave({ ...numbers, current: Math.min(typed, numbers.max) });
      return;
    }
    const typedMax = numberIn(maxText, 1);
    if (typed === null && typedMax === null) {
      if (numbers) onSave(null);
      return;
    }
    // One number is enough: a fresh creature has all its health.
    const max = typedMax ?? Math.max(1, typed ?? 1);
    onSave({ current: Math.min(typed ?? max, max), max });
  };
  const field = (text: string, change: (text: string) => void, min: number) =>
    ({
      type: "number",
      inputMode: min < 0 ? undefined : "numeric",
      enterKeyHint: "done",
      autoComplete: "off",
      min,
      max: MAX_VALUE,
      value: text,
      onChange: (event) => change(event.currentTarget.value),
      onFocus: (event) => event.currentTarget.select(),
    }) satisfies Parameters<typeof TextInput>[0];

  return (
    <Dialog opened onClose={onClose} title={title} className={s.dialog}>
      <form onSubmit={submit} noValidate>
        <Stack gap="md">
          {editableMax ? (
            <div className={s.pair}>
              <TextInput
                label={label}
                autoFocus
                {...field(currentText, setCurrent, lowest)}
              />
              <TextInput label="Maksimum" {...field(maxText, setMax, 1)} />
            </div>
          ) : (
            <TextInput
              label={label}
              autoFocus
              {...field(currentText, setCurrent, lowest)}
              rightSection={
                <Text as="span" color="muted" className={s.suffix}>
                  / {numbers?.max}
                </Text>
              }
              className={s.single}
            />
          )}
          <Group justify="flex-end" gap="sm">
            <Button variant="default" onClick={onClose}>
              Anuluj
            </Button>
            <Button type="submit">Zapisz</Button>
          </Group>
        </Stack>
      </form>
    </Dialog>
  );
}

interface ResourceValueProps {
  face: ResourceFace;
  /** Null = not set yet (a creature without health). */
  numbers: ResourceNumbers | null;
  /** Whose it is, for screen readers and the dialog. */
  owner: string;
  /** Writes the name above the bar, where there is room. */
  named?: boolean;
  /** A creature's maximum is the GM's to set. Clearing both numbers then gives null. */
  editableMax?: boolean;
  /** GM only. */
  onEdit?: (next: ResourceNumbers | null) => void;
}

export function ResourceValue({
  face: { label, icon: Icon, tone, hint, canBeNegative },
  numbers,
  owner,
  named = false,
  editableMax = false,
  onEdit,
}: ResourceValueProps) {
  const [editing, setEditing] = useState(false);
  const shown = numbers && {
    current: Math.floor(numbers.current),
    max: Math.floor(numbers.max),
  };
  const name = `${label}: ${owner}`;
  const icon = <Icon size={14} strokeWidth={2.25} />;
  return (
    <>
      {shown ? (
        <NudgeSlider
          compact
          name={name}
          label={
            named ? (
              <Text size="sm" color="secondary" truncate>
                {label}
              </Text>
            ) : undefined
          }
          icon={icon}
          tone={tone}
          hint={{ title: label, label: hint }}
          value={shown.current}
          max={shown.max}
          // Dragging stops at zero; a number below it is typed.
          min={Math.min(0, shown.current)}
          onChange={
            onEdit && ((current) => onEdit({ current, max: shown.max }))
          }
          onTap={() => setEditing(true)}
        />
      ) : (
        <Tooltip label={label} disabled={editing}>
          <PlainButton
            className={s.unset}
            aria-label={`${name}, ustaw`}
            onClick={() => setEditing(true)}
          >
            {icon}–
          </PlainButton>
        </Tooltip>
      )}
      {editing && onEdit ? (
        <ResourceDialog
          title={owner}
          label={label}
          lowest={canBeNegative ? -MAX_VALUE : 0}
          numbers={shown}
          editableMax={editableMax}
          onSave={(next) => {
            if (next?.current !== shown?.current || next?.max !== shown?.max)
              onEdit(next);
          }}
          onClose={() => setEditing(false)}
        />
      ) : null}
    </>
  );
}
