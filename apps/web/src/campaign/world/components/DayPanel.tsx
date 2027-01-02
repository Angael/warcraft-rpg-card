/**
 * Why: everything about the day picked in the calendar: how far it is, what is planned, the feast and the notes
 * pinned to it. Here the GM makes it today, and writes a note or finds one to add. Players see the events and the notes they were shown.
 * Use in: CampaignCalendarPage, beside the month (under it on a narrow page).
 * Keep out: an event in full (EventDetails), what comes later (UpcomingEvents), the editors themselves (EventDialog, FindNoteDialog) and sending.
 */
import { Button, PlainButton, SplitButton, Text, Title } from "@/ui";
import { entryHref } from "@/wiki/lib/kinds";
import type { CampaignNote, WorldEvent } from "@wrpg/campaign";
import {
  CalendarCheck2,
  CalendarPlus,
  NotebookPen,
  PartyPopper,
  Search,
} from "lucide-react";
import { Link } from "react-router";
import { NoteKindIcon } from "../../notes/components/NoteKindIcon";
import { FEASTS_TABLE, feastsOn } from "../feasts";
import { dayAndMonth, relativeDay, weekday } from "../worldText";
import s from "./DayPanel.module.css";
import { EventRow } from "./EventRow";

export function DayPanel({
  day,
  today,
  events,
  notes,
  authorOf,
  onAdd,
  onOpenEvent,
  onOpenNote,
  gm,
}: {
  day: number;
  today: number;
  /** Of this day, as `notes`. */
  events: readonly WorldEvent[];
  notes: readonly CampaignNote[];
  /** Who added it, when it was a player. */
  authorOf: (event: WorldEvent) => string | undefined;
  /** Absent: the user may not add any. */
  onAdd?: () => void;
  onOpenEvent: (event: WorldEvent) => void;
  onOpenNote: (note: CampaignNote) => void;
  /** What only the GM does here. */
  gm?: {
    onMakeToday: () => void;
    onAddNote: () => void;
    onFindNote: () => void;
  };
}) {
  const feasts = feastsOn(day);
  return (
    <section className={s.panel} aria-label="Wybrany dzień">
      <header className={s.head}>
        <div>
          <Title order={2} className={s.title}>
            {weekday(day)}, {dayAndMonth(day)}
          </Title>
          <Text size="sm" color="muted">
            {relativeDay(day, today)}
          </Text>
        </div>
        {gm && day !== today ? (
          <Button
            size="compact-md"
            variant="light"
            leftSection={<CalendarCheck2 size={15} />}
            onClick={gm.onMakeToday}
          >
            Ustaw jako dziś
          </Button>
        ) : null}
      </header>

      {feasts.map(({ name, when }) => (
        <Link key={name} className={s.feast} to={entryHref(FEASTS_TABLE)}>
          <PartyPopper size={17} aria-hidden />
          <span>
            {name}
            <span className={s.facts}>{when}</span>
          </span>
        </Link>
      ))}

      {events.length ? (
        <ul className={s.list} aria-label="Wydarzenia">
          {events.map((event) => (
            <li key={event.id}>
              <EventRow
                event={event}
                author={authorOf(event)}
                isGm={!!gm}
                onOpen={onOpenEvent}
              />
            </li>
          ))}
        </ul>
      ) : feasts.length || notes.length ? null : (
        <Text size="sm" color="muted">
          Nic nie zaplanowano.
        </Text>
      )}

      {notes.length ? (
        <ul className={s.list} aria-label="Notatki">
          {notes.map((note) => (
            <li key={note.id}>
              <PlainButton className={s.note} onClick={() => onOpenNote(note)}>
                <NoteKindIcon note={note} size={17} />
                <span>{note.title || "Bez tytułu"}</span>
              </PlainButton>
            </li>
          ))}
        </ul>
      ) : null}

      <div className={s.actions}>
        {onAdd ? (
          <Button
            fullWidth
            leftSection={<CalendarPlus size={16} />}
            onClick={onAdd}
          >
            Dodaj wydarzenie
          </Button>
        ) : null}
        {gm ? (
          <SplitButton
            quiet
            className={s.pair}
            actions={[
              {
                label: "Dodaj notatkę",
                icon: <NotebookPen size={16} />,
                onClick: gm.onAddNote,
              },
              {
                label: "Znajdź",
                icon: <Search size={16} />,
                onClick: gm.onFindNote,
              },
            ]}
          />
        ) : null}
      </div>
    </section>
  );
}
