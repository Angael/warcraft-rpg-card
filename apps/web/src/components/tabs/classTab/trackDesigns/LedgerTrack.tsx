/**
 * Why: level-track design A, "Kodeks": the track as a typeset ledger. Each milestone is a line with a big
 * display numeral, a small-caps state and the chosen name; where the character stands, a hairline "now" row
 * sits between the milestones and fills toward the next one.
 * Use in: the class tab's path and talent tracks (design exploration).
 */
import type { StepperProps, StepperStep } from "@/ui";
import { type CSSProperties, Fragment } from "react";
import s from "./LedgerTrack.module.css";
import { StepTrigger, levelsAway, nextStep } from "./StepTrigger";

const kicker = (step: StepperStep, current: number) => {
  switch (step.state) {
    case "done":
      return "wybrane";
    case "pending":
      return "czeka na wybór";
    case "auto":
      return "ze ścieżki";
    default:
      return levelsAway(step.at - current);
  }
};

export function LedgerTrack({
  steps,
  current,
  unit = "lvl",
  "aria-label": ariaLabel,
}: StepperProps) {
  const next = nextStep(steps, current);
  const previousAt = next ? (steps[steps.indexOf(next) - 1]?.at ?? 0) : current;
  const fraction = next ? (current - previousAt) / (next.at - previousAt) : 1;
  const now = (
    <li
      className={s.now}
      aria-label={`Teraz ${current} ${unit}`}
      style={{ "--f": fraction } as CSSProperties}
    >
      <span className={s.nowLabel}>
        teraz {current} {unit}
      </span>
      <span className={s.nowTrack}>
        <span className={s.nowFill} />
      </span>
    </li>
  );
  return (
    <ol className={s.ledger} aria-label={ariaLabel}>
      {steps.map((step) => (
        <Fragment key={step.key}>
          {step === next ? now : null}
          <li className={s.item}>
            <StepTrigger step={step} className={s.row}>
              <span className={s.num}>
                {step.at}
                <small>{unit}</small>
              </span>
              <span className={s.body}>
                <span className={s.kicker}>{kicker(step, current)}</span>
                {step.state === "locked" ? null : (
                  <span className={s.name}>
                    {step.state === "pending" ? "Wybierz zdolność" : step.value}
                  </span>
                )}
              </span>
              {step.state === "locked" ? null : (
                <span className={s.arrow} aria-hidden>
                  →
                </span>
              )}
            </StepTrigger>
          </li>
        </Fragment>
      ))}
      {next ? null : now}
    </ol>
  );
}
