/**
 * Why: the open character's renewal as its sheet knows it: the facts the shared rules count with, and the words of the
 * questions about what only the player knows, with what each answer gives.
 * Use in: RenewalQuestion, OwnCampaignSync, localTime. Keep out: the counting (packages/campaign › renewal.ts) and
 * React.
 */
import { renewalIdsOf } from "@/domain/save/ownedEntries";
import type { Character } from "@/types/character";
import {
  type Participant,
  type PoolField,
  type RenewalFacts,
  type RenewalRule,
  answerStep,
  renewalFacts,
} from "@wrpg/campaign";
import { HANDBOOK_ENTRIES } from "@wrpg/handbook";

/** What to ask for each rule of `RENEWAL_RULES` that asks. Which answer pays is the rule's `paidBy`. */
export const RENEWAL_QUESTIONS: Record<string, string> = {
  "ability:pandareni:wielki_apetyt": "Czy twoja postać jest najedzona?",
  "pathOption:lowca:wybraniec_dzikich_ostepow:6:blogoslawienstwo_bogini":
    "Czy cały twój pancerz jest z tkaniny?",
  "ability:cien:forma_cienia": "Czy jesteś w Formie Cienia?",
  "ability:mistrzostwo_cieni:mroczne_serce": "Czy zaczynasz turę w Ukryciu?",
  "talent:czarnoksieznik:5:potega_samotnosci": "Czy kontrolujesz Demona?",
  "pathOption:lotr:blazen:1:jazda_na_monocyklu":
    "Czy kończysz turę na Monocyklu?",
};

const names = new Map<string, string>(
  [...HANDBOOK_ENTRIES].map(({ id, name }) => [id, name]),
);

export interface RenewalQuestionText {
  ruleId: string;
  /** The ability, talent or path option that asks. */
  source: string;
  question: string;
  /** What each answer gives: "Energia +1", "Bez zmian". */
  yes: string;
  no: string;
}

export interface SheetRenewal {
  facts: RenewalFacts;
  names: Record<PoolField, string>;
}

const cache = new WeakMap<Character, SheetRenewal>();

export const sheetRenewalOf = (character: Character): SheetRenewal => {
  const cached = cache.get(character);
  if (cached) return cached;
  const { resources } = character;
  const extraName = resources.other.max > 0 ? resources.other.name.trim() : "";
  const facts = renewalFacts(
    {
      resources: {
        ...resources,
        health: resources.health.current,
        energy: resources.energy.current,
        secondPool: resources.secondPool?.current,
        stamina: resources.stamina.current,
      },
    },
    {
      health: resources.health.max,
      energy: resources.energy.max,
      ...(resources.secondPool ? { secondPool: resources.secondPool.max } : {}),
      stamina: resources.stamina.max,
      preparationPoints: resources.maxPreparationPoints,
      destinyPoints: resources.maxDestinyPoints,
      ...(extraName ? { other: resources.other.max } : {}),
    },
    renewalIdsOf(character),
  ) as RenewalFacts;
  const result: SheetRenewal = {
    facts,
    names: {
      health: "Zdrowie",
      energy: resources.energyName.trim() || "Energia",
      secondPool: resources.secondPool?.name ?? "",
      stamina: "Kondycja",
      other: extraName || "Dodatkowy zasób",
      destinyPoints: "Przeznaczenie",
      preparationPoints: "Przygotowanie",
    },
  };
  cache.set(character, result);
  return result;
};

const NOTHING = "Bez zmian";

/** The turn's question pays at once, so its answers show the real points; the day's one shapes every turn to come. */
export const questionText = (
  rule: RenewalRule,
  { facts, names: pools }: SheetRenewal,
  participant: Pick<Participant, "renewal">,
): RenewalQuestionText => {
  const resultOf = (yes: boolean) => {
    if (rule.use === "day")
      return yes === (rule.paidBy !== "no")
        ? `${pools[facts.pools.energy ?? "energy"]} +${rule.gain?.energy ?? 0} ${
            rule.missing ? `przez ${rule.missing} tury` : "co turę"
          }`
        : NOTHING;
    const { values } = answerStep(participant, facts, rule.id, yes);
    return (
      Object.entries(values)
        .map(([key, value]) => {
          const field = key as PoolField;
          return `${pools[field]} +${value - facts.current[field]}`;
        })
        .join(", ") || NOTHING
    );
  };
  return {
    ruleId: rule.id,
    source: names.get(rule.id) ?? "",
    question: RENEWAL_QUESTIONS[rule.id] ?? "",
    yes: resultOf(true),
    no: resultOf(false),
  };
};
