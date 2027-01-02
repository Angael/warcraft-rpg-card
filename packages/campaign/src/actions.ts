/**
 * Parses campaign actions, checks permissions and applies turn and bench changes.
 * Use in the API action route and the web app's optimistic updates.
 */
import {
  renewalAnswered,
  renewalOnNewDay,
  renewalOutsideFight,
} from "./renewal.ts";
import { ENERGY_HOLDS, holdTurns, renewalRule } from "./renewalRules.ts";
import {
  type CampaignState,
  type CampaignStatus,
  type CompanionOffer,
  type EnergyHold,
  type Participant,
  type RenewalState,
  STATUS_STATS,
  STATUS_TONES,
  type StatusStat,
  type StatusTone,
  type TimePassed,
  advanceTurn,
  byInitiative,
  startedTurn,
  withOffers,
  withParticipants,
} from "./state.ts";
import {
  NEW_WORLD,
  type WorldAction,
  applyWorldAction,
  parseWorldAction,
  worldAfter,
} from "./world.ts";

type NpcKind = Exclude<Participant["kind"], "character">;

export type CampaignAction =
  | WorldAction
  /** Before a fight: everybody rolls for initiative. The fight itself starts with `startCombat`. */
  | { type: "callInitiative" }
  /** No fight after all. */
  | { type: "cancelInitiative" }
  | { type: "startCombat" }
  | { type: "endCombat" }
  /** `round` and `activeId` say which turn ends, so two people clicking at once end it only once. */
  | { type: "endTurn"; round: number; activeId: string }
  /** Corrects the counter alone: statuses and resources stay as they are. */
  | { type: "setRound"; round: number }
  | { type: "setTurn"; participantId: string }
  | { type: "setEnergyHold"; participantId: string; hold: EnergyHold }
  /** The answer to a rule that asks; the API also pays back the turns that passed without it. */
  | {
      type: "answerRenewal";
      participantId: string;
      ruleId: string;
      yes: boolean;
    }
  /** Hands a companion to another character; it moves once they take it and confirm that their save has it. */
  | {
      type: "offerCompanion";
      participantId: string;
      companionId: string;
      toId: string;
    }
  | {
      type: "takeCompanion" | "receiveCompanion";
      participantId: string;
      companionId: string;
      fromId: string;
    }
  /** The giver takes the offer back or finishes a taken one; the other side refuses it. */
  | {
      type: "dropOffer";
      participantId: string;
      companionId: string;
      fromId: string;
    }
  | { type: "setInitiative"; participantId: string; initiative: number | null }
  | {
      type: "place";
      participantId: string;
      to: "table" | "bench";
      beforeId: string | null;
    }
  | { type: "setInCombat"; participantId: string; inCombat: boolean }
  | {
      type: "addStatus";
      participantId: string;
      name: string;
      note: string;
      turns: number | null;
      tone: StatusTone;
      keywordId?: string;
      effect?: CampaignStatus["effect"];
    }
  | {
      type: "setStatusTurns";
      effect?: CampaignStatus["effect"] | null;
      participantId: string;
      statusId: string;
      turns: number | null;
    }
  | { type: "removeStatus"; participantId: string; statusId: string }
  /** GM only; an empty note removes it. */
  | { type: "setGmNote"; participantId: string; note: string }
  | {
      type: "addNpc";
      /** Made by the sender (`newNpcId`), so the creature can be edited before the API answers. */
      id: string;
      kind: NpcKind;
      name: string;
      initiative: number | null;
      health: NonNullable<Participant["health"]> | null;
    }
  /** A copy right after the original; `id` is the copy's. */
  | { type: "cloneNpc"; participantId: string; id: string }
  | {
      type: "updateNpc";
      participantId: string;
      name?: string;
      kind?: NpcKind;
      health?: NonNullable<Participant["health"]> | null;
    }
  | { type: "removeNpc"; participantId: string }
  /** Only the API's `/time` route makes it, after renewing the saves: `parseAction` never accepts it. */
  | ({ type: "timePassed" } & TimePassed)
  /** Only the API makes it, after counting a turn on the save: `parseAction` never accepts it. */
  | { type: "renewalCounted"; participantId: string; renewal: RenewalState };

export const MAX_NAME = 60;
export const MAX_NOTE = 300;
export const MAX_TURNS = 99;
export const MAX_GM_NOTE = 2000;
const MAX_STATUSES = 20;
export const MAX_NPCS = 40;
const MAX_OFFERS = 50;
export const MAX_ROUND = 999;
export const MIN_INITIATIVE = -99;
export const MAX_INITIATIVE = 999;

export const newNpcId = () => `npc:${crypto.randomUUID()}`;
export const countNpcs = ({ participants, bench }: CampaignState) =>
  bench.length + participants.filter((p) => p.kind !== "character").length;

type Json = Record<string, unknown>;
const int = (value: unknown, min: number, max: number): value is number =>
  Number.isInteger(value) &&
  (value as number) >= min &&
  (value as number) <= max;
const text = (value: unknown, max: number): value is string =>
  typeof value === "string" && value.length <= max;
const isName = (value: unknown): value is string =>
  text(value, MAX_NAME) && value.trim() !== "";
const npcName = (value: unknown) => {
  const name = typeof value === "string" ? value.trim() : "";
  return isName(name) ? name : null;
};
const isNpcKind = (value: unknown): value is NpcKind =>
  value === "ally" || value === "npc" || value === "enemy";
const isHealth = (
  value: unknown,
): value is NonNullable<Participant["health"]> =>
  !!value &&
  typeof value === "object" &&
  int((value as Json).max, 1, 99_999) &&
  int((value as Json).current, -99_999, 99_999);
const isNpcId = (value: unknown): value is string =>
  typeof value === "string" && /^npc:[\w-]{8,64}$/.test(value);
const isCompanionId = (value: unknown): value is string =>
  typeof value === "string" && /^[\w-]{1,64}$/.test(value);
const isTurns = (value: unknown): value is number | null =>
  value === null || int(value, 1, MAX_TURNS);
const isInitiative = (value: unknown): value is number | null =>
  value === null || int(value, MIN_INITIATIVE, MAX_INITIATIVE);

/** The action in an untrusted request body, or null when it is not a valid one. */
export const parseAction = (body: unknown): CampaignAction | null => {
  if (!body || typeof body !== "object") return null;
  const a = body as Json;
  const { type } = a;
  const world = parseWorldAction(a);
  if (world !== undefined) return world;
  switch (type) {
    case "callInitiative":
    case "cancelInitiative":
    case "startCombat":
    case "endCombat":
      return { type };
    case "endTurn":
      return int(a.round, 1, Number.MAX_SAFE_INTEGER) && text(a.activeId, 200)
        ? { type, round: a.round, activeId: a.activeId }
        : null;
    case "setRound":
      return int(a.round, 1, MAX_ROUND) ? { type, round: a.round } : null;
    case "addNpc": {
      const name = npcName(a.name);
      const { health } = a;
      return name &&
        isNpcId(a.id) &&
        isNpcKind(a.kind) &&
        isInitiative(a.initiative) &&
        (health === null || isHealth(health))
        ? {
            type,
            id: a.id,
            name,
            kind: a.kind,
            initiative: a.initiative,
            health: health && { current: health.current, max: health.max },
          }
        : null;
    }
  }
  const { participantId } = a;
  if (!text(participantId, 200)) return null;
  switch (type) {
    case "setTurn":
    case "removeNpc":
      return { type, participantId };
    case "cloneNpc":
      return isNpcId(a.id) ? { type, participantId, id: a.id } : null;
    case "setEnergyHold": {
      if (!a.hold || typeof a.hold !== "object") return null;
      const { abilityId, turns } = a.hold as Json;
      if (!text(abilityId, 200) || !ENERGY_HOLDS.has(abilityId)) return null;
      const full = holdTurns(abilityId);
      return turns === 0 || turns === full
        ? {
            type,
            participantId,
            hold: { abilityId, turns: turns === 0 ? 0 : full },
          }
        : null;
    }
    case "answerRenewal":
      return typeof a.yes === "boolean" &&
        text(a.ruleId, 200) &&
        (renewalRule(a.ruleId)?.use ?? "auto") !== "auto"
        ? { type, participantId, ruleId: a.ruleId, yes: a.yes }
        : null;
    case "offerCompanion":
      return isCompanionId(a.companionId) && text(a.toId, 200)
        ? { type, participantId, companionId: a.companionId, toId: a.toId }
        : null;
    case "takeCompanion":
    case "receiveCompanion":
    case "dropOffer":
      return isCompanionId(a.companionId) && text(a.fromId, 200)
        ? { type, participantId, companionId: a.companionId, fromId: a.fromId }
        : null;
    case "setInitiative":
      return isInitiative(a.initiative)
        ? { type, participantId, initiative: a.initiative }
        : null;
    case "place":
      return (a.to === "table" || a.to === "bench") &&
        (a.beforeId === null || text(a.beforeId, 200))
        ? { type, participantId, to: a.to, beforeId: a.beforeId }
        : null;
    case "setInCombat":
      return typeof a.inCombat === "boolean"
        ? { type, participantId, inCombat: a.inCombat }
        : null;
    case "updateNpc": {
      const { kind, health } = a;
      const name = a.name === undefined ? undefined : npcName(a.name);
      if (
        (name === undefined && kind === undefined && health === undefined) ||
        name === null ||
        (kind !== undefined && !isNpcKind(kind)) ||
        (health !== undefined && health !== null && !isHealth(health))
      )
        return null;
      return {
        type,
        participantId,
        ...(name === undefined ? {} : { name }),
        ...(kind === undefined ? {} : { kind }),
        ...(health === undefined
          ? {}
          : { health: health && { current: health.current, max: health.max } }),
      };
    }
    case "setGmNote":
      return text(a.note, MAX_GM_NOTE)
        ? { type, participantId, note: a.note.trim() }
        : null;
    case "removeStatus":
      return text(a.statusId, 100)
        ? { type, participantId, statusId: a.statusId }
        : null;
    case "setStatusTurns":
    case "addStatus": {
      let effect: CampaignStatus["effect"];
      if (
        a.effect !== undefined &&
        !(type === "setStatusTurns" && a.effect === null)
      ) {
        if (
          !a.effect ||
          typeof a.effect !== "object" ||
          !("stat" in a.effect) ||
          !("amount" in a.effect)
        )
          return null;
        const { stat, amount } = a.effect;
        if (
          !STATUS_STATS.includes(stat as StatusStat) ||
          typeof amount !== "number" ||
          !Number.isInteger(amount) ||
          !amount ||
          Math.abs(amount) > 99
        )
          return null;
        effect = { stat: stat as StatusStat, amount };
      }
      if (type === "setStatusTurns")
        return text(a.statusId, 100) && isTurns(a.turns)
          ? {
              type,
              participantId,
              statusId: a.statusId,
              turns: a.turns,
              ...(a.effect === undefined ? {} : { effect: effect ?? null }),
            }
          : null;
      return isName(a.name) &&
        text(a.note, MAX_NOTE) &&
        isTurns(a.turns) &&
        STATUS_TONES.includes(a.tone as StatusTone) &&
        (a.keywordId === undefined ||
          (text(a.keywordId, 100) && a.keywordId.startsWith("keyword:")))
        ? {
            type,
            participantId,
            name: a.name.trim(),
            note: a.note.trim(),
            turns: a.turns,
            tone: a.tone as StatusTone,
            ...(effect ? { effect } : {}),
            ...(a.keywordId === undefined ? {} : { keywordId: a.keywordId }),
          }
        : null;
    }
  }
  return null;
};

/** Setting the turns starts the count again: "0/2 tur" until the holder's turn ends. */
const withTurns = (
  { total: _total, ...status }: CampaignStatus,
  turns: number | null,
): CampaignStatus =>
  turns === null ? { ...status, turns } : { ...status, turns, total: turns };

const isOffer =
  (fromId: string, companionId: string) =>
  (offer: CompanionOffer): boolean =>
    offer.fromId === fromId && offer.companionId === companionId;

/** An empty renewal state is left out. */
const withRenewal = (
  { renewal: _renewal, ...participant }: Participant,
  renewal: RenewalState | undefined,
): Participant =>
  renewal && Object.keys(renewal).length
    ? { ...participant, renewal }
    : participant;

const capped = (health: NonNullable<Participant["health"]>) => ({
  ...health,
  current: Math.min(health.current, health.max),
});

const npcNames = ({ participants, bench }: CampaignState) =>
  new Set([...participants, ...bench].map((p) => p.name ?? ""));

/** The name itself when nobody has it, otherwise numbered: adding "Wróg" five times gives "Wróg" … "Wróg 5". */
export const freeNpcName = (state: CampaignState, name: string): string => {
  const taken = npcNames(state);
  return taken.has(name) ? cloneName(name, taken) : name;
};

/** "Ork" → "Ork 2", "Ork 2" → "Ork 3": the first number after the original's that nobody has. */
const cloneName = (original: string, taken: ReadonlySet<string>): string => {
  const [, base, number] = /^(.*?)(?: (\d{1,3}))?$/s.exec(original) ?? [];
  for (let next = Number(number ?? 1) + 1; ; next++) {
    const suffix = ` ${next}`;
    const name = `${(base ?? "").slice(0, MAX_NAME - suffix.length).trimEnd()}${suffix}`;
    if (!taken.has(name)) return name;
  }
};

/** What players may do as their own characters, besides ending their turn. */
const PLAYER_ACTIONS: ReadonlySet<CampaignAction["type"]> = new Set([
  "setInitiative",
  "answerRenewal",
  "setEnergyHold",
  "offerCompanion",
  "takeCompanion",
  "receiveCompanion",
  "dropOffer",
  "putEvent",
  "removeEvent",
]);

/** `ownIds`: the participants that are this player's own characters. */
export const isAllowed = (
  action: CampaignAction,
  actor: { isGm: boolean; ownIds: readonly string[] },
): boolean => {
  if (actor.isGm) return true;
  if (action.type === "endTurn") return actor.ownIds.includes(action.activeId);
  return (
    PLAYER_ACTIONS.has(action.type) &&
    "participantId" in action &&
    action.participantId !== null &&
    actor.ownIds.includes(action.participantId)
  );
};

/**
 * Whose turn the action began: the fight started, the turn passed on, or a new round came back to the
 * same participant. A GM correcting the round counter starts nobody's turn.
 */
export const turnStartedBy = (
  state: CampaignState,
  action: CampaignAction,
  next: CampaignState,
): string | null =>
  action.type === "setRound" ? null : startedTurn(state, next);

/**
 * The state after the action. An action that no longer fits (a turn that has already ended, someone who
 * has left) returns the state unchanged, because two people may act on the same old screen.
 */
export const applyAction = (
  state: CampaignState,
  action: CampaignAction,
  newId: () => string,
): CampaignState => {
  const { combat, participants, bench } = state;
  /** Between fights. Initiative is rolled again for every fight. */
  const atPeace = (): CampaignState => {
    const reset = (p: Participant): Participant => ({
      ...withRenewal(p, renewalOutsideFight(p.renewal)),
      initiative: null,
      ended: [],
    });
    const { rolling: _rolling, ...rest } = state;
    return {
      ...rest,
      combat: null,
      participants: participants.map(reset),
      bench: bench.map(reset),
    };
  };
  const update = (
    id: string,
    change: (participant: Participant) => Participant,
    tableOnly = false,
  ): CampaignState => {
    const onTable = participants.some((p) => p.id === id);
    if (!onTable && tableOnly) return state;
    const list = onTable ? participants : bench;
    const target = list.find((p) => p.id === id);
    const changed = target && change(target);
    if (!changed || changed === target) return state;
    const next = list.map((p) => (p === target ? changed : p));
    return onTable ? withParticipants(state, next) : { ...state, bench: next };
  };

  const canAddNpc = (id: string) =>
    countNpcs(state) < MAX_NPCS &&
    ![...participants, ...bench].some((p) => p.id === id);

  switch (action.type) {
    case "setFeature":
    case "setWorldTime":
    case "setWeather":
    case "spinWeather":
    case "stopWeatherSpin":
    case "putEvent":
    case "removeEvent": {
      const before = state.world ?? NEW_WORLD;
      const world = applyWorldAction(before, action);
      return world === before ? state : { ...state, world };
    }
    case "timePassed": {
      const { type: _type, ...passed } = action;
      return {
        ...state,
        ...(state.world ? { world: worldAfter(state.world, passed) } : {}),
        lastTimePassed: passed,
        ...(passed.newSession ? { sessionAt: passed.at } : {}),
        clock: (state.clock ?? 0) + passed.minutes,
        ...(passed.newDay ? { days: (state.days ?? 0) + 1 } : {}),
        participants: passed.newDay
          ? participants.map((p) =>
              p.renewal ? withRenewal(p, renewalOnNewDay(p.renewal)) : p,
            )
          : participants,
      };
    }
    case "setEnergyHold": {
      if (!state.combat) return state;
      const { hold } = action;
      return update(action.participantId, (p) => {
        if (p.kind !== "character" || !p.inCombat) return p;
        const { holds = [], ...rest } = p.renewal ?? {};
        const next = holds.filter((it) => it.abilityId !== hold.abilityId);
        if (hold.turns !== 0) next.push(hold);
        return withRenewal(p, {
          ...rest,
          ...(next.length ? { holds: next } : {}),
        });
      });
    }
    case "renewalCounted":
      return update(action.participantId, (p) =>
        withRenewal(p, action.renewal),
      );
    case "answerRenewal":
      return update(action.participantId, (p) =>
        p.kind === "character"
          ? withRenewal(
              p,
              renewalAnswered(p.renewal ?? {}, action.ruleId, action.yes),
            )
          : p,
      );
    case "offerCompanion": {
      const { participantId: fromId, toId, companionId } = action;
      const isCharacter = (id: string) =>
        participants.some((p) => p.id === id && p.kind === "character");
      if (fromId === toId || !isCharacter(fromId) || !isCharacter(toId))
        return state;
      const offers = state.offers ?? [];
      const current = offers.find(isOffer(fromId, companionId));
      if (current?.taken || (!current && offers.length >= MAX_OFFERS))
        return state;
      return withOffers(state, [
        ...offers.filter((offer) => offer !== current),
        { fromId, toId, companionId },
      ]);
    }
    case "takeCompanion": {
      const { participantId, fromId, companionId } = action;
      const offers = state.offers ?? [];
      const offer = offers.find(isOffer(fromId, companionId));
      if (!offer || offer.taken || offer.toId !== participantId) return state;
      return withOffers(
        state,
        offers.map((o) => (o === offer ? { ...o, taken: true } : o)),
      );
    }
    case "receiveCompanion": {
      const { participantId, fromId, companionId } = action;
      const offers = state.offers ?? [];
      const offer = offers.find(isOffer(fromId, companionId));
      if (!offer?.taken || offer.received || offer.toId !== participantId)
        return state;
      return withOffers(
        state,
        offers.map((o) => (o === offer ? { ...o, received: true } : o)),
      );
    }
    case "dropOffer": {
      const { participantId, fromId, companionId } = action;
      const offers = state.offers ?? [];
      const offer = offers.find(isOffer(fromId, companionId));
      // A taken one waits for the giver, whose sheet still has the companion.
      if (
        !offer ||
        (participantId !== fromId &&
          (offer.taken || participantId !== offer.toId))
      )
        return state;
      return withOffers(
        state,
        offers.filter((o) => o !== offer),
      );
    }
    case "callInitiative":
      return combat || state.rolling || !participants.some((p) => p.inCombat)
        ? state
        : { ...state, rolling: true };
    case "cancelInitiative":
      return state.rolling ? atPeace() : state;
    case "startCombat": {
      if (combat) return state;
      const sorted = [...participants].sort(byInitiative);
      const first = sorted.find((p) => p.inCombat);
      if (!first) return state;
      const { rolling: _rolling, ...rest } = state;
      return {
        ...rest,
        participants: sorted.map((p) => ({
          ...withRenewal(p, renewalOutsideFight(p.renewal)),
          ended: [],
        })),
        fights: (state.fights ?? 0) + 1,
        combat: { round: 1, activeId: first.id },
      };
    }
    case "endCombat":
      return combat ? atPeace() : state;
    case "endTurn":
      return combat?.round === action.round &&
        combat.activeId === action.activeId
        ? advanceTurn(state)
        : state;
    case "setRound":
      return combat && combat.round !== action.round
        ? {
            ...state,
            combat: { ...combat, round: action.round },
            // The turn being played stays counted under its new number; the others are free for theirs.
            participants: participants.map((p) => {
              if (p.renewal?.round === undefined) return p;
              const { round: _round, ...rest } = p.renewal;
              return withRenewal(
                p,
                p.id === combat.activeId
                  ? { ...rest, round: action.round }
                  : rest,
              );
            }),
          }
        : state;
    case "setTurn":
      return combat &&
        participants.some((p) => p.id === action.participantId && p.inCombat)
        ? { ...state, combat: { ...combat, activeId: action.participantId } }
        : state;
    case "setInitiative":
      return update(action.participantId, (p) => ({
        ...p,
        initiative: action.initiative,
      }));
    case "place": {
      const { participantId, to, beforeId } = action;
      if (beforeId === participantId) return state;
      const onTable = participants.find((p) => p.id === participantId);
      const moved = onTable ?? bench.find((p) => p.id === participantId);
      if (!moved || (to === "bench" && moved.kind === "character"))
        return state;

      const target = to === "table" ? participants : bench;
      const next = target.filter((p) => p !== moved);
      const before = next.findIndex((p) => p.id === beforeId);
      next.splice(before < 0 ? next.length : before, 0, moved);
      if (
        next.length === target.length &&
        next.every((p, i) => p === target[i])
      )
        return state;

      if (to === "table") {
        const updated = withParticipants(state, next);
        return onTable
          ? updated
          : { ...updated, bench: bench.filter((p) => p !== moved) };
      }
      const updated = onTable
        ? withParticipants(
            state,
            participants.filter((p) => p !== moved),
          )
        : state;
      return { ...updated, bench: next };
    }
    case "setInCombat":
      return update(
        action.participantId,
        (p) =>
          p.inCombat === action.inCombat
            ? p
            : { ...p, inCombat: action.inCombat },
        true,
      );
    case "addStatus": {
      const { type: _type, participantId, ...status } = action;
      const sameName = (name: string) =>
        name.toLowerCase() === status.name.toLowerCase();
      return update(participantId, (p) => {
        if (status.effect && p.kind !== "character") return p;
        // Effects of the same name do not add up (handbook p. 11): the new one replaces the old one.
        const others = p.statuses.filter(({ name }) => !sameName(name));
        return others.length >= MAX_STATUSES
          ? p
          : {
              ...p,
              statuses: [
                ...others,
                withTurns({ id: newId(), ...status }, status.turns),
              ],
              ended: p.ended.filter((name) => !sameName(name)),
            };
      });
    }
    case "setStatusTurns":
      return update(action.participantId, (p) => ({
        ...p,
        statuses: p.statuses.map((status) => {
          if (status.id !== action.statusId) return status;
          const next =
            status.turns === action.turns
              ? status
              : withTurns(status, action.turns);
          if (action.effect === undefined || p.kind !== "character")
            return next;
          const { effect: _old, ...rest } = next;
          return action.effect ? { ...rest, effect: action.effect } : rest;
        }),
      }));
    case "removeStatus":
      return update(action.participantId, (p) => ({
        ...p,
        statuses: p.statuses.filter(({ id }) => id !== action.statusId),
      }));
    case "setGmNote":
      return update(action.participantId, (p) => {
        const { gmNote, ...rest } = p;
        if ((gmNote ?? "") === action.note) return p;
        return action.note ? { ...rest, gmNote: action.note } : rest;
      });
    case "addNpc":
      if (!canAddNpc(action.id)) return state;
      return {
        ...state,
        bench: [
          ...bench,
          {
            id: action.id,
            kind: action.kind,
            name: action.name,
            initiative: action.initiative,
            inCombat: true,
            statuses: [],
            ended: [],
            ...(action.health ? { health: capped(action.health) } : {}),
          },
        ],
      };
    case "cloneNpc": {
      if (!canAddNpc(action.id)) return state;
      const onTable = participants.some((p) => p.id === action.participantId);
      const list = onTable ? participants : bench;
      const index = list.findIndex((p) => p.id === action.participantId);
      const original = list[index];
      if (!original || original.kind === "character") return state;
      const next = [...list];
      next.splice(index + 1, 0, {
        ...original,
        id: action.id,
        name: cloneName(original.name ?? "", npcNames(state)),
        ended: [],
      });
      return onTable
        ? withParticipants(state, next)
        : { ...state, bench: next };
    }
    case "updateNpc":
      return update(action.participantId, (p) => {
        if (p.kind === "character") return p;
        const { name, kind, health } = action;
        const { health: previousHealth, ...rest } = p;
        const nextHealth =
          health === undefined ? previousHealth : health && capped(health);
        return {
          ...rest,
          ...(name === undefined ? {} : { name }),
          ...(kind === undefined ? {} : { kind }),
          ...(nextHealth ? { health: nextHealth } : {}),
        };
      });
    case "removeNpc": {
      const keep = (p: Participant) =>
        p.id !== action.participantId || p.kind === "character";
      const table = participants.filter(keep);
      if (table.length !== participants.length)
        return withParticipants(state, table);
      const nextBench = bench.filter(keep);
      return nextBench.length === bench.length
        ? state
        : { ...state, bench: nextBench };
    }
  }
};
