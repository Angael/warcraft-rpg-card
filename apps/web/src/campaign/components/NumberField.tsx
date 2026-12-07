/**
 * Why: a small whole-number field that saves when the user is done (Enter or leaving it), because every
 * save here goes to the server and to everybody's screen.
 * Use in: campaign screens (initiative, NPC health, turns).
 */
import { TextInput, type TextInputProps } from "@/ui";
import { useState } from "react";

export function NumberField({
  value,
  onCommit,
  ...props
}: Omit<TextInputProps, "value" | "onChange" | "onBlur" | "onKeyDown"> & {
  value: number | null;
  /** Null when the field was cleared. Not called when nothing changed. */
  onCommit: (value: number | null) => void;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const commit = () => {
    if (draft === null) return;
    setDraft(null);
    const number = draft.trim() === "" ? null : Math.trunc(Number(draft));
    if (number !== value && !Number.isNaN(number)) onCommit(number);
  };
  return (
    <TextInput
      {...props}
      type="number"
      inputMode="numeric"
      value={draft ?? value ?? ""}
      onChange={(event) => setDraft(event.currentTarget.value)}
      onBlur={commit}
      onKeyDown={(event) => {
        if (event.key === "Enter") commit();
      }}
    />
  );
}
