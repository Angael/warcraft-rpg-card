/**
 * Why: one "nothing here yet" block (icon, title, explanation, optional action) instead of a
 * different centred-muted-text div per list.
 * Use in: empty lists, no-search-results panes, not-found pages.
 * `framed`: dashed drop-zone border for top-level empty states; leave off inside an already framed tile.
 */
import type { CSSProperties, ReactNode } from "react";
import { Stack, Text, cx } from "../primitives";
import s from "./EmptyState.module.css";

export type EmptyStateProps = {
  /** An icon element (rendered large and accent-tinted). */
  icon?: ReactNode;
  title?: ReactNode;
  /** Explanation under the title (or the only text, for terse states). */
  children?: ReactNode;
  action?: ReactNode;
  framed?: boolean;
  size?: "sm" | "md";
  className?: string;
  style?: CSSProperties;
};

export function EmptyState({
  icon,
  title,
  children,
  action,
  framed,
  size = "md",
  className,
  style,
}: EmptyStateProps) {
  return (
    <Stack
      align="center"
      justify="center"
      gap="xs"
      className={cx(s.root, s[size], framed && s.framed, className)}
      style={style}
    >
      {icon ? (
        <span className={s.icon} aria-hidden>
          {icon}
        </span>
      ) : null}
      {title ? (
        <Text weight="bold" color="secondary" className={s.title}>
          {title}
        </Text>
      ) : null}
      {children ? (
        <Text size="sm" color="faint" className={s.text}>
          {children}
        </Text>
      ) : null}
      {action ? <div className={s.action}>{action}</div> : null}
    </Stack>
  );
}
