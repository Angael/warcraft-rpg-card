/**
 * Why: a player used to paper adds the turn's point by hand, although the app has already done it. When they raise a
 * pool in their own turn that the app filled at its start, the pool's label says so for a while. It only informs:
 * it covers no control, moves nothing and never undoes the change, because healing and potions are just as legal.
 * Use in: SidebarResourcesPanel's label lines (parent `position: relative`), with `useAlreadyAdded`.
 * Keep out: the renewal moment's own marks (RenewalMarks).
 */
import type { CampaignState, Participant, PoolField } from "@wrpg/campaign";
import { useEffect, useRef, useState } from "react";
import s from "./AlreadyAdded.module.css";
import { addedThisTurn } from "./useOwnRenewal";

/** How long it stays after the last raise. */
export const ALREADY_ADDED_MS = 7_000;

/** `onRaise(pool)` after a manual raise; `added` says how much the app gave that pool this turn, or 0. */
export const useAlreadyAdded = (
  state: CampaignState | null,
  participant: Participant | null,
) => {
  const [pool, setPool] = useState<PoolField | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return {
    onRaise: (raised: PoolField) => {
      if (!addedThisTurn(state, participant, raised)) return;
      setPool(raised);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setPool(null), ALREADY_ADDED_MS);
    },
    // Asked again on every render, so the next turn takes the hint away at once.
    added: (shown: PoolField) =>
      pool === shown ? addedThisTurn(state, participant, shown) : 0,
  };
};

export function AlreadyAdded({ amount }: { amount: number }) {
  return (
    <output className={s.hint} aria-live="polite">
      {amount ? `Tura dodała już +${amount}` : ""}
    </output>
  );
}
