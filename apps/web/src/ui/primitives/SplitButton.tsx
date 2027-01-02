/**
 * Why: one joined button with a main action, a few visible side actions, and the rest behind a caret menu ("Nowa
 * notatka | Nowy folder | ▾"). The main part does the usual thing in one click; nothing common hides in a menu.
 * Use in: an "add" control with one default and a few rarer kinds. Keep out: a choice of value (Segmented), many
 * equal actions (Menu alone).
 */
import { ChevronDown } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Menu } from "./Menu";
import s from "./SplitButton.module.css";
import { Button, IconButton } from "./Surface";
import type { Tone } from "./styleProps";
import { cx } from "./styleProps";

export interface SplitAction {
  label: string;
  icon?: ReactNode;
  /** Only the icon shows, the label is its tooltip (a side action where room is short). */
  iconOnly?: boolean;
  onClick: () => void;
}

export type SplitButtonProps = {
  /** The first is the main action (filled); the others are quieter parts beside it. */
  actions: readonly [SplitAction, ...SplitAction[]];
  /** MenuItem/MenuLabel/MenuDivider behind the caret; no caret without it. */
  menu?: ReactNode;
  /** Names the caret, e.g. "Więcej: dodaj…". */
  menuLabel?: string;
  menuWidth?: number;
  tone?: Tone;
  /** All parts alike and unfilled, where another button is the main one. */
  quiet?: boolean;
  disabled?: boolean;
  /** At work: a press does nothing, but the pressed part keeps the focus (`disabled` would lose it). */
  busy?: boolean;
  className?: string;
};

export function SplitButton({
  actions: [main, ...rest],
  menu,
  menuLabel = "Więcej",
  menuWidth = 220,
  tone = "accent",
  quiet = false,
  disabled,
  busy = false,
  className,
}: SplitButtonProps) {
  const [opened, setOpened] = useState(false);
  const state = { disabled, "aria-disabled": busy || undefined };
  const press = (action: SplitAction) => () => {
    if (!busy) action.onClick();
  };
  const side = quiet ? "default" : "light";
  return (
    // biome-ignore lint/a11y/useSemanticElements: a group of buttons, not a fieldset of inputs
    <div className={cx(s.split, quiet && s.quiet, className)} role="group">
      <Button
        variant={quiet ? "default" : "filled"}
        tone={tone}
        className={s.part}
        leftSection={main.icon}
        {...state}
        onClick={press(main)}
      >
        {main.label}
      </Button>
      {rest.map((action) =>
        action.iconOnly ? (
          <IconButton
            key={action.label}
            tone={tone}
            variant={side}
            size="md"
            className={cx(s.part, s.square)}
            tooltip={action.label}
            {...state}
            onClick={press(action)}
          >
            {action.icon}
          </IconButton>
        ) : (
          <Button
            key={action.label}
            tone={tone}
            variant={side}
            className={s.part}
            leftSection={action.icon}
            {...state}
            onClick={press(action)}
          >
            {action.label}
          </Button>
        ),
      )}
      {menu ? (
        <Menu
          opened={opened}
          onChange={setOpened}
          width={menuWidth}
          placement="bottom-end"
          trigger={
            <IconButton
              tone={tone}
              variant={side}
              size="md"
              className={cx(s.part, s.caret)}
              tooltip={menuLabel}
            >
              <ChevronDown size={16} />
            </IconButton>
          }
        >
          {menu}
        </Menu>
      ) : null}
    </div>
  );
}
