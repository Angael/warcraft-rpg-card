/**
 * Why: the words of the renewal moment, set in the panels that show the resources: how much each pool changed
 * (on its bar's label line, where there is room) and why (in the panel's header). They come and go with the
 * renewal on show and never take space of their own, so nothing on the page moves: `RenewalDelta` lies over the
 * end of its label line, which must be `position: relative`; the caption hangs under its parent.
 * Use in: SidebarResourcesPanel and ResourceStrip, next to the bars marked with `renewalPoolProps`.
 * Keep out: the light itself (RenewalOverlay) and deciding what changed (renewal.ts).
 */
import { type Tone, cx, toneVar } from "@/ui";
import {
  Crown,
  Flag,
  History,
  Hourglass,
  type LucideIcon,
  Sunrise,
  Swords,
  Zap,
} from "lucide-react";
import type { CSSProperties } from "react";
import s from "./RenewalMarks.module.css";
import {
  type Pool,
  type RenewalReason,
  renewalDirection,
  renewalLabel,
  signedDelta,
} from "./renewal";
import { RENEWAL_FADE_MS, useRenewal } from "./renewalStore";

/** Marks an element as showing a pool, for the light of the moment. A counter passes `kind: "points"`. */
export const renewalPoolProps = (
  pool: Pool,
  tone: Tone,
  kind: "bar" | "points" = "bar",
) => ({
  "data-renewal-pool": pool,
  "data-renewal-tone": tone,
  ...(kind === "points" ? { "data-renewal-kind": "points" } : {}),
});

/**
 * "+12" in the pool's colour, for as long as the renewal is on show. `withReason`: the first changed pool also
 * says why ("⌛ Minęło 10 min · +12"), so the reason sits where the eye already is.
 */
export function RenewalDelta({
  pool,
  tone,
  withReason = false,
  className,
}: {
  pool: Pool;
  tone: Tone;
  withReason?: boolean;
  className?: string;
}) {
  const shown = useRenewal();
  const change = shown?.renewal.changes.find((c) => c.pool === pool);
  if (!shown || !change) return null;
  const { renewal } = shown;
  const Icon = iconOf(renewal.reasons.at(-1));
  const leads = withReason && renewal.changes[0]?.pool === pool;
  return (
    <span
      key={`${shown.id}:${change.to}`}
      className={cx(s.delta, className)}
      data-dir={change.to > change.from ? "up" : "down"}
      data-still={shown.still || undefined}
      data-leaving={shown.leaving || shown.seen.includes(pool) || undefined}
      style={
        {
          "--renewal-tone": toneVar(tone),
          "--renewal-fade": `${RENEWAL_FADE_MS}ms`,
        } as CSSProperties
      }
      aria-hidden
    >
      {leads ? (
        <span className={s.reason}>
          <Icon size={12} strokeWidth={2.25} className={s.captionIcon} />
          <span className={s.captionText}>{renewalLabel(renewal)}</span>
          <span className={s.dot}>·</span>
        </span>
      ) : null}
      <span className={s.amount}>{signedDelta(change)}</span>
    </span>
  );
}

const ICONS: Record<RenewalReason["kind"], LucideIcon> = {
  fightStart: Swords,
  turn: Swords,
  turnEnd: Swords,
  answer: History,
  time: Hourglass,
  use: Zap,
  fightEnd: Flag,
  gm: Crown,
};
const iconOf = (reason: RenewalReason | undefined) =>
  reason?.kind === "time" && (reason.newDay || reason.newSession)
    ? Sunrise
    : reason
      ? ICONS[reason.kind]
      : Hourglass;

/** Why the resources changed, as a ribbon hung under its parent (the phone's strip, which has no room for it). */
export function RenewalCaption({ className }: { className?: string }) {
  const shown = useRenewal();
  if (!shown) return null;
  const { renewal } = shown;
  const Icon = iconOf(renewal.reasons.at(-1));
  return (
    <span
      key={shown.id}
      className={cx(s.caption, className)}
      data-dir={renewalDirection(renewal)}
      data-still={shown.still || undefined}
      data-leaving={shown.leaving || undefined}
      style={{ "--renewal-fade": `${RENEWAL_FADE_MS}ms` } as CSSProperties}
      aria-hidden
    >
      <Icon size={13} strokeWidth={2.25} className={s.captionIcon} />
      <span className={s.captionText}>{renewalLabel(renewal)}</span>
    </span>
  );
}
