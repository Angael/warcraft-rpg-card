/**
 * Why: calling creatures is the great moment of a summoner. A spark leaves the words that called them, a circle opens
 * in the dark, the creatures rise out of it and fly to their cards on the companions tab, which has opened meanwhile.
 * A click or any key ends it at once. With less motion the tab just opens on the new cards.
 * Use in: App, once: it outlives the change of the tab. Started by `summon` (./summoning), which has already saved them.
 */
import { TAB_TO_PATH } from "@/components/shell/sheetPaths";
import { lessMotion } from "@/lib/lessMotion";
import { useCharacterStore } from "@/store/characterStore";
import { Button, closeToast, showToast, toneVar } from "@/ui";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router";
import { CompanionPortrait } from "../CompanionDetails";
import { MagicCircle } from "./MagicCircle";
import s from "./SummoningRitual.module.css";
import {
  type Summoning,
  endSummoning,
  lightOf,
  useSummoning,
} from "./summoning";

/** Moments of the ritual in ms: the page is dark enough to change the tab, the creatures leave the circle. */
const DARK = 520;
const LEAVE = 2050;
const FLIGHT = 640;
const BETWEEN = 90;
/** More than this would not fit in the circle; the rest just wait on their cards. */
const SHOWN = 6;

const TOAST = "summoned";

/** Where sparks rise in the circle (% of its width), how long each takes and how late it starts (ms). */
const SPARKS = [
  [12, 1500, 0],
  [21, 1150, 420],
  [29, 1700, 160],
  [36, 1250, 640],
  [42, 1600, 300],
  [48, 1050, 80],
  [54, 1450, 520],
  [61, 1200, 220],
  [67, 1650, 700],
  [74, 1300, 120],
  [81, 1550, 460],
  [89, 1200, 260],
] as const;

/** Only on the companions tab: the battle view has cards of the same creatures, gone once the tab changes. */
const cardOf = (id: string) =>
  document.querySelector<HTMLElement>(
    `[data-companion-board] [data-companion="${id}"]`,
  );

/** Runs `then` once the new cards are on the page. */
const whenCardsStand = (
  ids: string[],
  then: (cards: HTMLElement[]) => void,
) => {
  let frame = 0;
  const look = () => {
    const cards = ids.flatMap((id) => cardOf(id) ?? []);
    if (cards.length === ids.length) then(cards);
    else frame = requestAnimationFrame(look);
  };
  frame = requestAnimationFrame(look);
  return () => cancelAnimationFrame(frame);
};

const announce = ({ creature, ids }: Summoning) =>
  showToast({
    id: TOAST,
    tone: "success",
    title: `Przywołano: ${ids.length > 1 ? `${ids.length} × ` : ""}${creature.name}`,
    autoClose: 8000,
    message: (
      <Button
        size="compact-sm"
        variant="light"
        onClick={() => {
          const { removeCompanion } = useCharacterStore.getState();
          for (const id of ids) removeCompanion(id);
          closeToast(TOAST);
        }}
      >
        Cofnij
      </Button>
    ),
  });

function Ritual({ summoning }: { summoning: Summoning }) {
  const { creature, ids, from } = summoning;
  const navigate = useNavigate();
  const go = useRef(navigate);
  go.current = navigate;
  const circle = useRef<HTMLDivElement>(null);
  const flyers = useRef<HTMLDivElement>(null);
  const [isLeaving, setLeaving] = useState(false);
  const isStill = lessMotion();

  useEffect(() => {
    const running: Animation[] = [];
    const timers: number[] = [];
    let stopLooking = () => {};
    let hasLeft = false;
    const at = (moment: number, what: () => void) =>
      timers.push(window.setTimeout(what, moment));

    const openTab = (then: (cards: HTMLElement[]) => void) => {
      if (hasLeft) return;
      hasLeft = true;
      go.current(TAB_TO_PATH.companions);
      stopLooking = whenCardsStand(ids, (cards) => {
        cards[0]?.scrollIntoView?.({ block: "start" });
        then(cards);
      });
    };
    const end = () => {
      announce(summoning);
      endSummoning();
    };

    /** Off to its card: up in an arc, then into the portrait, which takes the blow. */
    const fly = (flyer: HTMLElement, card: HTMLElement, delay: number) => {
      const portrait =
        card.querySelector<HTMLElement>("[data-portrait]") ?? card;
      const start = flyer.getBoundingClientRect();
      const goal = portrait.getBoundingClientRect();
      const x = goal.left + goal.width / 2 - start.left - start.width / 2;
      const y = goal.top + goal.height / 2 - start.top - start.height / 2;
      const scale = goal.width / start.width;
      running.push(
        flyer.animate(
          [
            {
              transform: "none",
              opacity: 1,
              easing: "cubic-bezier(0.3, 0, 0.6, 1)",
            },
            {
              transform: `translate(${x * 0.3}px, ${Math.min(0, y * 0.3) - 46}px) scale(${(1 + scale) / 2})`,
              opacity: 1,
              offset: 0.42,
              easing: "cubic-bezier(0.5, 0, 0.9, 0.6)",
            },
            {
              transform: `translate(${x}px, ${y}px) scale(${scale})`,
              opacity: 1,
              offset: 0.96,
            },
            {
              transform: `translate(${x}px, ${y}px) scale(${scale})`,
              opacity: 0,
            },
          ],
          { duration: FLIGHT, delay, fill: "both" },
        ),
      );
    };
    /** The card is not there until its creature lands on it. */
    const land = (card: HTMLElement, delay: number) => {
      running.push(
        card.animate([{ opacity: 0 }, { opacity: 0 }], { duration: delay }),
        card.animate(
          [
            { opacity: 0, transform: "scale(0.94)" },
            { opacity: 1, transform: "scale(1.025)", offset: 0.45 },
            { opacity: 1, transform: "none" },
          ],
          { duration: 460, delay, easing: "ease-out" },
        ),
      );
    };
    const landing = (index: number) =>
      FLIGHT * 0.94 + Math.min(index, SHOWN) * BETWEEN;

    if (isStill || !circle.current?.animate) {
      openTab(end);
    } else {
      const began = performance.now();
      at(DARK, () =>
        openTab((cards) => {
          const left = Math.max(0, LEAVE - (performance.now() - began));
          cards.forEach((card, i) => land(card, left + landing(i)));
          at(left, () => {
            setLeaving(true);
            [...(flyers.current?.children ?? [])].forEach((flyer, i) => {
              // Looked up again: the page may have drawn its cards anew since.
              const card = cardOf(ids[i] ?? "");
              if (card) fly(flyer as HTMLElement, card, i * BETWEEN);
            });
          });
          at(left + landing(cards.length - 1) + 420, end);
        }),
      );
    }

    const skip = (event: Event) => {
      // The key that called them, still held down.
      if (event instanceof KeyboardEvent && event.repeat) return;
      for (const animation of running) animation.cancel();
      for (const timer of timers) window.clearTimeout(timer);
      openTab(() => {});
      end();
    };
    window.addEventListener("keydown", skip);
    window.addEventListener("pointerdown", skip);
    return () => {
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
      for (const timer of timers) window.clearTimeout(timer);
      // After a skip the tab still has to scroll to the cards.
      if (useSummoning.getState().now) stopLooking();
    };
  }, [ids, isStill, summoning]);

  if (isStill) return null;
  return createPortal(
    <div
      ref={circle}
      className={s.ritual}
      data-surface="night"
      data-leaving={isLeaving || undefined}
      aria-hidden
      style={
        {
          "--light": toneVar(lightOf(creature)),
          "--from-x": `${from.x}px`,
          "--from-y": `${from.y}px`,
        } as CSSProperties
      }
    >
      <span className={s.dark} />
      <span className={s.spark} />
      <div className={s.stage}>
        <MagicCircle className={s.circle} />
        <span className={s.beam} />
        <span className={s.flash} />
        <div className={s.sparks}>
          {SPARKS.map(([left, length, late]) => (
            <span
              key={left}
              style={{
                left: `${left}%`,
                animationDuration: `${length}ms`,
                animationDelay: `${700 + late}ms`,
              }}
            />
          ))}
        </div>
        <div
          ref={flyers}
          className={s.creatures}
          style={{ "--many": Math.min(ids.length, SHOWN) } as CSSProperties}
        >
          {ids.slice(0, SHOWN).map((id, i) => (
            <div key={id} className={s.flyer}>
              <div
                className={s.riser}
                style={{ animationDelay: `${880 + i * 110}ms` }}
              >
                <CompanionPortrait
                  image={creature.image}
                  className={s.portrait}
                />
              </div>
            </div>
          ))}
        </div>
        <p className={s.name}>
          {ids.length > 1 ? <span>{ids.length} ×</span> : null} {creature.name}
        </p>
      </div>
    </div>,
    document.body,
  );
}

export function SummoningRitual() {
  const summoning = useSummoning((state) => state.now);
  return summoning ? (
    <Ritual key={summoning.ids[0]} summoning={summoning} />
  ) : null;
}
