/**
 * Why: the app's multi-line text field. Grows with its content via CSS
 * `field-sizing: content` (no JS measuring); `minRows`/`maxRows` bound the height, after which it scrolls.
 * Browsers without `field-sizing` fall back to a fixed `minRows` height with manual vertical resize.
 * Use in: notes, descriptions, any free-text field. Pass `label` (rendered as a real <label>).
 */
import {
  type CSSProperties,
  type ReactNode,
  type Ref,
  type TextareaHTMLAttributes,
} from "react";
import { Field } from "./Field";
import s from "./Textarea.module.css";
import { cx } from "./styleProps";

export type TextareaProps = Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  "rows"
> & {
  label?: ReactNode;
  description?: ReactNode;
  /** Minimum visible lines (default 3). */
  minRows?: number;
  /** Lines after which it stops growing and scrolls (default: unbounded). */
  maxRows?: number;
  /**
   * `plain`: no frame or padding, type inherited from the parent, for editing text in place. The
   * surrounding block must show the focus.
   */
  variant?: "default" | "plain";
  /** The <textarea> itself (selection, focus). */
  ref?: Ref<HTMLTextAreaElement>;
};

export function Textarea({
  label,
  description,
  minRows = 3,
  maxRows,
  variant = "default",
  id,
  className,
  style,
  ...rest
}: TextareaProps) {
  return (
    <Field
      id={id}
      label={label}
      description={description}
      className={className}
      style={style}
    >
      {(fieldId, descId) => (
        <textarea
          {...rest}
          id={fieldId}
          aria-describedby={descId}
          rows={minRows}
          className={cx(s.field, variant === "plain" && s.plain)}
          style={
            {
              "--ta-min-rows": minRows,
              "--ta-max-rows": maxRows ?? "none",
            } as CSSProperties
          }
        />
      )}
    </Field>
  );
}
