/**
 * Why: the one click behaviour every level-track design shares, so the designs differ only in looks:
 * a step with `onClick` is a button (its `details` as a hover tooltip), a step with only `details` opens
 * them in a popover (e.g. what a level not reached yet offers), anything else is plain.
 * Use in: the level-track design explorations in this folder.
 */
import { PlainButton, Popover, type StepperStep, Tooltip } from "@/ui";
import type { CSSProperties, ReactNode } from "react";

interface StepTriggerProps {
  step: StepperStep;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export function StepTrigger({
  step,
  className,
  style,
  children,
}: StepTriggerProps) {
  if (step.onClick) {
    const button = (
      <PlainButton
        className={className}
        style={style}
        onClick={step.onClick}
        aria-label={step.actionLabel}
        data-state={step.state}
      >
        {children}
      </PlainButton>
    );
    return step.details ? (
      <Tooltip
        content={step.details}
        size="lg"
        placement="bottom"
        maxHeight={480}
        openDelay={450}
      >
        {button}
      </Tooltip>
    ) : (
      button
    );
  }
  if (step.details)
    return (
      <Popover
        title={step.detailsTitle ?? step.at}
        width={380}
        trigger={
          <PlainButton
            className={className}
            style={style}
            aria-label={step.actionLabel}
            data-state={step.state}
          >
            {children}
          </PlainButton>
        }
      >
        {step.details}
      </Popover>
    );
  return (
    <span className={className} style={style} data-state={step.state}>
      {children}
    </span>
  );
}

/** "za 1 poziom", "za 3 poziomy", "za 5 poziomów". */
export const levelsAway = (n: number) =>
  `za ${n} ${n === 1 ? "poziom" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "poziomy" : "poziomów"}`;

/** The first milestone not reached yet. */
export const nextStep = <T extends StepperStep>(
  steps: readonly T[],
  current: number,
) => steps.find((step) => step.at > current);
