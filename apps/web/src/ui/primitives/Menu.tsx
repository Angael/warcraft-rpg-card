/**
 * Why: a dropdown of actions under a button. Click, Enter or ↓ opens it; arrows, Home/End and the first letters move
 * between items; Esc, Tab or a press outside closes it and gives focus back to the trigger.
 * Use in: a handful of rare actions behind one trigger (character switcher). Group them with MenuLabel/MenuDivider.
 * A row's own rare actions fold behind a "⋯" (MenuRow + MenuItemMore) and open under it, indented (MenuSub).
 * Keep out: forms and editors (Popover), picking a value (Select), hints (Tooltip).
 */
import {
  FloatingFocusManager,
  FloatingList,
  FloatingPortal,
  type Placement,
  type UseInteractionsReturn,
  autoUpdate,
  flip,
  offset as offsetMiddleware,
  shift,
  size as sizeMiddleware,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useListItem,
  useListNavigation,
  useRole,
  useTypeahead,
} from "@floating-ui/react";
import { MoreHorizontal } from "lucide-react";
import {
  type ReactElement,
  type ReactNode,
  cloneElement,
  createContext,
  useContext,
  useRef,
  useState,
} from "react";
import s from "./Menu.module.css";
import { cx } from "./styleProps";

type MenuContextValue = {
  activeIndex: number | null;
  getItemProps: UseInteractionsReturn["getItemProps"];
  close: () => void;
};
const MenuContext = createContext<MenuContextValue | null>(null);

export type MenuProps = {
  opened: boolean;
  onChange: (opened: boolean) => void;
  /** A single button-like element, named by its text or `aria-label`. */
  trigger: ReactElement;
  /** Width in px; the menu is never narrower than its trigger. */
  width?: number;
  placement?: Placement;
  /** Gap to the trigger in px. */
  offset?: number;
  /** MenuItem, MenuLabel, MenuDivider. */
  children: ReactNode;
};

export function Menu({
  opened,
  onChange,
  trigger,
  width = 240,
  placement = "bottom-start",
  offset = 8,
  children,
}: MenuProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const elementsRef = useRef<(HTMLElement | null)[]>([]);
  const labelsRef = useRef<(string | null)[]>([]);

  const { refs, floatingStyles, context } = useFloating({
    open: opened,
    onOpenChange: onChange,
    placement,
    whileElementsMounted: autoUpdate,
    middleware: [
      offsetMiddleware(offset),
      flip({ padding: 8 }),
      shift({ padding: 8 }),
      sizeMiddleware({
        padding: 8,
        apply: ({ availableHeight, rects, elements }) => {
          elements.floating.style.width = `${Math.max(width, rects.reference.width)}px`;
          elements.floating.style.maxHeight = `${Math.max(160, availableHeight)}px`;
        },
      }),
    ],
  });
  const { getReferenceProps, getFloatingProps, getItemProps } = useInteractions(
    [
      useClick(context),
      useDismiss(context),
      useRole(context, { role: "menu" }),
      useListNavigation(context, {
        listRef: elementsRef,
        activeIndex,
        onNavigate: setActiveIndex,
        loop: true,
      }),
      useTypeahead(context, {
        listRef: labelsRef,
        activeIndex,
        onMatch: opened ? setActiveIndex : undefined,
      }),
    ],
  );

  return (
    <>
      {cloneElement(
        trigger as ReactElement<Record<string, unknown>>,
        getReferenceProps({
          ref: refs.setReference,
          ...(trigger as ReactElement<Record<string, unknown>>).props,
        } as Record<string, unknown>),
      )}
      {opened ? (
        <FloatingPortal>
          <FloatingFocusManager
            context={context}
            modal={false}
            initialFocus={refs.floating}
          >
            <div
              ref={refs.setFloating}
              {...getFloatingProps({ className: s.menu })}
              style={floatingStyles}
            >
              <MenuContext.Provider
                value={{
                  activeIndex,
                  getItemProps,
                  close: () => onChange(false),
                }}
              >
                <FloatingList elementsRef={elementsRef} labelsRef={labelsRef}>
                  {children}
                </FloatingList>
              </MenuContext.Provider>
            </div>
          </FloatingFocusManager>
        </FloatingPortal>
      ) : null}
    </>
  );
}

export type MenuItemProps = {
  onSelect: () => void;
  leftSection?: ReactNode;
  tone?: "default" | "danger";
  disabled?: boolean;
  /** Leave the menu open after the click (the action closes it itself when it is done). */
  keepOpen?: boolean;
  children: ReactNode;
};

export function MenuItem({
  onSelect,
  leftSection,
  tone = "default",
  disabled,
  keepOpen,
  children,
}: MenuItemProps) {
  const menu = useContext(MenuContext);
  const { ref, index } = useListItem();
  if (!menu) throw new Error("MenuItem must be inside Menu");
  return (
    <button
      ref={ref}
      type="button"
      role="menuitem"
      // Not `disabled`: a focused item that turns disabled would drop focus out of the menu.
      aria-disabled={disabled || undefined}
      tabIndex={menu.activeIndex === index ? 0 : -1}
      {...menu.getItemProps({
        className: cx(s.item, tone === "danger" && s.danger),
        onClick: () => {
          if (disabled) return;
          onSelect();
          if (!keepOpen) menu.close();
        },
      })}
    >
      {leftSection ? <span className={s.section}>{leftSection}</span> : null}
      <span className={s.itemLabel}>{children}</span>
    </button>
  );
}

/** An item and its "⋯" side by side (MenuItem first, MenuItemMore second). */
export function MenuRow({ children }: { children: ReactNode }) {
  return <div className={s.row}>{children}</div>;
}

/** The "⋯" of a MenuRow: shows or hides that row's MenuSub. The menu stays open. */
export function MenuItemMore({
  label,
  expanded,
  onToggle,
}: {
  /** Accessible name, e.g. "Więcej: Thrall". */
  label: string;
  expanded: boolean;
  onToggle: () => void;
}) {
  const menu = useContext(MenuContext);
  const { ref, index } = useListItem({ label: null });
  if (!menu) throw new Error("MenuItemMore must be inside Menu");
  return (
    <button
      ref={ref}
      type="button"
      role="menuitem"
      aria-label={label}
      aria-expanded={expanded}
      tabIndex={menu.activeIndex === index ? 0 : -1}
      {...menu.getItemProps({
        className: cx(s.item, s.more),
        onClick: onToggle,
      })}
    >
      <MoreHorizontal size={16} aria-hidden />
    </button>
  );
}

/** The actions a MenuItemMore opens, indented under their row. */
export function MenuSub({ children }: { children: ReactNode }) {
  return <div className={s.sub}>{children}</div>;
}

/** Names the items below it, or states a fact about them (the signed-in account). */
export function MenuLabel({
  leftSection,
  uppercase = true,
  children,
}: {
  leftSection?: ReactNode;
  uppercase?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={cx(s.label, uppercase && s.uppercase)}>
      {leftSection ? <span className={s.section}>{leftSection}</span> : null}
      <span className={s.labelText}>{children}</span>
    </div>
  );
}

export function MenuDivider() {
  return <hr className={s.divider} />;
}
