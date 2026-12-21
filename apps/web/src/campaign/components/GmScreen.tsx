/**
 * Why: the GM's screen, as the folding one that stands on a real table: a middle leaf and two doors of dark leather,
 * hinged in brass, at the bottom of the page, with what the players do not see yet. Folding, the doors swing shut over
 * the middle leaf like a wardrobe's while the whole screen flies down, until only its crest shows; unfolding is the
 * same backwards. Left leaf: adding creatures (the buttons never move, so
 * one can be pressed five times for five creatures). Middle leaf: the hidden creatures. Right leaf: the GM's
 * materials (`side`). A crest on its top edge holds the number of hidden creatures and folds it away (remembered in
 * this browser). Embers of the XP award drift behind it, sparks fly where a creature is added or hidden.
 * Designed for a GM on a 1080p desktop browser; under 900px the leaves stack.
 * Portalled to <body>, lined up with the board; it keeps room under the board, so nothing stays covered.
 * Use in: GmBoard only. Keep out: the list and dragging (GmBoard), what a row shows (ParticipantRow).
 */
import { PlainButton, Tooltip, cx } from "@/ui";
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

/** What stays in sight of a folded screen: the crest and the top of the shut doors (GmScreen.module.css). */
const FOLDED_HEIGHT = 58;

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
  open: boolean,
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
      // Folded, it flies down and only its crest stays in sight.
      const seen = open ? panel.offsetHeight : FOLDED_HEIGHT;
      area.style.paddingBottom = `${seen + 24}px`;
      document.documentElement.style.scrollPaddingBottom = `${seen + 12}px`;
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
  }, [board, screen, open]);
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
  side,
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
  /** The right leaf: what else lies behind the screen (the GM's materials). */
  side?: ReactNode;
  children: ReactNode;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useScreenFrame(board, screenRef, open);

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
        <PlainButton
          className={s.crest}
          aria-expanded={open}
          onClick={onToggle}
        >
          <RuneRing count={count} />
          <span className={s.title}>Za parawanem</span>
          <span className={s.note}>Gracze tego nie widzą</span>
          <ChevronDown size={18} className={s.chevron} aria-hidden />
        </PlainButton>
      </h2>
      {/* Rendered also when folded: TableBoard keeps its portal in it. */}
      <div className={s.inner} inert={!open}>
        <div className={s.leaves}>
          <section
            className={cx(s.leaf, s.door)}
            data-leaf="adders"
            aria-label="Dodaj istoty"
          >
            <div className={s.face}>
              <p className={s.leafTitle}>Na walkę</p>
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
                        <Icon size={17} aria-hidden className={s.addIcon} />
                        <span className={s.addName}>{DEFAULT_NAMES[kind]}</span>
                        <Plus size={16} aria-hidden className={s.plus} />
                      </PlainButton>
                    </Tooltip>
                  );
                })}
              </div>
              <p className={s.addHint}>
                {onAdd
                  ? "Klikaj tyle razy, ile trzeba. Nazwiesz je później."
                  : `W kampanii mieści się ${MAX_NPCS} istot.`}
              </p>
            </div>
            <span className={s.back} aria-hidden />
          </section>
          <div className={cx(s.leaf, s.body)} data-leaf="hidden">
            {children}
          </div>
          <div className={cx(s.leaf, s.door)} data-leaf="side">
            <div className={s.face}>{side}</div>
            <span className={s.back} aria-hidden />
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
