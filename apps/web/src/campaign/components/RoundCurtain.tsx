/**
 * Why: a new round is a moment for the whole table: the page goes dark for a breath, "Runda 3" lands in the middle, and
 * the number flies to its place on the fight bar. It never takes a click: the GM can already go on.
 * Use in: FightBar, for the start of a fight and every new round; not for less motion. Keep out: when it happens.
 */
import { type RefObject, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import s from "./RoundCurtain.module.css";

const LENGTH = 1500;
/** When the number leaves for the bar, and when it is there (of the whole). */
const LEAVES = 0.64;
export const CURTAIN_LANDS = LENGTH * 0.9;

/** Where it stands on the page, whatever small animation it is in. */
const placeOf = (element: HTMLElement) => {
  const board = element.closest("section");
  const { left: x = 0, top: y = 0 } = board?.getBoundingClientRect() ?? {};
  let left = x;
  let top = y;
  for (
    let at: Element | null = element;
    at instanceof HTMLElement && at !== board;
    at = at.offsetParent
  ) {
    left += at.offsetLeft;
    top += at.offsetTop;
  }
  return new DOMRect(left, top, element.offsetWidth, element.offsetHeight);
};

export function RoundCurtain({
  round,
  opens,
  target,
  onEnd,
}: {
  round: number;
  /** Who plays first in it. */
  opens: string | null;
  /** The round's number on the bar. */
  target: RefObject<HTMLElement | null>;
  onEnd: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const number = useRef<HTMLSpanElement>(null);
  const end = useRef(onEnd);
  end.current = onEnd;
  useLayoutEffect(() => {
    const big = number.current;
    const curtain = root.current;
    if (!big || !curtain) return;
    const from = big.getBoundingClientRect();
    const to = target.current && placeOf(target.current);
    const isSeen = to && to.bottom > 0 && to.top < window.innerHeight;
    const flight = isSeen
      ? `translate(${to.left + to.width / 2 - from.left - from.width / 2}px, ${
          to.top + to.height / 2 - from.top - from.height / 2
        }px) scale(${to.height / from.height})`
      : "translateY(-60px) scale(0.8)";
    const flying = big.animate(
      [
        {
          transform: "scale(2.4)",
          opacity: 0,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        },
        { opacity: 1, offset: 0.12 },
        { transform: "scale(1)", opacity: 1, offset: 0.3 },
        {
          transform: "scale(1.03)",
          opacity: 1,
          offset: LEAVES,
          easing: "cubic-bezier(0.6, 0, 0.2, 1)",
        },
        { transform: flight, opacity: isSeen ? 1 : 0, offset: 0.92 },
        { transform: flight, opacity: 0 },
      ],
      { duration: LENGTH, fill: "both" },
    );
    let isGone = false;
    flying.finished.then(
      () => !isGone && end.current(),
      () => {},
    );
    return () => {
      isGone = true;
      flying.cancel();
    };
  }, [target]);
  return createPortal(
    <div
      ref={root}
      className={s.curtain}
      style={{ "--length": `${LENGTH}ms` } as React.CSSProperties}
      data-surface="night"
      aria-hidden
    >
      <span className={s.dark} />
      <span className={s.flare} />
      <div className={s.plate}>
        <span className={s.word}>Runda</span>
        <span ref={number} className={s.number}>
          {round}
        </span>
        <span className={s.opens}>{opens ? `Zaczyna ${opens}` : null}</span>
      </div>
    </div>,
    document.body,
  );
}
