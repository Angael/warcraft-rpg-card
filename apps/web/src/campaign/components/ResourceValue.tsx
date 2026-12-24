/**
 * Why: one resource of a participant (health, energy…) as the bar from the character sheet, without its
 * buttons and label: the icon names it, the tooltip explains it. With `onEdit` (GM) it is dragged like on the
 * sheet, and a click opens the numbers in a popover beside it. A character's maximum comes from its sheet, so
 * only a creature (`editableMax`) has it there; without one yet, its bar is pulled to the right to set it (MaxPull).
 * Everyone else reads the same bar.
 * Use in: ParticipantRow and PartySheetDialog.
 * Keep out: how an edit is sent (campaignStore).
 */
import { IconButton, NudgeSlider, Popover, Text, TextInput } from "@/ui";
import { healthCondition } from "@wrpg/campaign";
import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ResourceFace, ResourceNumbers } from "../characterResources";
import { conditionColor } from "../healthCondition";
import { MaxPull } from "./MaxPull";
import s from "./ResourceValue.module.css";

const MAX_VALUE = 99_999;

const numberIn = (text: string, min: number): number | null => {
  const number = Number.parseInt(text, 10);
  return Number.isNaN(number)
    ? null
    : Math.min(MAX_VALUE, Math.max(min, number));
};

/** Enter, ✓ or leaving saves; Escape drops what was typed. */
function ResourceFields({
  label,
  lowest,
  numbers,
  editableMax,
  onSave,
  onClose,
}: {
  label: string;
  lowest: number;
  numbers: ResourceNumbers | null;
  editableMax: boolean;
  onSave: (next: ResourceNumbers | null) => void;
  onClose: () => void;
}) {
  const [currentText, setCurrent] = useState(String(numbers?.current ?? ""));
  const [maxText, setMax] = useState(String(numbers?.max ?? ""));
  const isDirty = useRef(false);

  const save = () => {
    if (!isDirty.current) return;
    isDirty.current = false;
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
  // Closed by a press outside or ✕: what was typed still counts.
  const latest = useRef(save);
  latest.current = save;
  useEffect(() => () => latest.current(), []);

  const field = (text: string, change: (text: string) => void, min: number) =>
    ({
      type: "number",
      inputMode: min < 0 ? undefined : "numeric",
      enterKeyHint: "done",
      autoComplete: "off",
      min,
      max: MAX_VALUE,
      value: text,
      onChange: (event) => {
        isDirty.current = true;
        change(event.currentTarget.value);
      },
      onFocus: (event) => event.currentTarget.select(),
    }) satisfies Parameters<typeof TextInput>[0];

  return (
    <form
      className={s.fields}
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        save();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") isDirty.current = false;
      }}
    >
      <TextInput
        label={label}
        placeholder={maxText}
        {...field(currentText, setCurrent, lowest)}
      />
      {editableMax ? (
        <TextInput
          label="Maksimum"
          placeholder={currentText}
          {...field(maxText, setMax, 1)}
        />
      ) : (
        <Text as="span" color="muted" className={s.of}>
          / {numbers?.max}
        </Text>
      )}
      <IconButton
        type="submit"
        size={40}
        variant="filled"
        tone="accent"
        tooltip={null}
        aria-label="Zapisz"
      >
        <Check size={18} />
      </IconButton>
    </form>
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
  /** Coloured by how much is left, like the heart players see instead of the numbers (ConditionMark). */
  byCondition?: boolean;
  /** GM only. */
  onEdit?: (next: ResourceNumbers | null) => void;
}

export function ResourceValue({
  face: { label, icon: Icon, tone, color, hint, canBeNegative },
  numbers,
  owner,
  named = false,
  editableMax = false,
  byCondition = false,
  onEdit,
}: ResourceValueProps) {
  const [editing, setEditing] = useState(false);
  const shown = numbers && {
    current: Math.floor(numbers.current),
    max: Math.floor(numbers.max),
  };
  const name = `${label}: ${owner}`;
  const icon = <Icon size={14} strokeWidth={2.25} />;
  const save = (next: ResourceNumbers | null) => {
    if (next?.current !== shown?.current || next?.max !== shown?.max)
      onEdit?.(next);
  };
  const toggle = () => setEditing(!editing);
  const bar = shown ? (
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
      colorAt={
        byCondition
          ? (current) =>
              conditionColor(healthCondition({ current, max: shown.max }))
          : color
            ? () => color
            : undefined
      }
      hint={{ title: label, label: hint }}
      value={shown.current}
      max={shown.max}
      // Dragging stops at zero; a number below it is typed.
      min={Math.min(0, shown.current)}
      onChange={onEdit && ((current) => onEdit({ current, max: shown.max }))}
      onTap={toggle}
    />
  ) : (
    <MaxPull
      name={name}
      icon={icon}
      isEditing={editing}
      onTap={toggle}
      onPull={(max) => onEdit?.({ current: max, max })}
    />
  );
  if (!onEdit) return bar;
  return (
    <Popover
      open={editing}
      onOpenChange={setEditing}
      title={owner}
      width={editableMax ? 272 : 230}
      focusField
      trigger={<div className={s.anchor}>{bar}</div>}
    >
      <ResourceFields
        label={label}
        lowest={canBeNegative ? -MAX_VALUE : 0}
        numbers={shown}
        editableMax={editableMax}
        onSave={save}
        onClose={() => setEditing(false)}
      />
    </Popover>
  );
}
