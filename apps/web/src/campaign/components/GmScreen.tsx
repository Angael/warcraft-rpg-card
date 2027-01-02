/**
 * Why: the GM's screen ("Zasłona Mistrza Gry"), the folding card that stands on a real table: three leaves of painted
 * board at the bottom of the page, with what the players do not see yet lying on it as paper cards. Left leaf: stacks of
 * blank creatures pinned to its top, one click takes one off, and under them the rules and the search (RuleCrib). Middle
 * leaf: the hidden creatures. Right leaf: the GM's tools (`side`: GmHelpers).
 * The side leaves are each half of the middle one, so folded they meet and show the picture on the players' side. The tab
 * cut out of the top edge folds the screen; pulled, it and the whole top edge set
 * how much of the page the screen covers (screenResize). Both are remembered in this browser.
 * Its height never depends on what is on it: the leaves scroll, so nothing moves when a creature is added.
 * Designed for a GM on a 1080p desktop browser, wider than the board; under 900px the leaves lie one under another and
 * scroll as one.
 * Portalled to <body>; it keeps room under the board, so nothing stays covered.
 * Use in: GmBoard only. Keep out: the list and dragging (GmBoard), what a row shows (ParticipantRow).
 */
import { PlainButton, ScrollShade, Tooltip, cx } from "@/ui";
import { MAX_NPCS } from "@wrpg/campaign";
import { ChevronDown, GripHorizontal, Plus } from "lucide-react";
import {
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  type RefObject,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal, flushSync } from "react-dom";
import { DEFAULT_NAMES } from "../addCreature";
import s from "./GmScreen.module.css";
import { type CreatureKind, KIND_ICONS } from "./Portrait";
import { RuleCrib } from "./RuleCrib";
import { FREE_ABOVE, MIN_HEIGHT, createScreenResize } from "./screenResize";

const OPEN_KEY = "wrpg:gm-bench-open";
const HEIGHT_KEY = "wrpg:gm-screen-height";
const KEY_STEP = 48;

const read = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const remember = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Not remembered: it still works.
  }
};

export const useScreenOpen = () => {
  const [open, setOpen] = useState(() => read(OPEN_KEY) !== "0");
  const change = (next: boolean) => {
    setOpen(next);
    remember(OPEN_KEY, next ? "1" : "0");
  };
  return [open, change] as const;
};

/** How high the GM pulled it (px). Null = never touched: the height comes from CSS. */
const useScreenHeight = () => {
  const [height, setHeight] = useState(
    () => Number.parseInt(read(HEIGHT_KEY) ?? "", 10) || null,
  );
  const change = (next: number) => {
    setHeight(next);
    remember(HEIGHT_KEY, String(Math.round(next)));
  };
  return [height, change] as const;
};

/** Stands the screen above a bottom tab bar, and keeps room under the board for it. Whatever is scrolled to by the
 * keyboard stops above it, not behind it. */
const useScreenFrame = (
  board: RefObject<HTMLDivElement | null>,
  screen: RefObject<HTMLDivElement | null>,
  open: boolean,
) => {
  useLayoutEffect(() => {
    const fit = () => {
      const area = board.current;
      const panel = screen.current;
      if (!area || !panel) return;
      // Above the phone's tab bar, when there is one.
      const bar = document.querySelector("[data-bottom-bar]");
      panel.style.bottom = `${bar ? bar.getBoundingClientRect().height : 0}px`;
      const seen = open
        ? panel.offsetHeight
        : Number.parseFloat(
            getComputedStyle(panel).getPropertyValue("--folded-height"),
          );
      area.style.paddingBottom = `${seen + 24}px`;
      document.documentElement.style.scrollPaddingBottom = `${seen + 12}px`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    if (screen.current) observer.observe(screen.current);
    window.addEventListener("resize", fit);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", fit);
      document.documentElement.style.scrollPaddingBottom = "";
    };
  }, [board, screen, open]);
};

const KINDS: CreatureKind[] = ["enemy", "npc", "ally"];
const ADD_LABELS: Record<CreatureKind, string> = {
  enemy: "Dodaj wroga",
  npc: "Dodaj NPC",
  ally: "Dodaj sojusznika",
};

/** A stack of blank creatures. The button itself never moves, only its top card. */
function Stack({ kind, onAdd }: { kind: CreatureKind; onAdd?: () => void }) {
  const Icon = KIND_ICONS[kind];
  return (
    <Tooltip
      label={`W kampanii mieści się ${MAX_NPCS} istot`}
      disabled={!!onAdd}
    >
      <PlainButton
        className={s.stack}
        data-kind={kind}
        aria-label={ADD_LABELS[kind]}
        aria-disabled={!onAdd || undefined}
        onClick={onAdd}
      >
        <span className={s.card}>
          <span className={s.picture}>
            <Icon size={17} aria-hidden />
          </span>
          <span className={s.kind}>{DEFAULT_NAMES[kind]}</span>
          <Plus size={15} aria-hidden className={s.plus} />
        </span>
      </PlainButton>
    </Tooltip>
  );
}

export function GmScreen({
  open,
  onOpenChange,
  board,
  screenRef,
  onAdd,
  side,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** What it keeps room under. */
  board: RefObject<HTMLDivElement | null>;
  /** The whole screen. While something is held (rowDrag): `data-peek`, it can go behind the screen, and a
   * folded one opens a crack; `data-reveal`, it can go onto the table; `data-target`, "screen" or "table", it would now.
   * The side it can go to lights up, all of it: no labels. */
  screenRef: RefObject<HTMLDivElement | null>;
  /** Adds one creature. Absent = no room for another. */
  onAdd?: (kind: CreatureKind) => void;
  /** The right leaf: the GM's tools. It fills the leaf and scrolls when the leaf is too low for it. */
  side?: ReactNode;
  children: ReactNode;
}) {
  useScreenFrame(board, screenRef, open);
  const [height, setHeight] = useScreenHeight();

  const settle = (isOpen: boolean, next: number | null) =>
    flushSync(() => {
      if (next !== null) setHeight(next);
      if (isOpen !== open) onOpenChange(isOpen);
    });
  const latest = useRef({ open, settle });
  latest.current = { open, settle };
  const [resize] = useState(() =>
    createScreenResize({
      screen: () => screenRef.current,
      isOpen: () => latest.current.open,
      onSettle: (...now) => latest.current.settle(...now),
    }),
  );
  const pull = (event: PointerEvent<HTMLElement>) =>
    resize.onPointerDown(event.nativeEvent, event.currentTarget);
  /** The arrows do what pulling does. */
  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowUp: KEY_STEP, ArrowDown: -KEY_STEP }[event.key];
    const leaves =
      screenRef.current?.querySelector<HTMLElement>("[data-leaves]");
    if (!step || !leaves) return;
    event.preventDefault();
    if (!open) return step > 0 ? onOpenChange(true) : undefined;
    const next = leaves.offsetHeight + step;
    if (next < MIN_HEIGHT) onOpenChange(false);
    else setHeight(Math.min(window.innerHeight - FREE_ABOVE, next));
  };
  const edge = <span className={s.edge} aria-hidden onPointerDown={pull} />;

  return createPortal(
    <>
      <div
        ref={screenRef}
        className={s.screen}
        style={
          height ? ({ "--height": `${height}px` } as CSSProperties) : undefined
        }
        data-surface="night"
        data-open={open || undefined}
      >
        <h2 className={s.heading}>
          <PlainButton
            className={s.tab}
            aria-expanded={open}
            aria-keyshortcuts="ArrowUp ArrowDown"
            onPointerDown={pull}
            onKeyDown={onKeyDown}
            onClick={({ detail }) => {
              if (!detail || !resize.isPullEnd()) onOpenChange(!open);
            }}
          >
            <GripHorizontal size={16} className={s.grip} aria-hidden />
            Zasłona Mistrza Gry
            <ChevronDown size={18} className={s.chevron} aria-hidden />
          </PlainButton>
        </h2>
        {/* Rendered also when folded: what is typed in it stays. */}
        <div className={s.leaves} data-leaves inert={!open}>
          <ScrollShade className={s.whole} scrollerClassName={s.wholeScroller}>
            <div className={s.fold}>
              <div className={cx(s.leaf, s.left)} data-turn="1">
                <div className={s.face}>
                  <section
                    className={s.stacks}
                    aria-label="Dodaj istoty"
                    data-surface="day"
                  >
                    {KINDS.map((kind) => (
                      <Stack
                        key={kind}
                        kind={kind}
                        onAdd={onAdd && (() => onAdd(kind))}
                      />
                    ))}
                  </section>
                  <RuleCrib scrollerClassName={s.part} />
                </div>
                <span className={s.cover} aria-hidden />
                {edge}
              </div>
              <div className={cx(s.leaf, s.middle)}>
                <ScrollShade className={s.list} scrollerClassName={s.part}>
                  <div className={s.order}>{children}</div>
                </ScrollShade>
                {edge}
              </div>
              <div className={cx(s.leaf, s.right)} data-turn="-1">
                <div className={s.face}>
                  <ScrollShade
                    className={s.list}
                    scrollerClassName={cx(s.part, s.filled)}
                  >
                    <div className={s.side}>{side}</div>
                  </ScrollShade>
                </div>
                <span className={s.cover} aria-hidden />
                {edge}
              </div>
            </div>
          </ScrollShade>
        </div>
      </div>
      {/* Everything the players see, lit: it lies behind the screen, over the whole page. */}
      <div className={s.tableLight} aria-hidden />
    </>,
    document.body,
  );
}
