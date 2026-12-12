/**
 * Why: the page at `/campaigns/:id`: everyone's characters in the order of play, live. The same list is
 * the party view between fights and the turn order during one. It holds only what is needed every minute at
 * the table.
 * The GM starts and ends combat, passes turns, edits resources, prepares creatures, gives statuses and can
 * look at the page as players see it; a player ends their own turn and sets their own initiative.
 * To a player this is the "Kampania" tab of their sheet. They also get everything the GM has shown them ("Na stole",
 * ShownMaterials: the newest large, the rest as a gallery), with or without a fight: above the order between fights,
 * under it during one. It is the one place for them (battle mode has none); `/campaigns/:id/materials/:noteId` is the
 * same page with that thing open, where the card about something new (NewHandout) leads. The GM gets the
 * board in two parts: "na stole" (the order of play, then the materials the players see) and one "Pod stołem" panel
 * (hidden creatures, then hidden materials); materials are dragged between the two (TableBoard, portaled into GmBoard).
 * To the GM that address is their notes (GmNotes).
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
import { ConfirmDialog } from "@/campaign/components/ConfirmDialog";
import { CopyInviteButton } from "@/campaign/components/CopyInviteButton";
import { type BoardRowProps, GmBoard } from "@/campaign/components/GmBoard";
import { NumberField } from "@/campaign/components/InlineField";
import { ParticipantRow } from "@/campaign/components/ParticipantRow";
import { PartySheetDialog } from "@/campaign/components/PartySheetDialog";
import { HandoutViewer } from "@/campaign/notes/components/HandoutViewer";
import { ShownMaterials } from "@/campaign/notes/components/ShownMaterials";
import { TableBoard } from "@/campaign/notes/components/TableBoard";
import { notePath } from "@/campaign/notes/noteActions";
import { editNotes, useCampaignNotes } from "@/campaign/notes/notesStore";
import { useOpenMemberCharacter } from "@/campaign/ownCampaign";
import { participantName } from "@/campaign/participantName";
import { TimePassedPopover } from "@/campaign/renewal/TimePassed";
import { formatTimePassed, timePassedRules } from "@/campaign/renewal/renewal";
import { useCreatureTemplate } from "@/campaign/useCreatureTemplate";
import {
  Button,
  EmptyState,
  Group,
  IconButton,
  Text,
  Title,
  cx,
  showToast,
} from "@/ui";
import {
  type CampaignAction,
  type CampaignNote,
  type CampaignView,
  MAX_NPCS,
  MAX_ROUND,
  type Participant,
  type ResourceValues,
  countNpcs,
  newNpcId,
  notesForPlayers,
  viewForPlayer,
} from "@wrpg/campaign";
import {
  Eye,
  EyeOff,
  Hourglass,
  Settings,
  Sparkles,
  Swords,
  Users,
} from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { CampaignProblems, LiveCampaignGate } from "./CampaignGate";
import { GmNotes } from "./GmNotes";
import s from "./campaigns.module.css";

/** The GM passes time for the whole party; a toast sums up what that renewed. */
const passTime = async (
  id: string,
  elapsed: { minutes: number; newDay: boolean },
): Promise<boolean> => {
  try {
    await passCampaignTime(id, elapsed);
  } catch {
    return false;
  }
  showToast({
    tone: "success",
    title: `${formatTimePassed(elapsed)}${elapsed.newDay ? " · nowy dzień" : ""}`,
    message: `Zasoby postaci odnowione: ${timePassedRules(elapsed).join(", ")}.`,
  });
  return true;
};

type TableSlots = { on: HTMLElement | null; under: HTMLElement | null };

type Send = (action: CampaignAction) => Promise<boolean>;

function CombatControls({ view, send }: { view: CampaignView; send: Send }) {
  const [sending, setSending] = useState(false);
  const [ending, setEnding] = useState(false);
  const { combat, participants } = view.state;
  const isGm = view.role === "gm";
  const canEndTurn =
    isGm ||
    view.characters.some(
      (c) => c.isMine && c.participantId === combat?.activeId,
    );

  const run = async (action: CampaignAction) => {
    setSending(true);
    await send(action);
    setSending(false);
  };

  if (!combat)
    return isGm ? (
      <Button
        leftSection={<Swords size={16} />}
        loading={sending}
        disabled={!participants.some((p) => p.inCombat)}
        onClick={() => void run({ type: "startCombat" })}
      >
        Rozpocznij walkę
      </Button>
    ) : null;
  return (
    <>
      {isGm ? (
        <span className={s.round}>
          Runda{" "}
          <NumberField
            aria-label="Runda"
            value={combat.round}
            min={1}
            max={MAX_ROUND}
            onCommit={(round) => {
              if (round !== null) void send({ type: "setRound", round });
            }}
          />
        </span>
      ) : (
        <output className={s.round}>Runda {combat.round}</output>
      )}
      {canEndTurn ? (
        <Button
          loading={sending}
          onClick={() => void run({ type: "endTurn", ...combat })}
        >
          Zakończ turę
        </Button>
      ) : null}
      {isGm ? (
        <Button variant="subtle" tone="neutral" onClick={() => setEnding(true)}>
          Zakończ walkę
        </Button>
      ) : null}
      {ending ? (
        <ConfirmDialog
          title="Zakończyć walkę?"
          confirm="Zakończ walkę"
          onConfirm={() => void run({ type: "endCombat" })}
          onClose={() => setEnding(false)}
        >
          Licznik rund i inicjatywa zostaną wyczyszczone. Statusy i postacie
          mistrza gry zostają na liście.
        </ConfirmDialog>
      ) : null}
    </>
  );
}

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

type OpenDialog = { kind: "sheet" | "remove"; id: string };

function CampaignContent({
  view,
  campaign,
  preview = false,
  onPreview,
  table,
}: {
  view: CampaignView;
  campaign: LiveCampaign;
  /** The GM looks as a player: everything players see stays where it was in the GM's view. */
  preview?: boolean;
  /** GM only: starts or leaves the preview. */
  onPreview: () => void;
  /** What lies on the table: above the order for players between fights, otherwise under it. The GM's goes into the
   * board's places (on the table, in the panel under it). */
  table?: ReactNode | ((slots: TableSlots) => ReactNode);
}) {
  const [onSlot, setOnSlot] = useState<HTMLDivElement | null>(null);
  const [underSlot, setUnderSlot] = useState<HTMLDivElement | null>(null);
  const [dialog, setDialog] = useState<OpenDialog | null>(null);
  const [awarding, setAwarding] = useState(false);
  const [failed, setFailed] = useState(false);
  const { combat, participants, bench } = view.state;
  const isGm = view.role === "gm";
  const settingsUrl = `/campaigns/${view.id}/settings`;
  // A player looks at the table first between fights; during one, and for the GM running the board, it comes after.
  const tableFirst = !combat && !isGm && !preview;
  const closeDialog = () => setDialog(null);

  const report = async (request: Promise<boolean>) => {
    const ok = await request;
    setFailed(!ok);
    return ok;
  };
  const send: Send = (action) => report(sendCampaignAction(view.id, action));
  const editResources = (id: string, values: ResourceValues) =>
    void report(editCampaignResources(view.id, id, values));

  const { template, fill, materialize } = useCreatureTemplate(
    view.state,
    (action) => void send(action),
  );
  const hasRoom = countNpcs(view.state) < MAX_NPCS;

  const target = [...participants, ...bench].find((p) => p.id === dialog?.id);
  const targetName = target ? participantName(view, target) : "";
  const openCharacter = target && campaign.characters[target.id]?.character;

  const renderParticipant = (participant: Participant, row?: BoardRowProps) => {
    const { id } = participant;
    const character = campaign.characters[id]?.character;
    return (
      <ParticipantRow
        key={id}
        participant={participant}
        name={row?.isTemplate ? "" : participantName(view, participant)}
        isMine={view.characters.some((c) => c.participantId === id && c.isMine)}
        character={character}
        isGm={isGm}
        combat={combat !== null}
        isActive={combat?.activeId === id}
        gmLayout={preview}
        {...row}
        onSend={row?.isTemplate ? fill : (action) => void send(action)}
        onEditResources={(values) => editResources(id, values)}
        onOpen={character ? () => setDialog({ kind: "sheet", id }) : undefined}
        onRemove={() => setDialog({ kind: "remove", id })}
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
      <header className={s.head}>
        {/* The GM has the name in the top bar. */}
        <h1 className={cx(s.title, (isGm || preview) && s.srOnly)}>
          {view.name}
        </h1>
        <div className={s.combat}>
          <CombatControls view={view} send={send} />
        </div>
        <div className={s.headIcons}>
          {isGm && !preview && view.characters.length ? (
            <>
              <TimePassedPopover
                forParty
                onPass={(elapsed) => passTime(view.id, elapsed)}
                trigger={
                  <IconButton size={40} tooltip="Upływ czasu">
                    <Hourglass size={18} />
                  </IconButton>
                }
              />
              <IconButton
                size={40}
                tooltip="Przyznaj doświadczenie"
                onClick={() => setAwarding(true)}
              >
                <Sparkles size={18} />
              </IconButton>
            </>
          ) : null}
          {/* The same button leaves the preview: it stays where it was. */}
          {isGm || preview ? (
            <IconButton
              size={40}
              tone={preview ? "info" : "neutral"}
              variant={preview ? "light" : "subtle"}
              tooltip={preview ? "Zakończ podgląd" : "Widok gracza"}
              onClick={onPreview}
            >
              {preview ? <EyeOff size={18} /> : <Eye size={18} />}
            </IconButton>
          ) : null}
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
        </div>
      </header>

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

      {tableFirst && typeof table !== "function" ? table : null}

      {isGm ? (
        <GmBoard
          table={participants}
          bench={bench}
          inCombat={combat !== null}
          nameOf={(participant) => participantName(view, participant)}
          renderRow={renderParticipant}
          onPlace={(participantId, to, beforeId) =>
            void send({ type: "place", participantId, to, beforeId })
          }
          template={template}
          onTemplateDrag={materialize}
          tableEndRef={typeof table === "function" ? setOnSlot : undefined}
          benchEndRef={typeof table === "function" ? setUnderSlot : undefined}
        />
      ) : participants.length ? (
        <div className={s.order}>
          {/* Between fights the list is the party; in one it is the order of play. */}
          {combat === null ? <Title order={2}>Drużyna</Title> : null}
          <ol className={s.orderList} aria-label="Kolejność">
            {participants.map((participant) => renderParticipant(participant))}
          </ol>
        </div>
      ) : null}

      {tableFirst
        ? null
        : typeof table === "function"
          ? table({ on: onSlot, under: underSlot })
          : table}

      {dialog?.kind === "sheet" && openCharacter ? (
        <PartySheetDialog
          character={openCharacter}
          onEdit={
            isGm ? (values) => editResources(dialog.id, values) : undefined
          }
          onClose={closeDialog}
        />
      ) : null}
      {dialog?.kind === "remove" && target ? (
        <ConfirmDialog
          title={`Usunąć: ${targetName}?`}
          confirm="Usuń"
          onConfirm={() =>
            void send({ type: "removeNpc", participantId: target.id })
          }
          onClose={closeDialog}
        >
          Zniknie z listy razem ze swoimi statusami.
        </ConfirmDialog>
      ) : null}
    </>
  );
}

/** Everything the GM has shown, newest first: the newest large, the rest as a gallery. */
function Handouts({
  campaignId,
  gmName,
  notes,
  openId,
  onOpen,
}: {
  campaignId: string;
  gmName: string;
  notes: CampaignNote[];
  openId: string | null;
  onOpen: (id: string | null) => void;
}) {
  return (
    <>
      <ShownMaterials
        campaignId={campaignId}
        gmName={gmName}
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
    editNotes(campaignId, {
      type: "share",
      id: note.id,
      shared,
      ...(drawing === undefined ? {} : { drawing }),
    });
  return (
    <>
      <TableBoard
        campaignId={campaignId}
        notes={notes}
        slots={slots}
        compact
        onOpen={({ id }) => onOpen(id)}
        onShare={share}
      />
      <HandoutViewer
        campaignId={campaignId}
        notes={notes.filter(({ kind }) => kind !== "folder")}
        openId={openId}
        onOpen={onOpen}
        onShare={(note, shared) => share(note, shared)}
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
  const [preview, setPreview] = useState(false);
  const [previewNoteId, setPreviewNoteId] = useState<string | null>(null);
  useOpenMemberCharacter(view);
  const { notes } = useCampaignNotes(view);
  const isGm = view.role === "gm";
  if (isGm && pathname.startsWith(`/campaigns/${view.id}/materials`))
    return <GmNotes view={view} noteId={noteId} />;
  return (
    <main className={s.page}>
      {preview ? <PreviewBar onLeave={() => setPreview(false)} /> : null}
      <CampaignContent
        // Open dialogs of one view do not carry over to the other.
        key={preview ? "player" : "own"}
        preview={preview}
        view={preview ? viewForPlayer(view) : view}
        campaign={campaign}
        onPreview={() => setPreview(!preview)}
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
              gmName={view.gmName}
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
