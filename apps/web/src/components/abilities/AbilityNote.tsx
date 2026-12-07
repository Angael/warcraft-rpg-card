/**
 * Why: the player's note on an ability (#35). Catalog abilities are never
 * edited; a GM's bonus, penalty or house rule is written here and shown right
 * under the rule text, visibly the player's own. Formulas in it ("Szansa: UM
 * + 10") resolve like in the rule text.
 * Use in: AbilityCard, AbilityDetail. Editing happens in the same block, in the same type, and
 * every keystroke is saved; leaving the field (or Esc / Ctrl+Enter) goes back to the view.
 * The parent must keep this mounted while `note` changes (see the keys in abilityItems).
 */
import { FormulaText } from "@/components/shared/FormulaText";
import type { ChanceBonus } from "@/lib/formula";
import { Group, IconButton, Text, Textarea } from "@/ui";
import { Check, Pencil, StickyNote } from "lucide-react";
import { useRef, useState } from "react";
import s from "./AbilityNote.module.css";

interface AbilityNoteProps {
  note: string;
  editing: boolean;
  onEditingChange: (editing: boolean) => void;
  /** Called on every keystroke; without it the note is read-only. */
  onSave?: (note: string) => void;
  chanceBonuses?: readonly ChanceBonus[];
  /** Smaller text (battle view). */
  compact?: boolean;
  /** Formula values override (stories). */
  values?: Parameters<typeof FormulaText>[0]["values"];
}

export function AbilityNote({
  note,
  editing: editingRequested,
  onEditingChange,
  onSave,
  chanceBonuses,
  compact = false,
  values,
}: AbilityNoteProps) {
  // The raw text while typing: the saved note is trimmed, which would eat a space just typed.
  const [draft, setDraft] = useState<string | null>(null);
  const toggleRef = useRef<HTMLElement>(null);
  const editing = editingRequested && onSave !== undefined;

  if (!editing && !note.trim()) return null;

  const open = () => onEditingChange(true);
  const close = () => {
    setDraft(null);
    onEditingChange(false);
  };
  const text = draft ?? note;

  return (
    <div
      className={s.note}
      data-editable={onSave ? true : undefined}
      data-editing={editing || undefined}
    >
      <Group gap={6} justify="space-between" wrap="nowrap">
        <Group gap={6} wrap="nowrap" className={s.label}>
          <StickyNote size={13} aria-hidden />
          <Text as="span" size="xs" weight="semibold" uppercase>
            Notatka
          </Text>
        </Group>
        {onSave ? (
          <IconButton
            ref={toggleRef}
            variant="subtle"
            size="xs"
            tooltip={editing ? "Gotowe" : "Edytuj notatkę"}
            // Keeps the focus in the field: its blur would close it and this click reopen it.
            onMouseDown={(event) => {
              if (editing) event.preventDefault();
            }}
            onClick={editing ? close : open}
          >
            {editing ? <Check size={13} /> : <Pencil size={13} />}
          </IconButton>
        ) : null}
      </Group>
      {editing ? (
        <Text as="div" size={compact ? "xs" : "sm"}>
          <Textarea
            variant="plain"
            aria-label="Notatka"
            placeholder="Zmiany od MG, własne zasady, przypomnienia…"
            minRows={text.split("\n").length}
            autoFocus
            value={text}
            onFocus={(event) => {
              const end = event.currentTarget.value.length;
              event.currentTarget.setSelectionRange(end, end);
            }}
            onChange={(event) => {
              setDraft(event.currentTarget.value);
              onSave(event.currentTarget.value);
            }}
            onBlur={(event) => {
              // Switching to another window also blurs, but the field stays the active element.
              if (document.activeElement !== event.currentTarget) close();
            }}
            onKeyDown={(event) => {
              if (
                event.key === "Escape" ||
                (event.key === "Enter" && (event.ctrlKey || event.metaKey))
              ) {
                event.preventDefault();
                // Closes through the blur and keeps keyboard users in place.
                toggleRef.current?.focus();
              }
            }}
          />
        </Text>
      ) : (
        <Text
          size={compact ? "xs" : "sm"}
          className={s.text}
          // A pointer shortcut for the pencil button. Not on a formula (it has its own tooltip),
          // nor when the click ends a text selection.
          onClick={(event) => {
            if (!onSave || event.target !== event.currentTarget) return;
            if (window.getSelection()?.isCollapsed !== false) open();
          }}
        >
          <FormulaText
            text={note}
            chanceBonuses={chanceBonuses}
            values={values}
          />
        </Text>
      )}
    </div>
  );
}
