/**
 * Gives a companion a value its card does not show yet (Parada from a spell, a second reaction): which one, and how
 * much. Used by CompanionCard; values already on the card are changed by a click on them (StatEditor).
 */
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import {
  type EditedStat,
  editStat,
  unmodifiedStat,
} from "@/domain/companions/companionEdits";
import type { Companion } from "@/types/companions";
import { Button, Select, Stack, TextInput } from "@/ui";
import { useState } from "react";
import { statExample } from "./StatEditor";

export function AddStatDialog({
  companion,
  stats,
  name,
  onClose,
  onSave,
}: {
  companion: Companion;
  /** Those that can be added; at least one. */
  stats: readonly (readonly [EditedStat, string])[];
  /** The companion's. */
  name: string;
  onClose: () => void;
  onSave: (change: Partial<Companion>) => void;
}) {
  const [stat, setStat] = useState<EditedStat>(stats[0]![0]);
  const [typed, setTyped] = useState("");
  // There must be a number to add to.
  const addsToNothing =
    /^\s*[+\-−–]/.test(typed) && !unmodifiedStat(companion, stat);
  const change =
    typed.trim() && !addsToNothing
      ? editStat(companion, stat, typed)
      : undefined;
  const example = statExample(companion, stat).replace(/ albo \+\d+|, \+5/, "");
  return (
    <ResponsiveDialog
      opened
      onClose={onClose}
      size="sm"
      title={`Nowa wartość: ${name}`}
      footer={
        <>
          <Button variant="default" onClick={onClose}>
            Anuluj
          </Button>
          <Button disabled={!change} onClick={() => change && onSave(change)}>
            Dodaj
          </Button>
        </>
      }
    >
      <Stack gap="md">
        <Select
          label="Co dodać"
          value={stat}
          onChange={(value) => setStat(value as EditedStat)}
          options={stats.map(([value, label]) => ({ value, label }))}
        />
        <TextInput
          label="Wartość"
          autoComplete="off"
          placeholder={`Np. ${example}`}
          aria-invalid={(typed.trim() && !change) || undefined}
          description={
            typed.trim() && !change ? `Wpisz np. ${example}` : undefined
          }
          value={typed}
          onChange={(event) => setTyped(event.currentTarget.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && change) onSave(change);
          }}
        />
      </Stack>
    </ResponsiveDialog>
  );
}
