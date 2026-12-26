/**
 * Changing one value of a companion where it stands: a click on its tile opens a single field. "35" sets it, "+5"
 * adds to it, for a handbook creature and the player's own alike; it is saved while typed.
 * Used by CompanionCard; HealthBar puts StatField beside the current Życie. Where the change is kept is decided by domain/companions/companionEdits.ts.
 */
import { FormulaText } from "@/components/shared/FormulaText";
import {
  type EditedStat,
  clearStat,
  editStat,
  statChange,
  typedStat,
  unmodifiedStat,
} from "@/domain/companions/companionEdits";
import type { CompanionView } from "@/domain/companions/companionStats";
import { useCharacterStore } from "@/store/characterStore";
import type { Companion } from "@/types/companions";
import { Button, PlainButton, Popover, Stack, Text, TextInput } from "@/ui";
import { type ReactNode, useState } from "react";
import type { EditedFigure } from "./CompanionDetails";
import s from "./StatEditor.module.css";

export const statExample = (companion: Companion, stat: EditedStat): string =>
  stat === "attack"
    ? "1d6+2, 45%"
    : stat === "attackDamage"
      ? "1d6+2 albo +1"
      : companion.block
        ? "35, +5 albo 20 + 1/2 SPT"
        : "35 albo +5";

export function StatField({
  companion,
  boosts,
  stat,
  label,
  labelled = false,
  close,
}: {
  companion: Companion;
  /** With what stands under each change, worn barding included. */
  boosts: CompanionView["boosts"];
  stat: EditedStat;
  label: string;
  /** Shows the label, when the popover has more than one field. */
  labelled?: boolean;
  close: () => void;
}) {
  const updateCompanion = useCharacterStore((state) => state.updateCompanion);
  const [typed, setTyped] = useState(() => typedStat(companion, stat));
  const change = editStat(companion, stat, typed);
  const changed = Boolean(statChange(companion, stat));
  const base =
    (stat === "attack" ? undefined : boosts[stat]?.base) ??
    unmodifiedStat(companion, stat) ??
    (stat === "armor" && !companion.block ? "0" : "");
  // Without a value underneath, clearing the field would take the number off the card in the middle of typing.
  const hasBase = Boolean(base) && (changed || !companion.block);
  const example = statExample(companion, stat);
  return (
    <Stack gap="xs">
      <TextInput
        {...(labelled ? { label } : { "aria-label": label })}
        autoComplete="off"
        onFocus={(event) => event.currentTarget.select()}
        // Several fields stand without "Bez zmiany", so an empty one says its number itself.
        placeholder={labelled && base ? `${base} albo +5` : example}
        aria-invalid={!change || undefined}
        description={change ? undefined : `Wpisz np. ${example}`}
        value={typed}
        onChange={({ currentTarget: { value } }) => {
          setTyped(value);
          const next = editStat(companion, stat, value);
          if (next && (value.trim() || hasBase))
            updateCompanion(companion.id, next);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter") close();
        }}
      />
      {changed || companion.block ? (
        <div className={s.base}>
          <Text size="sm" color="muted">
            {hasBase && !labelled ? (
              <>
                Bez zmiany: <FormulaText text={base} standalone />
              </>
            ) : null}
          </Text>
          <Button
            size="compact-sm"
            variant="subtle"
            onClick={() => {
              close();
              updateCompanion(companion.id, clearStat(companion, stat));
            }}
          >
            {hasBase ? "Przywróć" : "Usuń wartość"}
          </Button>
        </div>
      ) : null}
    </Stack>
  );
}

export function StatEditor({
  companion,
  boosts,
  figure: { title, stats, className, children: face },
  placement,
  children,
}: {
  companion: Companion;
  boosts: CompanionView["boosts"];
  /** What is clicked and which values it shows. */
  figure: EditedFigure;
  /** The edge the value is aligned to, so the popover stays while the value grows. */
  placement: "bottom" | "bottom-start" | "bottom-end";
  /** Another way to change it (the barding a mount wears). */
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const fields: EditedFigure["stats"] =
    stats[0]?.[0] === "attack" && !companion.block
      ? [
          ["attackDamage", "Obrażenia"],
          ["attackChance", "Szansa"],
        ]
      : stats;
  return (
    <Popover
      title={title}
      width={280}
      placement={placement}
      focusField
      onOpenChange={setOpen}
      trigger={
        <PlainButton className={className} aria-label={`Zmień: ${title}`}>
          {face(open)}
        </PlainButton>
      }
    >
      {(close) => (
        <Stack gap="sm">
          {fields.map(([field, name]) => (
            <StatField
              key={field}
              companion={companion}
              boosts={boosts}
              stat={field}
              label={name}
              labelled={fields.length > 1}
              close={close}
            />
          ))}
          {children}
        </Stack>
      )}
    </Popover>
  );
}
