/**
 * Why: free text that is read far more often than written (backpack, phobias). It looks like a ruled page, not
 * like a form field; click anywhere on it and type in the same spot, in the same type. The page grows only
 * with its text, so switching between reading and writing moves nothing.
 * Use in: always-visible notes saved on every keystroke. Fields in a dialog are Textarea.
 */
import type { ReactNode } from "react";
import { Textarea } from "../primitives";
import s from "./TextPad.module.css";

export type TextPadProps = {
  value: string;
  onChange: (value: string) => void;
  /** Accessible name; shown above the text unless `hideLabel`. */
  label: string;
  hideLabel?: boolean;
  placeholder?: string;
  minRows?: number;
  footer?: ReactNode;
};

export function TextPad({
  value,
  onChange,
  label,
  hideLabel,
  placeholder,
  minRows = 2,
  footer,
}: TextPadProps) {
  return (
    <div className={s.pad}>
      {/* The whole page is the field's click target. */}
      <label className={s.page}>
        {hideLabel ? null : <span className={s.label}>{label}</span>}
        <Textarea
          variant="plain"
          aria-label={label}
          className={s.lines}
          placeholder={placeholder}
          minRows={minRows}
          value={value}
          onChange={(event) => onChange(event.currentTarget.value)}
        />
      </label>
      {footer}
    </div>
  );
}
