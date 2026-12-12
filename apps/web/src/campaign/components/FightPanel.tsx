/**
 * Why: the fight on the player's own battle screen, so nobody needs `/campaigns` to follow it. The order of play
 * is a queue: whoever is on turn stands first and the rest wait behind them, with a line where the next round
 * begins. Under it are the player's own statuses, spelled out. Between fights the same place shows the party
 * and takes the player's initiative.
 * Use in: BattleTab (`FightPanel`, wired to the open character's campaign); `FightPanelView` is the store-free view.
 * Keep out: GM controls (CampaignPage) and the player's own resources (sidebar).
 */
import { HEALTH, combatResources } from "@/campaign/characterResources";
import type { Character } from "@/types/character";
import { Button, PlainButton, Tooltip, toneVar } from "@/ui";
import {
  type CampaignAction,
  type CampaignView,
  MAX_INITIATIVE,
  MIN_INITIATIVE,
  type Participant,
} from "@wrpg/campaign";
import {
  type CSSProperties,
  Fragment,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { type LiveCampaign, sendCampaignAction } from "../campaignStore";
import { OwnHandouts } from "../notes/components/OwnHandouts";
import { turnStateOf, useOwnCampaign } from "../ownCampaign";
import { participantName } from "../participantName";
import { statusProgress, turnsLabel } from "../statuses";
import { turnQueue } from "../turnQueue";
import s from "./FightPanel.module.css";
import { NumberField } from "./InlineField";
import { PartySheetDialog } from "./PartySheetDialog";
import { CharacterPortrait, CreaturePortrait } from "./Portrait";
import { EndedStatuses, StatusMark } from "./StatusMark";

/** Slides the items of a list to their new places when the order changes. */
function useSlide(order: string) {
  const ref = useRef<HTMLOListElement>(null);
  const places = useRef(new Map<string, number>());
  // biome-ignore lint/correctness/useExhaustiveDependencies: a new order is the trigger
  useLayoutEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const next = new Map<string, number>();
    for (const item of ref.current?.querySelectorAll<HTMLElement>(
      "[data-id]",
    ) ?? []) {
      const id = item.dataset.id ?? "";
      const from = places.current.get(id);
      next.set(id, item.offsetLeft);
      if (!still && from !== undefined && from !== item.offsetLeft)
        item.animate(
          [
            { transform: `translateX(${from - item.offsetLeft}px)` },
            { transform: "none" },
          ],
          { duration: 320, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)" },
        );
    }
    places.current = next;
    ref.current?.scrollTo({ left: 0, behavior: still ? "auto" : "smooth" });
  }, [order]);
  return ref;
}

function QueueItem({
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
  const { id, kind, statuses } = participant;
  // Players get a creature's health only for an ally.
  const health = character ? combatResources(character)[0] : participant.health;
  const share = health
    ? Math.min(1, Math.max(0, health.current / Math.max(1, health.max)))
    : 0;
  const body = (
    <>
      <span className={s.face}>
        {kind === "character" ? (
          <CharacterPortrait name={name} character={character} />
        ) : (
          <CreaturePortrait name={name} kind={kind} />
        )}
        {statuses.length ? (
          <span className={s.gems} aria-hidden>
            {statuses.slice(0, 4).map((status) => (
              <i
                key={status.id}
                style={{ "--gem": toneVar(status.tone) } as CSSProperties}
              />
            ))}
          </span>
        ) : null}
      </span>
      {health ? (
        <span
          className={s.health}
          role="meter"
          aria-label={`${HEALTH.label}: ${name}`}
          aria-valuenow={health.current}
          aria-valuemin={Math.min(0, health.current)}
          aria-valuemax={health.max}
        >
          <i style={{ width: `${share * 100}%` }} />
        </span>
      ) : (
        <span className={s.noHealth} />
      )}
      <span className={s.name}>{isMine ? "Ty" : name}</span>
    </>
  );
  return (
    <li
      className={s.item}
      data-id={id}
      data-active={isActive || undefined}
      aria-current={isActive ? "step" : undefined}
      aria-label={name}
    >
      {statuses.length || (health && !isMine) ? (
        <Tooltip
          title={name}
          aside={health ? `${health.current}/${health.max}` : undefined}
          label={statuses
            .map(
              (status) =>
                `${status.name}${status.turns === null ? "" : `, ${statusProgress(status)}`}`,
            )
            .join("\n")}
        >
          {character && !isMine ? (
            <PlainButton
              className={s.open}
              onClick={onOpen}
              aria-label={`${name}: pokaż kartę`}
            >
              {body}
            </PlainButton>
          ) : (
            // biome-ignore lint/a11y/noNoninteractiveTabindex: opens the tooltip from the keyboard
            <span className={s.open} tabIndex={0}>
              {body}
            </span>
          )}
        </Tooltip>
      ) : (
        <span className={s.open}>{body}</span>
      )}
    </li>
  );
}

export function FightPanelView({
  view,
  me,
  characters,
  onSend,
  children,
}: {
  view: CampaignView;
  /** The player's own character. */
  me: Participant;
  characters: LiveCampaign["characters"];
  onSend: (action: CampaignAction) => Promise<boolean>;
  /** Under the fight. */
  children?: ReactNode;
}) {
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const { combat } = view.state;
  const turn = turnStateOf(view, me.id);
  const queue = turnQueue(view.state);
  const listRef = useSlide(queue.map((q) => q.participant.id).join());
  const openCharacter = openId ? characters[openId]?.character : undefined;

  // A failed click says so until the turn changes.
  // biome-ignore lint/correctness/useExhaustiveDependencies: a new turn is the trigger
  useEffect(() => setFailed(false), [combat?.activeId]);

  const send = async (action: CampaignAction) => {
    setSending(true);
    setFailed(!(await onSend(action)));
    setSending(false);
  };

  let heading: ReactNode = "Przy stole";
  let hint: string | null = null;
  if (turn) {
    heading = turn.isMine ? "Twoja tura" : turn.activeName;
    hint = `Runda ${turn.round}`;
    if (turn.wait === 1) hint += ", potem ty";
    else if (turn.wait) hint += `, twoja za ${turnsLabel(turn.wait)}`;
    else if (turn.wait === null) hint += ", nie bierzesz udziału";
  }

  return (
    <section
      className={s.panel}
      data-my-turn={turn?.isMine || undefined}
      aria-label={turn ? "Walka" : "Przy stole"}
    >
      <header className={s.head}>
        <output className={s.turn}>
          <span className={s.heading}>{heading}</span>
          {hint ? <span className={s.hint}>{hint}</span> : null}
        </output>
        <div className={s.side}>
          {failed ? (
            <span className={s.failed} role="alert">
              Nie udało się. Spróbuj ponownie.
            </span>
          ) : null}
          {turn ? null : (
            <span className={s.round}>
              Inicjatywa{" "}
              <NumberField
                aria-label="Twoja inicjatywa"
                value={me.initiative}
                min={MIN_INITIATIVE}
                max={MAX_INITIATIVE}
                onCommit={(initiative) =>
                  void send({
                    type: "setInitiative",
                    participantId: me.id,
                    initiative,
                  })
                }
              />
            </span>
          )}
          {combat && turn?.isMine ? (
            <Button
              loading={sending}
              onClick={() => void send({ type: "endTurn", ...combat })}
            >
              Zakończ turę
            </Button>
          ) : null}
        </div>
      </header>
      <div className={s.renewal}>
        <label>
          Energia / Gniew na początku tury{" "}
          <NumberField
            aria-label="Regeneracja na turę"
            min={0}
            max={99}
            value={me.turnRenewal ?? 1}
            onCommit={(value) =>
              void send({
                type: "setTurnRenewal",
                participantId: me.id,
                amount: value ?? 1,
              })
            }
          />
        </label>
        <span>
          {me.turnRenewal === 0
            ? "Wstrzymana"
            : me.turnRenewal
              ? "Zmieniona"
              : "0 wstrzymuje regenerację"}{" "}
          · po walce wraca +1
        </span>
      </div>

      <div className={s.body}>
        <ol ref={listRef} className={s.queue} aria-label="Kolejność">
          {queue.map(({ participant, opensRound }) => (
            <Fragment key={participant.id}>
              {opensRound && turn ? (
                <li className={s.break}>
                  <span>{turn.round + 1}</span>
                </li>
              ) : null}
              <QueueItem
                participant={participant}
                name={participantName(view, participant)}
                character={characters[participant.id]?.character}
                isMine={participant.id === me.id}
                isActive={participant.id === combat?.activeId}
                onOpen={() => setOpenId(participant.id)}
              />
            </Fragment>
          ))}
        </ol>

        {me.statuses.length || me.ended.length ? (
          <div className={s.mine}>
            {me.statuses.map((status) => (
              <StatusMark key={status.id} status={status} />
            ))}
            <EndedStatuses names={me.ended} />
          </div>
        ) : null}
      </div>
      {children}

      {openCharacter ? (
        <PartySheetDialog
          character={openCharacter}
          onClose={() => setOpenId(null)}
        />
      ) : null}
    </section>
  );
}

export function FightPanel() {
  const own = useOwnCampaign();
  if (!own) return null;
  const { view, campaign, me } = own;
  return (
    <FightPanelView
      view={view}
      me={me}
      characters={campaign.characters}
      onSend={(action) => sendCampaignAction(view.id, action)}
    >
      <OwnHandouts view={view} />
    </FightPanelView>
  );
}
