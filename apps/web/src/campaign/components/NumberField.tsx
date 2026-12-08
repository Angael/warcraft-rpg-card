/**
 * Why: a whole number edited where it is read, that saves when the user is done (Enter or leaving it) and
 * can be empty. Every save here goes to the server and to everybody's screen, so the `@/ui` NumberInput,
 * which reports each keystroke, does not fit. Looks like its `inline` variant, underlined at rest too:
 * in a list of read-only numbers these are the ones you can change.
 * Escape drops the typed number. A popover closed by a press outside removes the field without a blur, so
 * it also saves when it disappears.
 * Use in: campaign screens (initiative, the numbers of a resource in ResourceValue).
 */
import { useEffect, useRef, useState } from "react";
import s from "./NumberField.module.css";

export function NumberField({
  value,
  onCommit,
  onEnter,
  "aria-label": label,
}: {
  value: number | null;
  /** Null when the field was cleared. Not called when nothing changed. */
  onCommit: (value: number | null) => void;
  /** After Enter saved the number (close the popover). */
  onEnter?: () => void;
  "aria-label": string;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  // Also outside React state: the field may disappear before the state is updated.
  const typed = useRef<string | null>(null);
  const type = (text: string | null) => {
    typed.current = text;
    setDraft(text);
  };
  const commit = () => {
    const draft = typed.current;
    if (draft === null) return;
    type(null);
    const number = draft.trim() === "" ? null : Number(draft);
    if (number !== value && !Number.isNaN(number)) onCommit(number);
  };
  const latestCommit = useRef(commit);
  useEffect(() => {
    latestCommit.current = commit;
  });
  useEffect(() => () => latestCommit.current(), []);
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
        if (/^-?\d*$/.test(text)) type(text);
      }}
      onBlur={commit}
      onKeyDown={(event) => {
        if (event.key === "Escape") type(null);
        if (event.key !== "Enter") return;
        // `onEnter` may move the focus to a button, which the same key press would click.
        event.preventDefault();
        event.currentTarget.blur();
        onEnter?.();
      }}
    />
  );
}
