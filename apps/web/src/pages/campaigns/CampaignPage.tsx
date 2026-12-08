/**
 * Why: the page at `/campaigns/:id`: everyone's characters in the order of play, live. The same list is
 * the party view between fights and the turn order during one. It holds only what is needed every minute at
 * the table.
 * The GM starts and ends combat, passes turns, edits resources, prepares creatures, gives statuses and can
 * look at the page as players see it; a player ends their own turn and sets their own initiative.
 * Use in: App route. Keep out: turn rules (packages/campaign), the live connection (campaignStore) and what
 * is done once in a while: invites, removing, leaving (CampaignSettingsPage).
 */
import {
  type LiveCampaign,
  editCampaignResources,
  sendCampaignAction,
} from "@/campaign/campaignStore";
import { ConfirmDialog } from "@/campaign/components/ConfirmDialog";
import { CopyInviteButton } from "@/campaign/components/CopyInviteButton";
import { type BoardRowProps, GmBoard } from "@/campaign/components/GmBoard";
import { ParticipantRow } from "@/campaign/components/ParticipantRow";
import { PartySheetDialog } from "@/campaign/components/PartySheetDialog";
import { StatusDialog } from "@/campaign/components/StatusDialog";
import { participantName } from "@/campaign/participantName";
import { Button, EmptyState, Group, IconButton, Text, TextInput } from "@/ui";
import {
  type CampaignAction,
  type CampaignStatus,
  type CampaignView,
  MAX_NAME,
  type Participant,
  type ResourceValues,
  viewForPlayer,
} from "@wrpg/campaign";
import { Eye, Heart, ListOrdered, Settings, Swords, Users } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { CampaignProblems, LiveCampaignGate } from "./CampaignGate";
import s from "./campaigns.module.css";

type Send = (action: CampaignAction) => Promise<boolean>;

const wholeNumber = (text: string) =>
  text.trim() === "" ? null : Math.trunc(Number(text));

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
      <output className={s.round}>Runda {combat.round}</output>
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

function AddCreature({ send }: { send: Send }) {
  const empty = { name: "", initiative: "", health: "" };
  const [draft, setDraft] = useState(empty);
  const name = useRef<HTMLInputElement>(null);
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    // Ready for the next one at once.
    setDraft(empty);
    name.current?.focus();
    const health = wholeNumber(draft.health);
    const added = await send({
      type: "addNpc",
      kind: "enemy",
      name: draft.name,
      initiative: wholeNumber(draft.initiative),
      maxHealth: health && health > 0 ? health : null,
    });
    if (!added) setDraft((next) => (next.name ? next : draft));
  };
  return (
    <form className={s.addCreature} onSubmit={submit}>
      <TextInput
        ref={name}
        className={s.grow}
        aria-label="Nazwa"
        placeholder="Nowy wróg lub NPC"
        maxLength={MAX_NAME}
        value={draft.name}
        onChange={(event) =>
          setDraft({ ...draft, name: event.currentTarget.value })
        }
      />
      <TextInput
        className={s.short}
        aria-label="Zdrowie"
        placeholder="Zdrowie"
        leftSection={<Heart size={14} />}
        type="number"
        min={1}
        max={99999}
        value={draft.health}
        onChange={(event) =>
          setDraft({ ...draft, health: event.currentTarget.value })
        }
      />
      <TextInput
        className={s.short}
        aria-label="Inicjatywa"
        placeholder="Inicjatywa"
        leftSection={<ListOrdered size={14} />}
        type="number"
        min={-99}
        max={999}
        value={draft.initiative}
        onChange={(event) =>
          setDraft({ ...draft, initiative: event.currentTarget.value })
        }
      />
      <Button
        type="submit"
        size="md"
        variant="light"
        disabled={!draft.name.trim()}
      >
        Dodaj
      </Button>
    </form>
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

type OpenDialog =
  | { kind: "sheet" | "addStatus" | "remove"; id: string }
  | { kind: "editStatus"; id: string; status: CampaignStatus };

function CampaignContent({
  view,
  campaign,
  onPreview,
}: {
  view: CampaignView;
  campaign: LiveCampaign;
  /** GM only. */
  onPreview: () => void;
}) {
  const [dialog, setDialog] = useState<OpenDialog | null>(null);
  const [failed, setFailed] = useState(false);
  const { combat, participants, bench } = view.state;
  const isGm = view.role === "gm";
  const settingsUrl = `/campaigns/${view.id}/settings`;
  const closeDialog = () => setDialog(null);

  const report = async (request: Promise<boolean>) => {
    const ok = await request;
    setFailed(!ok);
    return ok;
  };
  const send: Send = (action) => report(sendCampaignAction(view.id, action));
  const editResources = (id: string, values: ResourceValues) =>
    void report(editCampaignResources(view.id, id, values));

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
        name={participantName(view, participant)}
        isMine={view.characters.some((c) => c.participantId === id && c.isMine)}
        character={character}
        isGm={isGm}
        combat={combat !== null}
        isActive={combat?.activeId === id}
        {...row}
        onSend={(action) => void send(action)}
        onEditResources={(values) => editResources(id, values)}
        onOpen={character ? () => setDialog({ kind: "sheet", id }) : undefined}
        onAddStatus={() => setDialog({ kind: "addStatus", id })}
        onEditStatus={(status) => setDialog({ kind: "editStatus", id, status })}
        onRemove={() => setDialog({ kind: "remove", id })}
      />
    );
  };

  return (
    <>
      <header className={s.head}>
        <h1 className={s.title}>{view.name}</h1>
        <div className={s.combat}>
          <CombatControls view={view} send={send} />
        </div>
        <div className={s.headIcons}>
          {isGm ? (
            <IconButton size={40} tooltip="Widok gracza" onClick={onPreview}>
              <Eye size={18} />
            </IconButton>
          ) : null}
          <IconButton
            size={40}
            tooltip="Ustawienia kampanii"
            component={Link}
            to={settingsUrl}
          >
            <Settings size={18} />
          </IconButton>
        </div>
      </header>

      <CampaignProblems offline={campaign.offline} failed={failed} />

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
          inCombat={combat !== null}
          nameOf={(participant) => participantName(view, participant)}
          renderRow={renderParticipant}
          onPlace={(participantId, to, beforeId) =>
            void send({ type: "place", participantId, to, beforeId })
          }
        >
          <AddCreature send={send} />
        </GmBoard>
      ) : participants.length ? (
        <div className={s.order}>
          <ol className={s.orderList} aria-label="Kolejność">
            {participants.map((participant) => renderParticipant(participant))}
          </ol>
        </div>
      ) : null}

      {dialog?.kind === "sheet" && openCharacter ? (
        <PartySheetDialog
          character={openCharacter}
          onEdit={
            isGm ? (values) => editResources(dialog.id, values) : undefined
          }
          onClose={closeDialog}
        />
      ) : null}
      {(dialog?.kind === "addStatus" || dialog?.kind === "editStatus") &&
      target ? (
        <StatusDialog
          participant={{ id: target.id, name: targetName }}
          status={dialog.kind === "editStatus" ? dialog.status : undefined}
          onSend={(action) => void send(action)}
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

function CampaignScreen({
  view,
  campaign,
}: { view: CampaignView; campaign: LiveCampaign }) {
  const [preview, setPreview] = useState(false);
  return (
    <main className={s.page}>
      {preview ? <PreviewBar onLeave={() => setPreview(false)} /> : null}
      <CampaignContent
        // Open dialogs of one view do not carry over to the other.
        key={preview ? "player" : "own"}
        view={preview ? viewForPlayer(view) : view}
        campaign={campaign}
        onPreview={() => setPreview(true)}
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
