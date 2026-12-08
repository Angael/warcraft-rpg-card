/**
 * Why: the clickable card (leading icon/thumb, title, one-line meta, trailing count/chevron) that was rebuilt
 * as a styled <a>/<button> on every screen. Renders as any element: a button by default, or a router link
 * via `component`.
 * Use in: navigation grids (wiki sections, related entries), pick-one lists. Static framed content is Card;
 * small inline links are plain links (InlineList for a run of them).
 */
import type { CSSProperties, ElementType, ReactNode } from "react";
import { type PolymorphicProps, cx } from "../primitives";
import s from "./ActionCard.module.css";

type ActionCardOwnProps = {
  leading?: ReactNode;
  title: ReactNode;
  /** One muted line under the title (truncated). */
  description?: ReactNode;
  trailing?: ReactNode;
  /** Selected / current item. */
  active?: boolean;
  size?: "sm" | "md";
  className?: string;
  style?: CSSProperties;
};

export type ActionCardProps<C extends ElementType = "button"> =
  PolymorphicProps<C, ActionCardOwnProps>;

export function ActionCard<C extends ElementType = "button">({
  component,
  leading,
  title,
  description,
  trailing,
  active,
  size = "md",
  className,
  style,
  ...props
}: ActionCardProps<C>) {
  const C: ElementType = component ?? "button";
  return (
    <C
      type={C === "button" ? "button" : undefined}
      aria-current={active ? "true" : undefined}
      {...props}
      className={cx(s.card, s[size], active && s.active, className)}
      style={style}
    >
      {leading ? <span className={s.leading}>{leading}</span> : null}
      <span className={s.text}>
        <span className={s.title}>{title}</span>
        {description ? (
          <span className={s.description}>{description}</span>
        ) : null}
      </span>
      {trailing ? <span className={s.trailing}>{trailing}</span> : null}
    </C>
  );
}
