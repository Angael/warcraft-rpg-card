/**
 * Why: a vertical progression track (levels, milestones): one dot per step on a connecting rail, its
 * label and a one-line result, with an optional hover/tap tooltip carrying the details and a slot for
 * the step's action. Done steps fill the rail (animated, staggered), the open step pulses, later steps
 * stay hollow. Motion is dropped under `prefers-reduced-motion`.
 * Use in: level tracks such as the class tab's path decisions and talents.
 * Keep out: domain data; callers pass labels, values and tooltip content.
 */
import { Check, Lock } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { Tooltip } from "../primitives";
import s from "./Stepper.module.css";

export type StepState = "done" | "pending" | "auto" | "locked";

export interface StepperStep {
  key: string;
  /** Short label, e.g. "Poziom 5". */
  label: ReactNode;
  /** The result in a line: the chosen name(s); falls back to the status text. */
  value?: ReactNode;
  state: StepState;
  /** Small status next to the label ("Do wyboru", "Automatycznie"). */
  status?: ReactNode;
  /** Details shown in a tooltip under the value. */
  details?: ReactNode;
  /** Buttons at the end of the row. */
  actions?: ReactNode;
  testId?: string;
}

export interface StepperProps {
  steps: readonly StepperStep[];
  "aria-label"?: string;
}

export function Stepper({ steps, "aria-label": ariaLabel }: StepperProps) {
  return (
    <ol className={s.root} aria-label={ariaLabel}>
      {steps.map((step, index) => {
        const value = (
          <span className={s.value} data-empty={!step.value || undefined}>
            {step.value ?? "Nie wybrano"}
          </span>
        );
        return (
          <li
            key={step.key}
            className={s.step}
            data-state={step.state}
            data-testid={step.testId}
            style={{ "--i": index } as CSSProperties}
          >
            <span className={s.rail} aria-hidden />
            <span className={s.dot} aria-hidden>
              {step.state === "done" || step.state === "auto" ? (
                <Check size={13} strokeWidth={3} className={s.check} />
              ) : step.state === "locked" ? (
                <Lock size={11} />
              ) : null}
            </span>
            <div className={s.body}>
              <div className={s.head}>
                <span className={s.label}>{step.label}</span>
                {step.status ? (
                  <span className={s.status}>{step.status}</span>
                ) : null}
              </div>
              {step.details ? (
                <Tooltip
                  content={step.details}
                  size="lg"
                  placement="bottom-start"
                  maxHeight={480}
                >
                  {/* biome-ignore lint/a11y/noNoninteractiveTabindex: focus opens the details tooltip */}
                  <span tabIndex={0} className={s.trigger}>
                    {value}
                  </span>
                </Tooltip>
              ) : (
                value
              )}
            </div>
            {step.actions ? (
              <div className={s.actions}>{step.actions}</div>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
