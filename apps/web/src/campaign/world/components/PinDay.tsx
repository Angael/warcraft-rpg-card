/**
 * Why: the day a note belongs to, on the note itself: a small button that says it, and opens the date to change it, let it go or
 * see it in the calendar. Only in campaigns with the calendar on.
 * Use in: NotePane. The other way round, from a day: FindNoteDialog.
 */
import { Button, Group, IconButton, Popover, Stack } from "@/ui";
import { CalendarDays } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { calendarPath } from "../calendarPath";
import { dayAndMonth, fullDate } from "../worldText";
import { DateField } from "./DateField";

function DayForm({
  campaignId,
  day,
  today,
  onPin,
}: {
  campaignId: string;
  day: number | undefined;
  today: number;
  onPin: (day: number | null) => void;
}) {
  const [draft, setDraft] = useState(day ?? today);
  return (
    <Stack gap="sm">
      <DateField label="Dzień notatki" day={draft} onChange={setDraft} />
      <Group gap="xs" justify="space-between">
        {day === undefined ? (
          <span />
        ) : (
          <Group gap="xs">
            <Button
              variant="subtle"
              component={Link}
              to={calendarPath(campaignId, day)}
            >
              Kalendarz
            </Button>
            <Button variant="subtle" tone="danger" onClick={() => onPin(null)}>
              Odepnij
            </Button>
          </Group>
        )}
        <Button disabled={draft === day} onClick={() => onPin(draft)}>
          Przypnij
        </Button>
      </Group>
    </Stack>
  );
}

export function PinDay({
  campaignId,
  day,
  today,
  onPin,
}: {
  campaignId: string;
  /** Absent: not pinned. */
  day: number | undefined;
  today: number;
  onPin: (day: number | null) => void;
}) {
  const trigger =
    day === undefined ? (
      <IconButton size={32} tooltip="Przypnij do dnia kalendarza">
        <CalendarDays size={17} />
      </IconButton>
    ) : (
      <Button
        size="compact-md"
        variant="subtle"
        tone="neutral"
        leftSection={<CalendarDays size={15} />}
        aria-label={`Dzień notatki: ${fullDate(day)}`}
      >
        {dayAndMonth(day)}
      </Button>
    );
  return (
    <Popover
      // Another trigger is another element to stand by.
      key={day === undefined ? "none" : "day"}
      title="Dzień notatki"
      width={340}
      placement="bottom-end"
      trigger={trigger}
    >
      {(close) => (
        <DayForm
          campaignId={campaignId}
          day={day}
          today={today}
          onPin={(to) => {
            onPin(to);
            close();
          }}
        />
      )}
    </Popover>
  );
}
