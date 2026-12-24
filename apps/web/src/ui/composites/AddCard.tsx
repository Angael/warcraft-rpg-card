/**
 * Why: the empty, dashed slot at the end of a grid of cards that starts a new one ("Nowa postać", "Nowa kampania").
 * A small caption above the label says who it is for (the role), so two of them side by side read as a choice.
 * An optional `secondary` action splits the slot: a second, smaller button along its bottom edge (e.g. "Importuj").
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
  /** A second way to make one, as a strip along the bottom of the same slot. */
  secondary?: { label: string; icon?: ReactNode; onClick: () => void };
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
  secondary,
  className,
}: AddCardProps) {
  const cls = className ? `${s.card} ${className}` : s.card;
  if (secondary) {
    return (
      <div className={`${cls} ${s.split}`} data-compact={compact || undefined}>
        <AddCardMain
          label={label}
          audience={audience}
          hint={hint}
          icon={icon}
          compact={compact}
          disabled={disabled}
          onClick={onClick}
          className={s.main}
        />
        <PlainButton
          className={s.secondary}
          onClick={secondary.onClick}
          disabled={disabled}
        >
          {secondary.icon}
          {secondary.label}
        </PlainButton>
      </div>
    );
  }
  return (
    <AddCardMain
      label={label}
      audience={audience}
      hint={hint}
      icon={icon}
      compact={compact}
      disabled={disabled}
      onClick={onClick}
      className={cls}
    />
  );
}

function AddCardMain({
  label,
  audience,
  hint,
  icon,
  compact,
  disabled,
  onClick,
  className,
}: Omit<AddCardProps, "secondary">) {
  return (
    <PlainButton
      className={`${s.face} ${className ?? ""}`}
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
