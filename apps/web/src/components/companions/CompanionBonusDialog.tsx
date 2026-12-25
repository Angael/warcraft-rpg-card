/**
 * Writes down one bonus to companions: its name, whom it concerns and what it adds to each number.
 * Used by CompanionBonuses; nothing is saved before „Zapisz”. What can be added is decided by
 * domain/companions/companionBonuses.ts.
 */
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import {
  COMPANION_BONUS_GROUPS,
  readBonusAmount,
} from "@/domain/companions/companionBonuses";
import type {
  Companion,
  CompanionBonus,
  CompanionBonusTarget,
  CompanionKind,
} from "@/types/companions";
import { CHARACTERISTICS } from "@/types/enums";
import { Button, Group, Select, Stack, Text, TextInput } from "@/ui";
import { Trash2 } from "lucide-react";
import { useState } from "react";
import s from "./CompanionBonusDialog.module.css";

export const KIND_SCOPES: Record<CompanionKind, string> = {
  mount: "Wszystkie wierzchowce",
  summon: "Wszystkie przyzwańce i towarzysze",
};

export function CompanionBonusDialog({
  bonus,
  companion,
  companionName,
  onClose,
  onSave,
  onRemove,
}: {
  bonus: CompanionBonus;
  companion: Pick<Companion, "id" | "kind">;
  companionName: string;
  onClose: () => void;
  onSave: (bonus: CompanionBonus) => void;
  /** Absent for a bonus that is not saved yet. */
  onRemove?: () => void;
}) {
  const [draft, setDraft] = useState(bonus);
  const change = (next: Partial<CompanionBonus>) =>
    setDraft({ ...draft, ...next });

  const typed = (
    Object.entries(draft.changes) as [CompanionBonusTarget, string][]
  ).filter(([, amount]) => amount.trim());
  const wrong = typed.filter(
    ([target, amount]) => !readBonusAmount(target, amount),
  );
  const isWrong = (target: CompanionBonusTarget) =>
    wrong.some(([key]) => key === target);
  const text = draft.text.trim();

  const save = () =>
    onSave({
      ...draft,
      name: draft.name.trim() || "Premia",
      text,
      changes: Object.fromEntries(
        typed.flatMap(([target, value]) => {
          const amount = readBonusAmount(target, value);
          return amount && !/^[+-]0+$/.test(amount) ? [[target, amount]] : [];
        }),
      ),
    });

  return (
    <ResponsiveDialog
      opened
      onClose={onClose}
      size="md"
      title={onRemove ? "Edytuj premię" : "Nowa premia"}
    >
      <Stack gap="md">
        <div className={s.head}>
          <TextInput
            label="Skąd premia"
            placeholder="Np. Wiedźma, Szef Impów, dar MG"
            autoFocus
            value={draft.name}
            onChange={(event) => change({ name: event.currentTarget.value })}
          />
          <Select
            label="Dla kogo"
            value={"kind" in draft.scope ? "kind" : "one"}
            onChange={(value) =>
              change({
                scope:
                  value === "kind"
                    ? { kind: companion.kind }
                    : { companionId: companion.id },
              })
            }
            options={[
              { value: "one", label: `Tylko ${companionName}` },
              { value: "kind", label: KIND_SCOPES[companion.kind] },
            ]}
          />
        </div>
        <Text size="sm" color="muted">
          Wypełnij tylko to, co się zmienia: 5 dodaje, −5 odejmuje. W
          obrażeniach możesz wpisać też kość, np. +1d4.
        </Text>
        {COMPANION_BONUS_GROUPS.map(({ title, targets }) => (
          <fieldset
            key={title}
            className={s.group}
            data-short={targets[0]?.[0] === CHARACTERISTICS[0] || undefined}
          >
            <legend>{title}</legend>
            <div>
              {targets
                .filter(
                  ([target]) =>
                    target !== "capacity" || companion.kind === "mount",
                )
                .map(([target, label]) => (
                  <TextInput
                    key={target}
                    label={label}
                    size="sm"
                    autoComplete="off"
                    aria-invalid={isWrong(target) || undefined}
                    value={draft.changes[target] ?? ""}
                    onChange={(event) =>
                      change({
                        changes: {
                          ...draft.changes,
                          [target]: event.currentTarget.value,
                        },
                      })
                    }
                  />
                ))}
            </div>
          </fieldset>
        ))}
        <TextInput
          label="Co jeszcze daje"
          placeholder="Np. +1 Odporności na Magię"
          value={draft.text}
          onChange={(event) => change({ text: event.currentTarget.value })}
        />
        {wrong.length ? (
          <Text size="sm" color="danger" role="alert">
            Zaznaczone pola przyjmują tylko liczby całkowite, a obrażenia także
            kości.
          </Text>
        ) : null}
        <Group justify="space-between" gap="xs">
          {onRemove ? (
            <Button
              variant="subtle"
              tone="danger"
              leftSection={<Trash2 size={15} />}
              onClick={onRemove}
            >
              Usuń
            </Button>
          ) : (
            <span />
          )}
          <Group gap="xs">
            <Button variant="default" onClick={onClose}>
              Anuluj
            </Button>
            <Button
              disabled={wrong.length > 0 || (!typed.length && !text)}
              onClick={save}
            >
              Zapisz
            </Button>
          </Group>
        </Group>
      </Stack>
    </ResponsiveDialog>
  );
}
