/**
 * Why: a number on a campaign row named by a small icon instead of a caption above it. The name is in a
 * tooltip (hover, focus, tap) and read out by screen readers.
 * Use in: ParticipantRow (armor, speed).
 */
import { Tooltip, cx } from "@/ui";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import s from "./IconFact.module.css";

export function IconFact({
  icon: Icon,
  label,
  className,
  children,
}: {
  icon: LucideIcon;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tooltip label={label}>
      <span
        className={cx(s.fact, className)}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: its name is only in the tooltip
        tabIndex={0}
      >
        <Icon size={14} aria-hidden className={s.icon} />
        <span className={s.srOnly}>{label}: </span>
        {children}
      </span>
    </Tooltip>
  );
}
