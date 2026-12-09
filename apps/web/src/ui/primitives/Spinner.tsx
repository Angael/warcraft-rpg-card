/**
 * Why: a small "working on it" ring in the colour of the text around it.
 * Use in: next to the thing being loaded (a menu row; `Button loading` has it built in). A whole page or panel that
 * loads: EmberwakeLoader.
 */
import s from "./Spinner.module.css";
import { cx } from "./styleProps";

export function Spinner({
  size = "1em",
  className,
}: {
  size?: number | string;
  className?: string;
}) {
  return (
    <span
      className={cx(s.spinner, className)}
      style={{ width: size, height: size }}
      aria-hidden
    />
  );
}
