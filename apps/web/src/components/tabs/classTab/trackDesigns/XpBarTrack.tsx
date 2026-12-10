/**
 * Why: level-track design C, "Pasek": one segmented experience bar, a segment per level, with a pin on
 * every milestone. Pins select; the selected milestone opens below the bar with its full option cards
 * inline (no hover needed) and a link to pick or change it.
 * Use in: the class tab's path and talent tracks (design exploration).
 */
import { PlainButton, type StepperProps } from "@/ui";
import { type CSSProperties, useState } from "react";
import { levelsAway, nextStep } from "./StepTrigger";
import s from "./XpBarTrack.module.css";

const STATE_WORD = {
  done: "wybrane",
  pending: "czeka na wybór",
  auto: "ze ścieżki",
  locked: "później",
} as const;

export function XpBarTrack({
  steps,
  current,
  unit = "lvl",
  "aria-label": ariaLabel,
}: StepperProps) {
  const last = steps.at(-1)?.at ?? current;
  const top = Math.max(last, current);
  const next = nextStep(steps, current);
  const fallback =
    steps.find((step) => step.state === "pending") ?? next ?? steps.at(-1);
  const [selectedKey, setSelectedKey] = useState<string | undefined>();
  const selected = steps.find((step) => step.key === selectedKey) ?? fallback;

  return (
    <div className={s.root}>
      <div className={s.head}>
        <span className={s.level}>
          {current}
          <small> {unit}</small>
        </span>
        {next ? (
          <span className={s.to}>
            do {next.at} {unit}: {levelsAway(next.at - current).slice(3)}
          </span>
        ) : null}
      </div>

      <div
        className={s.bar}
        style={{ "--top": top } as CSSProperties}
        aria-label={ariaLabel}
      >
        <div className={s.segments} aria-hidden>
          {Array.from({ length: top }, (_, index) => (
            <span
              key={index}
              className={s.segment}
              data-filled={index < current || undefined}
            />
          ))}
        </div>
        {steps.map((step) => (
          <PlainButton
            key={step.key}
            className={s.pin}
            data-state={step.state}
            data-selected={step === selected || undefined}
            aria-pressed={step === selected}
            aria-label={`${step.at} ${unit}`}
            style={{ "--at": step.at } as CSSProperties}
            onClick={() => setSelectedKey(step.key)}
          >
            <span className={s.pinHead}>{step.at}</span>
            <span className={s.pinStem} />
          </PlainButton>
        ))}
      </div>

      {selected ? (
        <section
          className={s.detail}
          data-state={selected.state}
          style={
            {
              "--at": selected.at,
              "--top": top,
            } as CSSProperties
          }
        >
          <header className={s.detailHead}>
            <span className={s.kicker}>
              {selected.at} {unit} · {STATE_WORD[selected.state]}
            </span>
            {selected.onClick ? (
              <PlainButton className={s.action} onClick={selected.onClick}>
                {selected.state === "pending" ? "Wybierz" : "Zmień wybór"} →
              </PlainButton>
            ) : null}
          </header>
          {selected.state === "pending" && !selected.details ? (
            <p className={s.empty}>Nic jeszcze nie wybrano na tym poziomie.</p>
          ) : (
            (selected.details ?? (
              <p className={s.empty}>Brak opisu tego poziomu.</p>
            ))
          )}
        </section>
      ) : null}
    </div>
  );
}
