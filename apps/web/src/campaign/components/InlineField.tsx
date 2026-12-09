/**
 * Why: a number or a name edited where it is read, that saves when the user is done (Enter or leaving it).
 * Every save here goes to the server and to everybody's screen, so the `@/ui` inputs, which report each
 * keystroke, do not fit. A click selects the whole value, so typing replaces it. Escape drops what was typed.
 * Numbers are underlined at rest: in a list of read-only numbers these are the ones you can change.
 * With `commitAfter` it also saves a moment after typing stops, with the cursor still in it (the GM's empty
 * creature: typing its name makes it real, so it can be dragged up before leaving the field).
 * Use in: campaign screens (initiative, round, names of creatures).
 */
import { cx } from "@/ui";
import { useEffect, useRef, useState } from "react";
import s from "./InlineField.module.css";

function InlineField({
  value,
  accepts,
  commitAfter,
  onCommit,
  ...input
}: {
  value: string;
  accepts?: RegExp;
  /** Ms after the last key; absent = only on Enter or leaving. */
  commitAfter?: number;
  /** Only when the text changed. */
  onCommit: (text: string) => void;
  className?: string;
  placeholder?: string;
  inputMode?: "numeric";
  maxLength?: number;
  "aria-label": string;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const cancelled = useRef(false);
  useEffect(() => {
    if (commitAfter === undefined || draft === null || draft === value) return;
    const timer = setTimeout(() => onCommit(draft), commitAfter);
    return () => clearTimeout(timer);
  });
  return (
    <input
      {...input}
      type="text"
      autoComplete="off"
      enterKeyHint="done"
      value={draft ?? value}
      onFocus={(event) => event.currentTarget.select()}
      onChange={(event) => {
        const text = event.currentTarget.value;
        if (!accepts || accepts.test(text)) setDraft(text);
      }}
      onBlur={() => {
        setDraft(null);
        if (draft !== null && draft !== value && !cancelled.current)
          onCommit(draft);
        cancelled.current = false;
      }}
      onKeyDown={(event) => {
        if (event.key !== "Enter" && event.key !== "Escape") return;
        cancelled.current = event.key === "Escape";
        event.currentTarget.blur();
      }}
    />
  );
}

export function NumberField({
  value,
  min,
  max,
  onCommit,
  "aria-label": label,
}: {
  value: number | null;
  min: number;
  max: number;
  /** Null when the field was cleared. Not called when nothing changed. */
  onCommit: (value: number | null) => void;
  "aria-label": string;
}) {
  return (
    <InlineField
      className={cx(s.field, s.number)}
      aria-label={label}
      inputMode="numeric"
      placeholder=""
      accepts={/^-?\d*$/}
      value={String(value ?? "")}
      onCommit={(text) => {
        const number =
          text === "" ? null : Math.min(max, Math.max(min, Number(text)));
        if (number !== value && !Number.isNaN(number)) onCommit(number);
      }}
    />
  );
}

/** Cannot be left empty: clearing it brings the old name back. */
export function NameField({
  value,
  placeholder,
  maxLength,
  commitAfter,
  onCommit,
  "aria-label": label,
}: {
  value: string;
  placeholder?: string;
  maxLength: number;
  commitAfter?: number;
  onCommit: (name: string) => void;
  "aria-label": string;
}) {
  return (
    <InlineField
      className={cx(s.field, s.name)}
      aria-label={label}
      placeholder={placeholder}
      maxLength={maxLength}
      commitAfter={commitAfter}
      value={value}
      onCommit={(text) => {
        const name = text.trim();
        if (name && name !== value) onCommit(name);
      }}
    />
  );
}
