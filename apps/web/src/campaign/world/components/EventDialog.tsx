/**
 * Why: writing down something planned (a meeting, a deadline, anything else) and changing it later, for the GM and players alike.
 * Everybody sees it; only the GM can keep an event of their own to themselves.
 * Use in: CampaignCalendarPage. Keep out: sending (callers pass `onSave`) and who may edit (the page asks packages/campaign's rule).
 */
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import {
  Button,
  Group,
  Segmented,
  Stack,
  Switch,
  Text,
  TextInput,
  Textarea,
} from "@/ui";
import {
  EVENT_KINDS,
  MAX_EVENT_TEXT,
  MAX_EVENT_TITLE,
  type WorldEvent,
  type WorldEventKind,
  newEventId,
} from "@wrpg/campaign";
import { Trash2 } from "lucide-react";
import { type FormEvent, useState } from "react";
import { EVENT_NAMES, clockOf, minuteOf } from "../worldText";
import { DateField } from "./DateField";

export type EventDraft = Omit<WorldEvent, "byId">;

export function EventDialog({
  day: startDay,
  event,
  hasTime,
  canHide,
  onSave,
  onRemove,
  onClose,
}: {
  /** Where a new one goes. */
  day: number;
  /** The one being changed; absent: a new one. */
  event?: WorldEvent;
  /** The campaign counts hours. */
  hasTime: boolean;
  /** The GM's own event: it may be secret. */
  canHide: boolean;
  onSave: (event: EventDraft) => void;
  onRemove: (id: string) => void;
  onClose: () => void;
}) {
  const [title, setTitle] = useState(event?.title ?? "");
  const [day, setDay] = useState(event?.day ?? startDay);
  const [clock, setClock] = useState(
    event?.minute === undefined ? "" : clockOf(event.minute),
  );
  const [kind, setKind] = useState<WorldEventKind>(event?.kind ?? "meeting");
  const [text, setText] = useState(event?.text ?? "");
  const [secret, setSecret] = useState(event?.secret ?? false);

  const save = (submitted: FormEvent) => {
    submitted.preventDefault();
    if (!title.trim()) return;
    const minute = minuteOf(clock);
    onSave({
      id: event?.id ?? newEventId(),
      day,
      ...(minute === null ? {} : { minute }),
      kind,
      title: title.trim(),
      ...(text.trim() ? { text: text.trim() } : {}),
      ...(canHide && secret ? { secret: true } : {}),
    });
    onClose();
  };
  return (
    <ResponsiveDialog
      opened
      onClose={onClose}
      size="sm"
      title={event ? "Wydarzenie" : "Nowe wydarzenie"}
    >
      <form onSubmit={save}>
        <Stack gap="md">
          <TextInput
            label="Co się wydarzy"
            placeholder="np. Narada w Wichrogrodzie"
            maxLength={MAX_EVENT_TITLE}
            value={title}
            onChange={({ currentTarget }) => setTitle(currentTarget.value)}
          />
          <Segmented<WorldEventKind>
            aria-label="Rodzaj"
            fullWidth
            value={kind}
            onChange={setKind}
            options={EVENT_KINDS.map((value) => ({
              value,
              label: EVENT_NAMES[value],
            }))}
          />
          <DateField label="Data" day={day} onChange={setDay} />
          {hasTime ? (
            <TextInput
              type="time"
              label="Godzina"
              description="Puste pole oznacza cały dzień."
              value={clock}
              onChange={({ currentTarget }) => setClock(currentTarget.value)}
            />
          ) : null}
          <Textarea
            label="Szczegóły"
            minRows={2}
            maxRows={8}
            maxLength={MAX_EVENT_TEXT}
            value={text}
            onChange={({ currentTarget }) => setText(currentTarget.value)}
          />
          {canHide ? (
            <Switch
              label="Widzę tylko ja"
              checked={secret}
              onChange={({ currentTarget }) => setSecret(currentTarget.checked)}
            />
          ) : (
            <Text size="xs" color="muted">
              Widzą je mistrz gry i wszyscy gracze.
            </Text>
          )}
          <Group justify="space-between" gap="sm">
            {event ? (
              <Button
                variant="subtle"
                tone="danger"
                leftSection={<Trash2 size={16} />}
                onClick={() => {
                  onRemove(event.id);
                  onClose();
                }}
              >
                Usuń
              </Button>
            ) : (
              <Button variant="default" onClick={onClose}>
                Anuluj
              </Button>
            )}
            <Button type="submit" disabled={!title.trim()}>
              {event ? "Zapisz" : "Dodaj"}
            </Button>
          </Group>
        </Stack>
      </form>
    </ResponsiveDialog>
  );
}
