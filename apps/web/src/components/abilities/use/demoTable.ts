/**
 * Prototype for #164, stories only. One table with a few real abilities, so the three designs of "use" are compared
 * on the same cases and the same rules: a failed ability costs half of its Energia (p. 10), a failed Heroiczny cios
 * its full price, a failed ability with a cooldown is blocked for this turn only.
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
  /** Prices to pick from before the use. */
  options?: { label: string; cost: number }[];
  /** The price is per one of these. */
  per?: { label: string; max: number };
  /** Stays on: until ended, or for some turns with a price each turn. */
  stays?: { turns?: number; upkeep?: number; isStance?: boolean };
  cooldown?: number;
  /** What the player can do right after a success. */
  after?: string;
}

export type Status =
  | { kind: "ready" }
  | { kind: "on"; left?: number; isDue?: boolean }
  | { kind: "rest"; left: number };

export interface Used {
  key: number;
  actId: string;
  result: "success" | "failure" | "certain" | "upkeep";
  resource: ResourceKey;
  paid: number;
  before: Record<string, Status>;
}

const POISONS = "ability:zabojstwo:trucizny_na_bronie";
const LIST: Omit<Act, "id">[] = [
  {
    abilityId: "ability:orez:heroiczny_cios",
    resource: "rage",
    cost: 3,
    fullOnFail: true,
  },
  {
    abilityId: "ability:orez:stan_bitewny",
    resource: "rage",
    cost: 0,
    isCertain: true,
    verb: "Aktywuj",
    stays: { isStance: true },
  },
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
    abilityId: "ability:demonologia:przywolanie_impow",
    resource: "energy",
    cost: 2,
    after: "Przywołaj Impy",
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
    abilityId: POISONS,
    resource: "preparation",
    cost: 1,
    isCertain: true,
    verb: "Wytwórz truciznę",
  },
  {
    abilityId: POISONS,
    resource: "other",
    cost: 1,
    isCertain: true,
    verb: "Zatruj broń",
    stays: {},
  },
];

export const ACTS: Record<string, Act> = Object.fromEntries(
  LIST.map((act, i) => [
    `${act.abilityId}#${i}`,
    { ...act, id: `${act.abilityId}#${i}` },
  ]),
);

const READY: Status = { kind: "ready" };

export function useDemoTable() {
  const [turn, setTurn] = useState(1);
  const [pools, setPools] = useState<Partial<Record<ResourceKey, number>>>({
    energy: 14,
    preparation: 3,
    other: 2,
    rage: 9,
  });
  const [statuses, setStatuses] = useState<Record<string, Status>>({});
  const [used, setUsed] = useState<Used[]>([]);

  const pay = (resource: ResourceKey, amount: number) =>
    setPools((all) => ({ ...all, [resource]: (all[resource] ?? 0) - amount }));

  return {
    turn,
    pools,
    used,
    statusOf: (id: string) => statuses[id] ?? READY,
    /** `price` is the full price; a failure works out its own. */
    use: (act: Act, result: Used["result"], price: number) => {
      const paid = priceOf(act, price, result);
      pay(act.resource, paid);
      setUsed((all) => [
        ...all,
        {
          key: (all.at(-1)?.key ?? 0) + 1,
          actId: act.id,
          result,
          resource: act.resource,
          paid,
          before: statuses,
        },
      ]);
      setStatuses((all) => {
        const next = { ...all };
        if (result === "failure") {
          if (act.cooldown) next[act.id] = { kind: "rest", left: 1 };
        } else if (act.stays) {
          if (act.stays.isStance)
            for (const other of Object.values(ACTS))
              if (other.stays?.isStance) next[other.id] = READY;
          const now = all[act.id];
          next[act.id] =
            result === "upkeep" && now?.kind === "on"
              ? { ...now, isDue: false }
              : { kind: "on", left: act.stays.turns };
        } else if (act.cooldown)
          next[act.id] = { kind: "rest", left: act.cooldown };
        return next;
      });
    },
    end: (id: string) => setStatuses((all) => ({ ...all, [id]: READY })),
    undo: (entry: Used) => {
      pay(entry.resource, -entry.paid);
      setUsed((all) => all.filter(({ key }) => key !== entry.key));
      setStatuses((all) => ({
        ...all,
        [entry.actId]: entry.before[entry.actId] ?? READY,
      }));
    },
    nextTurn: () => {
      setTurn((now) => now + 1);
      setUsed([]);
      setStatuses((all) =>
        Object.fromEntries(
          Object.entries(all).map(([id, status]): [string, Status] => {
            if (status.kind === "rest")
              return [
                id,
                status.left > 1 ? { ...status, left: status.left - 1 } : READY,
              ];
            if (status.kind === "on" && status.left !== undefined)
              return [
                id,
                status.left > 1
                  ? {
                      kind: "on",
                      left: status.left - 1,
                      isDue: !!ACTS[id]?.stays?.upkeep,
                    }
                  : READY,
              ];
            return [id, status];
          }),
        ),
      );
    },
  };
}
export type DemoTable = ReturnType<typeof useDemoTable>;

export const priceOf = (act: Act, price: number, result: Used["result"]) =>
  result === "failure" && !act.fullOnFail ? Math.floor(price / 2) : price;

export const RESULT_LABEL: Record<Used["result"], string> = {
  success: "Udane",
  failure: "Nieudane",
  certain: "Użyte",
  upkeep: "Podtrzymane",
};
