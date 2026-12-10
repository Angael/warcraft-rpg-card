/**
 * Why: level-track design B, "Talia": every milestone is a playing card. Reached ones lie face up with the
 * level in the corner index and the chosen name on the face; a level waiting for a pick is an empty face
 * asking for it; later levels are face down, the next one's seal filling as the character approaches.
 * Use in: the class tab's path and talent tracks (design exploration).
 */
import type { StepperProps } from "@/ui";
import type { CSSProperties } from "react";
import s from "./CardHandTrack.module.css";
import { StepTrigger, levelsAway, nextStep } from "./StepTrigger";

export function CardHandTrack({
  steps,
  current,
  unit = "lvl",
  "aria-label": ariaLabel,
}: StepperProps) {
  const next = nextStep(steps, current);
  const previousAt = next ? (steps[steps.indexOf(next) - 1]?.at ?? 0) : 0;
  return (
    <ol className={s.hand} aria-label={ariaLabel}>
      {steps.map((step) => {
        const fraction =
          step === next ? (current - previousAt) / (step.at - previousAt) : 0;
        return (
          <li
            key={step.key}
            className={s.slot}
            data-back={step.state === "locked" || undefined}
          >
            <StepTrigger
              step={step}
              className={s.card}
              style={{ "--f": fraction } as CSSProperties}
            >
              {step.state === "locked" ? (
                <span className={s.back}>
                  <span className={s.seal}>
                    <span className={s.sealAt}>{step.at}</span>
                    <span className={s.sealUnit}>{unit}</span>
                  </span>
                  <span className={s.away}>
                    {levelsAway(step.at - current)}
                  </span>
                </span>
              ) : (
                <span className={s.face}>
                  <span className={s.index}>
                    {step.at}
                    <small>{unit}</small>
                  </span>
                  <span className={s.name} lang="pl">
                    {step.state === "pending" ? (
                      <>
                        <span className={s.ask}>?</span>
                        Wybierz
                      </>
                    ) : (
                      step.value
                    )}
                  </span>
                  <span className={s.pip} aria-hidden />
                </span>
              )}
            </StepTrigger>
          </li>
        );
      })}
    </ol>
  );
}
