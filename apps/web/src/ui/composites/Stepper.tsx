/**
 * Why: a vertical milestone road (levels): one numbered medallion per milestone on a rail, each with a
 * plate that carries its label and result. The rail fills from a start point (0) up to `current`, so the
 * way to the next milestone reads as a fraction (level 2 of a step at 5 = 40% of that segment). On mount
 * the fill runs from start to end at a steady pace and each medallion lights as the fill reaches it.
 * Plates are buttons when the step has `onClick`; `details` opens as a tooltip on the plate.
 * Use in: level tracks such as the class tab's path decisions and talents.
 * Keep out: domain data; callers pass labels, values and tooltip content.
 */
import { ChevronRight } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { PlainButton, Tooltip } from "../primitives";
import s from "./Stepper.module.css";

export type StepState = "done" | "pending" | "auto" | "locked";

export interface StepperStep {
  key: string;
  /** Where the milestone sits (a level); shown in the medallion. */
  at: number;
  /** Small caps line, e.g. "Poziom 5". */
  label: ReactNode;
  /** The result: the chosen name(s). Nothing for a locked step. */
  value?: ReactNode;
  state: StepState;
  /** Short note at the end of the label line ("Do wyboru"). */
  status?: ReactNode;
  /** Details shown in a tooltip on the plate. */
  details?: ReactNode;
  onClick?: () => void;
  /** Accessible name of the plate button. */
  actionLabel?: string;
  testId?: string;
}

export interface StepperProps {
  steps: readonly StepperStep[];
  /** Where the character is (same scale as `at`); the rail starts at 0. */
  current: number;
  "aria-label"?: string;
}

/** Fractional position on the rail: 0 = start, k = the k-th milestone reached. */
export const railProgress = (
  steps: readonly Pick<StepperStep, "at">[],
  current: number,
) => {
  let previous = 0;
  for (const [index, step] of steps.entries()) {
    if (current < step.at)
      return index + Math.max(0, current - previous) / (step.at - previous);
    previous = step.at;
  }
  return steps.length;
};

const STEP_MS = 240;

export function Stepper({
  steps,
  current,
  "aria-label": ariaLabel,
}: StepperProps) {
  const progress = railProgress(steps, current);
  const style = {
    "--n": steps.length,
    "--progress": progress,
    "--step-ms": `${STEP_MS}ms`,
  } as CSSProperties;

  return (
    <div className={s.root} style={style}>
      <div className={s.rail} aria-hidden>
        <div className={s.fill}>
          <span className={s.bead} />
        </div>
      </div>
      <span className={s.start} aria-hidden />
      <ol className={s.list} aria-label={ariaLabel}>
        {steps.map((step, index) => {
          const plateBody = (
            <>
              <span className={s.head}>
                <span className={s.label}>{step.label}</span>
                {step.status ? (
                  <span className={s.status}>{step.status}</span>
                ) : null}
              </span>
              {step.value ? (
                <span className={s.value}>{step.value}</span>
              ) : null}
              {step.onClick ? (
                <ChevronRight size={16} className={s.chevron} aria-hidden />
              ) : null}
            </>
          );
          const plate = step.onClick ? (
            <PlainButton
              className={s.plate}
              onClick={step.onClick}
              aria-label={step.actionLabel}
            >
              {plateBody}
            </PlainButton>
          ) : (
            <div className={s.plate} tabIndex={step.details ? 0 : undefined}>
              {plateBody}
            </div>
          );
          return (
            <li
              key={step.key}
              className={s.step}
              data-state={step.state}
              data-testid={step.testId}
              style={{ "--i": index } as CSSProperties}
            >
              <span className={s.medal} aria-hidden>
                {step.at}
              </span>
              {step.details ? (
                <Tooltip
                  content={step.details}
                  size="lg"
                  placement="right-start"
                  maxHeight={480}
                  openDelay={450}
                >
                  {plate}
                </Tooltip>
              ) : (
                plate
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
