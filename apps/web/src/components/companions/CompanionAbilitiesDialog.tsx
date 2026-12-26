/**
 * The „Cechy i zdolności” of one companion as a list to rewrite: also what a spell or the GM gave it beyond numbers.
 * Used by CompanionCard; nothing is saved before „Zapisz”.
 */
import type { CompanionAbility } from "@/types/companions";
import { Button, Dialog, IconButton, Stack, TextInput, Textarea } from "@/ui";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import s from "./CompanionAbilitiesDialog.module.css";

export function CompanionAbilitiesDialog({
  abilities,
  name,
  onClose,
  onSave,
}: {
  abilities: readonly CompanionAbility[];
  /** The companion's. */
  name: string;
  onClose: () => void;
  onSave: (abilities: CompanionAbility[]) => void;
}) {
  const [draft, setDraft] = useState<CompanionAbility[]>(() =>
    abilities.length ? [...abilities] : [{ name: "", text: "" }],
  );
  const change = (index: number, next: Partial<CompanionAbility>) =>
    setDraft(
      draft.map((ability, at) =>
        at === index ? { ...ability, ...next } : ability,
      ),
    );
  return (
    <Dialog
      opened
      onClose={onClose}
      size="lg"
      title={`Cechy i zdolności: ${name}`}
      footer={
        <>
          <Button variant="default" onClick={onClose}>
            Anuluj
          </Button>
          <Button onClick={() => onSave(draft)}>Zapisz</Button>
        </>
      }
    >
      <Stack gap="sm">
        {draft.map((ability, index) => (
          <div key={index} className={s.ability}>
            <TextInput
              aria-label={`Nazwa cechy ${index + 1}`}
              placeholder="Nazwa"
              value={ability.name}
              onChange={(event) =>
                change(index, { name: event.currentTarget.value })
              }
            />
            <Textarea
              aria-label={`Opis cechy ${index + 1}`}
              placeholder="Co robi"
              minRows={1}
              value={ability.text}
              onChange={(event) =>
                change(index, { text: event.currentTarget.value })
              }
            />
            <IconButton
              tooltip="Usuń cechę"
              tone="danger"
              onClick={() => setDraft(draft.filter((_, at) => at !== index))}
            >
              <Trash2 size={15} />
            </IconButton>
          </div>
        ))}
        <Button
          size="compact-md"
          variant="light"
          style={{ alignSelf: "flex-start" }}
          leftSection={<Plus size={14} />}
          onClick={() => setDraft([...draft, { name: "", text: "" }])}
        >
          Dodaj cechę
        </Button>
      </Stack>
    </Dialog>
  );
}
