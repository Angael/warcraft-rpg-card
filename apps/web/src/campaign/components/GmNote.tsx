/**
 * Why: the GM's own note on a participant, written under its row while playing. It grows with the text, opens
 * smoothly and saves itself a moment after typing stops (and on leaving the field or closing it). A closed note
 * is not rendered at all, so the row's grid has no line (and no gap) for it.
 * The note is GM only: `stateForPlayers` drops it before anything reaches a player.
 * Use in: ParticipantRow (GM rows). Keep out: sending (callers pass `onSave`).
 */
import { Textarea } from "@/ui";
import { MAX_GM_NOTE } from "@wrpg/campaign";
import { useEffect, useRef, useState } from "react";
import s from "./GmNote.module.css";

const SAVE_AFTER_MS = 700;

export function GmNote({
  note,
  owner,
  onSave,
}: {
  note: string;
  owner: string;
  onSave: (note: string) => void;
}) {
  const [draft, setDraft] = useState(note);
  const focused = useRef(false);
  const saved = useRef(note);

  // Someone else's change (another tab) shows up unless the GM is typing here.
  useEffect(() => {
    saved.current = note;
    if (!focused.current) setDraft(note);
  }, [note]);

  const save = (text: string) => {
    if (text.trim() === saved.current) return;
    saved.current = text.trim();
    onSave(text.trim());
  };
  useEffect(() => {
    const timer = setTimeout(() => save(draft), SAVE_AFTER_MS);
    return () => clearTimeout(timer);
  });
  // Closed before the timer ran: what was typed is still saved.
  const latest = useRef(() => {});
  latest.current = () => save(draft);
  useEffect(() => () => latest.current(), []);

  return (
    <div className={s.note}>
      <div className={s.inner}>
        <Textarea
          aria-label={`Notatka: ${owner}`}
          className={s.field}
          minRows={2}
          maxRows={10}
          maxLength={MAX_GM_NOTE}
          value={draft}
          onFocus={() => {
            focused.current = true;
          }}
          onBlur={() => {
            focused.current = false;
            save(draft);
          }}
          onChange={(event) => setDraft(event.currentTarget.value)}
        />
      </div>
    </div>
  );
}
