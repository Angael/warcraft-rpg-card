/**
 * Why: "n of max" for small ranks (skill ranks, characteristic upgrades) as a row of diamonds, so a rank reads
 * at a glance and takes no column. `granted` ranks (free, from the rules) get the success tone, ranks above
 * `cap` (not available yet) are only a dot.
 * Use in: read-only rank displays. The number is in the accessible name.
 */
import { cx } from "../primitives";
import s from "./Pips.module.css";

export type PipsProps = {
  value: number;
  max: number;
  /** How many of the filled ones came for free. */
  granted?: number;
  /** Highest rank reachable now (default: max). */
  cap?: number;
  label?: string;
  className?: string;
};

export function Pips({
  value,
  max,
  granted = 0,
  cap = max,
  label,
  className,
}: PipsProps) {
  return (
    <span
      className={cx(s.pips, className)}
      role="img"
      aria-label={`${label ? `${label}: ` : ""}${value} z ${max}`}
    >
      {Array.from({ length: max }, (_, index) => {
        const rank = index + 1;
        const state =
          rank <= value
            ? rank <= granted
              ? "granted"
              : "on"
            : rank > cap
              ? "locked"
              : "off";
        return <i key={rank} data-state={state} />;
      })}
    </span>
  );
}
