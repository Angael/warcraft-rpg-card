/**
 * Why: one planned event as a single line that opens it: its picture, title, a mark when there is more to read inside, and for
 * the GM whether the players see it. The details themselves are only in the dialog, so a list never grows when used.
 * Use in: DayPanel, EventTimeline. Keep out: the details (EventDetails).
 */
import { PlainButton } from "@/ui";
import type { WorldEvent } from "@wrpg/campaign";
import s from "./EventRow.module.css";
import { MarkSign, SeenSign, TextSign } from "./WorldIcons";

export function EventRow({
  event,
  author,
  isGm,
  onOpen,
}: {
  event: WorldEvent;
  /** The player's character who added it. */
  author?: string;
  isGm: boolean;
  onOpen: (event: WorldEvent) => void;
}) {
  return (
    <PlainButton className={s.row} onClick={() => onOpen(event)}>
      <MarkSign mark={event} size={17} />
      <span className={s.words}>
        <span className={s.title}>{event.title}</span>
        {author ? <span className={s.author}>{author}</span> : null}
      </span>
      {event.text ? <TextSign /> : null}
      {isGm ? <SeenSign isSecret={event.secret} /> : null}
    </PlainButton>
  );
}
