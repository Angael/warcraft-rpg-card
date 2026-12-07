/**
 * Why: every change of a campaign's state goes through one action: parsed from untrusted JSON, checked
 * against who asks, then applied by a pure function.
 * The GM may do everything; a player may end their own character's turn and set its initiative.
 * Use in: the API's action route. The web app uses only the types.
 * Keep out: membership (joining, leaving) and the campaign's name or invite, which are not state.
 */
import {
  type CampaignState,
  type Participant,
  STATUS_TONES,
  type StatusTone,
  advanceTurn,
  byInitiative,
  withParticipants,
} from "./state.ts";

export type CampaignAction =
  | { type: "startCombat" }
  | { type: "endCombat" }
  /** `round` and `activeId` say which turn ends, so two people clicking at once end it only once. */
  | { type: "endTurn"; round: number; activeId: string }
  | { type: "setTurn"; participantId: string }
  | { type: "setInitiative"; participantId: string; initiative: number | null }
  | { type: "sortByInitiative" }
  | { type: "move"; participantId: string; by: -1 | 1 }
  | { type: "setInCombat"; participantId: string; inCombat: boolean }
  | {
      type: "addStatus";
      participantId: string;
      name: string;
      note: string;
      turns: number | null;
      tone: StatusTone;
      keywordId?: string;
    }
  | {
      type: "setStatusTurns";
      participantId: string;
      statusId: string;
      turns: number | null;
    }
  | { type: "removeStatus"; participantId: string; statusId: string }
  | {
      type: "addNpc";
      name: string;
      initiative: number | null;
      maxHealth: number | null;
    }
  | { type: "setNpcHealth"; participantId: string; current: number }
  | { type: "removeNpc"; participantId: string };

export const MAX_NAME = 60;
export const MAX_NOTE = 300;
export const MAX_TURNS = 99;
const MAX_STATUSES = 20;
const MAX_NPCS = 40;

type Json = Record<string, unknown>;
const int = (value: unknown, min: number, max: number): value is number =>
  Number.isInteger(value) &&
  (value as number) >= min &&
  (value as number) <= max;
const text = (value: unknown, max: number): value is string =>
  typeof value === "string" && value.length <= max;
const isName = (value: unknown): value is string =>
  text(value, MAX_NAME) && value.trim() !== "";
const isTurns = (value: unknown): value is number | null =>
  value === null || int(value, 1, MAX_TURNS);
const isInitiative = (value: unknown): value is number | null =>
  value === null || int(value, -99, 999);

/** The action in an untrusted request body, or null when it is not a valid one. */
export const parseAction = (body: unknown): CampaignAction | null => {
  if (!body || typeof body !== "object") return null;
  const a = body as Json;
  const { type } = a;
  switch (type) {
    case "startCombat":
    case "endCombat":
    case "sortByInitiative":
      return { type };
    case "endTurn":
      return int(a.round, 1, Number.MAX_SAFE_INTEGER) && text(a.activeId, 200)
        ? { type, round: a.round, activeId: a.activeId }
        : null;
    case "addNpc":
      return isName(a.name) &&
        isInitiative(a.initiative) &&
        (a.maxHealth === null || int(a.maxHealth, 1, 99_999))
        ? {
            type,
            name: a.name.trim(),
            initiative: a.initiative,
            maxHealth: a.maxHealth,
          }
        : null;
  }
  const { participantId } = a;
  if (!text(participantId, 200)) return null;
  switch (type) {
    case "setTurn":
    case "removeNpc":
      return { type, participantId };
    case "setInitiative":
      return isInitiative(a.initiative)
        ? { type, participantId, initiative: a.initiative }
        : null;
    case "move":
      return a.by === 1 || a.by === -1
        ? { type, participantId, by: a.by }
        : null;
    case "setInCombat":
      return typeof a.inCombat === "boolean"
        ? { type, participantId, inCombat: a.inCombat }
        : null;
    case "setNpcHealth":
      return int(a.current, -99_999, 99_999)
        ? { type, participantId, current: a.current }
        : null;
    case "removeStatus":
      return text(a.statusId, 100)
        ? { type, participantId, statusId: a.statusId }
        : null;
    case "setStatusTurns":
      return text(a.statusId, 100) && isTurns(a.turns)
        ? { type, participantId, statusId: a.statusId, turns: a.turns }
        : null;
    case "addStatus":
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
            ...(a.keywordId === undefined ? {} : { keywordId: a.keywordId }),
          }
        : null;
  }
  return null;
};

/** `ownIds`: the participants that are this player's own characters. */
export const isAllowed = (
  action: CampaignAction,
  actor: { isGm: boolean; ownIds: readonly string[] },
): boolean => {
  if (actor.isGm) return true;
  if (action.type === "endTurn") return actor.ownIds.includes(action.activeId);
  if (action.type === "setInitiative")
    return actor.ownIds.includes(action.participantId);
  return false;
};

/**
 * The state after the action. An action that no longer fits (a turn that has already ended, someone who
 * has left) returns the state unchanged, because two people may act on the same old screen.
 */
export const applyAction = (
  state: CampaignState,
  action: CampaignAction,
  newId: () => string,
): CampaignState => {
  const { combat, participants } = state;
  const update = (
    id: string,
    change: (participant: Participant) => Participant,
  ): CampaignState => {
    const target = participants.find((p) => p.id === id);
    const changed = target && change(target);
    if (!changed || changed === target) return state;
    return withParticipants(
      state,
      participants.map((p) => (p === target ? changed : p)),
    );
  };

  switch (action.type) {
    case "startCombat": {
      const first = participants.find((p) => p.inCombat);
      if (combat || !first) return state;
      return {
        participants: participants.map((p) => ({ ...p, ended: [] })),
        combat: { round: 1, activeId: first.id },
      };
    }
    case "endCombat":
      if (!combat) return state;
      return {
        combat: null,
        // Initiative is rolled again for every fight.
        participants: participants.map((p) => ({
          ...p,
          initiative: null,
          ended: [],
        })),
      };
    case "endTurn":
      return combat?.round === action.round &&
        combat.activeId === action.activeId
        ? advanceTurn(state)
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
    case "sortByInitiative":
      return { ...state, participants: [...participants].sort(byInitiative) };
    case "move": {
      const from = participants.findIndex((p) => p.id === action.participantId);
      const other = participants[from + action.by];
      const moved = participants[from];
      if (!moved || !other) return state;
      const next = [...participants];
      next[from] = other;
      next[from + action.by] = moved;
      return { ...state, participants: next };
    }
    case "setInCombat":
      return update(action.participantId, (p) =>
        p.inCombat === action.inCombat
          ? p
          : { ...p, inCombat: action.inCombat },
      );
    case "addStatus": {
      const { type: _type, participantId, ...status } = action;
      const sameName = (name: string) =>
        name.toLowerCase() === status.name.toLowerCase();
      return update(participantId, (p) => {
        // Effects of the same name do not add up (handbook p. 11): the new one replaces the old one.
        const others = p.statuses.filter(({ name }) => !sameName(name));
        return others.length >= MAX_STATUSES
          ? p
          : {
              ...p,
              statuses: [...others, { id: newId(), ...status }],
              ended: p.ended.filter((name) => !sameName(name)),
            };
      });
    }
    case "setStatusTurns":
      return update(action.participantId, (p) => ({
        ...p,
        statuses: p.statuses.map((status) =>
          status.id === action.statusId
            ? { ...status, turns: action.turns }
            : status,
        ),
      }));
    case "removeStatus":
      return update(action.participantId, (p) => ({
        ...p,
        statuses: p.statuses.filter(({ id }) => id !== action.statusId),
      }));
    case "addNpc":
      if (participants.filter((p) => p.kind === "npc").length >= MAX_NPCS)
        return state;
      return {
        ...state,
        participants: [
          ...participants,
          {
            id: `npc:${newId()}`,
            kind: "npc",
            name: action.name,
            initiative: action.initiative,
            inCombat: true,
            statuses: [],
            ended: [],
            ...(action.maxHealth === null
              ? {}
              : {
                  health: { current: action.maxHealth, max: action.maxHealth },
                }),
          },
        ],
      };
    case "setNpcHealth":
      return update(action.participantId, (p) =>
        p.health
          ? {
              ...p,
              health: {
                ...p.health,
                current: Math.min(action.current, p.health.max),
              },
            }
          : p,
      );
    case "removeNpc":
      return withParticipants(
        state,
        participants.filter(
          (p) => p.kind !== "npc" || p.id !== action.participantId,
        ),
      );
  }
};
