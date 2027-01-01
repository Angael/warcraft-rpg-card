import { plural } from "@/lib/plural";
/**
 * Why: one month of the campaign's calendar, Monday first: what is planned, which notes are pinned and which feast it is, day by day.
 * It always has six weeks, so turning the pages moves nothing. A wide grid shows titles, a narrow one only marks (the day's
 * list is beside or under it).
 * Use in: CampaignCalendarPage. Keep out: what a day holds in full (DayPanel) and changing anything.
 */
import { PlainButton, cx } from "@/ui";
import {
  type CampaignNote,
  type WorldEvent,
  dateOf,
  dayOf,
  weekdayOf,
} from "@wrpg/campaign";
import { NotebookText, PartyPopper } from "lucide-react";
import { feastsOn } from "../feasts";
import { WEEKDAYS, WEEKDAYS_SHORT, clockOf, dayAndMonth } from "../worldText";
import s from "./MonthGrid.module.css";
import { EventIcon } from "./WorldIcons";

const CELLS = 42;
const SHOWN = 3;

export function MonthGrid({
  year,
  month,
  today,
  selected,
  events,
  notes,
  showTime,
  onSelect,
}: {
  year: number;
  month: number;
  today: number;
  selected: number;
  events: readonly WorldEvent[];
  /** Only those pinned to a day matter. */
  notes: readonly CampaignNote[];
  showTime: boolean;
  onSelect: (day: number) => void;
}) {
  const first = dayOf({ year, month, date: 1 });
  const start = first - weekdayOf(first);
  return (
    <div className={s.calendar}>
      <div className={s.weekdays} aria-hidden>
        {WEEKDAYS.map((name, i) => (
          <span key={name}>
            <span className={s.long}>{name}</span>
            <span className={s.short}>{WEEKDAYS_SHORT[i]}</span>
          </span>
        ))}
      </div>
      <div className={s.days}>
        {Array.from({ length: CELLS }, (_, i) => {
          const day = start + i;
          const at = dateOf(day);
          const feasts = feastsOn(day);
          const planned = events.filter((event) => event.day === day);
          const pinned = notes.filter((note) => note.day === day);
          const lines = [
            ...planned.map((event) => ({
              key: event.id,
              kind: event.kind as string,
              isSecret: event.secret,
              icon: <EventIcon kind={event.kind} size={13} />,
              text:
                showTime && event.minute !== undefined
                  ? `${clockOf(event.minute)} ${event.title}`
                  : event.title,
            })),
            ...pinned.map((note) => ({
              key: note.id,
              kind: "note",
              isSecret: undefined,
              icon: <NotebookText size={13} aria-hidden />,
              text: note.title || "Bez tytułu",
            })),
          ];
          const count = (n: number, ...words: [string, string, string]) =>
            n ? `, ${n} ${plural(n, ...words)}` : "";
          return (
            <PlainButton
              key={day}
              className={s.day}
              data-other={at.month !== month || undefined}
              data-past={day < today || undefined}
              data-feast={feasts.length > 0 || undefined}
              aria-current={day === today ? "date" : undefined}
              aria-pressed={day === selected}
              aria-label={`${dayAndMonth(day)}${count(planned.length, "wydarzenie", "wydarzenia", "wydarzeń")}${count(pinned.length, "notatka", "notatki", "notatek")}${feasts.map(({ name }) => `, ${name}`).join("")}`}
              onClick={() => onSelect(day)}
            >
              <span className={s.top}>
                <span className={s.number}>{at.date}</span>
                {feasts.length ? (
                  <PartyPopper size={14} className={s.feast} aria-hidden />
                ) : null}
              </span>
              <span className={s.lines}>
                {lines
                  .slice(0, lines.length > SHOWN ? SHOWN - 1 : SHOWN)
                  .map(({ key, kind, isSecret, icon, text }) => (
                    <span
                      key={key}
                      className={s.line}
                      data-kind={kind}
                      data-secret={isSecret}
                    >
                      {icon}
                      <span>{text}</span>
                    </span>
                  ))}
                {lines.length > SHOWN ? (
                  <span className={s.more}>
                    i jeszcze {lines.length - SHOWN + 1}
                  </span>
                ) : null}
              </span>
              <span className={cx(s.marks)}>
                {lines.slice(0, 4).map(({ key, kind }) => (
                  <i key={key} data-kind={kind} />
                ))}
              </span>
            </PlainButton>
          );
        })}
      </div>
    </div>
  );
}
