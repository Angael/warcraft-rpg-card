/**
 * Why: the page at `/campaigns/:id`: everyone's characters in the order of play, live. The same list is
 * the party view between fights and the turn order during one.
 * The GM starts and ends combat, passes turns, orders the list, adds NPCs, gives statuses and manages the
 * invite link; a player ends their own turn, sets their own initiative and can leave.
 * Use in: App route. Keep out: turn rules (packages/campaign) and the live connection (campaignStore).
 */
import { campaignApi } from "@/campaign/campaignApi";
import {
  type LiveCampaign,
  refreshCampaignList,
  replaceCampaignInvite,
  sendCampaignAction,
  useCampaign,
} from "@/campaign/campaignStore";
import { ConfirmDialog } from "@/campaign/components/ConfirmDialog";
import { ParticipantRow } from "@/campaign/components/ParticipantRow";
import { PartySheetDialog } from "@/campaign/components/PartySheetDialog";
import { StatusDialog } from "@/campaign/components/StatusDialog";
import { participantName } from "@/campaign/participantName";
import {
  Badge,
  Button,
  EmberwakeLoader,
  EmptyState,
  Group,
  Text,
  TextInput,
  UiTile,
} from "@/ui";
import {
  type CampaignAction,
  type CampaignStatus,
  type CampaignView,
  MAX_NAME,
} from "@wrpg/campaign";
import {
  ArrowDownWideNarrow,
  Check,
  Copy,
  Crown,
  Link2,
  RefreshCw,
  Skull,
  Swords,
  Trash2,
  Users,
} from "lucide-react";
import { type FormEvent, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { CampaignGate } from "./CampaignGate";
import s from "./campaigns.module.css";

type Send = (action: CampaignAction) => Promise<boolean>;

const wholeNumber = (text: string) =>
  text.trim() === "" ? null : Math.trunc(Number(text));

function CombatControls({ view, send }: { view: CampaignView; send: Send }) {
  const [sending, setSending] = useState(false);
  const [ending, setEnding] = useState(false);
  const { combat, participants } = view.state;
  const isGm = view.role === "gm";
  const active = participants.find((p) => p.id === combat?.activeId);
  const activeName = active && participantName(view, active);
  const canEndTurn =
    isGm ||
    view.characters.some((c) => c.isMine && c.participantId === active?.id);

  const run = async (action: CampaignAction) => {
    setSending(true);
    await send(action);
    setSending(false);
  };

  return (
    <Group gap="sm" align="center" className={s.controls}>
      {combat ? (
        <output className={s.round}>
          <Badge size="lg" tone="danger" leftSection={<Swords size={14} />}>
            Runda {combat.round}
          </Badge>
          <span>
            Tura: <strong>{activeName}</strong>
          </span>
        </output>
      ) : null}
      {combat && canEndTurn ? (
        <Button
          loading={sending}
          onClick={() => void run({ type: "endTurn", ...combat })}
        >
          Zakończ turę
        </Button>
      ) : null}
      {isGm ? (
        <>
          {combat ? null : (
            <Button
              leftSection={<Swords size={16} />}
              loading={sending}
              disabled={!participants.some((p) => p.inCombat)}
              onClick={() => void run({ type: "startCombat" })}
            >
              Rozpocznij walkę
            </Button>
          )}
          <Button
            variant="default"
            leftSection={<ArrowDownWideNarrow size={16} />}
            disabled={participants.every((p) => p.initiative === null)}
            onClick={() => void run({ type: "sortByInitiative" })}
          >
            Ułóż wg inicjatywy
          </Button>
          {combat ? (
            <Button
              variant="subtle"
              tone="danger"
              onClick={() => setEnding(true)}
            >
              Zakończ walkę
            </Button>
          ) : null}
        </>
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
    </Group>
  );
}

function AddNpc({ send }: { send: Send }) {
  const empty = { name: "", initiative: "", health: "" };
  const [draft, setDraft] = useState(empty);
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const health = wholeNumber(draft.health);
    const added = await send({
      type: "addNpc",
      name: draft.name,
      initiative: wholeNumber(draft.initiative),
      maxHealth: health && health > 0 ? health : null,
    });
    if (added) setDraft(empty);
  };
  return (
    <UiTile
      title="Dodaj przeciwnika"
      titleIcon={<Skull size={18} />}
      description="Albo inną postać, którą prowadzisz. Jej zdrowie widzisz tylko ty."
      collapsible={false}
    >
      <form onSubmit={submit}>
        <Group gap="sm" align="flex-end">
          <TextInput
            className={s.grow}
            label="Nazwa"
            maxLength={MAX_NAME}
            value={draft.name}
            onChange={(event) =>
              setDraft({ ...draft, name: event.currentTarget.value })
            }
          />
          <TextInput
            className={s.short}
            label="Inicjatywa"
            type="number"
            min={-99}
            max={999}
            value={draft.initiative}
            onChange={(event) =>
              setDraft({ ...draft, initiative: event.currentTarget.value })
            }
          />
          <TextInput
            className={s.short}
            label="Zdrowie"
            type="number"
            min={1}
            max={99999}
            value={draft.health}
            onChange={(event) =>
              setDraft({ ...draft, health: event.currentTarget.value })
            }
          />
          <Button type="submit" variant="light" disabled={!draft.name.trim()}>
            Dodaj
          </Button>
        </Group>
      </form>
    </UiTile>
  );
}

function InviteTile({
  view,
  onError,
}: { view: CampaignView; onError: () => void }) {
  const [copied, setCopied] = useState(false);
  const [replacing, setReplacing] = useState(false);
  const link = `${location.origin}/join/${view.inviteCode}`;
  return (
    <UiTile
      title="Zaproś graczy"
      titleIcon={<Link2 size={18} />}
      description="Wyślij ten link. Każdy, kto go ma, może dołączyć ze swoją postacią."
      collapsible={false}
    >
      <Group gap="sm" align="flex-end">
        <TextInput
          className={s.grow}
          aria-label="Link z zaproszeniem"
          readOnly
          value={link}
          onFocus={(event) => event.currentTarget.select()}
        />
        <Button
          variant="light"
          leftSection={copied ? <Check size={16} /> : <Copy size={16} />}
          onClick={() =>
            navigator.clipboard
              .writeText(link)
              .then(() => setCopied(true))
              .catch(onError)
          }
        >
          {copied ? "Skopiowano" : "Kopiuj"}
        </Button>
        <Button
          variant="subtle"
          leftSection={<RefreshCw size={16} />}
          onClick={() => setReplacing(true)}
        >
          Nowy link
        </Button>
      </Group>
      {replacing ? (
        <ConfirmDialog
          title="Utworzyć nowy link?"
          confirm="Utwórz nowy link"
          onConfirm={() => {
            setCopied(false);
            replaceCampaignInvite(view.id).catch(onError);
          }}
          onClose={() => setReplacing(false)}
        >
          Dotychczasowy link przestanie działać. Gracze, którzy już dołączyli,
          zostają.
        </ConfirmDialog>
      ) : null}
    </UiTile>
  );
}

type OpenDialog =
  | { kind: "sheet" | "addStatus" | "remove"; id: string }
  | { kind: "editStatus"; id: string; status: CampaignStatus }
  | { kind: "deleteCampaign" };

function CampaignContent({
  view,
  campaign,
}: { view: CampaignView; campaign: LiveCampaign }) {
  const navigate = useNavigate();
  const [dialog, setDialog] = useState<OpenDialog | null>(null);
  const [failed, setFailed] = useState(false);
  const { combat, participants } = view.state;
  const isGm = view.role === "gm";
  const closeDialog = () => setDialog(null);

  const send: Send = async (action) => {
    const ok = await sendCampaignAction(view.id, action);
    setFailed(!ok);
    return ok;
  };

  const target =
    dialog && "id" in dialog
      ? participants.find((p) => p.id === dialog.id)
      : undefined;
  const targetName = target ? participantName(view, target) : "";
  const targetCharacter = view.characters.find(
    (c) => c.participantId === target?.id,
  );
  const openCharacter = target && campaign.characters[target.id]?.character;

  const remove = async (id: string) => {
    if (target?.kind === "npc") {
      await send({ type: "removeNpc", participantId: id });
      return;
    }
    try {
      await campaignApi.removeCharacter(view.id, id);
      setFailed(false);
      await refreshCampaignList();
    } catch {
      setFailed(true);
    }
  };
  const deleteCampaign = async () => {
    try {
      await campaignApi.remove(view.id);
      await refreshCampaignList();
      navigate("/campaigns");
    } catch {
      setFailed(true);
    }
  };

  return (
    <main className={s.page}>
      <header className={s.head}>
        <div>
          <h1 className={s.title}>{view.name}</h1>
          <Text color="secondary" size="sm" className={s.gm}>
            <Crown size={14} aria-hidden />
            {isGm ? "Prowadzisz tę kampanię" : `Prowadzi ${view.gmName}`}
          </Text>
        </div>
        <CombatControls view={view} send={send} />
      </header>

      {campaign.offline ? (
        <Text color="danger" size="sm">
          Brak połączenia. Widzisz ostatni znany stan.
        </Text>
      ) : null}
      {failed ? (
        <Text color="danger" size="sm" role="alert">
          Nie udało się zapisać zmiany. Spróbuj ponownie.
        </Text>
      ) : null}

      {participants.length ? (
        <div className={s.order}>
          <ol className={s.orderList} aria-label="Kolejność">
            {participants.map((participant, index) => {
              const { id } = participant;
              const meta = view.characters.find((c) => c.participantId === id);
              const character = campaign.characters[id]?.character;
              return (
                <ParticipantRow
                  key={id}
                  participant={participant}
                  name={participantName(view, participant)}
                  ownerName={meta?.ownerName}
                  isMine={meta?.isMine}
                  character={character}
                  isGm={isGm}
                  combat={combat !== null}
                  isActive={combat?.activeId === id}
                  isFirst={index === 0}
                  isLast={index === participants.length - 1}
                  onSend={(action) => void send(action)}
                  onOpen={
                    character
                      ? () => setDialog({ kind: "sheet", id })
                      : undefined
                  }
                  onAddStatus={() => setDialog({ kind: "addStatus", id })}
                  onEditStatus={(status) =>
                    setDialog({ kind: "editStatus", id, status })
                  }
                  onRemove={() => setDialog({ kind: "remove", id })}
                />
              );
            })}
          </ol>
        </div>
      ) : (
        <EmptyState
          framed
          icon={<Users size={30} />}
          title="W kampanii nie ma jeszcze postaci"
        >
          Wyślij graczom link z zaproszeniem. Ich postacie pojawią się tutaj.
        </EmptyState>
      )}

      {isGm ? (
        <div className={s.tools}>
          <AddNpc send={send} />
          <InviteTile view={view} onError={() => setFailed(true)} />
        </div>
      ) : null}

      <Group gap="sm">
        {isGm ? (
          <Button
            variant="subtle"
            tone="danger"
            leftSection={<Trash2 size={16} />}
            onClick={() => setDialog({ kind: "deleteCampaign" })}
          >
            Usuń kampanię
          </Button>
        ) : (
          view.characters
            .filter((c) => c.isMine)
            .map((c) => (
              <Button
                key={c.participantId}
                variant="subtle"
                tone="danger"
                onClick={() =>
                  setDialog({ kind: "remove", id: c.participantId })
                }
              >
                Opuść kampanię: {c.name}
              </Button>
            ))
        )}
      </Group>

      {dialog?.kind === "sheet" && openCharacter ? (
        <PartySheetDialog character={openCharacter} onClose={closeDialog} />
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
          title={`${targetCharacter?.isMine ? "Opuścić kampanię" : "Usunąć"}: ${targetName}?`}
          confirm={targetCharacter?.isMine ? "Opuść kampanię" : "Usuń"}
          onConfirm={() => void remove(target.id)}
          onClose={closeDialog}
        >
          {target.kind === "npc"
            ? "Zniknie z listy razem ze swoimi statusami."
            : "Postać zniknie z kampanii razem ze statusami. Jej karta zostaje na koncie gracza."}
        </ConfirmDialog>
      ) : null}
      {dialog?.kind === "deleteCampaign" ? (
        <ConfirmDialog
          title={`Usunąć kampanię ${view.name}?`}
          confirm="Usuń kampanię"
          onConfirm={() => void deleteCampaign()}
          onClose={closeDialog}
        >
          Nie da się tego cofnąć. Karty postaci zostają na kontach graczy.
        </ConfirmDialog>
      ) : null}
    </main>
  );
}

function LiveCampaignPage({ id }: { id: string }) {
  const campaign = useCampaign(id);
  if (campaign?.view)
    return <CampaignContent view={campaign.view} campaign={campaign} />;
  if (campaign?.status === "missing")
    return (
      <main className={s.page}>
        <EmptyState
          framed
          icon={<Users size={30} />}
          title="Nie ma takiej kampanii"
          action={
            <Button variant="light" component={Link} to="/campaigns">
              Twoje kampanie
            </Button>
          }
        >
          Została usunięta albo twojej postaci już w niej nie ma.
        </EmptyState>
      </main>
    );
  return (
    <EmberwakeLoader
      label={
        campaign?.offline
          ? "Brak połączenia, próbuję ponownie…"
          : "Wczytywanie kampanii…"
      }
    />
  );
}

export function CampaignPage() {
  const { id = "" } = useParams();
  return (
    <CampaignGate>{() => <LiveCampaignPage key={id} id={id} />}</CampaignGate>
  );
}
