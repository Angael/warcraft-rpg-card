/**
 * Parses campaign actions, checks permissions and applies turn and bench changes.
 * Use in the API action route and the web app's optimistic updates.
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

type NpcKind = Exclude<Participant["kind"], "character">;

export type CampaignAction =
  | { type: "startCombat" }
  | { type: "endCombat" }
  /** `round` and `activeId` say which turn ends, so two people clicking at once end it only once. */
  | { type: "endTurn"; round: number; activeId: string }
  | { type: "setTurn"; participantId: string }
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
      kind: NpcKind;
      name: string;
      initiative: number | null;
      maxHealth: number | null;
    }
  | {
      type: "updateNpc";
      participantId: string;
      name?: string;
      kind?: NpcKind;
      health?: NonNullable<Participant["health"]> | null;
    }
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
const npcName = (value: unknown) => {
  const name = typeof value === "string" ? value.trim() : "";
  return isName(name) ? name : null;
};
const isNpcKind = (value: unknown): value is NpcKind =>
  value === "npc" || value === "enemy";
const isHealth = (
  value: unknown,
): value is NonNullable<Participant["health"]> =>
  !!value &&
  typeof value === "object" &&
  int((value as Json).max, 1, 99_999) &&
  int((value as Json).current, -99_999, 99_999);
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
      return { type };
    case "endTurn":
      return int(a.round, 1, Number.MAX_SAFE_INTEGER) && text(a.activeId, 200)
        ? { type, round: a.round, activeId: a.activeId }
        : null;
    case "addNpc": {
      const name = npcName(a.name);
      return name &&
        isNpcKind(a.kind) &&
        isInitiative(a.initiative) &&
        (a.maxHealth === null || int(a.maxHealth, 1, 99_999))
        ? {
            type,
            name,
            kind: a.kind,
            initiative: a.initiative,
            maxHealth: a.maxHealth,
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
  const { combat, participants, bench } = state;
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

  switch (action.type) {
    case "startCombat": {
      if (combat) return state;
      const sorted = [...participants].sort(byInitiative);
      const first = sorted.find((p) => p.inCombat);
      if (!first) return state;
      return {
        ...state,
        participants: sorted.map((p) => ({ ...p, ended: [] })),
        combat: { round: 1, activeId: first.id },
      };
    }
    case "endCombat": {
      if (!combat) return state;
      // Initiative is rolled again for every fight.
      const reset = (p: Participant): Participant => ({
        ...p,
        initiative: null,
        ended: [],
      });
      return {
        combat: null,
        participants: participants.map(reset),
        bench: bench.map(reset),
      };
    }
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
      if (
        bench.length +
          participants.filter((p) => p.kind !== "character").length >=
        MAX_NPCS
      )
        return state;
      return {
        ...state,
        bench: [
          ...bench,
          {
            id: `npc:${newId()}`,
            kind: action.kind,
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
    case "updateNpc":
      return update(action.participantId, (p) => {
        if (p.kind === "character") return p;
        const { name, kind, health } = action;
        const { health: previousHealth, ...rest } = p;
        const nextHealth =
          health === undefined
            ? previousHealth
            : health && {
                ...health,
                current: Math.min(health.current, health.max),
              };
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
