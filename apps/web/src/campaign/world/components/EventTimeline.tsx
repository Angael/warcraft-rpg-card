/**
 * Why: the campaign's events on one line of time: a campaign may have three of them in two
 * years, and turning the months to find them is no way. The wait between two days is the space between them, dashed when it
 * is longer than two months.
 * Use in: EventsPanel. Keep out: picking which events to show, and scrolling.
 */
import { type WorldEvent, dateOf } from "@wrpg/campaign";
import type { CSSProperties, Ref } from "react";
import { dayAndMonth, fullDate, roughlyAway } from "../worldText";
import { EventRow } from "./EventRow";
import s from "./EventTimeline.module.css";

const LONG_WAIT = 62;
/** Grows ever slower: a day is 5 px, a year 33. */
const spaceFor = (days: number) => Math.round(1 + 3.8 * Math.log2(days + 1));

export function EventTimeline({
  events,
  today,
  isGm,
  onOpen,
  focusDay,
  focusRef,
}: {
  /** From the earliest. */
  events: readonly WorldEvent[];
  today: number;
  isGm: boolean;
  onOpen: (event: WorldEvent) => void;
  /** The day whose row the caller leads to, through `focusRef`. */
  focusDay?: number;
  focusRef?: Ref<HTMLLIElement>;
}) {
  // Today is always on the line, also with nothing planned.
  const days = [...new Set([...events.map(({ day }) => day), today])].sort(
    (a, b) => a - b,
  );
  const thisYear = dateOf(today).year;
  return (
    <ol className={s.line}>
      {days.map((day, i) => {
        const wait = i ? day - (days[i - 1] ?? day) : 0;
        return (
          <li
            key={day}
            ref={day === focusDay ? focusRef : undefined}
            className={s.day}
            data-today={day === today || undefined}
            data-past={day < today || undefined}
            data-far={wait >= LONG_WAIT || undefined}
            style={{ "--wait": `${wait && spaceFor(wait)}px` } as CSSProperties}
          >
            <div className={s.when}>
              <strong>
                {dateOf(day).year === thisYear
                  ? dayAndMonth(day)
                  : fullDate(day)}
              </strong>
              <span>{roughlyAway(day, today)}</span>
            </div>
            {events
              .filter((event) => event.day === day)
              .map((event) => (
                <EventRow
                  key={event.id}
                  event={event}
                  isGm={isGm}
                  onOpen={onOpen}
                />
              ))}
          </li>
        );
      })}
    </ol>
  );
}
