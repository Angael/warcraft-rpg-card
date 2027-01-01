/**
 * Why: what passing time will give back, seen before it passes: one row of the resources with what each really gains (never more
 * than it lacks). For a party it is the range between the heroes, with everybody's own number in the hint.
 * Use in: TimePassedForm. Keep out: counting (localTime › timeGains).
 */
import { RESOURCE_VISUALS } from "@/components/shared/resourceVisuals";
import { Tooltip, toneVar } from "@/ui";
import { Clover } from "lucide-react";
import type { CSSProperties } from "react";
import s from "./TimeGains.module.css";
import { POOL_NAMES } from "./renewal";

/** The pools time changes, in the order of the row. */
export const TIME_POOLS = [
  "health",
  "energy",
  "rage",
  "stamina",
  "triumph",
  "preparationPoints",
  "destinyPoints",
] as const;
type TimePool = (typeof TIME_POOLS)[number];
export interface TimeGain {
  pool: TimePool;
  of: readonly { name: string; by: number }[];
}

const VISUALS = {
  health: RESOURCE_VISUALS.health,
  energy: RESOURCE_VISUALS.energy,
  rage: RESOURCE_VISUALS.rage,
  stamina: RESOURCE_VISUALS.stamina,
  triumph: RESOURCE_VISUALS.triumph,
  preparationPoints: RESOURCE_VISUALS.preparation,
  destinyPoints: { icon: Clover, tone: "accent" },
} as const satisfies Record<TimePool, unknown>;

/** "+3", "−2" with a true minus sign, "0". */
const signed = (by: number) => (by > 0 ? `+${by}` : by < 0 ? `−${-by}` : "0");
/** "+3", or "0–7" when the heroes gain differently. */
const range = (of: TimeGain["of"]) => {
  const all = of.map(({ by }) => by);
  const [low, high] = [Math.min(...all), Math.max(...all)];
  if (low === high) return signed(low);
  return high > 0
    ? `${signed(low)}–${high}`
    : `${signed(high)} do ${signed(low)}`;
};

export function TimeGains({
  gains,
  off = false,
}: {
  gains: readonly TimeGain[];
  /** Time passes without renewing anything. */
  off?: boolean;
}) {
  if (!gains.length) return null;
  return (
    <ul className={s.row} aria-label="Odnowi się">
      {gains.map(({ pool, of }) => {
        const { icon: Icon, tone } = VISUALS[pool];
        const isNone = off || of.every(({ by }) => !by);
        const text = off ? "0" : range(of);
        return (
          <li key={pool}>
            <Tooltip
              title={POOL_NAMES[pool]}
              size="sm"
              label={
                of.length > 1 && !isNone
                  ? of
                      .map(({ name, by }) => `${name}: ${signed(by)}`)
                      .join("\n")
                  : isNone
                    ? "Bez zmian"
                    : text
              }
            >
              <span
                className={s.gain}
                data-none={isNone || undefined}
                style={{ "--gain": toneVar(tone) } as CSSProperties}
              >
                <Icon size={18} aria-hidden />
                <span className={s.srOnly}>{POOL_NAMES[pool]}</span>
                <strong>{text}</strong>
              </span>
            </Tooltip>
          </li>
        );
      })}
    </ul>
  );
}
