import { plural } from "@/lib/plural";
/**
 * Why: one month of the campaign's calendar, Monday first: what is planned, which notes are pinned and which feast it is, day by day.
 * It always has six weeks, so turning the pages moves nothing. A wide grid shows titles, a narrow one only marks (the day's
 * list is beside or under it).
 * Use in: CampaignCalendarPage. Keep out: what a day holds in full (DayPanel) and the editors: an event or a note here only opens its own,
 * and the buttons of a day under the mouse only call the page.
 */
import { IconButton, PlainButton } from "@/ui";
import {
  type CampaignNote,
  type WorldEvent,
  dateOf,
  dayOf,
  weekdayOf,
} from "@wrpg/campaign";
import { CalendarCheck2, NotebookText, PartyPopper, Plus } from "lucide-react";
import { type CSSProperties, type ReactNode, useState } from "react";
import { feastsOn } from "../feasts";
import {
  MONTHS,
  WEEKDAYS,
  WEEKDAYS_SHORT,
  dayAndMonth,
  shortYear,
} from "../worldText";
import s from "./MonthGrid.module.css";
import { MARK_TONES, MarkSign, SeenSign, TextSign } from "./WorldIcons";

const CELLS = 42;
const SHOWN = 3;

function Line({
  icon,
  text,
  color,
  isHidden,
  aside,
  onOpen,
}: {
  icon: ReactNode;
  text: string;
  /** An event's own; a note has none. */
  color?: string;
  /** The players do not see it, so it has no background. */
  isHidden?: boolean;
  aside: ReactNode;
  onOpen: () => void;
}) {
  return (
    <PlainButton
      className={s.line}
      data-tinted={(color && !isHidden) || undefined}
      style={{ "--mark": color } as CSSProperties}
      onClick={onOpen}
    >
      {icon}
      <span>{text}</span>
      {aside}
    </PlainButton>
  );
}

interface DayProps {
  today: number;
  selected: number;
  events: readonly WorldEvent[];
  notes: readonly CampaignNote[];
  /** Each event says whether the players see it. */
  isGm?: boolean;
  onSelect: (day: number) => void;
  /** Opens it without picking its day. */
  onOpenEvent: (event: WorldEvent) => void;
  onOpenNote: (note: CampaignNote) => void;
  /** Under the mouse a day offers these without being picked. Absent: the user may not. */
  onAddEvent?: (day: number) => void;
  onMakeToday?: (day: number) => void;
}

function Day({
  day,
  isOther,
  today,
  selected,
  events,
  notes,
  isGm,
  onSelect,
  onOpenEvent,
  onOpenNote,
  onAddEvent,
  onMakeToday,
}: DayProps & {
  day: number;
  /** Of the month before or after. */
  isOther: boolean;
}) {
  /** Only a mouse: by touch and keyboard one picks the day, and the page has the same buttons. */
  const [isOver, setIsOver] = useState(false);
  const hasTools = isOver && !!(onAddEvent || (onMakeToday && day !== today));
  const at = dateOf(day);
  const feasts = feastsOn(day);
  const lines = [
    ...events.map((event) => ({
      key: event.id,
      color: MARK_TONES[event.color],
      isHidden: event.secret,
      icon: <MarkSign mark={event} size={13} />,
      text: event.title,
      aside: (
        <>
          {event.text ? <TextSign size={13} /> : null}
          {isGm ? <SeenSign isSecret={event.secret} size={13} /> : null}
        </>
      ),
      onOpen: () => onOpenEvent(event),
    })),
    ...notes.map((note) => ({
      key: note.id,
      color: undefined,
      isHidden: false,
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
      className={s.day}
      data-other={isOther || undefined}
      data-past={day < today || undefined}
      data-feast={feasts.length > 0 || undefined}
      data-today={day === today || undefined}
      data-selected={day === selected || undefined}
      data-tools={hasTools || undefined}
      onPointerEnter={({ pointerType }) => setIsOver(pointerType === "mouse")}
      onPointerLeave={() => setIsOver(false)}
    >
      {/* It covers the whole day, under the events. */}
      <PlainButton
        className={s.pick}
        aria-current={day === today ? "date" : undefined}
        aria-pressed={day === selected}
        aria-label={`${dayAndMonth(day)}${count(events.length, "wydarzenie", "wydarzenia", "wydarzeń")}${count(notes.length, "notatka", "notatki", "notatek")}${feasts.map(({ name }) => `, ${name}`).join("")}`}
        onClick={() => onSelect(day)}
      />
      <span className={s.top}>
        <span className={s.number}>{at.date}</span>
        {feasts.length ? (
          <PartyPopper size={14} className={s.feast} aria-hidden />
        ) : null}
      </span>
      {hasTools ? (
        <span className={s.tools}>
          {onMakeToday && day !== today ? (
            <IconButton
              size={26}
              tooltip="Ustaw jako dziś"
              aria-label={`Ustaw jako dziś: ${dayAndMonth(day)}`}
              onClick={() => onMakeToday(day)}
            >
              <CalendarCheck2 size={16} />
            </IconButton>
          ) : null}
          {onAddEvent ? (
            <IconButton
              size={26}
              tone="accent"
              variant="filled"
              tooltip="Dodaj wydarzenie"
              aria-label={`Dodaj wydarzenie: ${dayAndMonth(day)}`}
              onClick={() => onAddEvent(day)}
            >
              <Plus size={16} />
            </IconButton>
          ) : null}
        </span>
      ) : null}
      <span className={s.lines}>
        {lines
          .slice(0, lines.length > SHOWN ? SHOWN - 1 : SHOWN)
          .map(({ key, ...line }) => (
            <Line key={key} {...line} />
          ))}
        {lines.length > SHOWN ? (
          <span className={s.more}>i jeszcze {lines.length - SHOWN + 1}</span>
        ) : null}
      </span>
      <span className={s.marks}>
        {lines.slice(0, 4).map(({ key, color, isHidden }) => (
          <i
            key={key}
            data-hidden={isHidden || undefined}
            style={{ "--mark": color } as CSSProperties}
          />
        ))}
      </span>
    </div>
  );
}

export function MonthGrid({
  year,
  month,
  events,
  notes,
  ...shared
}: DayProps & { year: number; month: number }) {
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
          return (
            <Day
              key={day}
              {...shared}
              day={day}
              isOther={dateOf(day).month !== month}
              events={events.filter((event) => event.day === day)}
              notes={notes.filter((note) => note.day === day)}
            />
          );
        })}
      </div>
    </section>
  );
}
