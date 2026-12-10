/**
 * Why: level-track design G, "Gwiazdozbiór": the track as a constellation. Milestones are stars set in a
 * zigzag across the width, joined by lines; the line runs bright up to the character's level and dotted
 * past it. Reached stars are lit (a picked one solid, one waiting for a pick twinkling), later ones are
 * dim outlines. Each name sits by its star, alternately above and below the line.
 * Use in: the class tab's path and talent tracks (design exploration).
 */
import { railProgress } from "@/ui";
import type { CSSProperties } from "react";
import s from "./ConstellationTrack.module.css";
import { StepTrigger, levelsAway } from "./StepTrigger";
import type { TrackProps } from "./gladiatorTracks";

/** Vertical position of the k-th star, in % of the sky's height. */
const HIGH = 30;
const LOW = 70;

export function ConstellationTrack({
  steps,
  current,
  unit = "lvl",
  "aria-label": ariaLabel,
}: TrackProps) {
  const n = steps.length;
  const xOf = (index: number) => ((index + 0.5) / n) * 100;
  const yOf = (index: number) => (index % 2 === 0 ? LOW : HIGH);
  const progress = railProgress(steps, current);
  // Lines between neighbours; the one being travelled is split where the character is.
  const lines = steps.slice(1).map((_, k) => {
    const reach = Math.min(Math.max(progress - (k + 1), 0), 1);
    return { k, reach };
  });
  return (
    <div className={s.sky} style={{ "--n": n } as CSSProperties}>
      <svg
        className={s.lines}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <title>Postęp</title>
        {lines.map(({ k, reach }) => {
          const x1 = xOf(k);
          const y1 = yOf(k);
          const x2 = xOf(k + 1);
          const y2 = yOf(k + 1);
          const xm = x1 + (x2 - x1) * reach;
          const ym = y1 + (y2 - y1) * reach;
          return (
            <g key={k}>
              <line className={s.dim} x1={xm} y1={ym} x2={x2} y2={y2} />
              {reach > 0 ? (
                <line className={s.lit} x1={x1} y1={y1} x2={xm} y2={ym} />
              ) : null}
            </g>
          );
        })}
      </svg>
      <ol className={s.stars} aria-label={ariaLabel}>
        {steps.map((step, index) => (
          <li
            key={step.key}
            className={s.star}
            data-side={index % 2 === 0 ? "below" : "above"}
            style={
              {
                "--x": xOf(index),
                "--y": yOf(index),
                "--shift":
                  index === 0 ? "-30%" : index === n - 1 ? "-70%" : "-50%",
              } as CSSProperties
            }
          >
            <StepTrigger step={step} className={s.point}>
              <span className={s.at}>{step.at}</span>
            </StepTrigger>
            <span className={s.label} data-state={step.state}>
              <span className={s.labelAt}>
                {step.state === "locked"
                  ? levelsAway(step.at - current)
                  : `${step.at} ${unit}`}
              </span>
              <span className={s.name}>
                {step.state === "locked"
                  ? step.teaser
                  : step.state === "pending"
                    ? "Wybierz"
                    : step.value}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
