/**
 * Why: level-track design F, "Zakładki": the track as the tabbed edge of a book. A narrow column of level
 * tabs (picked, waiting, later) runs down the left; the selected tab's page fills the right with the
 * picked cards, the options to pick from, or a preview. On a phone the tabs run across the top.
 * Use in: the class tab's path and talent tracks (design exploration).
 */
import { PlainButton } from "@/ui";
import { useState } from "react";
import { levelsAway, nextStep } from "./StepTrigger";
import s from "./TabsTrack.module.css";
import type { TrackProps, TrackStep } from "./gladiatorTracks";

const caption = (step: TrackStep, current: number) =>
  ({
    done: "wybrane",
    pending: "czeka na wybór",
    auto: "ze ścieżki",
    locked: levelsAway(step.at - current),
  })[step.state];

export function TabsTrack({
  steps,
  current,
  unit = "lvl",
  "aria-label": ariaLabel,
}: TrackProps) {
  const next = nextStep(steps, current);
  const fallback =
    steps.find((step) => step.state === "pending") ?? next ?? steps.at(-1);
  const [selectedKey, setSelectedKey] = useState<string | undefined>();
  const selected = steps.find((step) => step.key === selectedKey) ?? fallback;
  return (
    <div className={s.book}>
      <div className={s.inner}>
        <ol className={s.tabs} aria-label={ariaLabel}>
          {steps.map((step) => (
            <li key={step.key}>
              <PlainButton
                className={s.tab}
                data-state={step.state}
                data-selected={step === selected || undefined}
                aria-pressed={step === selected}
                onClick={() => setSelectedKey(step.key)}
              >
                <span className={s.tabAt}>{step.at}</span>
                <span className={s.tabUnit}>{unit}</span>
              </PlainButton>
            </li>
          ))}
        </ol>
        {selected ? (
          <section
            key={selected.key}
            className={s.page}
            data-state={selected.state}
          >
            <header className={s.pageHead}>
              <span className={s.kicker}>
                {selected.at} {unit} · {caption(selected, current)}
              </span>
              <h4 className={s.title}>
                {selected.state === "locked"
                  ? selected.teaser
                  : selected.state === "pending"
                    ? `Do wyboru: ${selected.teaser}`
                    : selected.value}
              </h4>
              {selected.onClick ? (
                <PlainButton className={s.action} onClick={selected.onClick}>
                  {selected.state === "pending" ? "Wybierz" : "Zmień wybór"} →
                </PlainButton>
              ) : null}
            </header>
            <div className={s.body}>
              {selected.state === "pending" || selected.state === "locked"
                ? selected.options
                : selected.details}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
