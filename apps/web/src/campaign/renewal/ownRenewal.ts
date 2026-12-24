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
  editedFields,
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
  "pathOption:wojownik:gladiator:16:mistrz_areny":
    "Czy w pobliżu jest tylko jeden wróg?",
  "pathOption:wojownik:dziki_barbarzynca:22:bohater_ostepow":
    "Czy zaczynasz turę w formie zwierzęcej?",
  "pathOption:mag:akolita_kultu_potepionych:18:armia_umarlych":
    "Czy kontrolujesz co najmniej 5 istot przywołanych?",
  "pathOption:kaplan:dziedzic_starozytnych:17:armie_bogow":
    "Czy na koniec poprzedniej tury twoich istot przywołanych było co najmniej 6?",
  "pathOption:majster:inzynieria_plagi:12:duma_konstruktora":
    "Czy kontrolujesz co najmniej 6 istot przywołanych lub mechanizmów?",
  "ability:furia:ulepszony_stan_berserkera": "Czy jesteś w Stanie Berserkera?",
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
  const facts = renewalFacts(
    {
      resources: {
        ...resources,
        health: resources.health.current,
        energy: resources.energy?.current,
        rage: resources.rage?.current,
        stamina: resources.stamina.current,
        triumph: resources.triumph?.current,
        runicPower: resources.runicPower?.current,
      },
    },
    {
      health: resources.health.max,
      energy: resources.energy?.max,
      rage: resources.rage?.max,
      stamina: resources.stamina.max,
      preparationPoints: resources.maxPreparationPoints,
      destinyPoints: resources.maxDestinyPoints,
      triumph: resources.triumph?.max,
      runicPower: resources.runicPower?.max,
    },
    renewalIdsOf(character),
  ) as RenewalFacts;
  const result: SheetRenewal = {
    facts,
    names: {
      health: "Zdrowie",
      energy: "Energia",
      rage: "Gniew",
      stamina: "Kondycja",
      triumph: "Triumf",
      runicPower: "Moc Runiczna",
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
        ? `${pools.energy} +${rule.gain?.energy ?? 0} ${
            rule.missing ? `przez ${rule.missing} tury` : "co turę"
          }`
        : NOTHING;
    const { values } = answerStep(participant, facts, rule.id, yes);
    return (
      editedFields(values)
        .map(([key, value]) => {
          const field = key as PoolField;
          return `${pools[field]} +${value - (facts.current[field] ?? 0)}`;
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
