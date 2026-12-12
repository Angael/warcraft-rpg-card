/**
 * Why: the one look of "use this now" (an ability, a basic action, a state to enter): a standard button with a
 * spark in front, so a use reads as its own kind everywhere. It is never disabled: `muted` marks a bad moment
 * (the reasons go in `hint`), `used` flashes after a click, `active` is a pressed toggle (a state that is on).
 * With `menu` it splits: the main part does the usual way, the chevron opens the other ways.
 * Use in: the domain wrapper `AbilityUse` (components/abilities); nothing else draws a use button.
 * Keep out: what a use costs or does (domain), labels (the caller passes them).
 */
import { ChevronDown, CircleAlert, Zap } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Menu } from "./Menu";
import { Button, IconButton } from "./Surface";
import { Tooltip } from "./Tooltip";
import s from "./UseButton.module.css";
import { cx } from "./styleProps";

export type UseButtonState = "ready" | "muted" | "used" | "active";

export type UseButtonProps = {
  state: UseButtonState;
  /** "Użyj", "Wejdź", "Aktywny · 2 tury"… */
  label: ReactNode;
  /** Tooltip content: cost, reasons, what ends. */
  hint?: ReactNode;
  /** A toggle (a state to enter or leave): sets aria-pressed (true when `active`). */
  toggle?: boolean;
  "aria-label": string;
  onClick: () => void;
  /** MenuItems for the other ways; adds the chevron. */
  menu?: ReactNode;
  menuLabel?: string;
  menuWidth?: number;
  /** Start with the menu open (stories). */
  defaultMenuOpened?: boolean;
  className?: string;
};

export function UseButton({
  state,
  label,
  hint,
  toggle,
  "aria-label": ariaLabel,
  onClick,
  menu,
  menuLabel = "Sposoby użycia",
  menuWidth = 260,
  defaultMenuOpened = false,
  className,
}: UseButtonProps) {
  const [opened, setOpened] = useState(defaultMenuOpened);
  const tone =
    state === "used" ? "success" : state === "muted" ? "neutral" : "accent";
  const main = (
    <Button
      size="sm"
      variant={state === "active" ? "filled" : "light"}
      tone={tone}
      className={cx(s.main, menu ? s.joined : undefined)}
      data-state={state}
      aria-pressed={toggle ? state === "active" : undefined}
      aria-label={ariaLabel}
      leftSection={
        <span className={s.icon}>
          <Zap size={15} aria-hidden />
          {state === "muted" ? (
            <CircleAlert size={11} aria-hidden className={s.alert} />
          ) : null}
        </span>
      }
      onClick={onClick}
    >
      {label}
    </Button>
  );
  const withHint = hint ? <Tooltip content={hint}>{main}</Tooltip> : main;
  if (!menu) return <span className={cx(s.use, className)}>{withHint}</span>;
  return (
    // biome-ignore lint/a11y/useSemanticElements: a group of buttons, not a fieldset of inputs
    <span className={cx(s.use, s.split, className)} role="group">
      {withHint}
      <Menu
        opened={opened}
        onChange={setOpened}
        width={menuWidth}
        placement="bottom-end"
        trigger={
          <IconButton
            tone={tone}
            variant={state === "active" ? "filled" : "light"}
            size="md"
            className={s.caret}
            data-state={state}
            tooltip={menuLabel}
          >
            <ChevronDown size={16} />
          </IconButton>
        }
      >
        {menu}
      </Menu>
    </span>
  );
}

/** One way in the menu: its name and, under it, what it costs. */
export function UseWayLabel({
  label,
  detail,
  muted,
}: { label: ReactNode; detail?: ReactNode; muted?: ReactNode }) {
  return (
    <span className={s.way}>
      <span className={s.wayLabel}>{label}</span>
      {detail ? <span className={s.wayDetail}>{detail}</span> : null}
      {muted ? <span className={s.wayMuted}>{muted}</span> : null}
    </span>
  );
}
