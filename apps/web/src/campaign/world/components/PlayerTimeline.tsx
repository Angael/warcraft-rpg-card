/**
 * Why: the line of time beside the players' table: what happened and what is coming, and planning something without leaving it.
 * Use in: CampaignPage, the players' view (and the GM's preview of it), only with the calendar on. Keep out: the month and the
 * picked day (CampaignCalendarPage).
 */
import type { CampaignAction, CampaignView } from "@wrpg/campaign";
import { useNavigate } from "react-router";
import { calendarPath } from "../calendarPath";
import { useEventDialogs } from "../useEventDialogs";
import { EventsPanel } from "./EventsPanel";

export function PlayerTimeline({
  view,
  preview,
  onSend,
}: {
  view: CampaignView;
  /** The GM looks as a player; what they add is theirs. */
  preview: boolean;
  onSend: (action: CampaignAction) => void;
}) {
  const navigate = useNavigate();
  const { openEvent, addEvent, dialogs } = useEventDialogs({
    view,
    asGm: preview,
    onSend,
    onShowDay: (day) => navigate(calendarPath(view.id, day)),
  });
  const { world } = view.state;
  if (!world) return null;
  return (
    <>
      <EventsPanel
        events={world.events}
        today={world.day}
        isGm={false}
        onOpen={openEvent}
        onAdd={addEvent && (() => addEvent())}
        fitsContent
      />
      {dialogs}
    </>
  );
}
