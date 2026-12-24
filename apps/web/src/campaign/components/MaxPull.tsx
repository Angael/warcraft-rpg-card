/**
 * Why: a creature with no health yet gets it in one move: pull its empty bar to the right and the maximum grows with the
 * pointer (maxFromPull), let go and it has that much, all of it. A click opens the two numbers to type instead.
 * Pulled back to the start, or Escape: nothing is set.
 * Use in: ResourceValue. Keep out: changing health that is already set (NudgeSlider) and the numbers to type.
 */
import { PlainButton, Tooltip } from "@/ui";
import { ChevronsRight } from "lucide-react";
import {
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
  useRef,
  useState,
} from "react";
import { maxFromPull } from "../maxPull";
import s from "./MaxPull.module.css";

const TAP_SLOP = 5;

export function MaxPull({
  name,
  icon,
  isEditing,
  onTap,
  onPull,
}: {
  name: string;
  icon: ReactNode;
  /** The numbers are open beside it. */
  isEditing: boolean;
  onTap: () => void;
  onPull: (max: number) => void;
}) {
  const [pulled, setPulled] = useState<{ max: number; filled: number } | null>(
    null,
  );
  const start = useRef<{ id: number; x: number; width: number } | null>(null);
  /** The click after a pull is not a click. */
  const wasPulled = useRef(false);

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    wasPulled.current = false;
    if (event.button !== 0 || start.current) return;
    start.current = {
      id: event.pointerId,
      x: event.clientX,
      width: event.currentTarget.offsetWidth,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const from = start.current;
    if (from?.id !== event.pointerId) return;
    const px = event.clientX - from.x;
    if (!wasPulled.current && Math.abs(px) < TAP_SLOP) return;
    wasPulled.current = true;
    const max = maxFromPull(px);
    if (event.pointerType !== "mouse" && max !== pulled?.max)
      navigator.vibrate?.(3);
    setPulled({ max, filled: Math.min(1, Math.max(0, px / from.width)) });
  };
  const end = (event: PointerEvent<HTMLElement>, isDone: boolean) => {
    const from = start.current;
    if (from?.id !== event.pointerId) return;
    start.current = null;
    setPulled(null);
    const max = maxFromPull(event.clientX - from.x);
    if (isDone && wasPulled.current && max > 0) onPull(max);
  };

  return (
    <Tooltip
      label="Przeciągnij w prawo, żeby ustawić maksimum, albo kliknij i wpisz"
      disabled={isEditing || pulled !== null}
    >
      <PlainButton
        className={s.pull}
        style={{ "--filled": pulled?.filled ?? 0 } as CSSProperties}
        data-open={isEditing || undefined}
        data-pulled={pulled ? "" : undefined}
        aria-label={`${name}, ustaw`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(event) => end(event, true)}
        onPointerCancel={(event) => end(event, false)}
        onKeyDown={(event) => {
          if (event.key !== "Escape" || !start.current) return;
          start.current = null;
          setPulled(null);
        }}
        onClick={() => {
          if (wasPulled.current) wasPulled.current = false;
          else onTap();
        }}
      >
        <span className={s.clip}>
          <span className={s.fill} />
        </span>
        <span className={s.face}>
          {icon}–<ChevronsRight size={14} className={s.way} aria-hidden />
        </span>
        {pulled ? <span className={s.number}>{pulled.max || "–"}</span> : null}
      </PlainButton>
    </Tooltip>
  );
}
