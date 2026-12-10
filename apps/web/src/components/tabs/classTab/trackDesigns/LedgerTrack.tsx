/**
 * Why: level-track design A, "Kodeks": the track as a typeset ledger. Each milestone is a line with a big
 * display numeral, a small-caps state and the chosen name; later levels recede. Progress shows one of two
 * ways (`progress`): "spine", a segmented column on the left with one segment per level, or "next", the
 * next milestone's row saying what it unlocks and how far it is, with its own fill.
 * Use in: the class tab's path and talent tracks (design exploration).
 */
import type { CSSProperties } from "react";
import s from "./LedgerTrack.module.css";
import { StepTrigger, levelsAway, nextStep } from "./StepTrigger";
import type { TrackProps, TrackStep } from "./gladiatorTracks";

const kicker = (step: TrackStep, current: number, isNext: boolean) => {
  switch (step.state) {
    case "done":
      return "wybrane";
    case "pending":
      return "czeka na wybór";
    case "auto":
      return "ze ścieżki";
    default:
      return isNext
        ? `${levelsAway(step.at - current)} odblokujesz`
        : levelsAway(step.at - current);
  }
};

export function LedgerTrack({
  steps,
  current,
  unit = "lvl",
  progress = "spine",
  "aria-label": ariaLabel,
}: TrackProps & { progress?: "spine" | "next" }) {
  const next = nextStep(steps, current);
  return (
    <ol className={s.ledger} data-progress={progress} aria-label={ariaLabel}>
      {steps.map((step, index) => {
        const from = steps[index - 1]?.at ?? 0;
        const isNext = step === next;
        const showNext = isNext && progress === "next";
        return (
          <li
            key={step.key}
            className={s.item}
            data-next={showNext || undefined}
          >
            {progress === "spine" ? (
              <span className={s.spine} aria-hidden>
                {Array.from({ length: step.at - from }, (_, k) => (
                  <span
                    key={from + k + 1}
                    className={s.seg}
                    data-filled={from + k + 1 <= current || undefined}
                    data-state={step.state}
                  />
                ))}
              </span>
            ) : null}
            <StepTrigger step={step} className={s.row}>
              <span className={s.num}>
                {step.at}
                <small>{unit}</small>
              </span>
              <span className={s.body}>
                <span className={s.kicker}>
                  {kicker(step, current, showNext)}
                </span>
                {step.state !== "locked" ? (
                  <span className={s.name}>
                    {step.state === "pending" ? "Wybierz zdolność" : step.value}
                  </span>
                ) : showNext ? (
                  <span className={s.name}>{step.teaser}</span>
                ) : null}
                {showNext ? (
                  <span
                    className={s.nextTrack}
                    style={
                      {
                        "--f": (current - from) / (step.at - from),
                      } as CSSProperties
                    }
                  >
                    <span className={s.nextFill} />
                  </span>
                ) : null}
              </span>
              {step.state === "locked" && !showNext ? null : (
                <span className={s.arrow} aria-hidden>
                  →
                </span>
              )}
            </StepTrigger>
          </li>
        );
      })}
    </ol>
  );
}
