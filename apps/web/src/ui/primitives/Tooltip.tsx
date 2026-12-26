/**
 * Why: the one tooltip for the whole app, instead of native `title=` hints. One surface and one behaviour model, scaled by content:
 *   - `label` only            → compact hint ("Usuń z chmury"), quick open, not hoverable.
 *   - `title`/`aside`/`label` → structured card (rules text, ability summary), hoverable.
 *   - `content`               → fully custom body (wiki entry preview), hoverable, scrolls past maxHeight.
 * A `content` may put what it explains on a title tab on top of the card: `TooltipAbove`.
 * Behaviour: hover (mouse), focus (keyboard), tap toggles (touch), Esc/outside closes. Built on
 * @floating-ui/react for positioning/flip/shift.
 * Use in: every hover hint. For a delegated hover layer (thousands of links) use TooltipSurface directly.
 */
import {
  FloatingArrow,
  FloatingPortal,
  type Placement,
  arrow,
  autoUpdate,
  flip,
  offset,
  safePolygon,
  shift,
  size as sizeMiddleware,
  useClick,
  useDismiss,
  useFloating,
  useFocus,
  useHover,
  useInteractions,
  useMergeRefs,
  useRole,
  useTransitionStyles,
} from "@floating-ui/react";
import {
  type CSSProperties,
  type ReactElement,
  type ReactNode,
  type Ref,
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import s from "./Tooltip.module.css";
import { cx } from "./styleProps";

export type TooltipSize = "compact" | "sm" | "md" | "lg" | "xl";

const WIDTH: Record<TooltipSize, number | undefined> = {
  compact: 280,
  sm: 300,
  md: 380,
  lg: 460,
  xl: 520,
};

export interface TooltipBodyProps {
  /** Small muted line above the title (kind, category). */
  kicker?: ReactNode;
  title?: ReactNode;
  /** Right side of the header: a badge, cost, value. */
  aside?: ReactNode;
  /** Main text. Newlines are preserved. */
  label?: ReactNode;
  /** Muted line under a divider (source, formula breakdown, hint). */
  footer?: ReactNode;
  /** Fully custom body; replaces the structured parts above. */
  content?: ReactNode;
}

export interface TooltipProps extends TooltipBodyProps {
  children: ReactNode;
  size?: TooltipSize;
  /** Explicit max width in px (overrides `size`). */
  width?: number;
  maxHeight?: number;
  placement?: Placement;
  openDelay?: number;
  closeDelay?: number;
  /** Pointer can move into the card (links, scrolling). Defaults on for anything beyond a compact hint. */
  interactive?: boolean;
  withArrow?: boolean;
  disabled?: boolean;
  /** Wrap the trigger in an inline span; `"dotted"` adds a dotted underline + help cursor. */
  wrap?: boolean | "dotted";
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const isStructured = (p: TooltipBodyProps) =>
  Boolean(p.title || p.aside || p.kicker || p.footer || p.content);

/** The visual body. Exported for stories and for delegated layers that position it themselves. */
export function TooltipBody({
  kicker,
  title,
  aside,
  label,
  footer,
  content,
}: TooltipBodyProps) {
  if (content) return <>{content}</>;
  if (!title && !aside && !kicker && !footer)
    return <div className={s.label}>{label}</div>;
  return (
    <>
      {kicker || title || aside ? (
        <div className={s.header}>
          <div className={s.headerMain}>
            {kicker ? <div className={s.kicker}>{kicker}</div> : null}
            {title ? <div className={s.title}>{title}</div> : null}
          </div>
          {aside ? <div className={s.aside}>{aside}</div> : null}
        </div>
      ) : null}
      {label ? <div className={s.text}>{label}</div> : null}
      {footer ? <div className={s.footer}>{footer}</div> : null}
    </>
  );
}

/** Where `TooltipAbove` renders: undefined outside a tooltip, null until the tooltip's place for it is mounted. */
const AboveContext = createContext<HTMLElement | null | undefined>(undefined);

/** A dark tab growing out of the card's top edge: the title of what it explains (a formula). Outside a tooltip it stays in place. */
export function TooltipAbove({ children }: { children: ReactNode }) {
  const place = useContext(AboveContext);
  const tab = (
    <div className={s.tab} data-surface="night">
      {children}
    </div>
  );
  if (place === undefined) return tab;
  return place && createPortal(tab, place);
}

/** The floating card surface: same look everywhere. `compact` is the one-line hint density. */
export function TooltipSurface({
  compact,
  className,
  style,
  children,
  ref,
  ...rest
}: {
  compact?: boolean;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
} & Record<string, unknown>) {
  return (
    <div
      ref={ref}
      {...rest}
      className={cx(s.surface, compact && s.compact, className)}
      style={style}
    >
      {children}
    </div>
  );
}

export function Tooltip({
  children,
  size,
  width,
  maxHeight,
  placement = "top",
  openDelay,
  closeDelay,
  interactive,
  withArrow = true,
  disabled,
  wrap,
  open: controlledOpen,
  onOpenChange,
  ...body
}: TooltipProps) {
  const structured = isStructured(body);
  const resolvedSize = size ?? (structured ? "md" : "compact");
  const compact = resolvedSize === "compact";
  const hoverable = interactive ?? !compact;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const open = controlledOpen ?? uncontrolledOpen;
  const setOpen = (next: boolean) => {
    setUncontrolledOpen(next);
    onOpenChange?.(next);
  };
  const arrowRef = useRef<SVGSVGElement>(null);
  const [availableHeight, setAvailableHeight] = useState<number>();
  const aboveRef = useRef<HTMLDivElement>(null);
  const [above, setAbove] = useState<HTMLDivElement | null>(null);

  const {
    refs,
    floatingStyles,
    context,
    placement: side,
  } = useFloating({
    open: open && !disabled,
    onOpenChange: setOpen,
    placement,
    whileElementsMounted: autoUpdate,
    middleware: [
      offset(withArrow ? 9 : 6),
      flip({ padding: 8 }),
      shift({ padding: 8 }),
      sizeMiddleware({
        padding: 8,
        // The tab on the card takes its part of the free height.
        apply: ({ availableHeight: h }) =>
          setAvailableHeight(h - (aboveRef.current?.offsetHeight ?? 0)),
      }),
      withArrow ? arrow({ element: arrowRef }) : null,
    ],
  });

  const hover = useHover(context, {
    mouseOnly: true,
    delay: {
      open: openDelay ?? (compact ? 120 : 300),
      close: closeDelay ?? (hoverable ? 150 : 0),
    },
    handleClose: hoverable ? safePolygon({ blockPointerEvents: false }) : null,
  });
  const focus = useFocus(context);
  const click = useClick(context, { ignoreMouse: true });
  const dismiss = useDismiss(context);
  const role = useRole(context, { role: hoverable ? "dialog" : "tooltip" });
  const { getReferenceProps, getFloatingProps } = useInteractions([
    hover,
    focus,
    click,
    dismiss,
    role,
  ]);
  const { isMounted, styles: transition } = useTransitionStyles(context, {
    duration: { open: 120, close: 80 },
    initial: { opacity: 0, transform: "translateY(2px)" },
  });

  const trigger =
    wrap || !isValidElement(children) ? (
      <span className={cx(s.trigger, wrap === "dotted" && s.dotted)}>
        {children}
      </span>
    ) : (
      children
    );
  const triggerProps = (trigger as ReactElement<Record<string, unknown>>).props;
  // The trigger may carry a ref of its own (it also opens a Popover).
  const ref = useMergeRefs([
    refs.setReference,
    triggerProps.ref as Ref<Element> | undefined,
  ]);
  const reference = cloneElement(
    trigger as ReactElement<Record<string, unknown>>,
    getReferenceProps({ ...triggerProps, ref }),
  );

  const placeRef = useMergeRefs([aboveRef, setAbove]);
  const maxW = width ?? WIDTH[resolvedSize];
  const maxWidth = `min(${maxW}px, calc(100vw - 16px))`;
  const maxH = Math.min(maxHeight ?? 520, availableHeight ?? 520);

  return (
    <>
      {reference}
      {isMounted && !disabled ? (
        <FloatingPortal>
          <div
            ref={refs.setFloating}
            className={s.positioner}
            style={floatingStyles}
            {...getFloatingProps()}
          >
            <div
              ref={placeRef}
              className={s.above}
              style={{ ...transition, maxWidth }}
            />
            <TooltipSurface
              compact={compact}
              style={{ ...transition, maxWidth, width: "max-content" }}
            >
              <div className={s.scroll} style={{ maxHeight: maxH }}>
                <AboveContext value={above}>
                  <TooltipBody {...body} />
                </AboveContext>
              </div>
              {withArrow ? (
                <FloatingArrow
                  ref={arrowRef}
                  context={context}
                  className={s.arrow}
                  data-side={side.split("-")[0]}
                  width={12}
                  height={6}
                  strokeWidth={1}
                />
              ) : null}
            </TooltipSurface>
          </div>
        </FloatingPortal>
      ) : null}
    </>
  );
}
