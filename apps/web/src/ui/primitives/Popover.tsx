/**
 * Why: a small editor that opens next to the value it edits and floats over the page, so editing never moves
 * the layout. Click (or Enter) on the trigger opens it; Esc, ✕ or a press outside closes it and gives focus
 * back to the trigger. Focus lands on the panel, not on a field, so phones don't pop the keyboard up; pass
 * `focusField` when typing is the only thing to do there. Never `autoFocus` a field inside: it would be focused
 * before the panel is placed and scroll the page to the top.
 * Use in: editing one thing in place (a characteristic, a skill, the purse). `children` may be a function to
 * get `close`. With `open` the caller opens it (a bar that is also dragged): then the trigger is only what it stands by.
 * Keep out: hints (Tooltip), editing a whole section at once (Dialog).
 */
import {
  FloatingFocusManager,
  FloatingPortal,
  type Placement,
  autoUpdate,
  flip,
  offset,
  shift,
  size as sizeMiddleware,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react";
import { X } from "lucide-react";
import {
  type ReactElement,
  type ReactNode,
  cloneElement,
  useEffect,
  useId,
  useState,
} from "react";
import { OutsidePressMark } from "./OutsidePressMark";
import s from "./Popover.module.css";
import { IconButton } from "./Surface";
import { cx } from "./styleProps";

export type PopoverProps = {
  /** A single button-like element, or with `open` any element. */
  trigger: ReactElement;
  /** Header text; also the panel's accessible name. */
  title: ReactNode;
  /** Stands in the header instead of the title, which then only names the panel: a field that leads the whole panel. */
  header?: ReactNode | ((close: () => void) => ReactNode);
  /** Right side of the header, before ✕ (the value being edited). */
  aside?: ReactNode;
  /** Panel width in px (never wider than the screen). */
  width?: number;
  placement?: Placement;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Start in the first field (or `data-autofocus`) instead of on the panel. */
  focusField?: boolean;
  children: ReactNode | ((close: () => void) => ReactNode);
  className?: string;
};

export function Popover({
  trigger,
  title,
  header,
  aside,
  width = 320,
  placement = "bottom",
  focusField = false,
  open: controlled,
  onOpenChange,
  children,
  className,
}: PopoverProps) {
  const [ownOpen, setOwnOpen] = useState(false);
  const isControlled = controlled !== undefined;
  const open = controlled ?? ownOpen;
  const setOpen = (next: boolean) => {
    setOwnOpen(next);
    onOpenChange?.(next);
  };
  const titleId = useId();
  const { refs, floatingStyles, context, isPositioned } = useFloating({
    open,
    onOpenChange: setOpen,
    placement,
    whileElementsMounted: autoUpdate,
    middleware: [
      offset(8),
      // No room on either side (phones): above or below instead.
      flip({ padding: 8, fallbackAxisSideDirection: "end" }),
      shift({ padding: 8 }),
      sizeMiddleware({
        padding: 8,
        apply: ({ availableHeight, elements }) => {
          elements.floating.style.maxHeight = `${Math.max(220, availableHeight)}px`;
        },
      }),
    ],
  });
  const { getReferenceProps, getFloatingProps } = useInteractions([
    useClick(context, { enabled: !isControlled }),
    useDismiss(context),
    useRole(context, { role: "dialog" }),
  ]);

  useEffect(() => {
    if (!isPositioned || !focusField) return;
    refs.floating.current
      ?.querySelector<HTMLElement>("input, textarea, select, [data-autofocus]")
      ?.focus({ preventScroll: true });
  }, [isPositioned, focusField, refs]);

  return (
    <>
      {cloneElement(
        trigger as ReactElement<Record<string, unknown>>,
        isControlled
          ? { ref: refs.setReference }
          : getReferenceProps({
              ref: refs.setReference,
              ...(trigger as ReactElement<Record<string, unknown>>).props,
              "data-open": open || undefined,
            } as Record<string, unknown>),
      )}
      {open ? (
        <FloatingPortal>
          <OutsidePressMark />
          <FloatingFocusManager
            context={context}
            modal={false}
            initialFocus={focusField ? -1 : refs.floating}
          >
            <div
              ref={refs.setFloating}
              aria-labelledby={titleId}
              {...getFloatingProps({
                className: cx(s.panel, className),
                onKeyDown: (event) => {
                  if (event.key !== "Escape") return;
                  // A dialog around the trigger stays open.
                  event.stopPropagation();
                  setOpen(false);
                },
              })}
              style={{ ...floatingStyles, width }}
            >
              <header className={s.header}>
                <h3
                  id={titleId}
                  className={s.title}
                  hidden={header !== undefined}
                >
                  {title}
                </h3>
                {header !== undefined ? (
                  <div className={s.lead}>
                    {typeof header === "function"
                      ? header(() => setOpen(false))
                      : header}
                  </div>
                ) : null}
                {aside !== undefined ? (
                  <span className={s.aside}>{aside}</span>
                ) : null}
                <IconButton
                  tooltip={null}
                  aria-label="Zamknij"
                  onClick={() => setOpen(false)}
                >
                  <X size={16} />
                </IconButton>
              </header>
              <div className={s.body}>
                {typeof children === "function"
                  ? children(() => setOpen(false))
                  : children}
              </div>
            </div>
          </FloatingFocusManager>
        </FloatingPortal>
      ) : null}
    </>
  );
}
