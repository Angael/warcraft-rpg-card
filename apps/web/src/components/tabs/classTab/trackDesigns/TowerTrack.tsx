/**
 * Why: level-track design I, "Wieża": the track as a tower climbed from the ground up. A ruler with one
 * notch per level rises on the left, filled to the character's level with a "you are here" mark; every
 * milestone hangs off the ruler at its true height, so the distances between them are real.
 * Use in: the class tab's path and talent tracks (design exploration).
 */
import type { CSSProperties } from "react";
import { StepTrigger, levelsAway } from "./StepTrigger";
import s from "./TowerTrack.module.css";
import type { TrackProps, TrackStep } from "./gladiatorTracks";

const kicker = (step: TrackStep, current: number) =>
  ({
    done: "wybrane",
    pending: "czeka na wybór",
    auto: "ze ścieżki",
    locked: levelsAway(step.at - current),
  })[step.state];

export function TowerTrack({
  steps,
  current,
  unit = "lvl",
  "aria-label": ariaLabel,
}: TrackProps) {
  const top = Math.max(steps.at(-1)?.at ?? 1, current);
  const milestone = new Map(steps.map((step) => [step.at, step.state]));
  return (
    <div className={s.tower} style={{ "--top": top } as CSSProperties}>
      <div className={s.ruler} aria-hidden>
        {Array.from({ length: top }, (_, index) => {
          const level = index + 1;
          return (
            <span
              key={level}
              className={s.notch}
              style={{ "--i": index } as CSSProperties}
              data-filled={level <= current || undefined}
              data-milestone={milestone.get(level)}
            />
          );
        })}
      </div>
      <span
        className={s.here}
        style={{ "--at": current } as CSSProperties}
        aria-label={`Teraz ${current} ${unit}`}
      >
        {current} {unit}
      </span>
      <ol className={s.floors} aria-label={ariaLabel}>
        {steps.map((step) => (
          <li
            key={step.key}
            className={s.floor}
            style={{ "--at": step.at } as CSSProperties}
          >
            <StepTrigger step={step} className={s.row}>
              <span className={s.at}>
                {step.at}
                <small>{unit}</small>
              </span>
              <span className={s.body}>
                <span className={s.kicker}>{kicker(step, current)}</span>
                <span className={s.name}>
                  {step.state === "locked"
                    ? step.teaser
                    : step.state === "pending"
                      ? "Wybierz zdolność"
                      : step.value}
                </span>
              </span>
            </StepTrigger>
          </li>
        ))}
      </ol>
    </div>
  );
}
