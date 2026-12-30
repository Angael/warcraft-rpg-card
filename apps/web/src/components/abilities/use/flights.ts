/**
 * Prototype for #164, stories only: small things that fly from what was pressed to where it shows, on copies above the
 * page, so nothing is laid out again. The price flies to its resource (and back on undo).
 * Keep out: how the button itself changes (Use.module.css).
 */
import { RESOURCE_VISUALS } from "@/components/shared/resourceVisuals";
import type { ResourceKey } from "@/components/shared/resourceVisuals";
import { lessMotion } from "@/lib/lessMotion";
import { toneVar } from "@/ui";
import s from "./Use.module.css";

/** The price lands after this long; the pool's number waits for it. */
export const FLIGHT = 520;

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

const poolOf = (resource: ResourceKey) =>
  document.querySelector(`[data-pool="${resource}"]`);

const priceTag = (resource: ResourceKey, text: string) => {
  const tag = document.createElement("span");
  tag.className = s.flyingPrice ?? "";
  tag.style.setProperty("--tone", toneVar(RESOURCE_VISUALS[resource].tone));
  tag.textContent = text;
  const icon = poolOf(resource)?.querySelector("svg")?.cloneNode(true);
  if (icon) tag.append(icon);
  return tag;
};

export const flyPrice = (
  from: Element | null,
  resource: ResourceKey,
  amount: number,
) => {
  const pool = poolOf(resource);
  if (from && pool && amount) fly(priceTag(resource, `−${amount}`), from, pool);
};

export const flyBack = (
  to: Element | null,
  resource: ResourceKey,
  amount: number,
) => {
  const pool = poolOf(resource);
  if (to && pool && amount) fly(priceTag(resource, `+${amount}`), pool, to);
};

/** The ability's name on its way between its card and the dock. */
export const flyName = (
  from: Element | null,
  to: Element | null,
  name: string,
) => {
  if (!from || !to) return;
  const tag = document.createElement("span");
  tag.className = s.flyingName ?? "";
  tag.textContent = name;
  fly(tag, from, to, 380);
};
