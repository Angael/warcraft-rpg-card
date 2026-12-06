/**
 * Why: the app's on/off switch with its label, replacing Mantine Switch. A native checkbox with
 * role="switch", so keyboard, forms and screen readers work without extra code.
 * Use in: settings and view options that apply at once. Filter pills are Chip with `active`.
 */
import type { CSSProperties, InputHTMLAttributes, ReactNode } from "react";
import s from "./Switch.module.css";
import { cx } from "./styleProps";

export type SwitchProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "role" | "size"
> & {
  label: ReactNode;
  /** Class on the outer label (track + text). */
  className?: string;
  style?: CSSProperties;
};

export function Switch({ label, className, style, ...rest }: SwitchProps) {
  return (
    <label className={cx(s.root, className)} style={style}>
      {/* biome-ignore lint/a11y/useAriaPropsForRole: a native checkbox exposes its own checked state */}
      <input {...rest} type="checkbox" role="switch" className={s.track} />
      <span>{label}</span>
    </label>
  );
}
