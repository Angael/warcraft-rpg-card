/**
 * Prototype for #164, stories only. One table with a few real abilities, so the designs of "use" are compared on the
 * same cases and the same rules: a failed ability costs half of its Energia (p. 10), a failed Heroiczny cios its full
 * price, a failed ability with a cooldown is blocked for this turn only. Only the last thing done can be undone.
 * Keep out: anything the app itself uses. The winning design gets its own code.
 */
import type { ResourceKey } from "@/components/shared/resourceVisuals";
import { useState } from "react";

export interface Act {
  /** One ability may hold several separate actions ("wytwórz", "zatruj broń"). */
  id: string;
  abilityId: string;
  resource: ResourceKey;
  /** null: the handbook price is not a plain number, the player says how much. */
  cost: number | null;
  /** A failure costs the full price instead of half. */
  fullOnFail?: boolean;
  isCertain?: boolean;
  verb?: string;
  /** What the button says for a moment after a success. */
  done?: string;
  /** Variants to pick from before the use. */
  options?: { label: string; cost: number }[];
  /** The price is per one of these. */
  per?: { label: string; max: number };
  /** Creatures it calls: how many is said before the use. `usual` null: the rule leaves it to dice. */
  calls?: { label: string; usual: number | null; max: number };
  /** The words of the rule this action stands at, when the ability has more than one. */
  at?: string;
  /** Stays on: until ended, or for some turns with a price each turn. */
  stays?: { turns?: number; upkeep?: number; isStance?: boolean };
  /** Turns, or words for a rest that turns do not count. */
  cooldown?: number | string;
}

export type Status =
  | { kind: "ready" }
  | { kind: "on"; left?: number; of?: number; isDue?: boolean }
  | { kind: "rest"; left?: number; of?: number; until?: string };

export type Result = "success" | "failure" | "certain" | "upkeep" | "ended";

type Pools = Partial<Record<ResourceKey, number>>;
type Statuses = Record<string, Status>;
interface Last {
  key: number;
  act: Act;
  result: Result;
  paid: number;
  before: { pools: Pools; statuses: Statuses };
}

const POISONS = "ability:zabojstwo:trucizny_na_bronie";
const stance = (abilityId: string) => ({
  abilityId,
  resource: "rage" as const,
  cost: 0,
  isCertain: true,
  verb: "Aktywuj",
  stays: { isStance: true },
});
const fury = (at: string, cost: number) => ({
  abilityId: "pathOption:szaman:szaman_bitewny:3:furia_przodkow",
  at,
  resource: "other" as const,
  cost,
  isCertain: true,
});
const LIST: Omit<Act, "id">[] = [
  {
    abilityId: "ability:orez:heroiczny_cios",
    resource: "rage",
    cost: 3,
    fullOnFail: true,
  },
  stance("ability:orez:stan_bitewny"),
  stance("ability:furia:stan_berserkera"),
  {
    abilityId: "ability:ksiega_dominacji:psychiczny_atak",
    resource: "energy",
    cost: 2,
    per: { label: "Cele", max: 4 },
  },
  {
    abilityId: "ability:powietrze:burza_z_piorunami",
    resource: "energy",
    cost: 6,
    stays: { turns: 4, upkeep: 3 },
  },
  {
    abilityId: "ability:odnowienie:orzezwienie",
    resource: "energy",
    cost: 1,
    cooldown: 4,
  },
  {
    abilityId: "ability:furia:wielocios",
    resource: "rage",
    cost: 5,
    isCertain: true,
    options: [
      { label: "Dwuręczna", cost: 5 },
      { label: "Jednoręczna", cost: 3 },
    ],
  },
  {
    abilityId: "ability:ksiega_mocy_tajemnych:oslona_mocy_tajemnych",
    resource: "energy",
    cost: null,
  },
  {
    abilityId: "ability:demonologia:przywolanie_impow",
    resource: "energy",
    cost: 2,
    calls: { label: "Ile istot", usual: null, max: 12 },
  },
  {
    abilityId: "ability:odnowienie:sadzonki",
    resource: "energy",
    cost: 3,
    calls: { label: "Ile istot", usual: 3, max: 12 },
  },
  {
    abilityId: POISONS,
    at: "Wytworzenie Trucizny",
    resource: "preparation",
    cost: 1,
    isCertain: true,
    verb: "Wytwórz",
    done: "Gotowa",
  },
  {
    abilityId: POISONS,
    at: "Użycie Trucizny",
    resource: "other",
    cost: 0,
    isCertain: true,
    verb: "Zatruj broń",
    stays: {},
  },
  fury("Przelanie", 4),
  fury("Przyspieszenie", 4),
  { ...fury("Naładowanie", 6), stays: { turns: 1 } },
  {
    abilityId: "ability:wysokie_elfy_krwawe_elfy_pakt_upadku:pakt_upadku",
    resource: "health",
    cost: 0,
    isCertain: true,
    cooldown: "Za godzinę",
  },
];

export const ACTS: readonly Act[] = LIST.map((act, i) => ({
  ...act,
  id: `${act.abilityId}#${i}`,
}));

const READY: Status = { kind: "ready" };

export const priceOf = (act: Act, price: number, result: Result) =>
  result === "failure" && !act.fullOnFail ? Math.floor(price / 2) : price;

/** What the use leaves behind. */
const statusAfter = (act: Act, result: Result, now: Status): Status => {
  if (result === "ended") return READY;
  if (result === "failure")
    return act.cooldown ? { kind: "rest", left: 1, of: 1 } : READY;
  if (result === "upkeep" && now.kind === "on") return { ...now, isDue: false };
  if (act.stays)
    return { kind: "on", left: act.stays.turns, of: act.stays.turns };
  if (typeof act.cooldown === "string")
    return { kind: "rest", until: act.cooldown };
  return act.cooldown
    ? { kind: "rest", left: act.cooldown, of: act.cooldown }
    : READY;
};

/** One turn later. */
const pass = (id: string, status: Status): Status => {
  if (status.kind === "ready" || status.left === undefined) return status;
  if (status.left <= 1) return READY;
  const left = status.left - 1;
  return status.kind === "rest"
    ? { ...status, left }
    : {
        ...status,
        left,
        isDue: Boolean(ACTS.find((act) => act.id === id)?.stays?.upkeep),
      };
};

export function useDemoTable() {
  const [turn, setTurn] = useState(1);
  const [pools, setPools] = useState<Pools>({
    health: 31,
    energy: 14,
    rage: 11,
    preparation: 3,
    other: 6,
  });
  const [statuses, setStatuses] = useState<Statuses>({});
  const [last, setLast] = useState<Last>();
  const statusOf = (id: string) => statuses[id] ?? READY;

  return {
    turn,
    pools,
    last,
    statusOf,
    /** `price` is the full price; a failure works out its own. Returns what was paid. */
    use: (act: Act, result: Result, price: number) => {
      const paid = priceOf(act, price, result);
      setLast((was) => ({
        key: (was?.key ?? 0) + 1,
        act,
        result,
        paid,
        before: { pools, statuses },
      }));
      setPools({ ...pools, [act.resource]: (pools[act.resource] ?? 0) - paid });
      const next = { ...statuses };
      if (act.stays?.isStance)
        for (const other of ACTS)
          if (other.stays?.isStance) next[other.id] = READY;
      next[act.id] = statusAfter(act, result, statusOf(act.id));
      setStatuses(next);
      return paid;
    },
    undo: () => {
      if (!last) return;
      setPools(last.before.pools);
      setStatuses(last.before.statuses);
      setLast(undefined);
    },
    nextTurn: () => {
      setTurn(turn + 1);
      setLast(undefined);
      setStatuses(
        Object.fromEntries(
          Object.entries(statuses).map(([id, status]) => [
            id,
            pass(id, status),
          ]),
        ),
      );
    },
  };
}
export type DemoTable = ReturnType<typeof useDemoTable>;
