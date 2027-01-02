/**
 * Why: the fight follows the player everywhere. While the open character's campaign is in a fight, a small dock in
 * the bottom-right corner says whose turn it is (their portrait, "Twoja tura" with an accent glow) and the round;
 * on the player's own turn it holds "Zakończ turę". The whole bar (and the header of the unfolded part) is one big
 * toggle for fingers on a tablet; only "Zakończ turę" and the party rows (open a sheet) are their own buttons. It unfolds, over
 * the page and upward, the order of play with statuses and the health players may see, and how many enemies
 * fight. Open or closed is remembered in localStorage. On tablets/phones it sits above the bottom tab bar.
 * When the GM calls for initiative, the same corner asks for the player's roll (RollDock).
 * A GM at work (`useGmCampaign`) does not see it: they run a table, not a character. Only the home page and the
 * handbook, which belong to both, still show it.
 * Use in: App, once, on every route (`TurnDock`); `TurnDockView` is the store-free view for stories.
 * Keep out: the player's own statuses (FightPanel in battle mode), GM controls (CampaignPage), turn rules
 * (packages/campaign).
 */
import { HEALTH, combatResources } from "@/campaign/characterResources";
import { useSubmit } from "@/lib/useSubmit";
import type { Character } from "@/types/character";
import { Button, PlainButton } from "@/ui";
import {
  type CampaignAction,
  type CampaignView,
  MAX_INITIATIVE,
  MIN_INITIATIVE,
  type Participant,
} from "@wrpg/campaign";
import { ChevronDown, ChevronUp, Skull, Swords } from "lucide-react";
import {
  Fragment,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { useLocation } from "react-router";
import { type LiveCampaign, sendCampaignAction } from "../campaignStore";
import { useGmCampaign } from "../gmPlace";
import { turnStateOf, useOwnCampaign } from "../ownCampaign";
import { participantName } from "../participantName";
import { statusProgress, turnsLabel } from "../statuses";
import { turnQueue } from "../turnQueue";
import { ConditionMark } from "./ConditionMark";
import { NumberField } from "./InlineField";
import { PartySheetDialog } from "./PartySheetDialog";
import { CharacterPortrait, CreaturePortrait } from "./Portrait";
import s from "./TurnDock.module.css";

const OPEN_KEY = "wrpg.turnDock.open";

/** Publishes `--turn-dock-space` on <html> (the bar's height plus a gap) while the dock is shown, so the page's
 * bottom padding and the PU card (PuDock, phones) keep clear of it. The unfolded order is an overlay: not counted. */
function useDockSpace(shown: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  // biome-ignore lint/correctness/useExhaustiveDependencies: the bar mounts when the dock is shown
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const root = document.documentElement.style;
    const update = () =>
      root.setProperty("--turn-dock-space", `${el.offsetHeight + 12}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      observer.disconnect();
      root.removeProperty("--turn-dock-space");
    };
  }, [shown]);
  return ref;
}

const readOpen = () => {
  try {
    return localStorage.getItem(OPEN_KEY) === "1";
  } catch {
    return false;
  }
};

const writeOpen = (open: boolean) => {
  try {
    localStorage.setItem(OPEN_KEY, open ? "1" : "0");
  } catch {
    // Private mode: the dock just forgets.
  }
};

function Face({
  participant,
  name,
  character,
}: {
  participant: Participant;
  name: string;
  character?: Character;
}) {
  return participant.kind === "character" ? (
    <CharacterPortrait name={name} character={character} />
  ) : (
    <CreaturePortrait name={name} kind={participant.kind} />
  );
}

function QueueRow({
  participant,
  name,
  character,
  isMine,
  isActive,
  onOpen,
}: {
  participant: Participant;
  name: string;
  character?: Character;
  isMine: boolean;
  isActive: boolean;
  onOpen: () => void;
}) {
  // Players get a creature's health only for an ally; of the others, its condition.
  const vital = character && combatResources(character)[0];
  const health = vital ?? participant.health;
  const share = health
    ? Math.min(1, Math.max(0, health.current / Math.max(1, health.max)))
    : 0;
  const statuses = participant.statuses
    .map(
      (status) =>
        `${status.name}${status.turns === null ? "" : ` ${statusProgress(status)}`}`,
    )
    .join(" · ");
  const body = (
    <>
      <span className={s.rowFace}>
        <Face participant={participant} name={name} character={character} />
      </span>
      <span className={s.rowText}>
        <span className={s.rowName}>{isMine ? `${name} (ty)` : name}</span>
        {statuses ? <span className={s.rowStatuses}>{statuses}</span> : null}
      </span>
      {!health && participant.condition !== undefined ? (
        <ConditionMark
          condition={participant.condition}
          name={name}
          size="sm"
        />
      ) : health ? (
        <span className={s.rowHealth}>
          <span
            className={s.healthBar}
            role="meter"
            aria-label={`${vital?.label ?? HEALTH.label}: ${name}`}
            aria-valuenow={health.current}
            aria-valuemin={Math.min(0, health.current)}
            aria-valuemax={health.max}
          >
            <i style={{ width: `${share * 100}%` }} />
          </span>
          <span className={s.healthValue}>
            {health.current}/{health.max}
          </span>
        </span>
      ) : null}
    </>
  );
  return (
    <li
      className={s.row}
      data-active={isActive || undefined}
      data-mine={isMine || undefined}
      aria-current={isActive ? "step" : undefined}
      aria-label={name}
    >
      {character && !isMine ? (
        <PlainButton
          className={s.rowInner}
          onClick={onOpen}
          aria-label={`${name}: pokaż kartę`}
        >
          {body}
        </PlainButton>
      ) : (
        <span className={s.rowInner}>{body}</span>
      )}
    </li>
  );
}

export function TurnDockView({
  view,
  me,
  characters,
  onSend,
  open,
  onToggle,
}: {
  view: CampaignView;
  /** The player's own character. */
  me: Participant;
  characters: LiveCampaign["characters"];
  onSend: (action: CampaignAction) => Promise<boolean>;
  /** The order of play unfolded. */
  open: boolean;
  onToggle: () => void;
}) {
  const { sending, error, submit, reset } = useSubmit();
  const [openId, setOpenId] = useState<string | null>(null);
  const moreId = useId();
  const { combat, participants } = view.state;
  const turn = turnStateOf(view, me.id);
  const barRef = useDockSpace(Boolean(combat && turn));
  // biome-ignore lint/correctness/useExhaustiveDependencies: a new turn is the trigger
  useEffect(reset, [combat?.activeId]);
  if (!combat || !turn) return null;

  const active = participants.find((p) => p.id === combat.activeId);
  const queue = turnQueue(view.state);
  const enemies = participants.filter(
    (p) => p.inCombat && p.kind === "enemy",
  ).length;
  const openCharacter = openId ? characters[openId]?.character : undefined;

  const send = (action: CampaignAction) =>
    submit(() => onSend(action), "Nie udało się. Spróbuj ponownie.");

  let hint = `Runda ${turn.round}`;
  if (turn.wait === 1) hint += ", potem ty";
  else if (turn.wait) hint += `, twoja za ${turnsLabel(turn.wait)}`;
  else if (turn.wait === null) hint += ", nie bierzesz udziału";

  return (
    <aside
      className={s.root}
      aria-label="Walka"
      data-my-turn={turn.isMine || undefined}
      data-open={open || undefined}
    >
      <div className={s.card}>
        <div className={s.reveal} id={moreId} inert={!open} aria-hidden={!open}>
          <div className={s.more}>
            <PlainButton
              className={s.moreHead}
              onClick={onToggle}
              aria-label={`Zwiń kolejność. Wrogowie: ${enemies}`}
            >
              <span className={s.moreTitle}>Kolejność</span>
              <span className={s.enemies}>
                <Skull size={14} aria-hidden />
                Wrogowie: {enemies}
              </span>
              <ChevronDown size={16} className={s.moreChevron} aria-hidden />
            </PlainButton>
            <ol className={s.queue} aria-label="Kolejka">
              {queue.map(({ participant, opensRound }) => (
                <Fragment key={participant.id}>
                  {opensRound ? (
                    <li className={s.break}>Runda {turn.round + 1}</li>
                  ) : null}
                  <QueueRow
                    participant={participant}
                    name={participantName(view, participant)}
                    character={characters[participant.id]?.character}
                    isMine={participant.id === me.id}
                    isActive={participant.id === combat.activeId}
                    onOpen={() => setOpenId(participant.id)}
                  />
                </Fragment>
              ))}
            </ol>
          </div>
        </div>

        <div ref={barRef} className={s.bar}>
          {/* Covers the whole bar: a tap anywhere but "Zakończ turę" folds or unfolds the order. */}
          <PlainButton
            className={s.barToggle}
            aria-expanded={open}
            aria-controls={moreId}
            aria-label={open ? "Zwiń kolejność" : "Pokaż kolejność"}
            onClick={onToggle}
          />
          <span className={s.face}>
            {active ? (
              <Face
                participant={active}
                name={turn.activeName}
                character={characters[active.id]?.character}
              />
            ) : null}
          </span>
          <output className={s.who}>
            <span className={s.name}>
              {turn.isMine ? "Twoja tura" : turn.activeName}
            </span>
            <span className={s.hint}>{hint}</span>
          </output>
          {turn.isMine ? (
            <div className={s.actions}>
              <Button
                loading={sending}
                onClick={() => void send({ type: "endTurn", ...combat })}
              >
                Zakończ turę
              </Button>
            </div>
          ) : null}
          <span className={s.toggle} aria-hidden>
            {open ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
          </span>
          {error ? (
            <span className={s.failed} role="alert">
              {error}
            </span>
          ) : null}
        </div>
      </div>

      {openCharacter ? (
        <PartySheetDialog
          character={openCharacter}
          onClose={() => setOpenId(null)}
        />
      ) : null}
    </aside>
  );
}

/** A fight is about to start: the player types what they rolled, wherever they are in the app. */
export function RollDock({
  me,
  onSend,
}: {
  me: Participant;
  onSend: (action: CampaignAction) => Promise<boolean>;
}) {
  const barRef = useDockSpace(true);
  const [failed, setFailed] = useState(false);
  return (
    <aside className={s.root} aria-label="Zaraz walka" data-my-turn>
      <div className={s.card}>
        <div ref={barRef} className={s.bar}>
          <Swords size={26} className={s.swords} aria-hidden />
          <output className={s.who}>
            <span className={s.name}>Zaraz walka!</span>
            <span className={s.hint}>
              {failed
                ? "Nie udało się. Spróbuj ponownie."
                : me.initiative === null
                  ? "Wpisz inicjatywę"
                  : "Rzut zapisany"}
            </span>
          </output>
          <span className={s.roll}>
            <NumberField
              aria-label="Twój rzut na inicjatywę"
              value={me.initiative}
              placeholder="d20"
              min={MIN_INITIATIVE}
              max={MAX_INITIATIVE}
              onCommit={async (initiative) =>
                setFailed(
                  !(await onSend({
                    type: "setInitiative",
                    participantId: me.id,
                    initiative,
                  })),
                )
              }
            />
          </span>
        </div>
      </div>
    </aside>
  );
}

export function TurnDock() {
  const own = useOwnCampaign();
  const [open, setOpen] = useState(readOpen);
  const isGm = useGmCampaign() !== null;
  const { pathname } = useLocation();
  if (isGm && pathname !== "/" && !pathname.startsWith("/wiki")) return null;
  if (own?.view.state.rolling && own.me.inCombat)
    return (
      <RollDock
        me={own.me}
        onSend={(action) => sendCampaignAction(own.view.id, action)}
      />
    );
  if (!own || !turnStateOf(own.view, own.me.id)) return null;
  const { view, campaign, me } = own;
  return (
    <TurnDockView
      view={view}
      me={me}
      characters={campaign.characters}
      onSend={(action) => sendCampaignAction(view.id, action)}
      open={open}
      onToggle={() => {
        writeOpen(!open);
        setOpen(!open);
      }}
    />
  );
}
