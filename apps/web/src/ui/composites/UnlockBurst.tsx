/**
 * Why: the moment something is earned: a ring opens around the mark and leaves fly out of it, once. Behind it stands
 * `useJustUnlocked`, which tells that moment from a page that simply opens on a thing earned long ago.
 * Use in: a mark that turns to "done" while the player looks (quests, the road of Herbalizm). The parent is positioned.
 * Keep out: sound, toasts and anything that waits for the player.
 */
import { type CSSProperties, useEffect, useRef, useState } from "react";
import s from "./UnlockBurst.module.css";

/** As long as the slowest part of the show, in ms. */
const SHOW = 1600;

/** True for a moment after `done` turns on; never on the first render. */
export const useJustUnlocked = (done: boolean): boolean => {
  const before = useRef(done);
  const [showing, setShowing] = useState(false);
  useEffect(() => {
    const earned = done && !before.current;
    before.current = done;
    setShowing(earned);
    if (!earned) return;
    const timer = setTimeout(() => setShowing(false), SHOW);
    return () => clearTimeout(timer);
  }, [done]);
  return showing;
};

/** Angle, distance (em), size (em) and spin of each leaf: uneven on purpose. */
const LEAVES = [
  [-92, 4.1, 1.05, 200],
  [-52, 3.3, 0.8, -160],
  [-18, 4.3, 0.95, 240],
  [22, 3.1, 0.7, -220],
  [58, 3.8, 1, 180],
  [98, 3.2, 0.75, -200],
  [140, 4, 0.9, 210],
  [178, 3.2, 0.8, -170],
  [214, 4.2, 1, 230],
  [246, 3.3, 0.7, -240],
] as const;

export function UnlockBurst() {
  return (
    <span className={s.burst} aria-hidden data-testid="unlock-burst">
      <span className={s.glow} />
      <span className={s.ring} />
      {LEAVES.map(([angle, distance, size, spin], index) => (
        <span
          key={angle}
          className={s.leaf}
          style={
            {
              "--angle": `${angle}deg`,
              "--distance": `${distance}em`,
              "--size": `${size}em`,
              "--spin": `${spin}deg`,
              "--late": `${(index % 3) * 45}ms`,
            } as CSSProperties
          }
        >
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M1 11C0 4 4 0 11 1c1 7-3 11-10 10Z" />
          </svg>
        </span>
      ))}
    </span>
  );
}
