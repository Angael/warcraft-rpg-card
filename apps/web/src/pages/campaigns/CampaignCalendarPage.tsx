/**
 * Why: the campaign's calendar at `/campaigns/:id/calendar?day=…`, shared by the GM and the players: a month of Azeroth beside
 * the picked day. Everybody can plan something; players change only their own events. The GM also says which day it is today and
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
import { DateField } from "@/campaign/world/components/DateField";
import { DayPanel } from "@/campaign/world/components/DayPanel";
import { EventDialog } from "@/campaign/world/components/EventDialog";
import { FindNoteDialog } from "@/campaign/world/components/FindNoteDialog";
import { MonthGrid } from "@/campaign/world/components/MonthGrid";
import {
  MONTHS,
  fullDate,
  shortYear,
  yearMeaning,
} from "@/campaign/world/worldText";
import {
  Button,
  EmptyState,
  IconButton,
  PlainButton,
  Popover,
  Stack,
  Text,
} from "@/ui";
import {
  type CampaignAction,
  type CampaignNote,
  type CampaignView,
  type CampaignWorld,
  type WorldEvent,
  dateOf,
  dayOf,
  hasFeature,
  isWorldDay,
  newNoteId,
} from "@wrpg/campaign";
import {
  ArrowLeft,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import s from "./CampaignCalendarPage.module.css";
import { CampaignProblems, LiveCampaignGate } from "./CampaignGate";

const UPCOMING = 5;

function GoToDate({ day, onGo }: { day: number; onGo: (day: number) => void }) {
  const [draft, setDraft] = useState(day);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onGo(draft);
      }}
    >
      <Stack gap="sm">
        <DateField label="Data" day={draft} onChange={setDraft} />
        <Text size="xs" color="muted">
          {yearMeaning(dateOf(draft).year)}. Rok poniżej zera to czas przed
          Portalem.
        </Text>
        <Button type="submit" fullWidth>
          Pokaż
        </Button>
      </Stack>
    </form>
  );
}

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
  const [editing, setEditing] = useState<WorldEvent | "new" | null>(null);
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
  const turn = (by: number) => {
    const { year, month } = dateOf(
      dayOf({ year: shown.year, month: shown.month + by, date: 1 }),
    );
    setShown({ ...shown, year, month });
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
  const edit = (event: WorldEvent) => {
    select(event.day);
    setEditing(event);
  };
  const openNote = ({ id }: CampaignNote) => navigate(notePath(view.id, id));
  const edited = editing === "new" ? undefined : (editing ?? undefined);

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
        <div className={s.names}>
          <h1 className={s.title}>
            <Popover
              title="Pokaż datę"
              width={340}
              placement="bottom-start"
              trigger={
                <PlainButton className={s.month}>
                  {MONTHS[shown.month - 1]} {shortYear(shown.year)}
                  <ChevronDown size={20} aria-hidden />
                </PlainButton>
              }
            >
              {(close) => (
                <GoToDate
                  day={selected}
                  onGo={(day) => {
                    select(day);
                    close();
                  }}
                />
              )}
            </Popover>
          </h1>
          <Text size="sm" color="muted">
            {yearMeaning(shown.year)}
          </Text>
        </div>
        <div className={s.pages}>
          <IconButton
            size={40}
            tooltip="Poprzedni miesiąc"
            onClick={() => turn(-1)}
          >
            <ChevronLeft size={20} />
          </IconButton>
          <Button variant="default" onClick={() => select(today)}>
            Dziś
          </Button>
          <IconButton
            size={40}
            tooltip="Następny miesiąc"
            onClick={() => turn(1)}
          >
            <ChevronRight size={20} />
          </IconButton>
        </div>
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
          canEdit={canEdit}
          onSelect={select}
          onEdit={edit}
          onOpenNote={openNote}
        />
        <DayPanel
          day={selected}
          today={today}
          events={events.filter((event) => event.day === selected)}
          notes={(notes ?? []).filter((note) => note.day === selected)}
          upcoming={events
            .filter((event) => event.day >= today)
            .slice(0, UPCOMING)}
          authorOf={({ byId }) =>
            view.characters.find((c) => c.participantId === byId)?.name
          }
          canEdit={canEdit}
          onAdd={isGm || participantId ? () => setEditing("new") : undefined}
          onEdit={edit}
          onOpenNote={openNote}
          onSelect={select}
          gm={
            isGm
              ? {
                  onMakeToday: () =>
                    send({ type: "setWorldTime", day: selected }),
                  onAddNote: addNote,
                  onFindNote: () => setIsFinding(true),
                }
              : undefined
          }
        />
      </div>

      {editing ? (
        <EventDialog
          day={selected}
          event={edited}
          canHide={isGm && !edited?.byId}
          onSave={(event) => {
            // A player's other character may have written it.
            send({
              type: "putEvent",
              participantId: isGm ? null : (edited?.byId ?? participantId),
              event,
            });
            select(event.day);
          }}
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
