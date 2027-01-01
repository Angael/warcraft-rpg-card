/**
 * Why: the page at `/campaigns/:id/settings`: what is done once in a while, so it does not clutter the table.
 * The GM renames the campaign, invites players, turns the optional parts on and off (calendar, hour, weather), sets who is away, removes characters and deletes the
 * campaign; a player sees who runs it and can leave.
 * Use in: App route. Keep out: anything needed during play (CampaignPage).
 */
import { campaignApi } from "@/campaign/campaignApi";
import {
  type LiveCampaign,
  refreshCampaignList,
  renameCampaign,
  replaceCampaignInvite,
  sendCampaignAction,
} from "@/campaign/campaignStore";
import { ConfirmDialog } from "@/campaign/components/ConfirmDialog";
import {
  CopyInviteButton,
  inviteLink,
} from "@/campaign/components/CopyInviteButton";
import { CharacterPortrait } from "@/campaign/components/Portrait";
import { FeatureSwitches } from "@/campaign/world/components/FeatureSwitches";
import { characterSubtitle } from "@/components/characters/CharacterRow";
import {
  Button,
  Group,
  IconButton,
  Stack,
  Switch,
  Text,
  TextInput,
  Title,
} from "@/ui";
import {
  type CampaignCharacter,
  type CampaignView,
  MAX_NAME,
} from "@wrpg/campaign";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Link, useNavigate } from "react-router";
import { CampaignProblems, LiveCampaignGate } from "./CampaignGate";
import s from "./campaigns.module.css";

/** Runs a request and shows the page's error when it fails. */
type Run = (request: () => Promise<unknown>) => Promise<boolean>;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Stack component="section" gap="xs">
      <Title order={3}>{title}</Title>
      {children}
    </Stack>
  );
}

function NameForm({ view, run }: { view: CampaignView; run: Run }) {
  const [draft, setDraft] = useState(view.name);
  const [saving, setSaving] = useState(false);
  const name = draft.trim();
  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        if (!name || name === view.name || saving) return;
        setSaving(true);
        await run(async () => {
          await renameCampaign(view.id, name);
          await refreshCampaignList();
        });
        setSaving(false);
      }}
    >
      <Group gap="sm" align="flex-end">
        <TextInput
          className={s.grow}
          label="Nazwa kampanii"
          maxLength={MAX_NAME}
          value={draft}
          onChange={(event) => setDraft(event.currentTarget.value)}
        />
        <Button
          type="submit"
          size="md"
          variant="light"
          loading={saving}
          disabled={!name || name === view.name}
        >
          Zapisz
        </Button>
      </Group>
    </form>
  );
}

function Invite({
  view,
  code,
  run,
}: { view: CampaignView; code: string; run: Run }) {
  const [replacing, setReplacing] = useState(false);
  return (
    <Section title="Zaproszenie">
      <Text size="sm" color="secondary">
        Każdy, kto ma ten link, może dołączyć ze swoją postacią.
      </Text>
      <Group gap="sm">
        <TextInput
          className={s.grow}
          aria-label="Link z zaproszeniem"
          readOnly
          value={inviteLink(code)}
          onFocus={(event) => event.currentTarget.select()}
        />
        <CopyInviteButton key={code} code={code} />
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
          onConfirm={() => void run(() => replaceCampaignInvite(view.id))}
          onClose={() => setReplacing(false)}
        >
          Dotychczasowy link przestanie działać. Gracze, którzy już dołączyli,
          zostają.
        </ConfirmDialog>
      ) : null}
    </Section>
  );
}

function SettingsContent({
  view,
  campaign,
}: { view: CampaignView; campaign: LiveCampaign }) {
  const navigate = useNavigate();
  const [failed, setFailed] = useState(false);
  const [removing, setRemoving] = useState<CampaignCharacter | null>(null);
  const [deleting, setDeleting] = useState(false);
  const isGm = view.role === "gm";
  const members = isGm
    ? view.characters
    : view.characters.filter((c) => c.isMine);

  const run: Run = async (request) => {
    try {
      await request();
      setFailed(false);
      return true;
    } catch {
      setFailed(true);
      return false;
    }
  };
  const removeCharacter = async (id: string) => {
    const removed = await run(() => campaignApi.removeCharacter(view.id, id));
    if (!removed) return;
    if (!isGm && members.length === 1) navigate("/campaigns");
    void refreshCampaignList();
  };
  const deleteCampaign = async () => {
    if (!(await run(() => campaignApi.remove(view.id)))) return;
    navigate("/campaigns");
    void refreshCampaignList();
  };

  const member = (entry: CampaignCharacter) => {
    const { participantId, name, ownerName } = entry;
    const character = campaign.characters[participantId]?.character;
    const inCombat = view.state.participants.find(
      (p) => p.id === participantId,
    )?.inCombat;
    return (
      <li key={participantId} className={s.member} aria-label={name}>
        <div className={s.memberIdentity}>
          <CharacterPortrait name={name} character={character} />
          <div>
            <Text weight="bold">{name}</Text>
            <Text size="sm" color="secondary">
              {[
                isGm ? `Gra ${ownerName}` : null,
                character &&
                  characterSubtitle(character.raceId, character.classId),
                character && `poziom ${character.experience.level}`,
              ]
                .filter(Boolean)
                .join(" · ")}
            </Text>
          </div>
        </div>
        {isGm ? (
          <Switch
            label="Gra w walce"
            aria-label={`Gra w walce: ${name}`}
            checked={inCombat ?? true}
            onChange={(event) => {
              const { checked } = event.currentTarget;
              void sendCampaignAction(view.id, {
                type: "setInCombat",
                participantId,
                inCombat: checked,
              }).then((ok) => setFailed(!ok));
            }}
          />
        ) : null}
        <Button
          size="compact-md"
          variant="subtle"
          tone="danger"
          aria-label={`${isGm ? "Usuń z kampanii" : "Opuść kampanię"}: ${name}`}
          onClick={() => setRemoving(entry)}
        >
          {isGm ? "Usuń z kampanii" : "Opuść kampanię"}
        </Button>
      </li>
    );
  };

  return (
    <main className={`${s.page} ${s.settings}`}>
      <header className={s.head}>
        {/* The GM has the campaign's tabs (Stół, Materiały, Ustawienia) in the top bar. */}
        {isGm ? null : (
          <IconButton
            className={s.back}
            size={40}
            tooltip="Wróć do kampanii"
            component={Link}
            to={`/campaigns/${view.id}`}
          >
            <ArrowLeft size={18} />
          </IconButton>
        )}
        <h1 className={s.title}>Ustawienia kampanii</h1>
      </header>

      <CampaignProblems offline={campaign.offline} failed={failed} />

      {isGm ? (
        <NameForm view={view} run={run} />
      ) : (
        <Text>Kampanię prowadzi {view.gmName}.</Text>
      )}
      {view.inviteCode ? (
        <Invite view={view} code={view.inviteCode} run={run} />
      ) : null}

      {members.length ? (
        <Section title={isGm ? "Gracze" : "Twoje postacie"}>
          {isGm ? (
            <Text size="sm" color="secondary">
              Wyłącz „Gra w walce”, gdy gracza nie ma: kolejka pominie jego
              postać.
            </Text>
          ) : null}
          <ul className={s.members}>{members.map(member)}</ul>
        </Section>
      ) : null}

      {isGm ? (
        <Section title="Dodatki">
          <Text size="sm" color="secondary">
            Włącz to, czego potrzebuje wasz stół. Wyłączone znika u wszystkich,
            a po włączeniu wraca bez zmian.
          </Text>
          <FeatureSwitches
            campaignId={view.id}
            world={view.state.world}
            onChange={(feature, on) =>
              void sendCampaignAction(view.id, {
                type: "setFeature",
                feature,
                on,
              }).then((ok) => setFailed(!ok))
            }
          />
        </Section>
      ) : null}

      {isGm ? (
        <Section title="Usunięcie kampanii">
          <Text size="sm" color="secondary">
            Karty postaci zostają na kontach graczy.
          </Text>
          <Button
            variant="outline"
            tone="danger"
            style={{ alignSelf: "flex-start" }}
            onClick={() => setDeleting(true)}
          >
            Usuń kampanię
          </Button>
        </Section>
      ) : null}

      {removing ? (
        <ConfirmDialog
          title={`${isGm ? "Usunąć z kampanii" : "Opuścić kampanię"}: ${removing.name}?`}
          confirm={isGm ? "Usuń z kampanii" : "Opuść kampanię"}
          onConfirm={() => void removeCharacter(removing.participantId)}
          onClose={() => setRemoving(null)}
        >
          Postać zniknie z kampanii razem ze statusami. Jej karta zostaje na
          koncie gracza.
        </ConfirmDialog>
      ) : null}
      {deleting ? (
        <ConfirmDialog
          title={`Usunąć kampanię ${view.name}?`}
          confirm="Usuń kampanię"
          onConfirm={() => void deleteCampaign()}
          onClose={() => setDeleting(false)}
        >
          Nie da się tego cofnąć. Karty postaci zostają na kontach graczy.
        </ConfirmDialog>
      ) : null}
    </main>
  );
}

export function CampaignSettingsPage() {
  return (
    <LiveCampaignGate>
      {(view, campaign) => <SettingsContent view={view} campaign={campaign} />}
    </LiveCampaignGate>
  );
}
