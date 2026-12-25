/**
 * The player's modifications of one companion, all in one form: "+5" changes a number, "35" sets it.
 * Used by CompanionCard; nothing is saved before „Zapisz”. What can be modified and how it is read is decided by
 * domain/companions/companionModifications.ts.
 */
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import {
  MODIFIED_STAT_GROUPS,
  readChange,
} from "@/domain/companions/companionModifications";
import type {
  CompanionKind,
  CompanionModifications,
  ModifiedStat,
} from "@/types/companions";
import { Button, Stack, Text, TextInput } from "@/ui";
import { useState } from "react";
import s from "./CompanionModificationsDialog.module.css";

const EXAMPLES: Partial<Record<ModifiedStat, string>> = {
  attackChance: "60 albo +5",
  attackDamage: "1d6+2 albo +1",
  health: "35 albo +5",
  armor: "3 albo +1",
  reactions: "2 albo +1",
  move: "6 albo +1",
  charge: "8 albo +2",
  run: "12 albo +2",
  capacity: "8 albo +2",
};

export function CompanionModificationsDialog({
  modifications,
  kind,
  name,
  onClose,
  onSave,
}: {
  modifications?: CompanionModifications;
  kind: CompanionKind;
  /** The companion's. */
  name: string;
  onClose: () => void;
  /** Undefined when nothing is modified any more. */
  onSave: (modifications: CompanionModifications | undefined) => void;
}) {
  const [changes, setChanges] = useState(modifications?.changes ?? {});
  const [text, setText] = useState(modifications?.text ?? "");

  const typed = (Object.entries(changes) as [ModifiedStat, string][])
    .filter(([, change]) => change.trim())
    .map(([stat, change]) => ({ stat, change: readChange(stat, change) }));
  const wrong = new Set(
    typed.flatMap(({ stat, change }) => (change === undefined ? [stat] : [])),
  );

  const save = () => {
    const kept = typed.filter(
      ({ change }) => change && !/^[+-]0+$/.test(change),
    );
    onSave(
      kept.length || text.trim()
        ? {
            changes: Object.fromEntries(
              kept.map(({ stat, change }) => [stat, change]),
            ),
            text: text.trim(),
          }
        : undefined,
    );
  };

  return (
    <ResponsiveDialog
      opened
      onClose={onClose}
      size="md"
      title={`Modyfikacje: ${name}`}
      footer={
        <>
          {modifications ? (
            <Button
              variant="subtle"
              tone="danger"
              style={{ marginRight: "auto" }}
              onClick={() => onSave(undefined)}
            >
              Usuń wszystkie
            </Button>
          ) : null}
          <Button variant="default" onClick={onClose}>
            Anuluj
          </Button>
          <Button disabled={wrong.size > 0} onClick={save}>
            Zapisz
          </Button>
        </>
      }
    >
      <Stack gap="md">
        <Text size="sm" color="muted">
          Sama liczba ustawia wartość, a liczba ze znakiem zmienia obecną: 35
          albo +5, −5. Puste pola zostają bez zmian.
        </Text>
        {MODIFIED_STAT_GROUPS.map(({ title, stats }) => (
          <fieldset key={title} className={s.group}>
            <legend>{title}</legend>
            <div>
              {stats
                .filter(([stat]) => stat !== "capacity" || kind === "mount")
                .map(([stat, label]) => (
                  <TextInput
                    key={stat}
                    label={label}
                    size="sm"
                    autoComplete="off"
                    placeholder={EXAMPLES[stat] ?? "45 albo +5"}
                    aria-invalid={wrong.has(stat) || undefined}
                    description={
                      wrong.has(stat) ? (
                        <span role="alert" className={s.wrong}>
                          Wpisz np. {EXAMPLES[stat] ?? "45 albo +5"}
                        </span>
                      ) : undefined
                    }
                    value={changes[stat] ?? ""}
                    onChange={(event) =>
                      setChanges({
                        ...changes,
                        [stat]: event.currentTarget.value,
                      })
                    }
                  />
                ))}
            </div>
          </fieldset>
        ))}
        <TextInput
          label="Inne efekty"
          placeholder="Np. +1 Odporności na Magię od Wiedźmy"
          value={text}
          onChange={(event) => setText(event.currentTarget.value)}
        />
      </Stack>
    </ResponsiveDialog>
  );
}
