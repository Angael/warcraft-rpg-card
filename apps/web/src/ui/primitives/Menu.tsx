/**
 * Why: a dropdown of actions under a button. Click, Enter or ↓ opens it; arrows, Home/End and the first letters move
 * between items; Esc, Tab or a press outside closes it and gives focus back to the trigger.
 * Use in: a handful of rare actions behind one trigger (character switcher). Group them with MenuLabel/MenuDivider.
 * A row's own rare actions fold behind a "⋯" (MenuRow + MenuItemMore), which opens them as a second menu on top.
 * A short choice inside one action (whom to give it to) opens beside it: MenuSub.
 * Keep out: forms and editors (Popover), picking a value (Select), hints (Tooltip).
 */
import {
  FloatingFocusManager,
  FloatingList,
  FloatingNode,
  FloatingPortal,
  FloatingTree,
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
  useFloatingNodeId,
  useInteractions,
  useListItem,
  useListNavigation,
  useMergeRefs,
  useRole,
  useTypeahead,
} from "@floating-ui/react";
import { Check, ChevronRight, MoreHorizontal } from "lucide-react";
import {
  type ReactElement,
  type ReactNode,
  type Ref,
  cloneElement,
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import s from "./Menu.module.css";
import { cx } from "./styleProps";

type MenuContextValue = {
  activeIndex: number | null;
  getItemProps: UseInteractionsReturn["getItemProps"];
  /** Closes this menu and the ones it was opened from. */
  close: () => void;
  /** A "⋯" menu on top reports here, so hovering the rows under it does not take its focus. */
  setSubmenuOpened: (opened: boolean) => void;
};
const MenuContext = createContext<MenuContextValue | null>(null);

export type MenuProps = {
  opened: boolean;
  onChange: (opened: boolean) => void;
  /** A single button-like element, named by its text or `aria-label`. */
  trigger: ReactElement;
  /** Width in px; a menu under its trigger is never narrower than it. */
  width?: number;
  placement?: Placement;
  /** Gap to the trigger in px. */
  offset?: number;
  /** MenuItem, MenuLabel, MenuDivider. */
  children: ReactNode;
};

export function Menu(props: MenuProps) {
  const parent = useContext(MenuContext);
  // The tree tells the outer menu that a press or focus in the "⋯" menu is not outside it.
  return parent ? (
    <MenuLayer {...props} />
  ) : (
    <FloatingTree>
      <MenuLayer {...props} />
    </FloatingTree>
  );
}

function MenuLayer({
  opened,
  onChange,
  trigger,
  width = 240,
  placement = "bottom-start",
  offset = 8,
  children,
}: MenuProps) {
  const parent = useContext(MenuContext);
  const beside = placement.startsWith("right");
  const nodeId = useFloatingNodeId();
  const [submenuOpened, setSubmenuOpened] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const elementsRef = useRef<(HTMLElement | null)[]>([]);
  const labelsRef = useRef<(string | null)[]>([]);

  const { refs, floatingStyles, context } = useFloating({
    nodeId,
    open: opened,
    onOpenChange: onChange,
    placement,
    whileElementsMounted: autoUpdate,
    middleware: [
      offsetMiddleware(offset),
      flip({
        padding: 8,
        // A menu beside its item goes under it when a phone has no room on either side.
        fallbackPlacements: beside
          ? ["left-start", "bottom-end", "top-end"]
          : undefined,
      }),
      shift({ padding: 8 }),
      sizeMiddleware({
        padding: 8,
        apply: ({ availableHeight, rects, elements }) => {
          elements.floating.style.width = `${beside ? width : Math.max(width, rects.reference.width)}px`;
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
        nested: parent !== null,
        focusItemOnHover: !submenuOpened,
      }),
      useTypeahead(context, {
        listRef: labelsRef,
        activeIndex,
        onMatch: opened ? setActiveIndex : undefined,
      }),
    ],
  );

  const triggerProps = (trigger as ReactElement<Record<string, unknown>>).props;
  const triggerRef = useMergeRefs([
    refs.setReference,
    triggerProps.ref as Ref<Element> | undefined,
  ]);

  return (
    <FloatingNode id={nodeId}>
      {cloneElement(
        trigger as ReactElement<Record<string, unknown>>,
        getReferenceProps({
          ...triggerProps,
          ref: triggerRef,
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
                  close: () => {
                    onChange(false);
                    parent?.close();
                  },
                  setSubmenuOpened,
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
    </FloatingNode>
  );
}

export type MenuItemProps = {
  onSelect: () => void;
  leftSection?: ReactNode;
  /** At the far end: a keyboard shortcut. */
  rightSection?: ReactNode;
  /** One of several states to pick from: the one that is on gets a tick. */
  checked?: boolean;
  tone?: "default" | "danger";
  disabled?: boolean;
  /** Leave the menu open after the click (the action closes it itself when it is done). */
  keepOpen?: boolean;
  children: ReactNode;
};

export function MenuItem({
  onSelect,
  leftSection,
  rightSection,
  checked,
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
      role={checked === undefined ? "menuitem" : "menuitemradio"}
      aria-checked={checked}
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
      {checked ? <Check size={15} className={s.check} aria-hidden /> : null}
      {rightSection ? (
        <span className={s.section} aria-hidden>
          {rightSection}
        </span>
      ) : null}
    </button>
  );
}

/** An item and its "⋯" side by side (MenuItem first, MenuItemMore second). */
export function MenuRow({ children }: { children: ReactNode }) {
  return <div className={s.row}>{children}</div>;
}

/** The open state of a menu opened from an item; the menu below then leaves the focus alone. */
const useSubmenu = ({ setSubmenuOpened }: MenuContextValue) => {
  const [opened, setOpened] = useState(false);
  useEffect(() => {
    if (!opened) return;
    setSubmenuOpened(true);
    // Also runs when the whole menu closes and takes this row with it.
    return () => setSubmenuOpened(false);
  }, [opened, setSubmenuOpened]);
  return [opened, setOpened] as const;
};

/** An item that opens a short menu beside it; picking there closes both. */
export function MenuSub({
  label,
  leftSection,
  width = 200,
  children,
}: {
  label: string;
  leftSection?: ReactNode;
  width?: number;
  /** MenuItem, MenuLabel, MenuDivider. */
  children: ReactNode;
}) {
  const menu = useContext(MenuContext);
  const { ref, index } = useListItem();
  if (!menu) throw new Error("MenuSub must be inside Menu");
  const [opened, setOpened] = useSubmenu(menu);
  return (
    <Menu
      opened={opened}
      onChange={setOpened}
      placement="right-start"
      offset={4}
      width={width}
      trigger={
        <button
          ref={ref}
          type="button"
          role="menuitem"
          tabIndex={menu.activeIndex === index ? 0 : -1}
          {...menu.getItemProps({ className: cx(s.item, s.sub) })}
        >
          {leftSection ? (
            <span className={s.section}>{leftSection}</span>
          ) : null}
          <span className={s.itemLabel}>{label}</span>
          <ChevronRight size={15} aria-hidden />
        </button>
      }
    >
      {children}
    </Menu>
  );
}

/** The "⋯" of a MenuRow: opens that row's own actions in a menu on top; the menu below stays open. */
export function MenuItemMore({
  label,
  children,
}: {
  /** Accessible name, e.g. "Więcej: Thrall". */
  label: string;
  /** MenuItem, MenuLabel, MenuDivider. */
  children: ReactNode;
}) {
  const menu = useContext(MenuContext);
  const { ref, index } = useListItem({ label: null });
  if (!menu) throw new Error("MenuItemMore must be inside Menu");
  const [opened, setOpened] = useSubmenu(menu);
  return (
    <Menu
      opened={opened}
      onChange={setOpened}
      placement="bottom-end"
      offset={4}
      width={200}
      trigger={
        <button
          ref={ref}
          type="button"
          role="menuitem"
          aria-label={label}
          tabIndex={menu.activeIndex === index ? 0 : -1}
          {...menu.getItemProps({ className: cx(s.item, s.more) })}
        >
          <MoreHorizontal size={16} aria-hidden />
        </button>
      }
    >
      {children}
    </Menu>
  );
}

/** Names the items below it, or states a fact about them (the signed-in account). */
export function MenuLabel({
  leftSection,
  children,
}: {
  leftSection?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className={s.label}>
      {leftSection ? <span className={s.section}>{leftSection}</span> : null}
      <span className={s.labelText}>{children}</span>
    </div>
  );
}

export function MenuDivider() {
  return <hr className={s.divider} />;
}
