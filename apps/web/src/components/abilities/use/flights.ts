/**
 * Why: the price flies from what was pressed to its resource (and back on undo), on a copy above the page, so nothing
 * is laid out again.
 * Use in: UseButton.
 * Keep out: how the button itself changes (Use.module.css).
 */
import { RESOURCE_VISUALS } from "@/components/shared/resourceVisuals";
import type { ResourceKey } from "@/components/shared/resourceVisuals";
import type { Pool } from "@/domain/abilities/things/things";
import type { Paid } from "@/domain/abilities/use/applyUse";
import { lessMotion } from "@/lib/lessMotion";
import { toneVar } from "@/ui";
import s from "./Use.module.css";

const FLIGHT = 520;

const middle = (el: Element) => {
  const box = el.getBoundingClientRect();
  return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
};

const fly = (
  flyer: HTMLElement,
  from: Element,
  to: Element,
  duration = FLIGHT,
) => {
  if (lessMotion()) return;
  const a = middle(from);
  const b = middle(to);
  // Sideways evenly, up with a throw: together an arc.
  const outer = document.createElement("div");
  outer.className = s.flyer ?? "";
  outer.inert = true;
  outer.setAttribute("aria-hidden", "true");
  outer.append(flyer);
  document.body.append(outer);
  outer.animate([{ translate: `${a.x}px 0` }, { translate: `${b.x}px 0` }], {
    duration,
    easing: "cubic-bezier(0.4, 0, 0.5, 1)",
    fill: "forwards",
  });
  flyer
    .animate(
      [
        { translate: `-50% calc(${a.y}px - 50%)`, scale: 0.7, opacity: 0 },
        { opacity: 1, scale: 1.25, offset: 0.2 },
        { opacity: 1, offset: 0.85 },
        { translate: `-50% calc(${b.y}px - 50%)`, scale: 0.75, opacity: 0.2 },
      ],
      { duration, easing: "cubic-bezier(0.3, 0, 0.2, 1)", fill: "forwards" },
    )
    .finished.finally(() => outer.remove());
};

/** The pool's own place on the screen: the sidebar, or the strip on a phone. */
const placeOf = (pool: Pool) =>
  [
    ...document.querySelectorAll(`[data-renewal-pool="${CSS.escape(pool)}"]`),
  ].find((el) => el.getClientRects().length);

const VISUALS: Partial<Record<Pool, ResourceKey>> = {
  health: "health",
  energy: "energy",
  rage: "rage",
  stamina: "stamina",
  triumph: "triumph",
  runicPower: "runicPower",
  preparationPoints: "preparation",
  alchemyPreparationPoints: "preparation",
};

const priceTag = (pool: Pool, text: string) => {
  const tag = document.createElement("span");
  tag.className = s.flyingPrice ?? "";
  const { tone } = RESOURCE_VISUALS[VISUALS[pool] ?? "other"];
  tag.style.setProperty("--tone", toneVar(tone));
  tag.textContent = text;
  return tag;
};

const flyEach = (
  paid: readonly Paid[],
  sign: string,
  ends: (pool: Element) => [Element, Element],
) => {
  for (const { pool, amount } of paid) {
    const place = amount > 0 && placeOf(pool);
    if (place) fly(priceTag(pool, `${sign}${amount}`), ...ends(place));
  }
};

export const flyPrice = (from: Element | null, paid: readonly Paid[]) =>
  from && flyEach(paid, "−", (pool) => [from, pool]);

export const flyBack = (to: Element | null, paid: readonly Paid[]) =>
  to && flyEach(paid, "+", (pool) => [pool, to]);
