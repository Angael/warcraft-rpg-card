/**
 * Why: the fight at a glance and the one button that drives it, at the top of the campaign page. It is the same dark
 * board as the GM's screen, always, in three moods:
 * - peace, most of an evening: a picture (the campaign's cover) and who is at the table. Not a word about fighting but one
 *   quiet button;
 * - rolls: a fight is about to start. The picture goes out, everybody rolls for initiative and lines up as the rolls come;
 * - fight: the light stands on the one on turn, breathing in the colour of their side, and the rest wait behind them.
 * Everybody is one element for the whole fight, with both their looks (small in the queue, big on turn), so a turn only
 * moves them and nothing is drawn anew (tokenMotion). Along the bottom the round fills up, one beat for each.
 * The big button never moves: it calls for initiative, starts the fight, then ends the turns. Its name is always the one step it
 * does now ("walka" only when it really starts one), and under it is what comes next; it stays quiet while rolls are missing, but
 * never blocks the table. A click on a waiting
 * picture gives them the turn. A new round takes the whole page for a moment (RoundCurtain).
 * Players see the same bar for the rolls and the fight, with the button on their own turn only; it opens and closes with the fight.
 * Use in: CampaignPage. Keep out: turn rules (packages/campaign), the order to edit (GmBoard) and the player's dock on
 * other pages (TurnDock).
 */
import { lessMotion } from "@/lib/lessMotion";
import { plural } from "@/lib/plural";
import { Button, ConfirmTip, IconButton, PlainButton, Tooltip, cx } from "@/ui";
import {
  type CampaignAction,
  type CampaignView,
  MAX_ROUND,
  type Participant,
  byInitiative,
} from "@wrpg/campaign";
import { ChevronRight, ListOrdered, Square, Swords, X } from "lucide-react";
import {
  type CSSProperties,
  type ReactNode,
  type RefObject,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { LiveCampaign } from "../campaignStore";
import { participantName } from "../participantName";
import { turnQueue } from "../turnQueue";
import s from "./FightBar.module.css";
import { NumberField } from "./InlineField";
import { CharacterPortrait, KIND_ICONS } from "./Portrait";
import { CURTAIN_LANDS, RoundCurtain } from "./RoundCurtain";
import { Swap } from "./Swap";
import { useTokenMotion } from "./tokenMotion";

/** A double click is one press: the turn has already passed to somebody else. */
const PRESS_MS = 350;
/** The player's bar closes (`.fold`). */
const CLOSE_MS = 420;
const BREAK = "break";
/** The picture of a campaign without a cover: a city in the sun. */
const ART = "/wiki/images/race/trolle_zandalari_02.avif";

const MAIN = {
  peace: "Ustal inicjatywę",
  rolls: "Rozpocznij walkę",
  fight: "Zakończ turę",
};

const rounds = (count: number) =>
  `${count} ${plural(count, "rundę", "rundy", "rund")}`;

interface FightBarProps {
  view: CampaignView;
  characters: LiveCampaign["characters"];
  onSend: (action: CampaignAction) => Promise<boolean>;
  /** The GM's rare buttons, before those of the fight. */
  tools?: ReactNode;
  className?: string;
}

/** Where a token stands: the light, or a place in the queue (`late`: after the mark of the next round). */
const placeStyle = (slot: number, late: boolean, isFight: boolean) =>
  ({
    "--x":
      isFight && slot === 0
        ? "var(--stage)"
        : `calc(var(--queue) + ${isFight ? slot - 1 : slot} * var(--step) + ${late ? 1 : 0} * var(--break))`,
    "--order": slot,
  }) as CSSProperties;

function Token({
  participant,
  name,
  title,
  turn,
  character,
  slot,
  late,
  isFight,
  isRolling,
  onGive,
}: {
  participant: Participant;
  name: string;
  /** Its name in the light. */
  title: string;
  /** "Tura 2 z 6": the same for the whole fight. */
  turn: string;
  character?: LiveCampaign["characters"][string]["character"];
  slot: number;
  late: boolean;
  isFight: boolean;
  /** Initiative is being collected: shows the roll, or that it is missing. */
  isRolling: boolean;
  /** GM only: gives it the turn. */
  onGive?: () => void;
}) {
  const { id, kind, initiative } = participant;
  const isOn = isFight && slot === 0;
  const Icon = kind === "character" ? null : KIND_ICONS[kind];
  const picture = (
    <>
      <span className={s.light} aria-hidden>
        <i />
      </span>
      <span className={s.face} aria-hidden>
        {Icon ? (
          <Icon />
        ) : (
          <CharacterPortrait name={name} character={character} />
        )}
      </span>
      <span className={s.label} aria-hidden>
        {name}
      </span>
      <span className={s.who} aria-hidden>
        <span className={s.name}>{title}</span>
        <span className={s.hint}>{turn}</span>
      </span>
      <span
        className={s.initiative}
        data-shown={isRolling || undefined}
        data-missing={(isRolling && initiative === null) || undefined}
        aria-hidden
      >
        {initiative ?? (isRolling ? "?" : null)}
      </span>
    </>
  );
  const props = {
    className: s.token,
    style: placeStyle(slot, late, isFight),
    "data-token": id,
    "data-kind": kind,
    "data-on": isOn || undefined,
  };
  if (!onGive) return <span {...props}>{picture}</span>;
  const canGive = isFight && !isOn;
  return (
    <Tooltip label={`Daj turę: ${name}`} placement="bottom" disabled={!canGive}>
      <PlainButton
        {...props}
        aria-label={`Daj turę: ${name}`}
        disabled={!canGive}
        onClick={onGive}
      >
        {picture}
      </PlainButton>
    </Tooltip>
  );
}

function Bar({
  view,
  characters,
  onSend,
  tools,
  className,
  counter,
  awaits,
}: FightBarProps & {
  /** The round's number, for the one that flies to it. */
  counter: RefObject<HTMLSpanElement | null>;
  /** The big number is on its way: this one changes when it lands. */
  awaits: boolean;
}) {
  const { combat, participants } = view.state;
  const isGm = view.role === "gm";
  const rail = useRef<HTMLDivElement>(null);
  const pressedAt = useRef(Number.NEGATIVE_INFINITY);
  const mood = combat ? "fight" : view.state.rolling ? "rolls" : "peace";
  /** Rounds of the fight that has just ended here. */
  const [lasted, setLasted] = useState<number | null>(null);
  /** What it was when the page opened: only a fight that starts here has a flash. */
  const [opened] = useState(combat !== null);
  const [hasRested, setHasRested] = useState(!opened);
  if (!combat && !hasRested) setHasRested(true);

  const nameOf = (participant: Participant) =>
    participantName(view, participant);
  const playing = participants.filter((p) => p.inCombat);
  const queue = combat
    ? turnQueue(view.state)
    : (mood === "rolls" ? [...playing].sort(byInitiative) : playing).map(
        (participant) => ({ participant, opensRound: false }),
      );
  const breakAt = queue.findIndex(({ opensRound }) => opensRound);
  const turn = playing.findIndex((p) => p.id === combat?.activeId);
  const isMine = view.characters.some(
    (c) => c.isMine && c.participantId === combat?.activeId,
  );
  const active = combat ? queue[0]?.participant : undefined;
  const next = combat ? queue[1]?.participant : undefined;
  /** Who opens the fight, as the rolls stand. */
  const leads = mood === "rolls" ? queue[0]?.participant : undefined;
  const first = leads?.initiative === null ? undefined : leads;
  const rolled = playing.filter((p) => p.initiative !== null).length;
  const missing = mood === "rolls" ? playing.length - rolled : 0;
  /** The button's second line: what comes after the press, or what is still missing before it. */
  const after =
    mood === "peace"
      ? playing.length
        ? { id: "peace", text: "potem walka" }
        : null
      : missing
        ? { id: "missing", text: `brakuje rzutów: ${missing}` }
        : next
          ? { id: next.id, text: `dalej: ${nameOf(next)}` }
          : first
            ? { id: first.id, text: `zacznie: ${nameOf(first)}` }
            : null;
  const isFight = combat !== null;

  const order = `${queue.map(({ participant }) => participant.id).join(" ")}|${breakAt}`;
  const places = useMemo(() => {
    const [ids = "", at] = order.split("|");
    return new Map<string, number | null>([
      ...ids.split(" ").map((id, slot) => [id, slot] as const),
      [BREAK, Number(at) < 0 ? null : Number(at)],
    ]);
  }, [order]);
  useTokenMotion(rail, mood, places);

  const press = () => {
    if (performance.now() - pressedAt.current < PRESS_MS) return;
    pressedAt.current = performance.now();
    setLasted(null);
    void onSend(
      combat
        ? { type: "endTurn", ...combat }
        : { type: mood === "rolls" ? "startCombat" : "callInitiative" },
    );
  };

  // Always in the same order in the DOM: a moved element would lose its transitions.
  const tokens = queue
    .map((entry, slot) => ({ ...entry, slot }))
    .sort((a, b) => (a.participant.id < b.participant.id ? -1 : 1));

  return (
    <section
      className={cx(s.bar, className)}
      aria-label="Przebieg walki"
      data-surface="night"
      data-fight={isFight || undefined}
      data-mood={mood}
      data-controls={isGm ? "gm" : isMine ? "mine" : undefined}
    >
      <span className={s.art} aria-hidden>
        <img src={view.coverUrl || ART} alt="" />
      </span>
      {isFight && hasRested ? <span className={s.flash} aria-hidden /> : null}

      <div ref={rail} className={s.rail}>
        {tokens.map(({ participant, slot }) => (
          <Token
            key={participant.id}
            participant={participant}
            name={nameOf(participant)}
            title={
              isMine && participant.id === combat?.activeId
                ? "Twoja tura"
                : nameOf(participant)
            }
            turn={`Tura ${playing.indexOf(participant) + 1} z ${playing.length}`}
            character={characters[participant.id]?.character}
            slot={slot}
            late={breakAt > 0 && slot >= breakAt}
            isFight={isFight}
            isRolling={mood === "rolls"}
            onGive={
              isGm
                ? () =>
                    void onSend({
                      type: "setTurn",
                      participantId: participant.id,
                    })
                : undefined
            }
          />
        ))}
        {/* Here the next round begins. */}
        <span
          className={s.break}
          data-token={BREAK}
          data-shown={breakAt > 0 || undefined}
          style={placeStyle(Math.max(1, breakAt), false, true)}
          aria-hidden
        >
          {combat ? `R ${combat.round + 1}` : null}
        </span>
      </div>
      <output className={s.srOnly}>
        {active ? (isMine ? "Twoja tura" : `Tura: ${nameOf(active)}`) : null}
      </output>

      <Swap id={mood} className={s.left}>
        {combat ? (
          <output className={s.round}>
            Runda{" "}
            <span
              ref={counter}
              className={s.count}
              data-awaits={awaits || undefined}
              style={{ "--lands": `${CURTAIN_LANDS}ms` } as CSSProperties}
            >
              <Swap id={combat.round}>
                {isGm ? (
                  <NumberField
                    aria-label="Runda"
                    value={combat.round}
                    min={1}
                    max={MAX_ROUND}
                    onCommit={(round) => {
                      if (round !== null)
                        void onSend({ type: "setRound", round });
                    }}
                  />
                ) : (
                  combat.round
                )}
              </Swap>
            </span>
          </output>
        ) : (
          <span className={s.rest}>
            <span className={s.name}>
              {mood === "rolls" ? "Inicjatywa" : "Przygoda trwa"}
            </span>
            <span className={s.hint}>
              {mood === "rolls"
                ? `Wpisano ${rolled} z ${playing.length}`
                : lasted !== null
                  ? `Walka trwała ${rounds(lasted)}`
                  : playing.length
                    ? `Przy stole: ${playing.length}`
                    : "Stół czeka na graczy"}
            </span>
          </span>
        )}
      </Swap>

      {isGm || isMine ? (
        <div className={s.controls}>
          {tools}
          {isGm ? (
            <span className={s.stopPlace} inert={mood === "peace"}>
              <ConfirmTip
                question="Zakończyć walkę?"
                confirm="Zakończ"
                placement="bottom-end"
                // Nothing is lost yet.
                skip={!isFight}
                onConfirm={() => {
                  if (!combat) return void onSend({ type: "cancelInitiative" });
                  setLasted(combat.round);
                  void onSend({ type: "endCombat" });
                }}
                trigger={
                  <IconButton
                    tooltip={null}
                    aria-label={isFight ? "Zakończ walkę" : "Jednak bez walki"}
                    tone="danger"
                    className={s.stop}
                  >
                    <Swap id={isFight ? "stop" : "back"}>
                      {isFight ? (
                        <Square size={18} fill="currentColor" strokeWidth={0} />
                      ) : (
                        <X size={22} />
                      )}
                    </Swap>
                  </IconButton>
                }
              />
            </span>
          ) : null}
          {/* One button for the whole fight: it keeps its place, and the focus. */}
          <Button
            className={s.main}
            data-quiet={mood === "peace" || missing > 0 || undefined}
            aria-label={MAIN[mood]}
            disabled={!playing.length}
            onClick={press}
          >
            <span className={s.mainText}>
              <Swap id={mood}>{MAIN[mood]}</Swap>
              <span className={s.nextPlace} data-shown={!!after || undefined}>
                <Swap id={after?.id ?? "nobody"}>
                  <span className={s.next}>{after?.text}</span>
                </Swap>
              </span>
            </span>
            <Swap id={mood}>
              {isFight ? (
                <ChevronRight size={22} className={s.arrow} />
              ) : mood === "peace" ? (
                <ListOrdered size={20} className={s.swords} />
              ) : (
                <Swords size={20} className={s.swords} />
              )}
            </Swap>
          </Button>
        </div>
      ) : null}

      <span className={s.beats} aria-hidden>
        {playing.map(({ id, kind }, index) => (
          <i
            key={id}
            data-kind={kind}
            data-beat={
              !isFight || index > turn
                ? undefined
                : index === turn
                  ? "now"
                  : "done"
            }
          />
        ))}
      </span>
    </section>
  );
}

export function FightBar(props: FightBarProps) {
  const { view } = props;
  const { combat, participants } = view.state;
  const isGm = view.role === "gm";
  const counter = useRef<HTMLSpanElement>(null);

  /** The last fight seen: a new round is one that comes after it, on this page. */
  const [seen, setSeen] = useState(combat);
  const [curtain, setCurtain] = useState<number | null>(null);
  if (combat?.round !== seen?.round || combat?.activeId !== seen?.activeId) {
    setSeen(combat);
    const playing = participants.filter((p) => p.inCombat).length;
    // The GM who corrects the round changes only its number.
    const isTurn = combat?.activeId !== seen?.activeId || playing === 1;
    if (!combat) setCurtain(null);
    else if (
      isTurn &&
      combat.round === (seen ? seen.round + 1 : 1) &&
      !lessMotion()
    )
      setCurtain(combat.round);
  }

  // A player's bar stays for a moment after the fight, to close.
  const isOn = combat !== null || !!view.state.rolling;
  const [last, setLast] = useState(isOn ? view : null);
  if (isOn && last !== view) setLast(view);
  const isClosing = !isOn && last !== null;
  useEffect(() => {
    if (!isClosing) return;
    const timer = setTimeout(() => setLast(null), CLOSE_MS);
    return () => clearTimeout(timer);
  }, [isClosing]);
  const shown = isGm || isOn ? view : last;
  if (!shown) return null;

  const opens = participants.find((p) => p.id === combat?.activeId);
  const bar = (
    <Bar {...props} view={shown} counter={counter} awaits={!!curtain} />
  );
  return (
    <>
      {isGm ? (
        bar
      ) : (
        <div className={s.fold} data-closing={isClosing || undefined}>
          <div>{bar}</div>
        </div>
      )}
      {curtain ? (
        <RoundCurtain
          key={curtain}
          round={curtain}
          opens={opens ? participantName(view, opens) : null}
          target={counter}
          onEnd={() => setCurtain(null)}
        />
      ) : null}
    </>
  );
}
