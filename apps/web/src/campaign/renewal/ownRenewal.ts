/**
 * Why: the open character's renewal as its sheet knows it: the facts the shared rules count with, the rules it owns
 * with their names and handbook sentences, what the app cannot count and only reminds of, and a second pool that has
 * no place on the sheet yet.
 * Use in: RenewalDialog, FightPanel, RenewalQuestion, localTime. Keep out: the counting (packages/campaign ›
 * renewal.ts), which entries are reminders (renewalReminders.ts) and React.
 */
import { ownedEntryIds, renewalIdsOf } from "@/domain/save/ownedEntries";
import type { Character } from "@/types/character";
import {
  ENERGY_ID,
  HARPOON_ID,
  MANUAL_RENEWAL,
  POOL_IDS,
  type Participant,
  type PoolField,
  RAGE_ID,
  RENEWAL_RULES,
  RUNIC_ID,
  type RenewalFacts,
  type RenewalLine,
  type RenewalRule,
  renewalFacts,
  renewalRule,
  turnLines,
} from "@wrpg/campaign";
import { HANDBOOK_ENTRIES, type HandbookEntry } from "@wrpg/handbook";
import { EVENT_REMINDERS, MAXIMUM_REMINDERS } from "./renewalReminders";
import { entrySentences, renewalSentences } from "./renewalText";

const entries = new Map<string, HandbookEntry>(
  [...HANDBOOK_ENTRIES].map((entry) => [entry.id, entry]),
);
const entryOf = (id: string) => entries.get(id.split("#")[0] as string);

/** "Forma Cienia", "Dary Żywiołów (Dar Ognia)". */
export const renewalName = (id: string): string => {
  if (id === MANUAL_RENEWAL) return "Własna liczba";
  if (id === ENERGY_ID) return "Zasada Energii";
  if (id === RAGE_ID) return "Zasada Gniewu";
  const name = entryOf(id)?.name ?? id;
  const variant = renewalRule(id)?.variant;
  return variant ? `${name} (${variant})` : name;
};

/** For an entry with several effects: which of its sentences speak of this one. */
const QUOTE_ABOUT: Record<string, RegExp> = {
  "creature:duchowy_smok": /do 5 tur/,
  "talent:majster:20:zasilanie_awaryjne": /kolejne 4 tury/,
  "pathOption:wojownik:wojownik_zywiolow:4:dary_zywiolow#ogien": /^Dar Ognia/,
  "pathOption:wojownik:wojownik_zywiolow:4:dary_zywiolow#woda": /^Dar Wody/,
  "ability:wielka_ksiega_grzybow:dobre_grzyby": /3 kolejnych tury/,
  "ability:ksiega_kosmosu:manipulacja_energia_prozni#wiecej":
    /dodatkowo 1 punkt/,
  "ability:ksiega_kosmosu:manipulacja_energia_prozni#mniej": /tracą 1 punkt/,
  "recipe:suplement_magicznych_wynalazkow:arkano_amplifikator_m4n4":
    /innych niż naturalna/,
  "recipe:suplement_magicznych_wynalazkow:arkano_amplifikator_m4n4#ladunki":
    /Przy 5 ładunkach/,
  "ability:cien:forma_cienia": /wstrzymuje regenerację/,
  "ability:cien:forma_cienia#pustka": /^Forma Pustki/,
  "ability:ksiega_mocy_tajemnych:portal": /nie regeneruje się/,
};

/** The handbook's sentences about the entry's resources, verbatim. */
export const renewalQuote = (id: string): string => {
  const entry = entryOf(id);
  if (!entry) return "";
  const about = QUOTE_ABOUT[id];
  return (
    about
      ? entrySentences(entry).filter((sentence) => about.test(sentence))
      : renewalSentences(entry)
  ).join(" ");
};

/** What to ask for each `use: "ask"` rule. */
export const RENEWAL_QUESTIONS: Record<
  string,
  { question: string; yes: string; no: string }
> = {
  "ability:pandareni:wielki_apetyt": {
    question: "Czy twoja postać jest teraz najedzona?",
    yes: "Tak, najedzona",
    no: "Nie, głodna",
  },
};

export interface SheetRenewal {
  facts: RenewalFacts;
  names: Record<PoolField, string>;
  /** Owned entries that give points for events or from dice: the player adds them. */
  events: string[];
  /** Owned entries that change a maximum in a way the engine does not count. */
  maxima: string[];
  /** Pools the character has by the rules, but not on the sheet. */
  missingPools: string[];
  /** The sheet's one extra place is taken by this resource. */
  extraName: string;
}

/** Paths whose warrior has Energia beside Gniew. */
export const ENERGY_BESIDE_RAGE = [
  "pathOption:wojownik:rycerz:1:swiety_wojownik",
  "pathOption:wojownik:wojownik_zywiolow:1:moc_zywiolow",
  "pathOption:wojownik:zwojownik:1:kompetencje_na_pismie",
  "pathOption:wojownik:technologiczna_piechota:1:zasilanie",
  "pathOption:wojownik:karczemny_awanturnik:1:pijak",
] as const;
/** Entries that give Gniew to a character with Energia. */
export const RAGE_BESIDE_ENERGY = [
  RAGE_ID,
  HARPOON_ID,
  "ability:ksiega_pojedynkow:temperament",
] as const;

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
        stamina: resources.stamina.current,
      },
    },
    {
      health: resources.health.max,
      energy: resources.energy.max,
      stamina: resources.stamina.max,
      preparationPoints: resources.maxPreparationPoints,
      destinyPoints: resources.maxDestinyPoints,
      ...(extraName ? { other: resources.other.max } : {}),
    },
    renewalIdsOf(character),
  ) as RenewalFacts;
  const owned = ownedEntryIds(character);
  const ownsAny = (ids: readonly string[]) => ids.some((id) => owned.has(id));
  const { pools } = facts;
  const result: SheetRenewal = {
    facts,
    names: {
      health: "Zdrowie",
      energy: resources.energyName.trim() || "Energia",
      stamina: "Kondycja",
      other: extraName || "Dodatkowy zasób",
      destinyPoints: "Przeznaczenie",
      preparationPoints: "Przygotowanie",
    },
    events: [...POOL_IDS, ...EVENT_REMINDERS].filter((id) => owned.has(id)),
    maxima: MAXIMUM_REMINDERS.filter((id) => owned.has(id)),
    missingPools: [
      ...(!pools.energy && ownsAny(ENERGY_BESIDE_RAGE) ? ["Energia"] : []),
      ...(!pools.rage && ownsAny(RAGE_BESIDE_ENERGY) ? ["Gniew"] : []),
      ...(!pools.runic && owned.has(RUNIC_ID) ? ["Moc Runiczna"] : []),
    ],
    extraName,
  };
  cache.set(character, result);
  return result;
};

/** The effects the player may switch on: their own, and those that come from others, food or items. */
export const offeredEffects = ({ ids }: RenewalFacts) => {
  const marks = RENEWAL_RULES.filter(({ use }) => use === "mark");
  const isOwn = ({ id, ownedWith }: RenewalRule) =>
    ids.has(ownedWith ?? id) || ids.has(id.split("#")[0] as string);
  return {
    own: marks.filter(isOwn),
    shared: marks.filter((rule) => rule.anyone && !isOwn(rule)),
  };
};

const signed = (amount: number) => (amount < 0 ? `−${-amount}` : `+${amount}`);

/** "Energia +2, Zdrowie −1", or "" when nothing changes. */
export const linesSummary = (
  lines: readonly RenewalLine[],
  names: Record<PoolField, string>,
): string => {
  const sums = new Map<PoolField, number>();
  for (const { field, amount } of lines)
    sums.set(field, (sums.get(field) ?? 0) + amount);
  return [...sums]
    .filter(([, sum]) => sum !== 0)
    .map(([field, sum]) => `${names[field]} ${signed(sum)}`)
    .join(", ");
};

/** One source's part: "Energia +1". */
export const lineAmount = (
  { field, amount }: RenewalLine,
  names: Record<PoolField, string>,
) => `${names[field]} ${signed(amount)}`;

/** What the coming turns give, in one line: "Energia +1, na koniec Moc Runiczna +1". */
export const turnSummary = (
  { facts, names }: Pick<SheetRenewal, "facts" | "names">,
  participant: Pick<Participant, "renewal" | "turnRenewal">,
): string => {
  const start = linesSummary(turnLines("start", participant, facts), names);
  const end = linesSummary(turnLines("end", participant, facts), names);
  return [
    start || `${names.energy} bez zmian`,
    ...(end ? [`na koniec ${end}`] : []),
  ].join(", ");
};
