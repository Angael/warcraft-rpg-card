/**
 * Why: level-track design H, "Kronika": the track told as a short chronicle in prose. What was picked
 * reads as a sentence with every name a link to its level; a level waiting for a pick is a call to act in
 * the middle of the story; what is still ahead closes it in a quieter voice, with how far it is.
 * Use in: the class tab's path and talent tracks (design exploration).
 */
import { Fragment } from "react";
import s from "./ChronicleTrack.module.css";
import { StepTrigger, levelsAway } from "./StepTrigger";
import type { TrackProps, TrackStep } from "./gladiatorTracks";

const joinLast = (items: React.ReactNode[], last: string) =>
  items.map((item, index) => (
    <Fragment key={index}>
      {index === 0 ? null : index === items.length - 1 ? ` ${last} ` : ", "}
      {item}
    </Fragment>
  ));

export function ChronicleTrack({
  steps,
  current,
  unit = "lvl",
  "aria-label": ariaLabel,
}: TrackProps) {
  const past = steps.filter(
    (step) => step.state === "done" || step.state === "auto",
  );
  const waiting = steps.filter((step) => step.state === "pending");
  const ahead = steps.filter((step) => step.state === "locked");
  const at = (step: TrackStep) => (
    <span className={s.at}>
      {step.at} {unit}
    </span>
  );
  return (
    <div className={s.chronicle} aria-label={ariaLabel}>
      {past.length > 0 ? (
        <p className={s.past}>
          {joinLast(
            past.map((step, index) => (
              <Fragment key={step.key}>
                {index === 0 ? "Na" : "na"} {at(step)}{" "}
                <StepTrigger step={step} className={s.name}>
                  {step.value}
                </StepTrigger>
              </Fragment>
            )),
            "i",
          )}
        </p>
      ) : null}
      {waiting.map((step) => (
        <p key={step.key} className={s.call}>
          <StepTrigger step={step} className={s.callButton}>
            <span className={s.callAt}>{at(step)} czeka na wybór</span>
            <span className={s.callText}>{step.teaser} — wybierz →</span>
          </StepTrigger>
        </p>
      ))}
      {ahead.length > 0 ? (
        <p className={s.ahead}>
          Przed tobą{" "}
          {joinLast(
            ahead.map((step) => (
              <Fragment key={step.key}>
                <StepTrigger step={step} className={s.later}>
                  {at(step)}
                </StepTrigger>{" "}
                <span className={s.away}>
                  ({levelsAway(step.at - current)}: {step.teaser})
                </span>
              </Fragment>
            )),
            "i",
          )}
          .
        </p>
      ) : null}
    </div>
  );
}
