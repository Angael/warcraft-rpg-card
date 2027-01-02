/**
 * Why: finds a note the GM already has and adds it to the day picked in the calendar: a short list, narrowed by typing a part of
 * the title or of the text.
 * Use in: CampaignCalendarPage. The other way round, from the note itself: PinDay. Keep out: sending (callers pass `onPin`).
 */
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import { PlainButton, Stack, Text, TextInput } from "@/ui";
import type { CampaignNote } from "@wrpg/campaign";
import { Search } from "lucide-react";
import { useState } from "react";
import { NoteKindIcon } from "../../notes/components/NoteKindIcon";
import { dayAndMonth, fullDate } from "../worldText";
import s from "./FindNoteDialog.module.css";

const SHOWN = 30;

export function FindNoteDialog({
  day,
  notes,
  onPin,
  onClose,
}: {
  day: number;
  notes: readonly CampaignNote[];
  onPin: (note: CampaignNote) => void;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const wanted = query.trim().toLocaleLowerCase("pl");
  const found = notes.filter(
    (note) =>
      note.kind !== "folder" &&
      note.day !== day &&
      `${note.title}\n${note.text}`.toLocaleLowerCase("pl").includes(wanted),
  );
  return (
    <ResponsiveDialog
      opened
      onClose={onClose}
      size="sm"
      title={`Dodaj notatkę do: ${dayAndMonth(day)}`}
    >
      <Stack gap="sm">
        <TextInput
          aria-label="Szukaj notatki"
          placeholder="Szukaj w tytułach i treści…"
          leftSection={<Search size={16} />}
          value={query}
          onChange={({ currentTarget }) => setQuery(currentTarget.value)}
        />
        {found.length ? (
          <ul className={s.list} aria-label="Materiały">
            {found.slice(0, SHOWN).map((note) => (
              <li key={note.id}>
                <PlainButton
                  className={s.note}
                  onClick={() => {
                    onPin(note);
                    onClose();
                  }}
                >
                  <NoteKindIcon note={note} size={17} />
                  <span className={s.title}>{note.title || "Bez tytułu"}</span>
                  {note.day === undefined ? null : (
                    <span className={s.day}>teraz {fullDate(note.day)}</span>
                  )}
                </PlainButton>
              </li>
            ))}
          </ul>
        ) : (
          <Text size="sm" color="muted">
            {wanted ? "Nic takiego nie ma." : "Nie masz jeszcze materiałów."}
          </Text>
        )}
        {found.length > SHOWN ? (
          <Text size="xs" color="muted">
            Widać pierwsze {SHOWN} z {found.length}. Wpisz coś, żeby zawęzić.
          </Text>
        ) : null}
      </Stack>
    </ResponsiveDialog>
  );
}
