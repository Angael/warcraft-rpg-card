/**
 * Why: level-track design J, "Karuzela": one milestone at a time, big. Every milestone is a full card in a
 * horizontal strip that snaps (swipe on a phone, arrows or the scrubber elsewhere); the card shows the
 * level, its state, the name and everything under it. The scrubber below is the whole track at a glance:
 * a segment per level, a mark per milestone, the visible one raised.
 * Use in: the class tab's path and talent tracks (design exploration).
 */
import { IconButton, PlainButton } from "@/ui";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import s from "./CarouselTrack.module.css";
import { levelsAway, nextStep } from "./StepTrigger";
import type { TrackProps, TrackStep } from "./gladiatorTracks";

const caption = (step: TrackStep, current: number) =>
  ({
    done: "wybrane",
    pending: "czeka na wybór",
    auto: "ze ścieżki",
    locked: levelsAway(step.at - current),
  })[step.state];

export function CarouselTrack({
  steps,
  current,
  unit = "lvl",
  "aria-label": ariaLabel,
}: TrackProps) {
  const strip = useRef<HTMLOListElement>(null);
  const next = nextStep(steps, current);
  const start = Math.max(
    0,
    steps.findIndex((step) => step.state === "pending" || step === next),
  );
  const [active, setActive] = useState(start);
  const top = Math.max(steps.at(-1)?.at ?? 1, current);

  const go = (index: number, smooth = true) => {
    const list = strip.current;
    const card = list?.children[index] as HTMLElement | undefined;
    if (!list || !card) return;
    list.scrollTo({
      left:
        card.offsetLeft -
        list.offsetLeft -
        (list.clientWidth - card.offsetWidth) / 2,
      behavior: smooth ? "smooth" : "instant",
    });
  };
  // biome-ignore lint/correctness/useExhaustiveDependencies: only on mount, to the first open milestone
  useEffect(() => go(start, false), []);

  const onScroll = () => {
    const list = strip.current;
    if (!list) return;
    const middle = list.scrollLeft + list.clientWidth / 2;
    let best = 0;
    for (const [index, child] of [...list.children].entries()) {
      const el = child as HTMLElement;
      const centre = el.offsetLeft - list.offsetLeft + el.offsetWidth / 2;
      const bestEl = list.children[best] as HTMLElement;
      if (
        Math.abs(centre - middle) <
        Math.abs(
          bestEl.offsetLeft - list.offsetLeft + bestEl.offsetWidth / 2 - middle,
        )
      )
        best = index;
    }
    setActive(best);
  };

  return (
    <div className={s.carousel}>
      <ol
        ref={strip}
        className={s.strip}
        aria-label={ariaLabel}
        onScroll={onScroll}
      >
        {steps.map((step, index) => (
          <li
            key={step.key}
            className={s.card}
            data-state={step.state}
            data-active={index === active || undefined}
          >
            <header className={s.head}>
              <span className={s.at}>
                {step.at}
                <small> {unit}</small>
              </span>
              <span className={s.kicker}>{caption(step, current)}</span>
            </header>
            <h4 className={s.name}>
              {step.state === "locked"
                ? step.teaser
                : step.state === "pending"
                  ? `Do wyboru: ${step.teaser}`
                  : step.value}
            </h4>
            {step.onClick ? (
              <PlainButton className={s.action} onClick={step.onClick}>
                {step.state === "pending" ? "Wybierz" : "Zmień wybór"} →
              </PlainButton>
            ) : null}
            <div className={s.body}>
              {step.state === "pending" || step.state === "locked"
                ? step.options
                : step.details}
            </div>
          </li>
        ))}
      </ol>

      <div className={s.controls}>
        <IconButton
          tooltip="Poprzedni"
          variant="subtle"
          disabled={active === 0}
          onClick={() => go(active - 1)}
        >
          <ChevronLeft size={18} />
        </IconButton>
        <div className={s.scrubber} style={{ "--top": top } as CSSProperties}>
          <div className={s.segments} aria-hidden>
            {Array.from({ length: top }, (_, index) => (
              <span
                key={index}
                className={s.segment}
                data-filled={index < current || undefined}
              />
            ))}
          </div>
          {steps.map((step, index) => (
            <PlainButton
              key={step.key}
              className={s.mark}
              data-state={step.state}
              data-active={index === active || undefined}
              aria-label={`${step.at} ${unit}`}
              aria-pressed={index === active}
              style={{ "--at": step.at } as CSSProperties}
              onClick={() => go(index)}
            >
              {step.at}
            </PlainButton>
          ))}
        </div>
        <IconButton
          tooltip="Następny"
          variant="subtle"
          disabled={active === steps.length - 1}
          onClick={() => go(active + 1)}
        >
          <ChevronRight size={18} />
        </IconButton>
      </div>
    </div>
  );
}
