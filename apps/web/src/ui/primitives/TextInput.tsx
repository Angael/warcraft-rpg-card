/**
 * Why: the app's single-line text field (search boxes, filters, short values), replacing Mantine TextInput.
 * Optional left/right sections (icons, clear buttons) sit inside the field; `label`/`description` render as a
 * real <label> and helper text. Forwards every native input prop, so it also works as a combobox input
 * (role, aria-activedescendant, onKeyDown).
 * Use in: forms, search boxes, list filters. Multi-line text is Textarea; picking from a list is Select.
 */
import {
  type CSSProperties,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
  useId,
} from "react";
import s from "./TextInput.module.css";
import { cx } from "./styleProps";

export type TextInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size"
> & {
  label?: ReactNode;
  description?: ReactNode;
  leftSection?: ReactNode;
  rightSection?: ReactNode;
  size?: "sm" | "md";
  ref?: Ref<HTMLInputElement>;
  /** Class on the outer wrapper (label + field). */
  className?: string;
  style?: CSSProperties;
};

export function TextInput({
  label,
  description,
  leftSection,
  rightSection,
  size = "md",
  id,
  className,
  style,
  ...rest
}: TextInputProps) {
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
      <div
        className={cx(
          s.wrap,
          s[`size-${size}`],
          leftSection != null && s.hasLeft,
          rightSection != null && s.hasRight,
        )}
      >
        {leftSection != null ? (
          <span className={cx(s.section, s.left)} aria-hidden>
            {leftSection}
          </span>
        ) : null}
        <input
          {...rest}
          id={fieldId}
          aria-describedby={descId}
          className={s.field}
        />
        {rightSection != null ? (
          <span className={cx(s.section, s.right)}>{rightSection}</span>
        ) : null}
      </div>
    </div>
  );
}
