/**
 * Why: what the chosen time gives back by the rules, in one row of resources. It does not look at how much anybody lacks.
 * Use in: TimePassedForm. Keep out: counting (localTime › timeGains).
 */
import { RESOURCE_VISUALS } from "@/components/shared/resourceVisuals";
import { Tooltip, toneVar } from "@/ui";
import type { TimePool } from "@wrpg/campaign";
import { Clover } from "lucide-react";
import type { CSSProperties } from "react";
import s from "./TimeGains.module.css";
import { POOL_NAMES } from "./renewal";

export interface TimeGain {
  pool: TimePool;
  /** "max": enough to fill it for everybody. */
  by: number | "max";
}

const VISUALS = {
  health: RESOURCE_VISUALS.health,
  energy: RESOURCE_VISUALS.energy,
  stamina: RESOURCE_VISUALS.stamina,
  triumph: RESOURCE_VISUALS.triumph,
  preparationPoints: RESOURCE_VISUALS.preparation,
  destinyPoints: { icon: Clover, tone: "accent" },
} as const satisfies Record<TimePool, unknown>;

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
      {gains.map(({ pool, by }) => {
        const { icon: Icon, tone } = VISUALS[pool];
        const isNone = off || by === 0;
        return (
          <li key={pool}>
            <Tooltip label={POOL_NAMES[pool]} size="sm">
              <span
                className={s.gain}
                data-none={isNone || undefined}
                style={{ "--gain": toneVar(tone) } as CSSProperties}
              >
                <Icon size={18} aria-hidden />
                <span className={s.srOnly}>{POOL_NAMES[pool]}</span>
                <strong>
                  {isNone ? "0" : by === "max" ? "maks." : `+${by}`}
                </strong>
              </span>
            </Tooltip>
          </li>
        );
      })}
    </ul>
  );
}
