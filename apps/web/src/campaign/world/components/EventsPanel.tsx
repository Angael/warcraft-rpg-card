/**
 * Why: everything that happened and will happen in the campaign on one line of time, always in the same place beside the calendar
 * and always as tall: it scrolls inside and opens at the nearest event. Beside the players' table it is only as tall as it needs.
 * Use in: CampaignCalendarPage, PlayerTimeline. Keep out: the picked day (DayPanel) and the event itself (EventDetails).
 */
import { Button, ScrollShade, Text, Title } from "@/ui";
import type { WorldEvent } from "@wrpg/campaign";
import { CalendarPlus } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import { EventTimeline } from "./EventTimeline";
import s from "./EventsPanel.module.css";

export function EventsPanel({
  events,
  today,
  isGm,
  onOpen,
  onAdd,
  fitsContent = false,
}: {
  /** Every one, from the earliest. */
  events: readonly WorldEvent[];
  today: number;
  isGm: boolean;
  onOpen: (event: WorldEvent) => void;
  /** Absent: adding has its own place on the page. */
  onAdd?: () => void;
  /** Up to the usual height instead of always that tall. */
  fitsContent?: boolean;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const nearestRow = useRef<HTMLLIElement>(null);
  /** The next one, or the last one when nothing more is coming. */
  const nearest = (events.find(({ day }) => day >= today) ?? events.at(-1))
    ?.day;
  // biome-ignore lint/correctness/useExhaustiveDependencies: a new day or a nearer event leads there again, other changes leave the line where it was scrolled
  useLayoutEffect(() => {
    const area = scroller.current;
    const row = nearestRow.current;
    if (!area || !row) return;
    // Not scrollIntoView: that would move the page too.
    const at = row.getBoundingClientRect();
    const box = area.getBoundingClientRect();
    area.scrollTop +=
      at.top - box.top - Math.max(0, (box.height - at.height) / 2);
  }, [nearest, today]);
  return (
    <section
      className={s.panel}
      data-fits={fitsContent || undefined}
      aria-label="Oś czasu"
    >
      <header className={s.head}>
        <Title order={2} className={s.title}>
          Oś czasu
        </Title>
        {onAdd ? (
          <Button
            size="compact-sm"
            variant="light"
            leftSection={<CalendarPlus size={16} />}
            onClick={onAdd}
          >
            Dodaj wydarzenie
          </Button>
        ) : null}
      </header>
      <ScrollShade
        className={s.scroll}
        scrollerClassName={s.inside}
        scrollerRef={scroller}
      >
        <EventTimeline
          events={events}
          today={today}
          isGm={isGm}
          onOpen={onOpen}
          focusDay={nearest}
          focusRef={nearestRow}
        />
        {events.length ? null : (
          <Text size="sm" color="muted">
            Nie ma jeszcze żadnych wydarzeń.
          </Text>
        )}
      </ScrollShade>
    </section>
  );
}
