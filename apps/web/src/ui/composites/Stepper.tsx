/**
 * Why: a milestone road (levels): one large medallion per milestone on a rail, with its milestone ("5 lvl")
 * and its result (a name) written on the medallion itself. The rail fills from a start point (0) up to
 * `current`, so the way to the next milestone reads as a fraction (level 2 of a step at 5 = 40% of that
 * segment). Drawn as a vertical tree: the rail is the trunk, medallions branch off left and right.
 * Motion only on progress: with `progressKey` the stepper remembers where it was last shown (this session),
 * and when `current` grew since then the fill runs from there and the newly reached medallions light up in
 * turn. A plain mount is static.
 * Every medallion is a button: `onClick` (with `details` as a hover tooltip), or else a popover showing
 * `details` (e.g. what a milestone not reached yet will offer).
 * Use in: level tracks such as the class tab's path decisions and talents.
 * Keep out: domain data; callers pass names, labels and the detail content.
 */
import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { PlainButton, Popover, Tooltip } from "../primitives";
import s from "./Stepper.module.css";

export type StepState = "done" | "pending" | "auto" | "locked";

export interface StepperStep {
  key: string;
  /** Where the milestone sits (a level); shown on the medallion with the stepper's `unit`. */
  at: number;
  /** The result written under the milestone: the chosen name(s). Nothing for a locked step. */
  value?: ReactNode;
  state: StepState;
  /** Hover tooltip of a clickable step, or the popover of any other one. */
  details?: ReactNode;
  /** Popover heading (also used for its accessible name). */
  detailsTitle?: ReactNode;
  onClick?: () => void;
  /** Accessible name of the medallion button. */
  actionLabel?: string;
  testId?: string;
}

export interface StepperProps {
  steps: readonly StepperStep[];
  /** Where the character is (same scale as `at`); the rail starts at 0. */
  current: number;
  /** Written small after `at` on every medallion ("lvl"). */
  unit?: string;
  /** Remembers the last shown `current` under this key so growth animates on the next mount. */
  progressKey?: string;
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

/** Fill time per milestone segment. */
const STEP_MS = 420;
/** Last `current` each keyed stepper showed, for this session. */
const lastShown = new Map<string, number>();

export function Stepper({
  steps,
  current,
  unit,
  progressKey,
  "aria-label": ariaLabel,
}: StepperProps) {
  const progress = railProgress(steps, current);
  const remembered = progressKey ? lastShown.get(progressKey) : undefined;
  // Where this mount starts: the remembered level when it was lower, otherwise where we are.
  const [from] = useState(() =>
    remembered !== undefined && remembered < current ? remembered : current,
  );
  const [grownFrom, setGrownFrom] = useState(from);
  const startProgress = railProgress(steps, from);
  const [shown, setShown] = useState(startProgress);
  const previous = useRef(current);

  useEffect(() => {
    if (progressKey) lastShown.set(progressKey, current);
    if (previous.current < current) setGrownFrom(previous.current);
    previous.current = current;
    // Next frame, so the first paint shows the start and the change transitions.
    const frame = requestAnimationFrame(() => setShown(progress));
    return () => cancelAnimationFrame(frame);
  }, [current, progress, progressKey]);

  const fillStart = railProgress(steps, grownFrom);
  const style = {
    "--n": steps.length,
    "--progress": shown,
    "--fill-ms": `${Math.abs(progress - fillStart) * STEP_MS}ms`,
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
          const fresh = step.at > grownFrom && step.at <= current;
          const face = (
            <>
              <span className={s.at}>
                {step.at}
                {unit ? <small> {unit}</small> : null}
              </span>
              {step.value ? (
                <span className={s.value}>{step.value}</span>
              ) : null}
            </>
          );
          let medal: ReactNode;
          if (step.onClick) {
            const button = (
              <PlainButton
                className={s.medal}
                onClick={step.onClick}
                aria-label={step.actionLabel}
              >
                {face}
              </PlainButton>
            );
            medal = step.details ? (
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
          } else if (step.details) {
            medal = (
              <Popover
                title={step.detailsTitle ?? step.at}
                width={380}
                trigger={
                  <PlainButton
                    className={s.medal}
                    aria-label={step.actionLabel}
                  >
                    {face}
                  </PlainButton>
                }
              >
                {step.details}
              </Popover>
            );
          } else {
            medal = <span className={s.medal}>{face}</span>;
          }
          return (
            <li
              key={step.key}
              className={s.step}
              data-state={step.state}
              data-fresh={fresh || undefined}
              data-testid={step.testId}
              style={
                {
                  "--delay": `${Math.max(0, index + 1 - fillStart) * STEP_MS}ms`,
                } as CSSProperties
              }
            >
              {medal}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
