/**
 * Why: lists set as text rather than as rows of pills. `MarkerList` is a column-flowing list with a small
 * tinted diamond per item (skills gained, an effect summary, a packing list); `InlineList` runs items
 * together in a sentence with middots (related links, a tier's talents).
 * Use in: read-only collections of names. Clickable options to pick from are ChoiceList / Segmented.
 */
import { type CSSProperties, Children, type ReactNode } from "react";
import { type Tone, cx } from "../primitives";
import s from "./TextLists.module.css";

export function MarkerList({
  children,
  tone = "accent",
  minColumnWidth,
  size = "sm",
  className,
  style,
}: {
  children: ReactNode;
  /** Marker colour. */
  tone?: Tone;
  /** Flow into as many columns of at least this width as fit. Unset: one column. */
  minColumnWidth?: number;
  size?: "xs" | "sm" | "md";
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <ul
      className={cx(
        s.markers,
        s[`size-${size}`],
        minColumnWidth ? s.columns : undefined,
        className,
      )}
      style={
        {
          "--marker-tone": `var(--tone-${tone})`,
          ...(minColumnWidth
            ? { "--marker-col": `${minColumnWidth}px` }
            : null),
          ...style,
        } as CSSProperties
      }
    >
      {Children.map(children, (child) =>
        child == null || child === false ? null : <li>{child}</li>,
      )}
    </ul>
  );
}

export function InlineList({
  children,
  label,
  className,
  style,
}: {
  children: ReactNode;
  /** Muted small-caps lead-in ("Powiązane"). */
  label?: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={cx(s.inlineWrap, className)} style={style}>
      {label ? <span className={s.inlineLabel}>{label}</span> : null}
      <ul className={s.inline}>
        {Children.map(children, (child) =>
          child == null || child === false ? null : <li>{child}</li>,
        )}
      </ul>
    </div>
  );
}
