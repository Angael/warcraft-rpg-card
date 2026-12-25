/**
 * Why: everybody on the fight bar is one element for the whole fight, standing at `--x`. When the turn passes, a CSS
 * transition takes each one place up, from wherever it is at that moment, so quick turns never jump. CSS cannot do one
 * thing: whoever has played goes round to the end of the queue. That is here: out to the left, in from the right.
 * Use in: FightBar. Keep out: rows of the table (rowMotion), how a token looks (FightBar.module.css).
 */
import { lessMotion } from "@/lib/lessMotion";
import { type RefObject, useLayoutEffect, useRef } from "react";

const ROUND_TRIP = 620;
/** Of the way round: gone on the left, about to come on the right. */
const GONE = 0.38;
const EASE = "cubic-bezier(0.22, 0.9, 0.24, 1)";
const COMES_FROM = 44;

/** The places now, by token: 0 = on turn, null = not shown. Only while `mode` stays "fight" somebody goes
 * round; otherwise everybody slides, wherever they go. */
export const useTokenMotion = (
  rail: RefObject<HTMLElement | null>,
  mode: string,
  places: ReadonlyMap<string, number | null>,
) => {
  const seen = useRef({ mode, places });
  const trips = useRef(new Map<string, Animation>());
  useLayoutEffect(() => {
    const before = seen.current;
    seen.current = { mode, places };
    const box = rail.current;
    if (!box || before.places === places || lessMotion()) return;
    for (const token of box.querySelectorAll<HTMLElement>("[data-token]")) {
      const id = token.dataset.token ?? "";
      const was = before.places.get(id);
      const now = places.get(id);
      if (was === undefined || was === now) continue;
      const running = trips.current.get(id);
      const isUnderWay = running?.playState === "running";
      const style = getComputedStyle(token);
      // Registered as a length: resolved, and without the transition.
      const x = Number.parseFloat(style.getPropertyValue("--x"));
      const from = style.translate;
      const { opacity } = style;
      const goesRound =
        mode === "fight" &&
        before.mode === mode &&
        typeof now === "number" &&
        (was === null || (was === 0 && now > 0) || now > was + 1);
      if (!goesRound && !isUnderWay) continue;
      const isGone =
        was === null || Number(opacity) < 0.1 || (isUnderWay && now !== 0);
      const arrival = [
        { translate: `${x + COMES_FROM}px 0`, opacity: 0 },
        { translate: `${x}px 0`, opacity: 1 },
      ];
      running?.cancel();
      if (typeof now !== "number") continue;
      const trip =
        now === 0
          ? token.animate(
              [
                { translate: from, opacity },
                { translate: `${x}px 0`, opacity: 1 },
              ],
              { duration: 480, easing: EASE },
            )
          : isGone
            ? token.animate(arrival, {
                duration: 380,
                easing: EASE,
                // The mark of a new round lets the queue pass first.
                delay: was === null ? 150 : 0,
                fill: "backwards",
              })
            : token.animate(
                [
                  { translate: from, opacity: 1, easing: "ease-in" },
                  {
                    translate: `${Number.parseFloat(from) - 34}px 0`,
                    opacity: 0,
                    offset: GONE,
                    easing: "step-end",
                  },
                  { ...arrival[0], offset: GONE + 0.01, easing: EASE },
                  { ...arrival[1], offset: 1 },
                ],
                { duration: ROUND_TRIP },
              );
      trips.current.set(id, trip);
    }
  });
};
