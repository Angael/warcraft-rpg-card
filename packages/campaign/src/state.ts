/**
 * Why: the campaign state stored as one JSON value, and the turn rules on it.
 * Participants are kept in turn order: the list order is the order of play. Round and turn exist only
 * during combat; statuses also exist outside it, they just do not count down.
 * Handbook p. 11: an effect lasts until the end of its last turn, so statuses count down at the end of
 * their holder's turn.
 * Use in: actions.ts and the API's storage. Everything here is pure: a change returns a new state.
 */
import type { ResourceField } from "./resources.ts";
import { type CampaignWorld, worldForPlayers } from "./world.ts";

export type StatusTone = "danger" | "warning" | "success" | "info" | "magic";
export const STATUS_TONES: readonly StatusTone[] = [
  "danger",
  "warning",
  "success",
  "info",
  "magic",
];

export const STATUS_STATS = ["armor", "speed", "resistance"] as const;
export type StatusStat = (typeof STATUS_STATS)[number];
export interface StatusEffect {
  stat: StatusStat;
  amount: number;
}

export interface CampaignStatus {
  /** An explicit GM adjustment. Never inferred from the name or note. */
  effect?: StatusEffect;
  id: string;
  name: string;
  /** What to remember about it, typed by the GM. */
  note: string;
  /** Turns of the holder left, the current one included; null = until removed. */
  turns: number | null;
  /** The turns it was given (or last set to), for "1/2 tur". Absent in statuses older than it. */
  total?: number;
  tone: StatusTone;
  /** Handbook keyword (`keyword:…`) whose rule text explains it. */
  keywordId?: string;
}

/** An ability stops natural Energia. Without a number of turns it lasts until dismissed or the fight ends. */
export interface EnergyHold {
  abilityId: string;
  turns: number | null;
}
export interface RenewalState {
  holds?: EnergyHold[];
  /** Answers to the day's questions, by rule id. Kept until the next day. */
  answers?: Record<string, boolean>;
  /** This fight: the opening resources were given. */
  started?: true;
  /** The round whose turn start was already counted. */
  round?: number;
  /** Turns used of the rules that work only in the first few, by rule id. */
  used?: Record<string, number>;
  /** Turns that passed before the player answered, by rule id: the answer pays them back once. */
  owed?: Record<string, number>;
  /** What this turn's start already added, so a player adding it by hand can be told. Until the turn ends. */
  gained?: Partial<Record<ResourceField, number>>;
}

export interface Participant {
  /** `characterParticipantId(...)` or `npc:<random>`. */
  id: string;
  /** An ally fights on the players' side: they see its health. */
  kind: "character" | "ally" | "npc" | "enemy";
  /** Enemies and other NPCs only; a character's name comes from its save. */
  name?: string;
  initiative: number | null;
  /** False: stays on the list, but the turn order skips it. */
  inCombat: boolean;
  /** Characters only: what the counting of their renewal remembers (renewal.ts). Absent when nothing. */
  renewal?: RenewalState;
  statuses: CampaignStatus[];
  /** Names of the statuses that ran out at the end of its last turn, shown until its next one ends. */
  ended: string[];
  /** NPCs only. The API sends it to the GM alone. */
  health?: { current: number; max: number };
  /**
   * What players see of a creature's health instead of its numbers (`stateForPlayers`): the share left, 0–1,
   * in steps of 1/20. 0 only when it is down; above 0 at least one step. Never set in the stored state.
   */
  condition?: number;
  /** The GM's own note on it. Never sent to players (`stateForPlayers`). Absent when empty. */
  gmNote?: string;
}

export interface Combat {
  round: number;
  activeId: string;
}

/** The GM's last "time passes": the players' sheets name it as the reason their resources came back. */
export interface TimePassed {
  minutes: number;
  newDay: boolean;
  newSession?: boolean;
  /** When the GM passed it (ms since the epoch): tells one passing from the next with the same length. */
  at: number;
}

/**
 * A companion one player hands to another. It stays on the giver's sheet until it is taken, so nothing is lost when the
 * offer is; then the giver's app takes it off that sheet and drops the entry. Named by `fromId` and `companionId`.
 */
export interface CompanionOffer {
  fromId: string;
  toId: string;
  companionId: string;
  /** The other side wants it, but may not have it yet: the giver still keeps it. */
  taken?: true;
  /** It is in the taker's save, so the giver can let it go. */
  received?: true;
}

export interface CampaignState {
  combat: Combat | null;
  /** A fight is about to start and everybody rolls for initiative. Absent the rest of the time: outside a fight and this
   * moment before it there is no initiative. */
  rolling?: true;
  participants: Participant[];
  /** Creatures prepared by the GM. Hidden from players and outside turn order. No characters. */
  bench: Participant[];
  /** Absent until the GM first passes time. */
  lastTimePassed?: TimePassed;
  /** When the GM last began a session (ms since the epoch). Absent until the first. */
  sessionAt?: number;
  /** Minutes the GM has passed in all, so short rests add up. Absent until then. */
  clock?: number;
  /** New days the GM has passed in all. Absent until the first. */
  days?: number;
  /** Fights begun so far: tells one from the next ("raz na walkę"). Absent until the first. */
  fights?: number;
  /** Absent when nobody hands anything over. */
  offers?: CompanionOffer[];
  /** The date, the hour, the weather and the planned events. Absent until the GM turns on any of them. */
  world?: CampaignWorld;
}

/** Campaigns from before `sessionAt` know it only while nothing has passed since. */
export const sessionStart = ({
  sessionAt,
  lastTimePassed,
}: Pick<CampaignState, "sessionAt" | "lastTimePassed">): number | undefined =>
  sessionAt ?? (lastTimePassed?.newSession ? lastTimePassed.at : undefined);

/** Longer than an evening of play, shorter than the time between two: after it the GM is offered a new session. */
export const SESSION_MS = 12 * 60 * 60 * 1000;

/** Leaves the list out when it is empty. */
export const withOffers = (
  { offers: _offers, ...state }: CampaignState,
  offers: CompanionOffer[],
): CampaignState => (offers.length ? { ...state, offers } : state);

/** The participant whose turn began, including a new round with the same active participant. */
export const startedTurn = (
  prev: CampaignState,
  next: CampaignState,
): string | null => {
  const { combat } = next;
  return combat &&
    (combat.activeId !== prev.combat?.activeId ||
      combat.round !== prev.combat?.round)
    ? combat.activeId
    : null;
};

export const EMPTY_CAMPAIGN_STATE: CampaignState = {
  combat: null,
  participants: [],
  bench: [],
};

export const characterParticipantId = (userId: number | string, slug: string) =>
  `character:${userId}:${slug}`;

/** Who plays after `id` and whether that starts a new round. Null when nobody is in combat. */
export const nextInOrder = (
  participants: readonly Participant[],
  id: string,
): { participant: Participant; newRound: boolean } | null => {
  const from = participants.findIndex((p) => p.id === id);
  for (let step = 1; step <= participants.length; step++) {
    const index = from + step;
    const participant = participants[index % participants.length];
    if (participant?.inCombat)
      return { participant, newRound: index >= participants.length };
  }
  return null;
};

/** Turns until `id` plays: 0 = now, null = not in this fight. */
export const turnsUntil = (state: CampaignState, id: string): number | null => {
  const { combat, participants } = state;
  if (!combat || !participants.some((p) => p.id === id && p.inCombat))
    return null;
  let current = combat.activeId;
  for (let count = 0; count < participants.length; count++) {
    if (current === id) return count;
    const next = nextInOrder(participants, current);
    if (!next) return null;
    current = next.participant.id;
  }
  return null;
};

/** The holder's turn ends: its timed statuses lose a turn and those at 0 are gone. */
const endTurnOf = (participant: Participant): Participant => {
  const counted = participant.statuses.map((status) =>
    status.turns === null ? status : { ...status, turns: status.turns - 1 },
  );
  const isOver = (status: CampaignStatus) =>
    status.turns !== null && status.turns <= 0;
  return {
    ...participant,
    statuses: counted.filter((status) => !isOver(status)),
    ended: counted.filter(isOver).map((status) => status.name),
  };
};

export const advanceTurn = (state: CampaignState): CampaignState => {
  const { combat } = state;
  if (!combat) return state;
  const next = nextInOrder(state.participants, combat.activeId);
  return {
    ...state,
    participants: state.participants.map((p) =>
      p.id === combat.activeId ? endTurnOf(p) : p,
    ),
    combat: next && {
      activeId: next.participant.id,
      round: combat.round + (next.newRound ? 1 : 0),
    },
  };
};

/**
 * Changes the list of participants. If the one on turn left it (or the fight), the turn passes to the next
 * one; nobody left in the fight ends it.
 */
export const withParticipants = (
  state: CampaignState,
  participants: Participant[],
): CampaignState => {
  const { combat } = state;
  if (
    !combat ||
    participants.some((p) => p.id === combat.activeId && p.inCombat)
  )
    return { ...state, participants };
  const staying = new Set(
    participants.filter((p) => p.inCombat).map((p) => p.id),
  );
  const next = nextInOrder(
    state.participants.map((p) => ({ ...p, inCombat: staying.has(p.id) })),
    combat.activeId,
  );
  return {
    ...state,
    participants,
    combat: next && {
      activeId: next.participant.id,
      round: combat.round + (next.newRound ? 1 : 0),
    },
  };
};

/** Highest first, unrolled last; on a tie a player's character plays before an NPC (handbook p. 5). */
export const byInitiative = (a: Participant, b: Participant): number => {
  if (a.initiative === null || b.initiative === null)
    return Number(a.initiative === null) - Number(b.initiative === null);
  return (
    b.initiative - a.initiative ||
    Number(a.kind !== "character") - Number(b.kind !== "character")
  );
};

/** Adds the characters that joined (at the end) and drops those that left. Same state when nothing changed. */
export const syncCharacters = (
  state: CampaignState,
  characterIds: readonly string[],
): CampaignState => {
  const present = new Set(characterIds);
  const known = new Set(state.participants.map((p) => p.id));
  const joined = characterIds.filter((id) => !known.has(id));
  const kept = state.participants.filter(
    (p) => p.kind !== "character" || present.has(p.id),
  );
  if (!joined.length && kept.length === state.participants.length) return state;
  // An offer needs both sides at the table; a received one waits only for its giver to let go.
  const offers = (state.offers ?? []).filter(
    ({ fromId, toId, received }) =>
      present.has(fromId) && (received || present.has(toId)),
  );
  return withParticipants(withOffers(state, offers), [
    ...kept,
    ...joined.map(
      (id): Participant => ({
        id,
        kind: "character",
        initiative: null,
        inCombat: true,
        statuses: [],
        ended: [],
      }),
    ),
  ]);
};

const CONDITION_STEPS = 20;

/** A creature's health as players may judge it by eye: a rounded share, never the numbers. */
export const healthCondition = ({
  current,
  max,
}: { current: number; max: number }): number => {
  if (current <= 0) return 0;
  const share = Math.min(1, current / Math.max(1, max));
  return Math.max(1, Math.round(share * CONDITION_STEPS)) / CONDITION_STEPS;
};

/**
 * Hides the bench, the health of creatures other than allies, the GM's notes and secret events from players. Instead of
 * another creature's health they get its `condition`.
 */
export const stateForPlayers = ({
  world: fullWorld,
  ...state
}: CampaignState): CampaignState => {
  const world = worldForPlayers(fullWorld);
  return {
    ...state,
    ...(world ? { world } : {}),
    participants: state.participants.map(
      ({ health, condition: _condition, gmNote: _gmNote, ...p }) =>
        !health
          ? p
          : p.kind === "ally"
            ? { ...p, health }
            : { ...p, condition: healthCondition(health) },
    ),
    bench: [],
  };
};
