/**
 * Why: the GM's screen, as the folding one that stands on a real table: a night-dark panel at the bottom of the page
 * with the creatures (and materials) the players do not see yet. It burns with the embers of the XP award, and its
 * rune ring holds the number of hidden creatures, so it cannot be mistaken for the table.
 * The title folds and unfolds it (remembered in this browser); the body scrolls on its own. The add buttons lie on the
 * bottom edge, which never moves: one can be pressed five times in a row for five creatures.
 * Portalled to <body>, lined up with the board; it keeps room under the board, so nothing stays covered.
 * Use in: GmBoard only. Keep out: the list and dragging (GmBoard), what a row shows (ParticipantRow).
 */
import { PlainButton, Tooltip } from "@/ui";
import { MAX_NPCS } from "@wrpg/campaign";
import { ChevronDown, Plus } from "lucide-react";
import {
  type ReactNode,
  type Ref,
  type RefObject,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { DEFAULT_NAMES } from "../addCreature";
import s from "./GmScreen.module.css";
import { type CreatureKind, KIND_ICONS } from "./Portrait";
import { type GmScreenScene, startGmScreenScene } from "./gmScreenScene";

const OPEN_KEY = "wrpg:gm-bench-open";
const readOpen = () => {
  try {
    return localStorage.getItem(OPEN_KEY) !== "0";
  } catch {
    return true;
  }
};
export const useScreenOpen = () => {
  const [open, setOpen] = useState(readOpen);
  const toggle = () => {
    setOpen(!open);
    try {
      localStorage.setItem(OPEN_KEY, open ? "0" : "1");
    } catch {
      // Not remembered: it still opens and closes.
    }
  };
  return [open, toggle] as const;
};

/** Lines the fixed screen up with the board (and above a bottom tab bar), and keeps room under the board for it.
 * Whatever is scrolled to by the keyboard stops above it, not behind it. */
const useScreenFrame = (
  board: RefObject<HTMLDivElement | null>,
  screen: RefObject<HTMLDivElement | null>,
) => {
  useLayoutEffect(() => {
    const fit = () => {
      const area = board.current;
      const panel = screen.current;
      if (!area || !panel) return;
      const { left, width } = area.getBoundingClientRect();
      // Above the phone's tab bar, when there is one.
      const bar = document.querySelector("[data-bottom-bar]");
      panel.style.left = `${left}px`;
      panel.style.width = `${width}px`;
      panel.style.bottom = `${bar ? bar.getBoundingClientRect().height : 0}px`;
      area.style.paddingBottom = `${panel.offsetHeight + 24}px`;
      document.documentElement.style.scrollPaddingBottom = `${panel.offsetHeight + 12}px`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    if (board.current) observer.observe(board.current);
    if (screen.current) observer.observe(screen.current);
    window.addEventListener("resize", fit);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", fit);
      document.documentElement.style.scrollPaddingBottom = "";
    };
  }, [board, screen]);
};

/** The XP award's ring, small: rune ticks around how many creatures wait behind the screen. */
function RuneRing({ count }: { count: number }) {
  return (
    <span className={s.ring} aria-hidden>
      <svg viewBox="0 0 48 48" className={s.runes}>
        <title>Runy</title>
        <circle cx="24" cy="24" r="22.5" className={s.rim} />
        <circle cx="24" cy="24" r="19.5" pathLength="60" className={s.ticks} />
        <circle cx="24" cy="24" r="15.5" className={s.rim} />
      </svg>
      {/* A new number stamps in, like a level reached. */}
      <span key={count} className={s.count}>
        {count}
      </span>
    </span>
  );
}

const KINDS: CreatureKind[] = ["enemy", "npc", "ally"];
const ADD_LABELS: Record<CreatureKind, string> = {
  enemy: "Dodaj wroga",
  npc: "Dodaj NPC",
  ally: "Dodaj sojusznika",
};

export function GmScreen({
  open,
  onToggle,
  count,
  isTarget,
  board,
  screenRef,
  headingRef,
  burstAt,
  onAdd,
  children,
}: {
  open: boolean;
  onToggle: () => void;
  /** Hidden creatures. */
  count: number;
  /** The row being dragged would land here. */
  isTarget: boolean;
  /** What it is lined up with. */
  board: RefObject<HTMLDivElement | null>;
  screenRef: RefObject<HTMLDivElement | null>;
  /** The title is the border between the two lists for the drag. */
  headingRef: Ref<HTMLHeadingElement>;
  /** Filled with a function that throws sparks along a row. */
  burstAt: RefObject<((box: DOMRect) => void) | null>;
  /** Adds one creature. Absent = no room for another. */
  onAdd?: (kind: CreatureKind) => void;
  children: ReactNode;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useScreenFrame(board, screenRef);

  useEffect(() => {
    if (
      !open ||
      !canvas.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const scene: GmScreenScene = startGmScreenScene(canvas.current);
    burstAt.current = scene.burst;
    return () => {
      burstAt.current = null;
      scene.stop();
    };
  }, [open, burstAt]);

  return createPortal(
    <div
      ref={screenRef}
      className={s.screen}
      data-surface="night"
      data-open={open || undefined}
      data-target={isTarget || undefined}
    >
      <canvas ref={canvas} className={s.embers} aria-hidden />
      <h2 ref={headingRef} className={s.heading}>
        <PlainButton className={s.head} aria-expanded={open} onClick={onToggle}>
          <RuneRing count={count} />
          <span className={s.titles}>
            <span className={s.title}>Ekran mistrza</span>
            <span className={s.note}>Gracze tego nie widzą</span>
          </span>
          <ChevronDown size={20} className={s.chevron} aria-hidden />
        </PlainButton>
      </h2>
      <div className={s.bodyFrame}>
        {/* Rendered also when folded: TableBoard keeps its portal in it. */}
        <div className={s.inner} inert={!open}>
          <div className={s.body}>{children}</div>
          <div className={s.adders}>
            {KINDS.map((kind) => {
              const Icon = KIND_ICONS[kind];
              return (
                <Tooltip
                  key={kind}
                  label={
                    onAdd
                      ? "Kliknij tyle razy, ile potrzebujesz. Nazwiesz później."
                      : `W kampanii mieści się ${MAX_NPCS} istot`
                  }
                  openDelay={600}
                >
                  <PlainButton
                    className={s.add}
                    data-kind={kind}
                    aria-label={ADD_LABELS[kind]}
                    aria-disabled={!onAdd || undefined}
                    onClick={() => onAdd?.(kind)}
                  >
                    <Plus size={15} aria-hidden className={s.plus} />
                    <Icon size={17} aria-hidden className={s.addIcon} />
                    {DEFAULT_NAMES[kind]}
                  </PlainButton>
                </Tooltip>
              );
            })}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
