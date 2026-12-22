/**
 * Why: a player used to paper adds the turn's point by hand, although the app has already done it. When they raise a
 * pool in their own turn by exactly as much as the app gave it, the pool's label says so for a while. It only informs:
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
/** Judged this long after the last click, so "+1" on the way to a healing of 5 says nothing. */
export const RAISE_SETTLE_MS = 600;
/** Clicks closer than this are one change (the bar's own "+3" chip counts them the same). */
const BURST_MS = 1_400;

/**
 * `onManual(pool, by)` after every change by hand; `added` says how much the app gave that pool this turn, when the
 * player has just raised it by exactly as much, else 0.
 */
export const useAlreadyAdded = (
  state: CampaignState | null,
  participant: Participant | null,
) => {
  const [pool, setPool] = useState<PoolField | null>(null);
  const burst = useRef<{ pool: PoolField; by: number; at: number }>(undefined);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return {
    onManual: (changed: PoolField, by: number) => {
      const now = Date.now();
      const last = burst.current;
      const isSame = last?.pool === changed && now - last.at < BURST_MS;
      const total = (isSame ? last.by : 0) + by;
      burst.current = { pool: changed, by: total, at: now };
      clearTimeout(timer.current);
      setPool(null);
      const gained = addedThisTurn(state, participant, changed);
      if (!gained || total !== gained) return;
      timer.current = setTimeout(() => {
        setPool(changed);
        timer.current = setTimeout(() => setPool(null), ALREADY_ADDED_MS);
      }, RAISE_SETTLE_MS);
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
