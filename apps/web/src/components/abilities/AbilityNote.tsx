/**
 * Why: the player's note on an ability (#35). Catalog abilities are never
 * edited; a GM's bonus, penalty or house rule is written here and shown right
 * under the rule text, visibly the player's own. Formulas in it ("Szansa: UM
 * + 10") resolve like in the rule text.
 * Use in: AbilityCard, AbilityDetail. View mode by default; edit mode on demand, saved
 * explicitly (Zapisz / Ctrl+Enter), so the card never re-keys while typing.
 */
import { FormulaText } from "@/components/shared/FormulaText";
import type { ChanceBonus } from "@/lib/formula";
import { Button, Group, IconButton, Text, Textarea } from "@/ui";
import { Pencil, StickyNote } from "lucide-react";
import { useState } from "react";
import s from "./AbilityNote.module.css";

interface AbilityNoteProps {
  note: string;
  editing: boolean;
  onEditingChange: (editing: boolean) => void;
  onSave?: (note: string) => void;
  chanceBonuses?: readonly ChanceBonus[];
  /** Smaller text (battle view). */
  compact?: boolean;
  /** Formula values override (stories). */
  values?: Parameters<typeof FormulaText>[0]["values"];
}

export function AbilityNote({
  note,
  editing,
  onEditingChange,
  onSave,
  chanceBonuses,
  compact = false,
  values,
}: AbilityNoteProps) {
  const [draft, setDraft] = useState(note);

  if (editing && onSave) {
    const save = () => {
      onSave(draft);
      onEditingChange(false);
    };
    const cancel = () => {
      setDraft(note);
      onEditingChange(false);
    };
    return (
      <div className={s.root}>
        <Textarea
          label="Notatka"
          description="Zmiany od MG, własne zasady, przypomnienia. Tekst z zasad zostaje bez zmian."
          minRows={2}
          maxRows={12}
          autoFocus
          value={draft}
          onChange={(event) => setDraft(event.currentTarget.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
              event.preventDefault();
              save();
            } else if (event.key === "Escape") {
              event.preventDefault();
              cancel();
            }
          }}
        />
        <Group gap="xs" justify="flex-end">
          <Button variant="subtle" tone="neutral" size="xs" onClick={cancel}>
            Anuluj
          </Button>
          <Button size="xs" onClick={save}>
            Zapisz
          </Button>
        </Group>
      </div>
    );
  }

  if (!note.trim()) return null;
  return (
    <div className={s.root}>
      <div className={s.note}>
        <Group gap={6} justify="space-between" wrap="nowrap">
          <Group gap={6} wrap="nowrap" className={s.label}>
            <StickyNote size={13} aria-hidden />
            <Text as="span" size="xs" weight="semibold" uppercase>
              Notatka
            </Text>
          </Group>
          {onSave ? (
            <IconButton
              variant="subtle"
              size="xs"
              tooltip="Edytuj notatkę"
              onClick={() => {
                setDraft(note);
                onEditingChange(true);
              }}
            >
              <Pencil size={13} />
            </IconButton>
          ) : null}
        </Group>
        <Text size={compact ? "xs" : "sm"} style={{ whiteSpace: "pre-wrap" }}>
          <FormulaText
            text={note}
            chanceBonuses={chanceBonuses}
            values={values}
          />
        </Text>
      </div>
    </div>
  );
}
