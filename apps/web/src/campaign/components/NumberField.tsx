/**
 * Why: a whole number edited where it is read, that saves when the user is done (Enter or leaving it) and
 * can be empty. Every save here goes to the server and to everybody's screen, so the `@/ui` NumberInput,
 * which reports each keystroke, does not fit. Looks like its `inline` variant, underlined at rest too:
 * in a list of read-only numbers these are the ones you can change.
 * Use in: campaign screens (initiative, NPC health).
 */
import { useState } from "react";
import s from "./NumberField.module.css";

export function NumberField({
  value,
  onCommit,
  "aria-label": label,
}: {
  value: number | null;
  /** Null when the field was cleared. Not called when nothing changed. */
  onCommit: (value: number | null) => void;
  "aria-label": string;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const commit = () => {
    if (draft === null) return;
    setDraft(null);
    const number = draft.trim() === "" ? null : Number(draft);
    if (number !== value && !Number.isNaN(number)) onCommit(number);
  };
  return (
    <input
      className={s.field}
      aria-label={label}
      type="text"
      inputMode="numeric"
      autoComplete="off"
      placeholder="–"
      value={draft ?? value ?? ""}
      onFocus={(event) => event.currentTarget.select()}
      onChange={(event) => {
        const text = event.currentTarget.value;
        if (/^-?\d*$/.test(text)) setDraft(text);
      }}
      onBlur={commit}
      onKeyDown={(event) => {
        if (event.key === "Enter") event.currentTarget.blur();
      }}
    />
  );
}
