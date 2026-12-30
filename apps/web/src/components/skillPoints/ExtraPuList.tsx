/**
 * Why: the PU a character got in play ("Dodatkowe PU"): a short list edited in place, with a button that adds the
 * player's own entry and one for the potion that gives PU once in a life (gone while its entry is there).
 * Use in: SkillPointsPanel, inside PuBreakdownView. Keep out: the store and what the entries add up to.
 */
import { PU_POTION, extraPuName } from "@/domain/character/extraPu";
import { createId } from "@/lib/createId";
import { Button, IconButton, NumberInput, Stack, Text, TextInput } from "@/ui";
import { type ExtraPu, MAX_EXTRA_PU } from "@wrpg/campaign";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import s from "./ExtraPuList.module.css";

export type ExtraPuListProps = {
  entries: readonly ExtraPu[];
  onAdd: (entry: ExtraPu) => void;
  onUpdate: (id: string, change: Partial<Omit<ExtraPu, "id">>) => void;
  onRemove: (id: string) => void;
};

export function ExtraPuList({
  entries,
  onAdd,
  onUpdate,
  onRemove,
}: ExtraPuListProps) {
  const [addedId, setAddedId] = useState<string | null>(null);
  const hasPotion = entries.some(({ id }) => id === PU_POTION.id);
  const addOwn = () => {
    const id = createId();
    setAddedId(id);
    onAdd({ id, pu: 1, reason: "" });
  };
  return (
    <Stack gap={6}>
      <Text size="sm" weight="bold">
        Dodatkowe PU
      </Text>
      {entries.length ? (
        <ul className={s.list} aria-label="Dodatkowe PU">
          {entries.map(({ id, pu, reason }) => {
            const name = extraPuName(id);
            const label = name ?? (reason || "bez opisu");
            return (
              <li key={id} className={s.row}>
                {id === PU_POTION.id ? (
                  <span className={s.fixed}>{pu}</span>
                ) : (
                  <NumberInput
                    className={s.number}
                    size="sm"
                    aria-label={`PU: ${label}`}
                    value={pu}
                    min={1}
                    max={MAX_EXTRA_PU}
                    onChange={(value) => onUpdate(id, { pu: value })}
                  />
                )}
                {name ? (
                  <span className={s.name}>{name}</span>
                ) : (
                  <TextInput
                    className={s.name}
                    size="sm"
                    aria-label="Za co"
                    placeholder="Za co, np. nagroda za zadanie"
                    value={reason}
                    autoFocus={id === addedId}
                    onChange={(event) =>
                      onUpdate(id, { reason: event.currentTarget.value })
                    }
                  />
                )}
                <IconButton
                  size="sm"
                  tooltip={`Usuń: ${label}`}
                  onClick={() => onRemove(id)}
                >
                  <Trash2 size={15} />
                </IconButton>
              </li>
            );
          })}
        </ul>
      ) : null}
      <div className={s.actions}>
        <Button
          size="compact-sm"
          variant="default"
          leftSection={<Plus size={14} />}
          onClick={addOwn}
        >
          Dodaj PU
        </Button>
        {hasPotion ? null : (
          <Button
            size="compact-sm"
            variant="subtle"
            onClick={() => onAdd(PU_POTION)}
          >
            Mikstura Prawdziwego Spokoju (+1)
          </Button>
        )}
      </div>
    </Stack>
  );
}
