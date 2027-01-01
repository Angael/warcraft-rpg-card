import { plural } from "@/lib/plural";
/**
 * Why: one month of the campaign's calendar, Monday first: what is planned, which notes are pinned and which feast it is, day by day.
 * It always has six weeks, so turning the pages moves nothing. A wide grid shows titles, a narrow one only marks (the day's
 * list is beside or under it).
 * Use in: CampaignCalendarPage. Keep out: what a day holds in full (DayPanel) and the editors: an event or a note here only opens its own.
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
import type { ReactNode } from "react";
import { feastsOn } from "../feasts";
import {
  MONTHS,
  WEEKDAYS,
  WEEKDAYS_SHORT,
  dayAndMonth,
  shortYear,
} from "../worldText";
import s from "./MonthGrid.module.css";
import { MARK_TONES, MarkSign, SeenSign } from "./WorldIcons";

const CELLS = 42;
const SHOWN = 3;

function Line({
  icon,
  text,
  aside,
  onOpen,
}: {
  icon: ReactNode;
  text: string;
  aside: ReactNode;
  /** Absent: a click on it picks the day. */
  onOpen?: () => void;
}) {
  const words = (
    <>
      {icon}
      <span>{text}</span>
      {aside}
    </>
  );
  return onOpen ? (
    <PlainButton className={s.line} onClick={onOpen}>
      {words}
    </PlainButton>
  ) : (
    <span className={s.line}>{words}</span>
  );
}

export function MonthGrid({
  year,
  month,
  today,
  selected,
  events,
  notes,
  isGm = false,
  canEdit,
  onSelect,
  onEdit,
  onOpenNote,
}: {
  year: number;
  month: number;
  today: number;
  selected: number;
  events: readonly WorldEvent[];
  /** Only those pinned to a day matter. */
  notes: readonly CampaignNote[];
  /** Each event says whether the players see it. */
  isGm?: boolean;
  /** Other events only lead to their day. */
  canEdit: (event: WorldEvent) => boolean;
  onSelect: (day: number) => void;
  onEdit: (event: WorldEvent) => void;
  onOpenNote: (note: CampaignNote) => void;
}) {
  const first = dayOf({ year, month, date: 1 });
  const start = first - weekdayOf(first);
  return (
    <section
      className={s.calendar}
      aria-label={`${MONTHS[month - 1]} ${shortYear(year)}`}
    >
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
              color: MARK_TONES[event.color],
              icon: <MarkSign mark={event} size={13} />,
              text: event.title,
              aside: isGm ? (
                <SeenSign isSecret={event.secret} size={13} />
              ) : null,
              onOpen: canEdit(event) ? () => onEdit(event) : undefined,
            })),
            ...pinned.map((note) => ({
              key: note.id,
              color: undefined,
              icon: <NotebookText size={13} aria-hidden />,
              text: note.title || "Bez tytułu",
              aside: null,
              onOpen: () => onOpenNote(note),
            })),
          ];
          const count = (n: number, ...words: [string, string, string]) =>
            n ? `, ${n} ${plural(n, ...words)}` : "";
          return (
            <div
              key={day}
              className={s.day}
              data-other={at.month !== month || undefined}
              data-past={day < today || undefined}
              data-feast={feasts.length > 0 || undefined}
              data-today={day === today || undefined}
              data-selected={day === selected || undefined}
            >
              {/* It covers the whole day, under the events. */}
              <PlainButton
                className={s.pick}
                aria-current={day === today ? "date" : undefined}
                aria-pressed={day === selected}
                aria-label={`${dayAndMonth(day)}${count(planned.length, "wydarzenie", "wydarzenia", "wydarzeń")}${count(pinned.length, "notatka", "notatki", "notatek")}${feasts.map(({ name }) => `, ${name}`).join("")}`}
                onClick={() => onSelect(day)}
              />
              <span className={s.top}>
                <span className={s.number}>{at.date}</span>
                {feasts.length ? (
                  <PartyPopper size={14} className={s.feast} aria-hidden />
                ) : null}
              </span>
              <span className={s.lines}>
                {lines
                  .slice(0, lines.length > SHOWN ? SHOWN - 1 : SHOWN)
                  .map(({ key, ...line }) => (
                    <Line key={key} {...line} />
                  ))}
                {lines.length > SHOWN ? (
                  <span className={s.more}>
                    i jeszcze {lines.length - SHOWN + 1}
                  </span>
                ) : null}
              </span>
              <span className={cx(s.marks)}>
                {lines.slice(0, 4).map(({ key, color }) => (
                  <i key={key} style={{ background: color }} />
                ))}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
