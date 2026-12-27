/**
 * A companion's Życie: the bar is dragged or stepped, and a click on it opens both numbers, the current one and the
 * maximum. "-7" typed as the current one takes 7 from what it was; everything is saved while typed.
 * At 0 a "Usuń" button lies on the bar and removes the companion at once.
 * Used by CompanionCard. The maximum is a stat like any other (StatField).
 */
import {
  type CompanionView,
  savedHealth,
} from "@/domain/companions/companionStats";
import { useCharacterStore } from "@/store/characterStore";
import type { Companion } from "@/types/companions";
import { Button, NudgeSlider, Popover, Stack, TextInput } from "@/ui";
import { Heart, Trash2 } from "lucide-react";
import { useState } from "react";
import s from "./HealthBar.module.css";
import { StatField } from "./StatEditor";

interface Health {
  current: number;
  max: number;
}

/** "12", or "-7" and "+5" counted from `before`; null when it is not a number. */
const typedHealth = (text: string, before: number): number | null => {
  const [, sign, digits] = /^([+\-−–]?)\s*(\d+)$/.exec(text.trim()) ?? [];
  if (!digits) return null;
  if (!sign) return Number(digits);
  return before + (sign === "+" ? 1 : -1) * Number(digits);
};

function CurrentHealth({
  health: { current, max },
  onChange,
  close,
}: { health: Health; onChange: (current: number) => void; close: () => void }) {
  const [before] = useState(current);
  /** Null until something is typed: a full creature follows its maximum. */
  const [typed, setTyped] = useState<string | null>(null);
  const isWrong =
    Boolean(typed?.trim()) && typedHealth(typed!, before) === null;
  return (
    <TextInput
      label="Teraz"
      autoComplete="off"
      placeholder="12, -7 albo +5"
      onFocus={(event) => event.currentTarget.select()}
      aria-invalid={isWrong || undefined}
      description={isWrong ? "Wpisz np. 12, -7 albo +5" : undefined}
      value={typed ?? String(current)}
      onChange={({ currentTarget: { value } }) => {
        setTyped(value);
        const next = typedHealth(value, before);
        if (next !== null) onChange(Math.min(max, Math.max(0, next)));
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter") close();
      }}
    />
  );
}

export function HealthBar({
  companion,
  view,
  health,
}: { companion: Companion; view: CompanionView; health: Health }) {
  const updateCompanion = useCharacterStore((state) => state.updateCompanion);
  const removeCompanion = useCharacterStore((state) => state.removeCompanion);
  const [open, setOpen] = useState(false);
  const save = (current: number) =>
    updateCompanion(companion.id, { health: savedHealth(current, health.max) });
  return (
    <div className={s.root}>
      <Popover
        title="Życie"
        width={280}
        open={open}
        onOpenChange={setOpen}
        focusField
        trigger={
          <div>
            <NudgeSlider
              name={`Życie: ${view.name}`}
              value={health.current}
              max={health.max}
              tone="danger"
              icon={<Heart size={16} strokeWidth={2.25} />}
              onChange={save}
              onTap={() => setOpen(!open)}
            />
          </div>
        }
      >
        {(close) => (
          <Stack gap="sm">
            <CurrentHealth health={health} onChange={save} close={close} />
            <StatField
              companion={companion}
              boosts={view.boosts}
              stat="health"
              label="Maks. Życie"
              labelled
              close={close}
            />
          </Stack>
        )}
      </Popover>
      {health.current <= 0 && health.max > 0 ? (
        <Button
          size="compact-xs"
          variant="filled"
          tone="danger"
          className={s.remove}
          leftSection={<Trash2 size={13} />}
          aria-label={`Usuń: ${view.name}`}
          onClick={() => removeCompanion(companion.id)}
        >
          Usuń
        </Button>
      ) : null}
    </div>
  );
}
