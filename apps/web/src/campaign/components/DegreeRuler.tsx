/**
 * Why: a d100 test on a ruler of a hundred, where the roll (needle) and the chance (edge of the green) are also set by
 * dragging them, or by pressing anywhere on the ruler: the nearer one comes there.
 * Use in: GmHelpers, next to the two number fields. They do the same from the keyboard, so the ruler is hidden from
 * screen readers. Keep out: the counting (components/helpers/helperMath).
 */
import { BAD_LUCK_FROM } from "@/components/helpers/helperMath";
import { type CSSProperties, type PointerEvent, useRef, useState } from "react";
import s from "./DegreeRuler.module.css";

type Mark = "roll" | "chance";

/** A press this close to a mark (px) takes hold of it without moving it. */
const GRIP = 10;
const LEAST: Record<Mark, number> = { roll: 1, chance: 0 };

// offsetX, not the box on screen: the GM's screen stands at an angle, and offsetX is measured along the ruler itself.
const pointOn = ({ nativeEvent, currentTarget }: PointerEvent<HTMLElement>) =>
  (nativeEvent.offsetX / currentTarget.offsetWidth) * 100;

export function DegreeRuler({
  roll,
  chance,
  onRoll,
  onChance,
}: {
  roll: number;
  chance: number;
  onRoll: (roll: number) => void;
  onChance: (chance: number) => void;
}) {
  const [held, setHeld] = useState<Mark | null>(null);
  /** `offset`: from the pointer to the mark; `last`: the last number set, so a still hand changes nothing. */
  const grip = useRef({ offset: 0, last: 0 });
  /** The green ends where bad luck starts, however big the chance. */
  const edge = Math.min(chance, BAD_LUCK_FROM - 1);

  const moveTo = (mark: Mark, point: number) => {
    const next = Math.min(
      100,
      Math.max(LEAST[mark], Math.round(point + grip.current.offset)),
    );
    if (next === grip.current.last) return;
    grip.current.last = next;
    (mark === "roll" ? onRoll : onChance)(next);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || held) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const point = pointOn(event);
    const toRoll = Math.abs(point - roll);
    const toEdge = Math.abs(point - edge);
    // One on the other: each is taken from its own side.
    const mark =
      toRoll < toEdge || (toRoll === toEdge && point <= roll)
        ? "roll"
        : "chance";
    const at = mark === "roll" ? roll : edge;
    const isOnMark =
      Math.abs(point - at) <= (GRIP / event.currentTarget.offsetWidth) * 100;
    grip.current = { offset: isOnMark ? at - point : 0, last: at };
    setHeld(mark);
    moveTo(mark, point);
  };
  const letGo = () => setHeld(null);

  return (
    <div
      className={s.ruler}
      style={
        {
          "--roll": roll,
          "--chance": edge,
          "--first": chance % 10,
          "--luck": BAD_LUCK_FROM - 1,
        } as CSSProperties
      }
      data-held={held ?? undefined}
      aria-hidden
      onPointerDown={onPointerDown}
      onPointerMove={(event) => held && moveTo(held, pointOn(event))}
      onPointerUp={letGo}
      onPointerCancel={letGo}
      onLostPointerCapture={letGo}
    >
      <span className={s.chance} />
      <span className={s.luck} />
      {/* Every mark is one more degree, counted from the chance. */}
      <span className={s.marks} />
      <span className={s.edge} />
      <span className={s.needle} />
    </div>
  );
}
