/**
 * Why: the GM's own note on a participant, written under its row while playing. It grows with the text,
 * opens and closes smoothly and saves itself a moment after typing stops (and on leaving the field).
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
  open,
  owner,
  onSave,
}: {
  note: string;
  open: boolean;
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

  return (
    <div className={s.note} data-open={open || undefined} inert={!open}>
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
