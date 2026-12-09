/**
 * Why: the empty, dashed slot at the end of a grid of cards that starts a new one ("Nowa postać", "Nowa kampania").
 * A small caption above the label says who it is for (the role), so two of them side by side read as a choice.
 * Use in: card grids (home roster, campaigns list), as their last items. Keep out: real cards and actions in a
 * toolbar (Button).
 */
import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import { PlainButton } from "../primitives";
import s from "./AddCard.module.css";

export type AddCardProps = {
  /** What it makes, e.g. "Nowa postać". */
  label: string;
  /** Who it is for, small above the label, e.g. "Jako gracz". */
  audience?: string;
  /** One line under the label (hidden on phones). */
  hint?: ReactNode;
  /** Defaults to a plus. */
  icon?: ReactNode;
  /** One row, icon beside the text: next to short cards (ActionCard) instead of tall ones. */
  compact?: boolean;
  disabled?: boolean;
  onClick: () => void;
  className?: string;
};

export function AddCard({
  label,
  audience,
  hint,
  icon = <Plus size={22} />,
  compact,
  disabled,
  onClick,
  className,
}: AddCardProps) {
  return (
    <PlainButton
      className={className ? `${s.card} ${className}` : s.card}
      onClick={onClick}
      disabled={disabled}
      data-compact={compact || undefined}
    >
      <span className={s.icon} aria-hidden="true">
        {icon}
      </span>
      <span className={s.text}>
        {audience ? <span className={s.audience}>{audience}</span> : null}
        <span className={s.label}>{label}</span>
        {hint ? <span className={s.hint}>{hint}</span> : null}
      </span>
    </PlainButton>
  );
}
