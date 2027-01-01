/**
 * Why: everything about the day picked in the calendar: how far it is, what is planned with the details, the feast and the notes
 * pinned to it. Here the GM makes it today, and writes or pins a note. Players see the events and the notes they were shown.
 * Use in: CampaignCalendarPage, beside the month (under it on a narrow page).
 * Keep out: the editors themselves (EventDialog, PinNoteDialog) and sending.
 */
import { Button, IconButton, PlainButton, Text, Title } from "@/ui";
import { entryHref } from "@/wiki/lib/kinds";
import type { CampaignNote, WorldEvent } from "@wrpg/campaign";
import {
  CalendarCheck2,
  CalendarPlus,
  EyeOff,
  NotebookPen,
  PartyPopper,
  Pencil,
  Pin,
} from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { NoteKindIcon } from "../../notes/components/NoteKindIcon";
import { FEASTS_TABLE, feastsOn } from "../feasts";
import {
  EVENT_NAMES,
  clockOf,
  dayAndMonth,
  relativeDay,
  weekday,
} from "../worldText";
import s from "./DayPanel.module.css";
import { EventIcon } from "./WorldIcons";

export function DayPanel({
  day,
  today,
  events,
  notes,
  upcoming,
  hasTime,
  authorOf,
  canEdit,
  onAdd,
  onEdit,
  onOpenNote,
  onSelect,
  gm,
}: {
  day: number;
  today: number;
  /** Of this day, as `notes`. */
  events: readonly WorldEvent[];
  notes: readonly CampaignNote[];
  /** The nearest events from today on, whatever day is picked. */
  upcoming: readonly WorldEvent[];
  hasTime: boolean;
  /** Who added it, when it was a player. */
  authorOf: (event: WorldEvent) => string | undefined;
  canEdit: (event: WorldEvent) => boolean;
  /** Absent: the user may not add any. */
  onAdd?: () => void;
  onEdit: (event: WorldEvent) => void;
  onOpenNote: (note: CampaignNote) => void;
  onSelect: (day: number) => void;
  /** What only the GM does here. */
  gm?: {
    onMakeToday: () => void;
    onAddNote: () => void;
    onPinNote: () => void;
  };
}) {
  const feasts = feastsOn(day);
  const hour = (event: WorldEvent) =>
    hasTime && event.minute !== undefined ? clockOf(event.minute) : null;
  const facts = (event: WorldEvent): ReactNode =>
    [EVENT_NAMES[event.kind], hour(event), authorOf(event)]
      .filter(Boolean)
      .join(" · ");
  return (
    <div className={s.side}>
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
              <li key={event.id} className={s.event} data-kind={event.kind}>
                <EventIcon kind={event.kind} size={18} />
                <div className={s.words}>
                  <strong>{event.title}</strong>
                  <span className={s.facts}>
                    {facts(event)}
                    {event.secret ? (
                      <>
                        {" · "}
                        <EyeOff size={13} aria-hidden /> tylko ty
                      </>
                    ) : null}
                  </span>
                  {event.text ? <p className={s.text}>{event.text}</p> : null}
                </div>
                {canEdit(event) ? (
                  <IconButton
                    size={32}
                    tooltip="Zmień"
                    aria-label={`Zmień: ${event.title}`}
                    onClick={() => onEdit(event)}
                  >
                    <Pencil size={15} />
                  </IconButton>
                ) : null}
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
                <PlainButton
                  className={s.note}
                  onClick={() => onOpenNote(note)}
                >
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
            <div className={s.pair}>
              <Button
                variant="default"
                leftSection={<NotebookPen size={16} />}
                onClick={gm.onAddNote}
              >
                Nowa notatka
              </Button>
              <Button
                variant="default"
                leftSection={<Pin size={16} />}
                onClick={gm.onPinNote}
              >
                Przypnij notatkę
              </Button>
            </div>
          ) : null}
        </div>
      </section>

      {upcoming.length ? (
        <section className={s.panel} aria-label="Nadchodzące wydarzenia">
          <Title order={3} className={s.subtitle}>
            Nadchodzące
          </Title>
          <ul className={s.list}>
            {upcoming.map((event) => (
              <li key={event.id}>
                <PlainButton
                  className={s.coming}
                  data-kind={event.kind}
                  onClick={() => onSelect(event.day)}
                >
                  <EventIcon kind={event.kind} size={17} />
                  <span className={s.words}>
                    <span>{event.title}</span>
                    <span className={s.facts}>
                      {[
                        relativeDay(event.day, today),
                        dayAndMonth(event.day),
                        hour(event),
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  </span>
                </PlainButton>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
