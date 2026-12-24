/**
 * Why: the GM's own free note on a participant, written straight on its row while playing. It looks like text until
 * it is touched, grows with what is typed and saves itself a moment after typing stops (and on leaving the field).
 * The note is GM only: `stateForPlayers` drops it before anything reaches a player.
 * Use in: ParticipantRow (GM rows). Keep out: sending (callers pass `onSave`).
 */
import { Textarea, cx } from "@/ui";
import { MAX_GM_NOTE } from "@wrpg/campaign";
import { type Ref, useEffect, useRef, useState } from "react";
import s from "./GmNote.module.css";

const SAVE_AFTER_MS = 700;

export function GmNote({
  note,
  owner,
  onSave,
  ref,
  className,
}: {
  note: string;
  owner: string;
  onSave: (note: string) => void;
  ref?: Ref<HTMLTextAreaElement>;
  className?: string;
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
    <Textarea
      ref={ref}
      placeholder="Notatka"
      aria-label={`Notatka: ${owner}`}
      className={cx(s.note, className)}
      minRows={1}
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
  );
}
