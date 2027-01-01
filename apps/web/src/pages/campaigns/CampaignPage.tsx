import { addCreature } from "@/campaign/addCreature";
/**
 * Why: the page at `/campaigns/:id`: everyone's characters in the order of play, live. The same list is
 * the party view between fights and the turn order during one. It holds only what is needed every minute at
 * the table.
 * The GM starts and ends combat, passes turns, edits resources, prepares creatures, gives statuses and can
 * look at the page as players see it; a player ends their own turn and sets their own initiative.
 * To a player this is the "Kampania" tab of their sheet. They also get everything the GM has shown them ("Materiały",
 * ShownMaterials: a single gallery), with or without a fight: above the order between fights,
 * under it during one. It is the one place for them (battle mode has none); `/campaigns/:id/materials/:noteId` is the
 * same page with that thing open, where the card about something new (NewHandout) leads. The GM gets the
 * board in two parts: "na stole" (the order of play, then the materials the players see) and the "Zasłona Mistrza Gry"
 * (hidden creatures, then hidden materials); materials are dragged between the two (TableBoard, portaled into GmBoard).
 * To the GM that address is their notes (GmNotes). The switch to the players' view is in the top bar (playerView): on the
 * page itself there is nothing the players do not have.
 * With the calendar, the hour or the weather turned on, one line over the table says them (WorldStrip), and the GM passes time there.
 * Use in: App routes. Keep out: turn rules (packages/campaign), the live connection (campaignStore) and what
 * is done once in a while: invites, removing, leaving (CampaignSettingsPage).
 */
import {
  type LiveCampaign,
  editCampaignResources,
  passCampaignTime,
  sendCampaignAction,
} from "@/campaign/campaignStore";
import { AwardXpDialog } from "@/campaign/components/AwardXpDialog";
import { CopyInviteButton } from "@/campaign/components/CopyInviteButton";
import { FightBar } from "@/campaign/components/FightBar";
import { type BoardRowProps, GmBoard } from "@/campaign/components/GmBoard";
import { ParticipantRow } from "@/campaign/components/ParticipantRow";
import {
  PartySheetDialog,
  type PartySheetTab,
} from "@/campaign/components/PartySheetDialog";
import { HandoutViewer } from "@/campaign/notes/components/HandoutViewer";
import { ShownMaterials } from "@/campaign/notes/components/ShownMaterials";
import { TableBoard } from "@/campaign/notes/components/TableBoard";
import { notePath } from "@/campaign/notes/noteActions";
import {
  editNotes,
  shareNote,
  useCampaignNotes,
} from "@/campaign/notes/notesStore";
import { useOpenMemberCharacter } from "@/campaign/ownCampaign";
import { participantName } from "@/campaign/participantName";
import { usePlayerView } from "@/campaign/playerView";
import { TimePassedPopover } from "@/campaign/renewal/TimePassed";
import { timeGains } from "@/campaign/renewal/localTime";
import { statusView } from "@/campaign/statusEffects";
import { WorldStrip } from "@/campaign/world/components/WorldStrip";
import {
  Button,
  EmberwakeLoader,
  EmptyState,
  Group,
  IconButton,
  Text,
  cx,
} from "@/ui";
import {
  type CampaignAction,
  type CampaignNote,
  type CampaignView,
  type Elapsed,
  MAX_NPCS,
  type Participant,
  type ResourceValues,
  countNpcs,
  hasFeature,
  newNpcId,
  notesForPlayers,
  viewForPlayer,
} from "@wrpg/campaign";
import { Hourglass, Settings, Sparkles, Users } from "lucide-react";
import {
  type ReactElement,
  type ReactNode,
  Suspense,
  lazy,
  useEffect,
  useState,
} from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { CampaignProblems, LiveCampaignGate } from "./CampaignGate";
import s from "./campaigns.module.css";

const loadGmNotes = () => import("./GmNotes");
/** With its text editor: players never load it. */
const GmNotes = lazy(() =>
  loadGmNotes().then(({ GmNotes }) => ({ default: GmNotes })),
);

/** The GM passes time for the whole party; the panel has already said what it gives. */
const passTime = (id: string, elapsed: Elapsed): Promise<boolean> =>
  passCampaignTime(id, elapsed).then(
    () => true,
    () => false,
  );

type TableSlots = { on: HTMLElement | null; under: HTMLElement | null };

type Send = (action: CampaignAction) => Promise<boolean>;

/** Shown while the GM looks at the page as a player. Escape leaves too, unless it closes something open. */
function PreviewBar({ onLeave }: { onLeave: () => void }) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !document.querySelector("[role=dialog]"))
        onLeave();
    };
    // Capture: before the open dialog closes itself.
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [onLeave]);
  return (
    <output className={s.preview}>
      <Text as="span" weight="semibold">
        Widzisz kampanię jak gracz
      </Text>
      <Button size="compact-md" variant="subtle" tone="info" onClick={onLeave}>
        Wróć do widoku mistrza
      </Button>
    </output>
  );
}

function CampaignContent({
  view,
  campaign,
  preview = false,
  table,
}: {
  view: CampaignView;
  campaign: LiveCampaign;
  /** The GM looks as a player: everything players see stays where it was in the GM's view. */
  preview?: boolean;
  /** What lies on the table: beside the order; on a narrow page above it for players between fights, otherwise under it.
   * The GM's goes into the
   * board's places (on the table, in the panel under it). */
  table?: ReactNode | ((slots: TableSlots) => ReactNode);
}) {
  const [onSlot, setOnSlot] = useState<HTMLDivElement | null>(null);
  const [underSlot, setUnderSlot] = useState<HTMLDivElement | null>(null);
  const [sheet, setSheet] = useState<{
    id: string;
    tab?: PartySheetTab;
  } | null>(null);
  const [awarding, setAwarding] = useState(false);
  const [failed, setFailed] = useState(false);
  const { combat, participants, bench } = view.state;
  const isGm = view.role === "gm";
  const settingsUrl = `/campaigns/${view.id}/settings`;
  // A player looks at the table first between fights; during one, and for the GM running the board, it comes after.
  const tableFirst = !combat && !isGm && !preview;
  const closeDialog = () => setSheet(null);

  const report = async (request: Promise<boolean>) => {
    const ok = await request;
    setFailed(!ok);
    return ok;
  };
  const send: Send = (action) => report(sendCampaignAction(view.id, action));
  const editResources = (id: string, values: ResourceValues) =>
    void report(editCampaignResources(view.id, id, values));

  const hasRoom = countNpcs(view.state) < MAX_NPCS;

  const target = [...participants, ...bench].find((p) => p.id === sheet?.id);
  const openCharacter = target && campaign.characters[target.id]?.character;

  const { world } = view.state;
  const timeMoves = hasFeature(world, "calendar") || hasFeature(world, "time");
  /** Beside what it moves: the date and the hour when they are on, otherwise among the GM's rare buttons. */
  const timePanel = (trigger: ReactElement) => (
    <TimePassedPopover
      world={world}
      settingsUrl={world ? undefined : settingsUrl}
      onPass={(elapsed) => passTime(view.id, elapsed)}
      onMove={(to) => void send({ type: "setWorldTime", ...to })}
      gainsOf={(elapsed) =>
        timeGains(
          Object.values(campaign.characters).map(({ character }) => character),
          elapsed,
          view.state.clock,
        )
      }
      trigger={trigger}
    />
  );

  const renderParticipant = (participant: Participant, row?: BoardRowProps) => {
    const { id } = participant;
    const character = campaign.characters[id]?.character;
    return (
      <ParticipantRow
        key={id}
        participant={participant}
        name={participantName(view, participant)}
        isMine={view.characters.some((c) => c.participantId === id && c.isMine)}
        character={character}
        isGm={isGm}
        rolling={!!view.state.rolling}
        isActive={combat?.activeId === id}
        gmLayout={preview}
        {...row}
        onSend={(action) => void send(action)}
        onEditResources={(values) => editResources(id, values)}
        onOpen={character ? (tab) => setSheet({ id, tab }) : undefined}
        onRemove={() => void send({ type: "removeNpc", participantId: id })}
        onClone={
          hasRoom
            ? () =>
                void send({
                  type: "cloneNpc",
                  participantId: id,
                  id: newNpcId(),
                })
            : undefined
        }
      />
    );
  };

  return (
    <>
      <header className={s.head} data-gm={isGm || preview || undefined}>
        {/* The GM has the name in the top bar. */}
        <h1 className={cx(s.title, (isGm || preview) && s.srOnly)}>
          {view.name}
        </h1>
        <FightBar
          className={s.fight}
          view={view}
          characters={campaign.characters}
          onSend={send}
          tools={
            isGm && view.characters.length ? (
              <>
                {timeMoves
                  ? null
                  : timePanel(
                      <IconButton size={40} tooltip="Upływ czasu">
                        <Hourglass size={18} />
                      </IconButton>,
                    )}
                <IconButton
                  size={40}
                  tooltip="Przyznaj PD lub PU"
                  onClick={() => setAwarding(true)}
                >
                  <Sparkles size={18} />
                </IconButton>
              </>
            ) : null
          }
        />
        {/* The GM has Ustawienia as a tab in the top bar. */}
        {isGm || preview ? null : (
          <IconButton
            size={40}
            tooltip="Ustawienia kampanii"
            component={Link}
            to={settingsUrl}
          >
            <Settings size={18} />
          </IconButton>
        )}
      </header>

      <WorldStrip
        view={view}
        onSend={(action) => void send(action)}
        timePanel={isGm && timeMoves ? timePanel : undefined}
      />
      <CampaignProblems offline={campaign.offline} failed={failed} />
      {isGm ? (
        <AwardXpDialog
          campaignId={view.id}
          opened={awarding}
          onClose={() => setAwarding(false)}
          heroes={participants
            .filter(({ kind }) => kind === "character")
            .map((participant) => ({
              participantId: participant.id,
              name: participantName(view, participant),
              character: campaign.characters[participant.id]?.character,
            }))}
        />
      ) : null}

      {view.characters.length ? null : (
        <EmptyState
          framed
          icon={<Users size={30} />}
          title="W kampanii nie ma jeszcze postaci"
          action={
            view.inviteCode ? (
              <Group gap="sm" justify="center">
                <CopyInviteButton
                  key={view.inviteCode}
                  code={view.inviteCode}
                />
                <Button variant="subtle" component={Link} to={settingsUrl}>
                  Ustawienia kampanii
                </Button>
              </Group>
            ) : null
          }
        >
          {isGm
            ? "Wyślij graczom link z zaproszeniem. Ich postacie pojawią się tutaj."
            : "Postacie graczy pojawią się tutaj."}
        </EmptyState>
      )}

      {isGm ? (
        <GmBoard
          table={participants}
          bench={bench}
          nameOf={(participant) => participantName(view, participant)}
          renderRow={renderParticipant}
          onPlace={(participantId, to, beforeId) =>
            void send({ type: "place", participantId, to, beforeId })
          }
          onAdd={addCreature(view.state, (action) => void send(action))}
          tableEndRef={typeof table === "function" ? setOnSlot : undefined}
          benchEndRef={typeof table === "function" ? setUnderSlot : undefined}
        />
      ) : (
        // Laid out like the GM's: the creatures, and what the GM has shown beside them.
        <div className={s.table} data-materials-first={tableFirst || undefined}>
          <div className={s.order}>
            <ol className={s.orderList} aria-label="Kolejność">
              {participants.map((participant) =>
                renderParticipant(participant),
              )}
            </ol>
          </div>
          {typeof table === "function" ? null : table}
        </div>
      )}

      {typeof table === "function"
        ? table({ on: onSlot, under: underSlot })
        : null}

      {target && openCharacter ? (
        <PartySheetDialog
          character={statusView(openCharacter, target.statuses)}
          initialTab={sheet?.tab}
          onEdit={
            isGm ? (values) => editResources(target.id, values) : undefined
          }
          onClose={closeDialog}
        />
      ) : null}
    </>
  );
}

/** Everything the GM has shown, newest first: a single gallery. */
function Handouts({
  campaignId,
  notes,
  openId,
  onOpen,
}: {
  campaignId: string;
  notes: CampaignNote[];
  openId: string | null;
  onOpen: (id: string | null) => void;
}) {
  return (
    <>
      <ShownMaterials
        campaignId={campaignId}
        notes={notes}
        onOpen={({ id }) => onOpen(id)}
      />
      <HandoutViewer
        campaignId={campaignId}
        notes={notes}
        openId={openId}
        onOpen={onOpen}
      />
    </>
  );
}

/** The GM's materials: on the table and, in a strip, under it; dragged between the two to show or hide them. */
function GmTable({
  campaignId,
  notes,
  slots,
  openId,
  onOpen,
}: {
  slots: TableSlots;
  campaignId: string;
  notes: CampaignNote[];
  openId: string | null;
  onOpen: (id: string | null) => void;
}) {
  const share = (note: CampaignNote, shared: boolean, drawing?: boolean) =>
    shareNote(campaignId, note.id, shared, drawing);
  return (
    <>
      <TableBoard
        campaignId={campaignId}
        notes={notes}
        slots={slots}
        onOpen={({ id }) => onOpen(id)}
        onShare={share}
      />
      <HandoutViewer
        campaignId={campaignId}
        notes={notes.filter(({ kind }) => kind !== "folder")}
        openId={openId}
        onOpen={onOpen}
        onShare={(note, shared) => share(note, shared)}
        onDraw={({ id }, drawing) =>
          editNotes(campaignId, { type: "draw", id, drawing })
        }
        onMap={({ id }, map) => editNotes(campaignId, { type: "map", id, map })}
      />
    </>
  );
}

function CampaignScreen({
  view,
  campaign,
}: { view: CampaignView; campaign: LiveCampaign }) {
  const { noteId = null } = useParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [wantsPreview, setPreview] = usePlayerView();
  const [previewNoteId, setPreviewNoteId] = useState<string | null>(null);
  useOpenMemberCharacter(view);
  const { notes } = useCampaignNotes(view);
  const isGm = view.role === "gm";
  const preview = isGm && wantsPreview;
  // Ready before the GM goes there.
  useEffect(() => {
    if (isGm) void loadGmNotes().catch(() => {});
  }, [isGm]);
  if (isGm && pathname.startsWith(`/campaigns/${view.id}/materials`))
    return (
      <Suspense fallback={<EmberwakeLoader label="Wczytywanie materiałów…" />}>
        <GmNotes view={view} noteId={noteId} />
      </Suspense>
    );
  return (
    <main className={s.page}>
      {preview ? <PreviewBar onLeave={() => setPreview(false)} /> : null}
      <CampaignContent
        // Open dialogs of one view do not carry over to the other.
        key={preview ? "player" : "own"}
        preview={preview}
        view={preview ? viewForPlayer(view) : view}
        campaign={campaign}
        table={
          !notes ? null : isGm && !preview ? (
            (slots: TableSlots) => (
              <GmTable
                slots={slots}
                campaignId={view.id}
                notes={notes}
                openId={previewNoteId}
                onOpen={setPreviewNoteId}
              />
            )
          ) : (
            <Handouts
              campaignId={view.id}
              notes={isGm ? notesForPlayers(notes) : notes}
              openId={isGm ? previewNoteId : noteId}
              onOpen={
                isGm
                  ? setPreviewNoteId
                  : (id) =>
                      // Paging and closing replace the address, so Back leaves the viewer once.
                      navigate(
                        id ? notePath(view.id, id) : `/campaigns/${view.id}`,
                        { replace: noteId !== null, preventScrollReset: true },
                      )
              }
            />
          )
        }
      />
    </main>
  );
}

export function CampaignPage() {
  return (
    <LiveCampaignGate>
      {(view, campaign) => <CampaignScreen view={view} campaign={campaign} />}
    </LiveCampaignGate>
  );
}
