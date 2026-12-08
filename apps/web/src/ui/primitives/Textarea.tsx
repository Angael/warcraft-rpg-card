/**
 * Why: the app's multi-line text field, replacing Mantine Textarea. Grows with its content via CSS
 * `field-sizing: content` (no JS measuring); `minRows`/`maxRows` bound the height, after which it scrolls.
 * Browsers without `field-sizing` fall back to a fixed `minRows` height with manual vertical resize.
 * Use in: notes, descriptions, any free-text field. Pass `label` (rendered as a real <label>).
 */
import {
  type CSSProperties,
  type ReactNode,
  type Ref,
  type TextareaHTMLAttributes,
  useId,
} from "react";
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
  const autoId = useId();
  const fieldId = id ?? autoId;
  const descId = description ? `${fieldId}-desc` : undefined;
  return (
    <div className={cx(s.root, className)} style={style}>
      {label ? (
        <label className={s.label} htmlFor={fieldId}>
          {label}
        </label>
      ) : null}
      {description ? (
        <span className={s.description} id={descId}>
          {description}
        </span>
      ) : null}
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
    </div>
  );
}
