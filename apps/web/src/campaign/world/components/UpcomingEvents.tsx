/**
 * Why: what is coming, always in the same place beside the calendar: the nearest events on a line of time, never more than a few, so
 * the column keeps its height. All of them, also the past ones, open in a dialog at today.
 * Use in: CampaignCalendarPage. Keep out: the picked day (DayPanel) and the event itself (EventDetails).
 */
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import { Button, Text, Title } from "@/ui";
import type { WorldEvent } from "@wrpg/campaign";
import { useCallback } from "react";
import s from "./DayPanel.module.css";
import { EventTimeline } from "./EventTimeline";

const SHOWN = 5;

export function UpcomingEvents({
  events,
  today,
  isGm,
  onOpen,
  isAllOpen,
  onAllOpen,
}: {
  /** Every one, from the earliest. */
  events: readonly WorldEvent[];
  today: number;
  isGm: boolean;
  onOpen: (event: WorldEvent) => void;
  /** The dialog with all of them; the page closes it to show a day. */
  isAllOpen: boolean;
  onAllOpen: (isOpen: boolean) => void;
}) {
  const nearest = events.filter(({ day }) => day >= today).slice(0, SHOWN);
  const atToday = useCallback((row: HTMLLIElement | null) => {
    row?.scrollIntoView({ block: "center" });
  }, []);
  const common = { today, isGm, onOpen };
  return (
    <section className={s.panel} aria-label="Nadchodzące wydarzenia">
      <header className={s.head}>
        <Title order={2} className={s.subtitle}>
          Nadchodzące
        </Title>
        {events.length > nearest.length ? (
          <Button
            size="compact-sm"
            variant="subtle"
            onClick={() => onAllOpen(true)}
          >
            Wszystkie ({events.length})
          </Button>
        ) : null}
      </header>
      <EventTimeline {...common} events={nearest} />
      {nearest.length ? null : (
        <Text size="sm" color="muted">
          Nic nie nadchodzi.
        </Text>
      )}
      {isAllOpen ? (
        <ResponsiveDialog
          opened
          size="sm"
          title="Wszystkie wydarzenia"
          onClose={() => onAllOpen(false)}
        >
          <EventTimeline {...common} events={events} todayRef={atToday} />
        </ResponsiveDialog>
      ) : null}
    </section>
  );
}
