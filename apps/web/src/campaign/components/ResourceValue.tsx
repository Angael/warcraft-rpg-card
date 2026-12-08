/**
 * Why: one resource of a participant (health, energy…): icon, number, meter. With `onEdit` (GM) it is a
 * button that opens a small editor: type how much was lost or gained and press Enter, nudge by one, or type
 * the number and its maximum. Everyone else reads the same thing as text.
 * Use in: ParticipantRow and PartySheetDialog. `AddHealth` is for a creature that has no health yet.
 * Keep out: how an edit is sent (characterResources, campaignStore).
 */
import {
  Button,
  Group,
  IconButton,
  PlainButton,
  type PlainButtonProps,
  Popover,
  Stack,
  TextInput,
  type Tone,
  Tooltip,
  toneVar,
} from "@/ui";
import {
  Clover,
  Heart,
  Hourglass,
  type LucideIcon,
  Minus,
  Plus,
  Sparkles,
  Wind,
  Zap,
} from "lucide-react";
import { type CSSProperties, useState } from "react";
import type { ResourceKey, ResourceNumbers } from "../characterResources";
import { IconFact } from "./IconFact";
import { NumberField } from "./NumberField";
import s from "./ResourceValue.module.css";

/** Preparation points are only shown: the GM has no edit for them. */
type ShownResource = ResourceKey | "preparationPoints";

const ICONS: Record<ShownResource, LucideIcon> = {
  health: Heart,
  energy: Zap,
  stamina: Wind,
  other: Sparkles,
  destinyPoints: Clover,
  preparationPoints: Hourglass,
};

const MAX_VALUE = 99_999;

/** The popover's trigger: its tooltip would cover the open popover. */
function ValueButton({
  hint,
  "data-open": open,
  ...props
}: PlainButtonProps & { hint: string; "data-open"?: boolean }) {
  return (
    <Tooltip label={hint} disabled={open}>
      <PlainButton {...props} data-open={open} />
    </Tooltip>
  );
}

function ResourceEditor({
  resource,
  current,
  max,
  fixedMax,
  onEdit,
  close,
}: ResourceNumbers & {
  resource: ShownResource;
  fixedMax: boolean;
  onEdit: (next: ResourceNumbers) => void;
  close: () => void;
}) {
  const [draft, setDraft] = useState("");
  const isHealth = resource === "health";
  const amount = Math.abs(Number(draft)) || 0;

  const save = (nextCurrent: number, nextMax = max) => {
    // Only health goes below zero.
    const lowest = isHealth ? -MAX_VALUE : 0;
    const next = {
      current: Math.max(lowest, Math.min(nextCurrent, nextMax)),
      max: nextMax,
    };
    if (next.current !== current || next.max !== max) onEdit(next);
  };
  const changeBy = (change: number) => {
    save(current + change);
    close();
  };

  return (
    <Stack gap="md">
      <Group gap={8} align="flex-end" wrap="nowrap">
        <TextInput
          className={s.amount}
          label="O ile"
          inputMode="numeric"
          enterKeyHint="done"
          autoComplete="off"
          placeholder="7 lub +5"
          value={draft}
          onChange={(event) => {
            const text = event.currentTarget.value.replace("−", "-");
            if (/^[+-]?\d{0,5}$/.test(text)) setDraft(text);
          }}
          onKeyDown={(event) => {
            if (event.key !== "Enter") return;
            // Closing focuses the trigger, which the same key press would click.
            event.preventDefault();
            changeBy(draft.startsWith("+") ? amount : -amount);
          }}
        />
        <Button
          className={s.change}
          disabled={!amount}
          onClick={() => changeBy(-amount)}
        >
          {isHealth ? "Obrażenia" : "Odejmij"}
        </Button>
        <Button
          className={s.change}
          variant="light"
          disabled={!amount}
          onClick={() => changeBy(amount)}
        >
          {isHealth ? "Leczenie" : "Dodaj"}
        </Button>
      </Group>
      <div className={s.numbers}>
        <IconButton
          size={40}
          variant="default"
          tooltip={null}
          aria-label="Odejmij 1"
          disabled={!isHealth && current <= 0}
          onClick={() => save(current - 1)}
        >
          <Minus size={18} />
        </IconButton>
        <span className={s.current}>
          <NumberField
            aria-label="Teraz"
            value={current}
            onCommit={(value) => {
              if (value !== null) save(value);
            }}
            onEnter={close}
          />
        </span>
        <IconButton
          size={40}
          variant="default"
          tooltip={null}
          aria-label="Dodaj 1"
          disabled={current >= max}
          onClick={() => save(current + 1)}
        >
          <Plus size={18} />
        </IconButton>
        <span className={s.maximum}>
          maks.{" "}
          <strong>
            {fixedMax ? (
              max
            ) : (
              <NumberField
                aria-label="Maksimum"
                value={max}
                onCommit={(value) => {
                  if (value !== null)
                    save(current, Math.min(MAX_VALUE, Math.max(1, value)));
                }}
                onEnter={close}
              />
            )}
          </strong>
        </span>
      </div>
    </Stack>
  );
}

export interface ResourceValueProps extends ResourceNumbers {
  resource: ShownResource;
  label: string;
  tone: Tone;
  /** Whose it is, for the button's accessible name. */
  owner: string;
  /** The maximum comes from the rules alone. */
  fixedMax?: boolean;
  /** Writes the name next to the number, where there is room. */
  named?: boolean;
  /** GM only. */
  onEdit?: (next: ResourceNumbers) => void;
}

export function ResourceValue({
  resource,
  label,
  tone,
  owner,
  fixedMax = false,
  named = false,
  onEdit,
  ...numbers
}: ResourceValueProps) {
  const current = Math.floor(numbers.current);
  const max = Math.floor(numbers.max);
  const Icon = ICONS[resource];
  const style = {
    "--resource-tone": toneVar(tone),
    "--resource-fill": `${Math.min(1, Math.max(0, current / max || 0)) * 100}%`,
  } as CSSProperties;
  const value = (
    <span>
      {current}
      <span className={s.max}>/{max}</span>
    </span>
  );

  if (!onEdit)
    return (
      <div className={s.resource} style={style}>
        {named ? <span className={s.name}>{label}</span> : null}
        <IconFact icon={Icon} label={label} className={s.fact}>
          {value}
        </IconFact>
      </div>
    );
  return (
    <Popover
      title={label}
      width={330}
      placement="bottom-start"
      focusField
      trigger={
        <ValueButton
          hint={label}
          className={s.resource}
          style={style}
          aria-label={`${label}: ${owner} (${current}/${max})`}
        >
          {named ? <span className={s.name}>{label}</span> : null}
          <span className={s.value}>
            <Icon size={14} aria-hidden className={s.icon} />
            {value}
          </span>
        </ValueButton>
      }
    >
      {(close) => (
        <ResourceEditor
          resource={resource}
          current={current}
          max={max}
          fixedMax={fixedMax}
          onEdit={onEdit}
          close={close}
        />
      )}
    </Popover>
  );
}

export function AddHealth({
  owner,
  onAdd,
}: {
  owner: string;
  onAdd: (health: ResourceNumbers) => void;
}) {
  const [draft, setDraft] = useState("");
  const health = Math.min(MAX_VALUE, Number(draft));
  return (
    <Popover
      title="Zdrowie"
      width={240}
      placement="bottom-start"
      focusField
      trigger={
        <ValueButton
          hint="Dodaj zdrowie"
          className={s.add}
          aria-label={`Dodaj zdrowie: ${owner}`}
        >
          <Heart size={14} aria-hidden />
          <Plus size={13} aria-hidden />
        </ValueButton>
      }
    >
      {(close) => (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (health > 0) onAdd({ current: health, max: health });
            setDraft("");
            close();
          }}
        >
          <Group gap={8} wrap="nowrap">
            <TextInput
              className={s.amount}
              aria-label="Maksimum"
              inputMode="numeric"
              autoComplete="off"
              value={draft}
              onChange={(event) => {
                const { value } = event.currentTarget;
                if (/^\d{0,5}$/.test(value)) setDraft(value);
              }}
            />
            <Button size="md" type="submit" disabled={!health}>
              Dodaj
            </Button>
          </Group>
        </form>
      )}
    </Popover>
  );
}
