/**
 * Why: a text that changes in place without a blink: the old one leaves while the new one comes, in the same spot.
 * Nothing moves around it: the place is as wide as the wider of the two.
 * Use in: FightBar (the round, who is next, what the button does). Keep out: things that travel (tokenMotion).
 */
import { cx } from "@/ui";
import { type ReactNode, useEffect, useRef, useState } from "react";
import s from "./Swap.module.css";

export function Swap({
  id,
  className,
  children,
}: {
  /** A new id = a new text. */
  id: string | number;
  className?: string;
  children: ReactNode;
}) {
  const [shown, setShown] = useState<{
    id: string | number;
    old: { id: string | number; node: ReactNode } | null;
    hasChanged: boolean;
  }>({ id, old: null, hasChanged: false });
  /** What was here last, for the moment it leaves. */
  const last = useRef(children);
  useEffect(() => {
    last.current = children;
  });
  if (shown.id !== id)
    setShown({
      id,
      old: { id: shown.id, node: last.current },
      hasChanged: true,
    });
  return (
    <span className={cx(s.swap, className)}>
      {shown.old ? (
        <span
          key={`old ${shown.old.id}`}
          className={s.old}
          aria-hidden
          inert
          onAnimationEnd={() => setShown((now) => ({ ...now, old: null }))}
        >
          {shown.old.node}
        </span>
      ) : null}
      <span key={id} className={cx(s.now, shown.hasChanged && s.comes)}>
        {children}
      </span>
    </span>
  );
}
