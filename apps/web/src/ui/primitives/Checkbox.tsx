/**
 * Why: the app's checkbox with its label (and an optional second line), for picking several items of a list.
 * A native checkbox, so keyboard, forms and screen readers work without extra code; `indeterminate` marks a
 * "select all" box whose items are only partly picked.
 * Use in: multi-select lists (which characters to import). A setting that applies at once: Switch.
 */
import {
  type CSSProperties,
  type InputHTMLAttributes,
  type ReactNode,
  useEffect,
  useRef,
} from "react";
import s from "./Checkbox.module.css";
import { cx } from "./styleProps";

export type CheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "size"
> & {
  label: ReactNode;
  /** Muted second line under the label. */
  description?: ReactNode;
  /** Some, not all, of the items this box stands for are picked. */
  indeterminate?: boolean;
  /** Class on the outer label (box + text). */
  className?: string;
  style?: CSSProperties;
};

export function Checkbox({
  label,
  description,
  indeterminate = false,
  className,
  style,
  ...rest
}: CheckboxProps) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return (
    <label className={cx(s.root, className)} style={style}>
      <input {...rest} ref={ref} type="checkbox" className={s.box} />
      <span className={s.text}>
        <span>{label}</span>
        {description ? (
          <span className={s.description}>{description}</span>
        ) : null}
      </span>
    </label>
  );
}
