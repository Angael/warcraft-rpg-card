/**
 * Why: writing down something planned, with a picture and a colour of its own, and changing it later, for the GM and players alike.
 * Everybody sees a player's event; the GM's own stays hidden from the players until the GM shows it.
 * Use in: useEventDialogs. Keep out: sending (callers pass `onSave`) and who may edit (useEventDialogs).
 */
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import {
  Button,
  Group,
  PlainButton,
  Popover,
  Stack,
  Switch,
  Text,
  TextInput,
  Textarea,
} from "@/ui";
import {
  EVENT_ICONS,
  MAX_EVENT_TEXT,
  MAX_EVENT_TITLE,
  type Mark,
  type WorldEvent,
  newEventId,
} from "@wrpg/campaign";
import { ChevronDown, Trash2 } from "lucide-react";
import { type CSSProperties, type FormEvent, useState } from "react";
import { MARK_COLOR_NAMES, MARK_ICON_NAMES, dayAndMonth } from "../worldText";
import { DateField } from "./DateField";
import s from "./EventDialog.module.css";
import { MarkPicker } from "./MarkPicker";
import { MARK_TONES, MarkPicture } from "./WorldIcons";

export type EventDraft = Omit<WorldEvent, "byId">;

export function EventDialog({
  day: startDay,
  event,
  asksDay = false,
  canHide,
  onSave,
  onRemove,
  onClose,
}: {
  /** Where a new one goes. */
  day: number;
  /** The one being changed; absent: a new one. */
  event?: WorldEvent;
  /** A new one added from where there is no day to pick: the date is chosen here. */
  asksDay?: boolean;
  /** The GM's own event: it may be secret. */
  canHide: boolean;
  onSave: (event: EventDraft) => void;
  onRemove: (id: string) => void;
  onClose: () => void;
}) {
  const [title, setTitle] = useState(event?.title ?? "");
  const [day, setDay] = useState(event?.day ?? startDay);
  const [mark, setMark] = useState<Mark>({
    icon: event?.icon ?? "star",
    color: event?.color ?? "blue",
  });
  const [text, setText] = useState(event?.text ?? "");
  const [isShown, setIsShown] = useState(!!event && !event.secret);

  const save = (submitted: FormEvent) => {
    submitted.preventDefault();
    if (!title.trim()) return;
    onSave({
      id: event?.id ?? newEventId(),
      day,
      ...mark,
      title: title.trim(),
      ...(text.trim() ? { text: text.trim() } : {}),
      ...(canHide && !isShown ? { secret: true } : {}),
    });
    onClose();
  };
  return (
    <ResponsiveDialog
      opened
      onClose={onClose}
      size="md"
      title={
        event
          ? "Wydarzenie"
          : asksDay
            ? "Nowe wydarzenie"
            : `Nowe wydarzenie: ${dayAndMonth(day)}`
      }
    >
      <form onSubmit={save}>
        <Stack gap="md">
          <div className={s.name}>
            <Popover
              title="Ikona i kolor"
              width={380}
              placement="bottom-start"
              trigger={
                <PlainButton
                  className={s.mark}
                  aria-label={`Ikona i kolor: ${MARK_ICON_NAMES[mark.icon]}, ${MARK_COLOR_NAMES[mark.color]}`}
                  style={{ "--mark": MARK_TONES[mark.color] } as CSSProperties}
                >
                  <MarkPicture icon={mark.icon} size={20} />
                  <ChevronDown size={14} aria-hidden />
                </PlainButton>
              }
            >
              <MarkPicker mark={mark} icons={EVENT_ICONS} onChange={setMark} />
            </Popover>
            <TextInput
              label="Co się wydarzy"
              placeholder="np. Narada w Wichrogrodzie"
              maxLength={MAX_EVENT_TITLE}
              value={title}
              onChange={({ currentTarget }) => setTitle(currentTarget.value)}
            />
          </div>
          {/* A new one goes where it was added; here it can be put off. */}
          {event || asksDay ? (
            <DateField label="Data" day={day} onChange={setDay} />
          ) : null}
          <Textarea
            label="Szczegóły"
            minRows={8}
            maxRows={18}
            maxLength={MAX_EVENT_TEXT}
            value={text}
            onChange={({ currentTarget }) => setText(currentTarget.value)}
          />
          {canHide ? (
            <Switch
              label="Widoczne dla graczy"
              checked={isShown}
              onChange={({ currentTarget }) =>
                setIsShown(currentTarget.checked)
              }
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
