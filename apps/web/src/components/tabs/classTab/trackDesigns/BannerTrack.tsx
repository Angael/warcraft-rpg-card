/**
 * Why: level-track design E, "Sztandary": milestones hang as banners from one pole. A reached level is a
 * full banner with its name written down it; a level waiting for a pick hangs blank in the warning colour;
 * later levels are furled, only their level showing. The pole fills to the character's level.
 * Use in: the class tab's path and talent tracks (design exploration).
 */
import { type StepperProps, railProgress } from "@/ui";
import type { CSSProperties } from "react";
import s from "./BannerTrack.module.css";
import { StepTrigger } from "./StepTrigger";

export function BannerTrack({
  steps,
  current,
  unit = "lvl",
  "aria-label": ariaLabel,
}: StepperProps) {
  // The pole: banner k hangs at the middle of the k-th of n equal columns.
  const progress = railProgress(steps, current);
  const fill =
    progress <= 1
      ? (progress * 0.5) / steps.length
      : (Math.min(progress, steps.length) - 0.5) / steps.length;
  return (
    <div
      className={s.root}
      style={{ "--fill": progress >= steps.length ? 1 : fill } as CSSProperties}
    >
      <div className={s.pole} aria-hidden>
        <span className={s.poleFill} />
      </div>
      <ol
        className={s.row}
        aria-label={ariaLabel}
        style={{ "--n": steps.length } as CSSProperties}
      >
        {steps.map((step) => (
          <li key={step.key} className={s.slot}>
            <span className={s.ring} aria-hidden />
            <StepTrigger step={step} className={s.banner}>
              <span className={s.at}>
                {step.at}
                <small>{unit}</small>
              </span>
              {step.state === "locked" ? null : (
                <span className={s.name}>
                  {step.state === "pending" ? "Wybierz" : step.value}
                </span>
              )}
            </StepTrigger>
          </li>
        ))}
      </ol>
    </div>
  );
}
