/**
 * Why: level-track design C, "Pasek": one segmented experience bar, a segment per level, with a pin on
 * every milestone. Each pin says its state at a glance (picked: solid with a tick; waiting for a pick:
 * warning ring that breathes; later: dashed with a lock) and the selected one stands up from the bar.
 * The selected milestone opens below with everything about it: the picked cards, or all the options to
 * pick from, or a preview of a later level.
 * Use in: the class tab's path and talent tracks (design exploration).
 */
import { PlainButton } from "@/ui";
import { Check, Lock } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { levelsAway, nextStep } from "./StepTrigger";
import s from "./XpBarTrack.module.css";
import type { TrackProps, TrackStep } from "./gladiatorTracks";

const stateWord = (step: TrackStep, current: number) =>
  ({
    done: "wybrane",
    pending: "czeka na wybór",
    auto: "ze ścieżki",
    locked: levelsAway(step.at - current),
  })[step.state];

function PinMark({ step }: { step: TrackStep }) {
  if (step.state === "done") return <Check size={10} strokeWidth={3.5} />;
  if (step.state === "pending") return <>!</>;
  if (step.state === "locked") return <Lock size={9} strokeWidth={3} />;
  return null;
}

export function XpBarTrack({
  steps,
  current,
  unit = "lvl",
  "aria-label": ariaLabel,
}: TrackProps) {
  const last = steps.at(-1)?.at ?? current;
  const top = Math.max(last, current);
  const next = nextStep(steps, current);
  const fallback =
    steps.find((step) => step.state === "pending") ?? next ?? steps.at(-1);
  const [selectedKey, setSelectedKey] = useState<string | undefined>();
  const selected = steps.find((step) => step.key === selectedKey) ?? fallback;
  const milestoneAt = new Map(steps.map((step) => [step.at, step]));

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
          {Array.from({ length: top }, (_, index) => {
            const level = index + 1;
            return (
              <span
                key={level}
                className={s.segment}
                style={{ "--i": index } as CSSProperties}
                data-filled={level <= current || undefined}
                data-milestone={milestoneAt.get(level)?.state}
              />
            );
          })}
        </div>
        {steps.map((step) => (
          <PlainButton
            key={step.key}
            className={s.pin}
            data-state={step.state}
            data-selected={step === selected || undefined}
            aria-pressed={step === selected}
            aria-label={`${step.at} ${unit}: ${stateWord(step, current)}`}
            style={{ "--at": step.at } as CSSProperties}
            onClick={() => setSelectedKey(step.key)}
          >
            <span className={s.pinHead}>
              {step.at}
              <span className={s.mark} aria-hidden>
                <PinMark step={step} />
              </span>
            </span>
            <span className={s.pinStem} />
          </PlainButton>
        ))}
      </div>

      <p className={s.legend} aria-hidden>
        <span data-state="done">wybrane</span>
        <span data-state="pending">czeka na wybór</span>
        <span data-state="locked">później</span>
      </p>

      {selected ? (
        <section
          key={selected.key}
          className={s.detail}
          data-state={selected.state}
          style={{ "--at": selected.at, "--top": top } as CSSProperties}
          aria-label={`${selected.at} ${unit}`}
        >
          <header className={s.detailHead}>
            <span className={s.detailAt}>
              {selected.at}
              <small> {unit}</small>
            </span>
            <span className={s.kicker}>{stateWord(selected, current)}</span>
            {selected.onClick ? (
              <PlainButton className={s.action} onClick={selected.onClick}>
                {selected.state === "pending" ? "Wybierz" : "Zmień wybór"} →
              </PlainButton>
            ) : null}
          </header>
          {selected.state === "pending" ? (
            <>
              <p className={s.lead}>
                Do wyboru: {selected.teaser}. Kliknij „Wybierz”, żeby
                zdecydować.
              </p>
              {selected.options}
            </>
          ) : selected.state === "locked" ? (
            <>
              <p className={s.lead}>
                Na {selected.at} {unit}: {selected.teaser}.
              </p>
              {selected.options}
            </>
          ) : (
            selected.details
          )}
        </section>
      ) : null}
    </div>
  );
}
