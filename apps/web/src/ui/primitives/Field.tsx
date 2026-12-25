/**
 * Why: what every form field has around its control: a real <label>, helper text, and the ids that tie them to it.
 * Use in: TextInput, Textarea, Select and NumberInput. Not exported from `@/ui`: features use those.
 * Keep out: the look of the control itself.
 */
import { type CSSProperties, type ReactNode, useId } from "react";
import s from "./Field.module.css";
import { cx } from "./styleProps";

export function Field({
  id,
  label,
  description,
  className,
  style,
  children,
}: {
  /** The control's own id, when the caller gave one. */
  id?: string;
  label?: ReactNode;
  description?: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Draws the control; `descriptionId` is set only when there is a description. */
  children: (fieldId: string, descriptionId: string | undefined) => ReactNode;
}) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const descriptionId = description ? `${fieldId}-desc` : undefined;
  return (
    <div className={cx(s.root, className)} style={style}>
      {label ? (
        <label className={s.label} htmlFor={fieldId}>
          {label}
        </label>
      ) : null}
      {description ? (
        <span className={s.description} id={descriptionId}>
          {description}
        </span>
      ) : null}
      {children(fieldId, descriptionId)}
    </div>
  );
}
