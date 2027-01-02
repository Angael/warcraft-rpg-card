/**
 * Why: the campaign's calendar at `/campaigns/:id/calendar?day=…`, shared by the GM and the players: a month of Azeroth beside
 * the line of all its events and the picked day. Everybody can plan something; players change only their own events. The GM also says which day it is today and
 * ties notes to days. To the GM it is a tab of the campaign, a player comes from the strip on their campaign page.
 * Use in: App route, only while the GM has the calendar on. Keep out: the rules of who may change what (packages/campaign ›
 * world.ts) and passing time, which also renews resources (TimePassed).
 */
import {
  type LiveCampaign,
  sendCampaignAction,
} from "@/campaign/campaignStore";
import { notePath } from "@/campaign/notes/noteActions";
import { editNotes, useCampaignNotes } from "@/campaign/notes/notesStore";
import { useOpenMemberCharacter } from "@/campaign/ownCampaign";
import { DayActions } from "@/campaign/world/components/DayActions";
import { DayPanel } from "@/campaign/world/components/DayPanel";
import { EventDetails } from "@/campaign/world/components/EventDetails";
import { EventDialog } from "@/campaign/world/components/EventDialog";
import { EventsPanel } from "@/campaign/world/components/EventsPanel";
import { FindNoteDialog } from "@/campaign/world/components/FindNoteDialog";
import { MonthGrid } from "@/campaign/world/components/MonthGrid";
import { MonthNav } from "@/campaign/world/components/MonthNav";
import { fullDate } from "@/campaign/world/worldText";
import { Button, EmptyState, IconButton } from "@/ui";
import {
  type CampaignAction,
  type CampaignNote,
  type CampaignView,
  type CampaignWorld,
  type WorldEvent,
  dateOf,
  hasFeature,
  isWorldDay,
  newNoteId,
} from "@wrpg/campaign";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import s from "./CampaignCalendarPage.module.css";
import { CampaignProblems, LiveCampaignGate } from "./CampaignGate";

function Calendar({
  view,
  world,
  offline,
}: { view: CampaignView; world: CampaignWorld; offline: boolean }) {
  const isGm = view.role === "gm";
  const { day: today, events } = world;
  const navigate = useNavigate();
  const [search, setSearch] = useSearchParams();
  const { notes } = useCampaignNotes(view);
  const asked = Number(search.get("day") ?? Number.NaN);
  const selected = isWorldDay(asked) ? asked : today;
  /** The month on the page follows the picked day, and is then turned freely. */
  const [shown, setShown] = useState({ of: selected, ...dateOf(selected) });
  if (shown.of !== selected) setShown({ of: selected, ...dateOf(selected) });
  const [editing, setEditing] = useState<WorldEvent | { newOn: number } | null>(
    null,
  );
  /** Read in the dialog; gone from it when somebody removes it. */
  const [openedId, setOpenedId] = useState<string | null>(null);
  const opened = events.find(({ id }) => id === openedId);
  const [isFinding, setIsFinding] = useState(false);
  const [failed, setFailed] = useState(false);

  const mine = view.characters.filter((c) => c.isMine);
  const participantId = isGm ? null : (mine[0]?.participantId ?? null);
  const isOwn = ({ byId }: WorldEvent) =>
    byId !== undefined && mine.some((c) => c.participantId === byId);
  const send = (action: CampaignAction) =>
    void sendCampaignAction(view.id, action).then((ok) => setFailed(!ok));

  const select = (day: number) => {
    setShown({ of: day, ...dateOf(day) });
    setSearch(day === today ? {} : { day: String(day) }, {
      replace: true,
      preventScrollReset: true,
    });
  };
  const pin = (id: string) =>
    editNotes(view.id, { type: "pin", id, day: selected });
  const addNote = () => {
    const id = newNoteId();
    editNotes(view.id, {
      type: "add",
      id,
      title: fullDate(selected),
      text: "",
      parentId: null,
      beforeId: null,
    });
    pin(id);
    navigate(notePath(view.id, id));
  };
  const canEdit = (event: WorldEvent) => isGm || isOwn(event);
  const authorOf = ({ byId }: WorldEvent) =>
    view.characters.find((c) => c.participantId === byId)?.name;
  const openEvent = ({ id }: WorldEvent) => setOpenedId(id);
  const openNote = ({ id }: CampaignNote) => navigate(notePath(view.id, id));
  const edited = editing && "id" in editing ? editing : undefined;
  const addEvent =
    isGm || participantId
      ? (day: number) => setEditing({ newOn: day })
      : undefined;
  const makeToday = isGm
    ? (day: number) => send({ type: "setWorldTime", day })
    : undefined;

  return (
    <main className={s.page}>
      <header className={s.head}>
        {isGm ? null : (
          <IconButton
            size={40}
            tooltip="Wróć do kampanii"
            component={Link}
            to={`/campaigns/${view.id}`}
          >
            <ArrowLeft size={18} />
          </IconButton>
        )}
        <MonthNav
          year={shown.year}
          month={shown.month}
          today={today}
          events={events}
          onShow={(next) => setShown({ ...shown, ...next })}
          onToday={() => select(today)}
          onMakeToday={
            makeToday && selected !== today
              ? () => makeToday(selected)
              : undefined
          }
        />
      </header>
      <CampaignProblems offline={offline} failed={failed} />

      <div className={s.columns}>
        <MonthGrid
          year={shown.year}
          month={shown.month}
          today={today}
          selected={selected}
          events={events}
          notes={notes ?? []}
          isGm={isGm}
          onSelect={select}
          onOpenEvent={openEvent}
          onOpenNote={openNote}
          onAddEvent={addEvent}
          onMakeToday={makeToday}
        />
        <div className={s.side}>
          {addEvent ? (
            <DayActions
              onAddEvent={() => addEvent(selected)}
              notes={
                isGm
                  ? { onAdd: addNote, onFind: () => setIsFinding(true) }
                  : undefined
              }
            />
          ) : null}
          <EventsPanel
            events={events}
            today={today}
            isGm={isGm}
            onOpen={openEvent}
          />
          <DayPanel
            day={selected}
            today={today}
            events={events.filter((event) => event.day === selected)}
            notes={(notes ?? []).filter((note) => note.day === selected)}
            authorOf={authorOf}
            onOpenEvent={openEvent}
            onOpenNote={openNote}
            isGm={isGm}
          />
        </div>
      </div>

      {opened ? (
        <EventDetails
          event={opened}
          today={today}
          author={authorOf(opened)}
          isGm={isGm}
          onShowDay={() => {
            select(opened.day);
            setOpenedId(null);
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
          day={"newOn" in editing ? editing.newOn : editing.day}
          event={edited}
          canHide={isGm && !edited?.byId}
          onSave={(event) =>
            // A player's other character may have written it.
            send({
              type: "putEvent",
              participantId: isGm ? null : (edited?.byId ?? participantId),
              event,
            })
          }
          onRemove={(eventId) =>
            send({
              type: "removeEvent",
              participantId: isGm ? null : (edited?.byId ?? participantId),
              eventId,
            })
          }
          onClose={() => setEditing(null)}
        />
      ) : null}
      {isFinding ? (
        <FindNoteDialog
          day={selected}
          notes={notes ?? []}
          onPin={({ id }) => pin(id)}
          onClose={() => setIsFinding(false)}
        />
      ) : null}
    </main>
  );
}

function CalendarScreen({
  view,
  campaign,
}: { view: CampaignView; campaign: LiveCampaign }) {
  useOpenMemberCharacter(view);
  const { world } = view.state;
  if (world && hasFeature(world, "calendar"))
    return <Calendar view={view} world={world} offline={campaign.offline} />;
  const isGm = view.role === "gm";
  return (
    <main className={s.page}>
      <EmptyState
        framed
        icon={<CalendarDays size={30} />}
        title="Ta kampania nie ma kalendarza"
        action={
          <Button
            variant="light"
            component={Link}
            to={`/campaigns/${view.id}${isGm ? "/settings" : ""}`}
          >
            {isGm ? "Ustawienia kampanii" : "Wróć do kampanii"}
          </Button>
        }
      >
        {isGm
          ? "Włącz go w ustawieniach, w części „Dodatki”."
          : "Może go włączyć mistrz gry."}
      </EmptyState>
    </main>
  );
}

export function CampaignCalendarPage() {
  return (
    <LiveCampaignGate>
      {(view, campaign) => <CalendarScreen view={view} campaign={campaign} />}
    </LiveCampaignGate>
  );
}
