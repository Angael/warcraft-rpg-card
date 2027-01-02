/**
 * Why: opening, adding, changing and removing the campaign's events works the same on the calendar page and beside the players'
 * table, so both take the handlers and the dialogs from here.
 * Use in: CampaignCalendarPage and PlayerTimeline. Keep out: the rule of who may change what (packages/campaign › world.ts; the
 * server checks it again) and where events are listed.
 */
import {
  type CampaignAction,
  type CampaignView,
  type WorldEvent,
  isWorldDay,
} from "@wrpg/campaign";
import { type ReactNode, useState } from "react";
import { EventDetails } from "./components/EventDetails";
import { EventDialog } from "./components/EventDialog";

export function useEventDialogs({
  view,
  asGm = view.role === "gm",
  onSend,
  onShowDay,
}: {
  view: CampaignView;
  /** Who sends: the GM looking at the players' view is still the GM. */
  asGm?: boolean;
  onSend: (action: CampaignAction) => void;
  onShowDay: (day: number) => void;
}): {
  openEvent: (event: WorldEvent) => void;
  /** Without a day: today, and the dialog asks for the date. Absent: the user has nobody to add it as. */
  addEvent?: (day?: number) => void;
  authorOf: (event: WorldEvent) => string | undefined;
  dialogs: ReactNode;
} {
  const isGm = view.role === "gm";
  const { day: today = 0, events = [] } = view.state.world ?? {};
  const [editing, setEditing] = useState<
    WorldEvent | { newOn?: number } | null
  >(null);
  /** Read in the dialog; gone from it when somebody removes it. */
  const [openedId, setOpenedId] = useState<string | null>(null);
  const opened = events.find(({ id }) => id === openedId);

  const mine = view.characters.filter((c) => c.isMine);
  const participantId = asGm ? null : (mine[0]?.participantId ?? null);
  const canEdit = ({ byId }: WorldEvent) =>
    isGm || (byId !== undefined && mine.some((c) => c.participantId === byId));
  const authorOf = ({ byId }: WorldEvent) =>
    view.characters.find((c) => c.participantId === byId)?.name;
  const edited = editing && "id" in editing ? editing : undefined;
  const newOn = editing && "newOn" in editing ? editing.newOn : undefined;
  // A player's other character may have written it.
  const by = asGm ? null : (edited?.byId ?? participantId);

  return {
    openEvent: ({ id }) => setOpenedId(id),
    addEvent:
      asGm || participantId ? (day) => setEditing({ newOn: day }) : undefined,
    authorOf,
    dialogs: (
      <>
        {opened ? (
          <EventDetails
            event={opened}
            today={today}
            author={authorOf(opened)}
            isGm={isGm}
            onShowDay={() => {
              setOpenedId(null);
              onShowDay(opened.day);
            }}
            onEdit={
              canEdit(opened)
                ? () => {
                    setEditing(opened);
                    setOpenedId(null);
                  }
                : undefined
            }
            onClose={() => setOpenedId(null)}
          />
        ) : null}
        {editing ? (
          <EventDialog
            day={edited?.day ?? newOn ?? today}
            asksDay={!edited && !isWorldDay(newOn)}
            event={edited}
            canHide={isGm && !edited?.byId}
            onSave={(event) =>
              onSend({ type: "putEvent", participantId: by, event })
            }
            onRemove={(eventId) =>
              onSend({ type: "removeEvent", participantId: by, eventId })
            }
            onClose={() => setEditing(null)}
          />
        ) : null}
      </>
    ),
  };
}
