/**
 * Why: the page at `/campaigns/:id/settings`: what is done once in a while, so it does not clutter the table.
 * On top is the campaign's picture and name (CampaignBanner), which the GM changes there. Under it the GM has the party with the
 * invite link (who is away, removing characters) beside the optional parts (calendar, hour, weather), a second session of the same
 * day (the first has its button on the table, SessionButton) and deleting the campaign;
 * a player sees who runs it and can leave.
 * Use in: App route. Keep out: anything needed during play (CampaignPage).
 */
import { campaignApi } from "@/campaign/campaignApi";
import {
  type LiveCampaign,
  passTime,
  refreshCampaignList,
  renameCampaign,
  replaceCampaignInvite,
  sendCampaignAction,
  setCampaignCover,
} from "@/campaign/campaignStore";
import { CampaignBanner } from "@/campaign/components/CampaignBanner";
import { ConfirmDialog } from "@/campaign/components/ConfirmDialog";
import {
  CopyInviteButton,
  inviteLink,
} from "@/campaign/components/CopyInviteButton";
import { CharacterPortrait } from "@/campaign/components/Portrait";
import { SESSION_GIVES } from "@/campaign/components/SessionButton";
import { FeatureSwitches } from "@/campaign/world/components/FeatureSwitches";
import { characterSubtitle } from "@/components/characters/CharacterRow";
import {
  Button,
  Card,
  IconButton,
  Switch,
  TextInput,
  cx,
  showToast,
} from "@/ui";
import {
  type CampaignCharacter,
  type CampaignView,
  NEW_SESSION,
} from "@wrpg/campaign";
import {
  ArrowLeft,
  DoorOpen,
  LogOut,
  RefreshCw,
  Trash2,
  UserMinus,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import { Link, useNavigate } from "react-router";
import { CampaignProblems, LiveCampaignGate } from "./CampaignGate";
import s from "./CampaignSettingsPage.module.css";
import page from "./campaigns.module.css";

/** Runs a request and shows the page's error when it fails. */
type Run = (request: () => Promise<unknown>) => Promise<boolean>;

function Section({
  title,
  about,
  children,
}: { title: string; about?: ReactNode; children: ReactNode }) {
  return (
    <Card component="section" padding="lg" className={s.section}>
      <div>
        <h2 className={s.title}>{title}</h2>
        {about ? <p className={s.about}>{about}</p> : null}
      </div>
      {children}
    </Card>
  );
}

function Invite({
  view,
  code,
  run,
}: { view: CampaignView; code: string; run: Run }) {
  const [replacing, setReplacing] = useState(false);
  return (
    <div className={s.invite}>
      <h3 className={s.inviteTitle}>Zaproś graczy</h3>
      <p className={s.about}>
        Każdy, kto ma ten link, może dołączyć ze swoją postacią.
      </p>
      <div className={s.inviteLink}>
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
      </div>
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
    </div>
  );
}

/** The page without its loading: also for stories. */
export function SettingsContent({
  view,
  campaign,
}: { view: CampaignView; campaign: LiveCampaign }) {
  const navigate = useNavigate();
  const [failed, setFailed] = useState(false);
  const [removing, setRemoving] = useState<CampaignCharacter | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [starting, setStarting] = useState(false);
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
  const startSession = async () => {
    setStarting(true);
    const ok = await passTime(view.id, NEW_SESSION);
    setStarting(false);
    setFailed(!ok);
    if (ok)
      showToast({
        title: "Zaczęta nowa sesja",
        message: "Punkty Przeznaczenia wróciły do graczy.",
        tone: "success",
      });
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
    const inCombat =
      view.state.participants.find((p) => p.id === participantId)?.inCombat ??
      true;
    return (
      <li key={participantId} className={s.member} aria-label={name}>
        <div
          className={s.identity}
          data-away={(isGm && !inCombat) || undefined}
        >
          <CharacterPortrait name={name} character={character} />
          <div className={s.names}>
            <p className={s.name}>{name}</p>
            <p className={s.about}>
              {[
                isGm ? `Gra ${ownerName}` : null,
                character &&
                  characterSubtitle(character.raceId, character.classId),
                character && `poziom ${character.experience.level}`,
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
          </div>
        </div>
        {isGm ? (
          <>
            <Switch
              label="Gra w walce"
              aria-label={`Gra w walce: ${name}`}
              checked={inCombat}
              onChange={(event) => {
                const { checked } = event.currentTarget;
                void sendCampaignAction(view.id, {
                  type: "setInCombat",
                  participantId,
                  inCombat: checked,
                }).then((ok) => setFailed(!ok));
              }}
            />
            <IconButton
              className={s.remove}
              size={40}
              tooltip="Usuń z kampanii"
              aria-label={`Usuń z kampanii: ${name}`}
              onClick={() => setRemoving(entry)}
            >
              <UserMinus size={18} />
            </IconButton>
          </>
        ) : (
          <Button
            variant="light"
            tone="danger"
            leftSection={<LogOut size={16} />}
            aria-label={`Opuść kampanię: ${name}`}
            onClick={() => setRemoving(entry)}
          >
            Opuść kampanię
          </Button>
        )}
      </li>
    );
  };

  return (
    <main className={cx(page.page, s.page)} data-player={!isGm || undefined}>
      <CampaignBanner
        name={view.name}
        coverUrl={view.coverUrl}
        {...(isGm
          ? {
              about: "Prowadzisz tę kampanię",
              onRename: (name: string) =>
                run(async () => {
                  await renameCampaign(view.id, name);
                  void refreshCampaignList();
                }),
              onCover: (picture: Blob | null) =>
                run(async () => {
                  await setCampaignCover(view.id, picture);
                  void refreshCampaignList();
                }),
            }
          : {
              about: `Prowadzi ${view.gmName}`,
              // The GM has the campaign's tabs (Stół, Materiały, Ustawienia) in the top bar.
              leading: (
                <Button
                  component={Link}
                  to={`/campaigns/${view.id}`}
                  variant="default"
                  leftSection={<ArrowLeft size={16} />}
                >
                  Wróć do kampanii
                </Button>
              ),
            })}
      />

      <CampaignProblems offline={campaign.offline} failed={failed} />

      <div className={s.columns}>
        {isGm || members.length ? (
          <Section
            title={isGm ? "Gracze" : "Twoje postacie"}
            about={
              !isGm
                ? null
                : members.length
                  ? "Wyłącz „Gra w walce”, gdy gracza nie ma: kolejka pominie jego postać."
                  : "Nikt jeszcze nie dołączył. Wyślij graczom link z zaproszeniem."
            }
          >
            {members.length ? (
              <ul className={s.members}>{members.map(member)}</ul>
            ) : null}
            {view.inviteCode ? (
              <Invite view={view} code={view.inviteCode} run={run} />
            ) : null}
          </Section>
        ) : null}

        {isGm ? (
          <div className={s.side}>
            <Section
              title="Dodatki"
              about="Włącz to, czego potrzebuje wasz stół. Wyłączone znika u wszystkich, a po włączeniu wraca bez zmian."
            >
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
            {members.length ? (
              <Card component="section" padding="lg" className={s.delete}>
                <div className={s.grow}>
                  <h2 className={s.inviteTitle}>Kolejna sesja tego dnia</h2>
                  <p className={s.about}>
                    {SESSION_GIVES} Na nowe spotkanie ten sam przycisk czeka nad
                    stołem.
                  </p>
                </div>
                <Button
                  variant="outline"
                  loading={starting}
                  leftSection={<DoorOpen size={16} />}
                  onClick={() => void startSession()}
                >
                  Zacznij sesję
                </Button>
              </Card>
            ) : null}
            <Card component="section" padding="lg" className={s.delete}>
              <div className={s.grow}>
                <h2 className={s.inviteTitle}>Usunięcie kampanii</h2>
                <p className={s.about}>
                  Karty postaci zostają na kontach graczy.
                </p>
              </div>
              <Button
                variant="outline"
                tone="danger"
                leftSection={<Trash2 size={16} />}
                onClick={() => setDeleting(true)}
              >
                Usuń kampanię
              </Button>
            </Card>
          </div>
        ) : null}
      </div>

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
