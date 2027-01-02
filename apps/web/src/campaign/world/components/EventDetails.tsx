/**
 * Why: an event opened from anywhere in the calendar: when it is, who added it and its details, to read. Opening it does not
 * move the calendar; a button leads to its day, another one to the editor.
 * Use in: useEventDialogs. Keep out: changing it (EventDialog) and who may do that (useEventDialogs).
 */
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import { Button, Group, Stack, Text } from "@/ui";
import type { WorldEvent } from "@wrpg/campaign";
import { CalendarSearch, Pencil } from "lucide-react";
import { fullDate, relativeDay, weekday } from "../worldText";
import s from "./EventDetails.module.css";
import { MarkSign, SeenSign } from "./WorldIcons";

export function EventDetails({
  event,
  today,
  author,
  isGm,
  onShowDay,
  onEdit,
  onClose,
}: {
  event: WorldEvent;
  today: number;
  /** The player's character who added it. */
  author?: string;
  isGm: boolean;
  onShowDay: () => void;
  /** Absent: somebody else's. */
  onEdit?: () => void;
  onClose: () => void;
}) {
  return (
    <ResponsiveDialog
      opened
      onClose={onClose}
      size="sm"
      title={
        <span className={s.title}>
          <MarkSign mark={event} size={22} />
          <span>{event.title}</span>
        </span>
      }
    >
      <Stack gap="md">
        <div>
          <Text weight="semibold">
            {weekday(event.day)}, {fullDate(event.day)}
          </Text>
          <Text size="sm" color="muted">
            {relativeDay(event.day, today)}
            {author ? ` · ${author}` : ""}
          </Text>
          {isGm ? (
            <Text as="span" size="sm" color="muted" className={s.seen}>
              <SeenSign isSecret={event.secret} />
              <span aria-hidden>
                {event.secret
                  ? "Niewidoczne dla graczy"
                  : "Widoczne dla graczy"}
              </span>
            </Text>
          ) : null}
        </div>
        {event.text ? <Text className={s.text}>{event.text}</Text> : null}
        <Group justify="space-between" gap="sm">
          <Button
            variant="default"
            leftSection={<CalendarSearch size={16} />}
            onClick={onShowDay}
          >
            Pokaż w kalendarzu
          </Button>
          {onEdit ? (
            <Button leftSection={<Pencil size={16} />} onClick={onEdit}>
              Edytuj
            </Button>
          ) : null}
        </Group>
      </Stack>
    </ResponsiveDialog>
  );
}
