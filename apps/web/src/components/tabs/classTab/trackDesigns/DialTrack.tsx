/**
 * Why: level-track design D, "Tarcza": the track bent into a gauge. The arc runs from level 0 (bottom
 * left) to the last milestone (bottom right), one segment per level, filled up to the character's level; milestones sit on the
 * ring with their name outside it, the level and the way to the next unlock in the middle.
 * Use in: the class tab's path and talent tracks (design exploration).
 */
import type { StepperProps } from "@/ui";
import type { CSSProperties } from "react";
import s from "./DialTrack.module.css";
import { StepTrigger, levelsAway, nextStep } from "./StepTrigger";

/** The arc: 270° from bottom left, clockwise. */
const START = 135;
const SWEEP = 270;
const R = 25;
/** Gap between level segments, in degrees. */
const GAP = 1.8;

export function DialTrack({
  steps,
  current,
  unit = "lvl",
  "aria-label": ariaLabel,
}: StepperProps) {
  const top = Math.max(steps.at(-1)?.at ?? 1, 1);
  const segment = SWEEP / top;
  const next = nextStep(steps, current);
  return (
    <div className={s.wrap}>
      <div className={s.dial}>
        <svg className={s.svg} viewBox="0 0 100 100" aria-hidden="true">
          <title>Postęp</title>
          {Array.from({ length: top }, (_, index) => (
            <circle
              key={index}
              className={s.seg}
              data-filled={index < current || undefined}
              style={{ "--i": index } as CSSProperties}
              cx="50"
              cy="50"
              r={R}
              pathLength={360}
              strokeDasharray={`${Math.max(segment - GAP, 0.5)} 360`}
              transform={`rotate(${START + index * segment} 50 50)`}
            />
          ))}
        </svg>
        <div className={s.center}>
          <span className={s.level}>{current}</span>
          <span className={s.unit}>{unit}</span>
          {next ? (
            <span className={s.next}>
              {next.at} {unit} {levelsAway(next.at - current)}
            </span>
          ) : null}
        </div>
        <ol className={s.nodes} aria-label={ariaLabel}>
          {steps.map((step) => {
            const angle = ((START + (SWEEP * step.at) / top) * Math.PI) / 180;
            const x = Math.cos(angle);
            const y = Math.sin(angle);
            const ax = Math.abs(x) < 0.35 ? 0 : Math.sign(x);
            return (
              <li
                key={step.key}
                className={s.node}
                style={
                  {
                    "--x": x.toFixed(3),
                    "--y": y.toFixed(3),
                    "--ax": ax,
                    "--align":
                      ax === 1 ? "left" : ax === -1 ? "right" : "center",
                  } as CSSProperties
                }
              >
                <StepTrigger step={step} className={s.stud}>
                  <span className={s.at}>{step.at}</span>
                </StepTrigger>
                <span className={s.label} data-state={step.state}>
                  {step.state === "locked"
                    ? `${step.at} ${unit}`
                    : step.state === "pending"
                      ? "Wybierz"
                      : step.value}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
