/**
 * Why: the one small pill for inline facts and quick picks, replacing per-screen chip/pill classes.
 * Four uses, one component:
 * - static tag: `<Chip>Ogień</Chip>`
 * - fact: `<Chip label="Poziom">3</Chip>` (muted label + bold value)
 * - link: `<Chip component={Link} to="…">Kowal</Chip>` (hover state comes with any `component`/`onClick`)
 * - toggle: `<Chip active={on} onClick={…}>Broń</Chip>` (renders a button with aria-pressed)
 * With no label/sections, children pass straight through, so a link component's own default text still shows.
 * Use in: chip rows, tile header counters, filter bars. Bigger clickable blocks are ActionCard.
 */
import type { CSSProperties, ElementType, ReactNode } from "react";
import s from "./Chip.module.css";
import { type PolymorphicProps, type Tone, cx, toneVar } from "./styleProps";

type ChipOwnProps = {
  /** Unset: neutral parchment chip. Set: tinted border/background in that tone. */
  tone?: Tone;
  /** Muted leading label; children become the bold value. */
  label?: ReactNode;
  leftSection?: ReactNode;
  rightSection?: ReactNode;
  /** Toggle state. Defined (true/false) on a button chip sets aria-pressed; true fills the chip with its tone. */
  active?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

export type ChipProps<C extends ElementType = "span"> = PolymorphicProps<
  C,
  ChipOwnProps
>;

export function Chip<C extends ElementType = "span">({
  component,
  tone,
  label,
  leftSection,
  rightSection,
  active,
  size = "md",
  className,
  style,
  children,
  ...props
}: ChipProps<C>) {
  const clickable = Boolean(component) || "onClick" in props;
  const C: ElementType = component ?? (clickable ? "button" : "span");
  const native = C === "button";
  const structured = label !== undefined || leftSection || rightSection;
  return (
    <C
      type={native ? "button" : undefined}
      aria-pressed={native && active !== undefined ? active : undefined}
      {...props}
      className={cx(
        s.chip,
        s[`size-${size}`],
        tone && s.toned,
        clickable && s.interactive,
        active && s.active,
        className,
      )}
      style={
        {
          "--chip-tone": toneVar(tone ?? "accent"),
          ...style,
        } as CSSProperties
      }
    >
      {structured ? (
        <>
          {leftSection ? (
            <span className={s.section}>{leftSection}</span>
          ) : null}
          {label !== undefined ? (
            <span className={s.label}>{label}</span>
          ) : null}
          <span className={label !== undefined ? s.value : s.text}>
            {children}
          </span>
          {rightSection ? (
            <span className={s.section}>{rightSection}</span>
          ) : null}
        </>
      ) : (
        children
      )}
    </C>
  );
}

/** A wrapping row of chips with the standard gap. */
export function ChipGroup({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={cx(s.group, className)} style={style}>
      {children}
    </div>
  );
}
