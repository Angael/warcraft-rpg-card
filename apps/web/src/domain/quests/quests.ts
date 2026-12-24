/**
 * Why: the abilities that are quests ("Zadanie … Nagroda …"): what the app can count of each task, what the player
 * counts by hand, and when the quest is done. Only a done quest gives its handbook grants (domain/engine/derive.ts).
 * - a task the sheet can read (a characteristic, Szaleństwo) counts and completes by itself;
 * - a task with a number the app cannot see gets a counter for the player, and completes at its target;
 * - any other task is only marked done by hand (the ability's note is the place for its story).
 * The player's own mark (`done`) always wins over the count. The "Zielarz" quests have none: the one counter of
 * Preparation Points spent on Herbalizm (`alchemy.herbalismPrepSpentTotal`) says which are done, here and on the
 * alchemy page. They belong to a character with „Doświadczenie Polowe” (domain/engine/derive.ts).
 * Use in: derive(), the store actions and components/abilities/QuestTracker.tsx.
 * Keep out: quest texts (the handbook has them) and React.
 */
import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import { HERBALISM_QUESTS } from "@/domain/alchemy/handbookAlchemy";
import { setAlchemyHerbalismPrepSpentTotal } from "@/domain/character/mutations/alchemy";
import type { DerivedCharacter } from "@/domain/engine/derive";
import type { Character } from "@/types/character";
import type { Characteristic } from "@/types/enums";

/** What a character keeps of a quest: the player's counters, in step order, and their own mark. */
export interface QuestRecord {
  counts?: number[];
  done?: boolean;
}

export type QuestRecords = Record<string, QuestRecord>;

type SheetSource =
  | { kind: "stat"; stat: Characteristic }
  | { kind: "owned"; abilityIds: readonly string[] }
  | { kind: "level" }
  | { kind: "madness" }
  | { kind: "herbalism" };

interface StepRule {
  label: string;
  target: number;
  /** Absent: the player counts it. */
  from?: SheetSource;
  /** One counter for several quests: whose record holds it, and how far it goes (the highest target). */
  shared?: { id: string; max: number };
}

// By hand: the book's spells are recipes, which the sheet does not sell, so it cannot see their PU.
const inEnchanting = (target: number): StepRule => ({
  label: "PU wydane na Zaklinanie",
  target,
  shared: { id: "ability:ksiega_zaklinania:zaklinacz_adept", max: 10 },
});

const STEPS: Readonly<Record<string, readonly StepRule[]>> = {
  "pathOption:szaman:elementalista_kregu_ziemi:1:stroz_rownowagi": [
    { label: "Pokłony", target: 4 },
  ],
  "pathOption:czarnoksieznik:czarnoksieznik_czarnego_zniwa:16:loza_mrocznych_magow":
    [{ label: "Spotkania Loży", target: 5 }],
  "pathOption:mag:alchemik:1:kunsztowne_mikstury": [
    { label: "Wykonane mikstury", target: 20 },
  ],
  "pathOption:mag:alchemik:4:magiczne_przedawkowanie": [
    { label: "Efekty niepożądane", target: 3 },
  ],
  "talent:lotr:5:czesty_konsument": [{ label: "Wypite mikstury", target: 10 }],
  "ability:ksiega_inskrypcji:tajemnica_dalaranu": [
    { label: "Stworzone zwoje", target: 10 },
  ],
  "ability:ksiega_zaklinania:mistrzostwo_magicznego_fachu": [
    { label: "Zaklęte przedmioty", target: 5 },
    { label: "Odczarowane przedmioty", target: 5 },
  ],
  "pathOption:czarnoksieznik:lamacz_umyslow:22:mroczna_triada": [
    { label: "Szaleństwo", target: 99, from: { kind: "madness" } },
  ],
  "pathOption:mag:mag_dalaranu:21:arcymag": [
    { label: "INT", target: 40, from: { kind: "stat", stat: "INT" } },
    { label: "CHA", target: 40, from: { kind: "stat", stat: "CHA" } },
  ],
  "pathOption:majster:gnomia_inzynieria:21:mistrz_technologii": [
    { label: "INT", target: 40, from: { kind: "stat", stat: "INT" } },
    { label: "AGY", target: 40, from: { kind: "stat", stat: "AGY" } },
  ],
  "talent:czarnoksieznik:5:imp_onujacy_ochroniarze": [
    {
      label: "Wykupione zdolności",
      target: 3,
      from: {
        kind: "owned",
        abilityIds: [
          "ability:demonologia:przywolanie_impow",
          "ability:demonologia:demoniczna_sila",
          "ability:demonologia:imp_lozja",
        ],
      },
    },
  ],
  "ability:ksiega_zaklinania:zaklinacz_adept": [inEnchanting(3)],
  "ability:ksiega_zaklinania:zaklinacz_ekspert": [inEnchanting(5)],
  "ability:ksiega_zaklinania:zaklinacz_mistrz": [inEnchanting(8)],
  "ability:ksiega_zaklinania:zaklinacz_legenda": [
    inEnchanting(10),
    { label: "Poziom", target: 15, from: { kind: "level" } },
  ],
  ...Object.fromEntries(
    HERBALISM_QUESTS.map(({ id, target, minLevel }) => [
      id,
      [
        { label: "Herbalizm (PP)", target, from: { kind: "herbalism" } },
        ...(minLevel
          ? [{ label: "Poziom", target: minLevel, from: { kind: "level" } }]
          : []),
      ],
    ]),
  ),
};

const HERBALISM_QUEST_IDS: ReadonlySet<string> = new Set(
  HERBALISM_QUESTS.map(({ id }) => id),
);
export const isHerbalismQuest = (id: string): boolean =>
  HERBALISM_QUEST_IDS.has(id);

/** Quests with a rule above, for the test that keeps it in step with the handbook. */
export const COUNTED_QUEST_IDS: readonly string[] = Object.keys(STEPS);

export interface QuestStep {
  label: string;
  value: number;
  target: number;
  /** How far the counter goes: past the target when other quests share it; absent: no end. */
  max?: number;
  /** The player counts it; otherwise the sheet does. */
  byHand: boolean;
}

export interface QuestState {
  steps: QuestStep[];
  done: boolean;
  /** Completes by itself when every step is met. */
  completesItself: boolean;
  /** Only the count decides; there is nothing for the player to mark. */
  countOnly?: boolean;
  /** Done, but a choice in its reward still waits for a pick. */
  rewardWaits?: boolean;
}

/** What the steps are read from. */
export interface QuestFacts {
  level: number;
  madness?: number;
  /** PP spent on Herbalizm so far. */
  herbalismSpent?: number;
  quests?: QuestRecords;
}

type QuestSheet = Pick<DerivedCharacter, "characteristics" | "abilities">;

const quests = new Map<string, boolean>();

/** The entry is a quest: its grants wait until it is done. */
export const isQuest = (entryId: string): boolean => {
  const known = quests.get(entryId);
  if (known !== undefined) return known;
  const result = Boolean(handbookAbility(entryId)?.quest);
  quests.set(entryId, result);
  return result;
};

const readSheet = (
  source: SheetSource,
  facts: QuestFacts,
  sheet: QuestSheet,
): number => {
  switch (source.kind) {
    case "stat": {
      // "nie licząc ekwipunku": what items and temporary changes add is left out.
      const { total, equipment, temporary } =
        sheet.characteristics[source.stat];
      return total - equipment.total - temporary.total;
    }
    case "owned":
      return source.abilityIds.filter((id) => sheet.abilities[id]).length;
    case "level":
      return facts.level;
    case "madness":
      return facts.madness ?? 0;
    case "herbalism":
      return facts.herbalismSpent ?? 0;
  }
};

export const questState = (
  id: string,
  facts: QuestFacts,
  sheet: QuestSheet,
): QuestState => {
  const record = facts.quests?.[id];
  let handIndex = 0;
  const steps = (STEPS[id] ?? []).map(({ label, target, from, shared }) => ({
    label,
    target,
    ...(from?.kind === "herbalism" ? {} : { max: shared?.max ?? target }),
    byHand: !from || from.kind === "herbalism",
    value: from
      ? readSheet(from, facts, sheet)
      : shared
        ? (facts.quests?.[shared.id]?.counts?.[0] ?? 0)
        : (record?.counts?.[handIndex++] ?? 0),
  }));
  const met =
    steps.length > 0 && steps.every(({ value, target }) => value >= target);
  if (isHerbalismQuest(id))
    return { steps, done: met, completesItself: true, countOnly: true };
  return {
    steps,
    done: record?.done ?? met,
    completesItself: steps.length > 0,
  };
};

const handSteps = (id: string) => (STEPS[id] ?? []).filter(({ from }) => !from);

const withRecord = (
  character: Character,
  id: string,
  record: QuestRecord,
): Character => {
  const { [id]: _old, ...rest } = character.quests ?? {};
  const empty =
    record.done === undefined && !record.counts?.some((count) => count > 0);
  return { ...character, quests: empty ? rest : { ...rest, [id]: record } };
};

/** The mark after a count moved: an early one stays, unless this very change takes a met count back under its target. */
const withCounts = (
  character: Character,
  id: string,
  targets: readonly number[],
  counts: { before: readonly number[]; after: readonly number[] },
  /** The counts this record holds itself; the ones of another quest's record stay there. */
  own: number[] | undefined,
): Character => {
  const met = (values: readonly number[]) =>
    targets.every((target, i) => (values[i] ?? 0) >= target);
  const keepsMark =
    character.quests?.[id]?.done && (!met(counts.before) || met(counts.after));
  return withRecord(character, id, {
    ...(own ? { counts: own } : {}),
    ...(keepsMark ? { done: true } : {}),
  });
};

/** Sets one of the player's counters. A quest put back by hand counts again. */
export const setQuestCount = (
  character: Character,
  id: string,
  index: number,
  value: number,
): Character => {
  if (!Number.isFinite(value)) return character;
  if (isHerbalismQuest(id))
    return index === 0
      ? setAlchemyHerbalismPrepSpentTotal(character, value)
      : character;
  const steps = handSteps(id);
  const step = steps[index];
  if (!step) return character;
  const { shared } = step;
  const old = character.quests?.[shared?.id ?? id]?.counts ?? [];
  const next = Math.min(
    shared?.max ?? step.target,
    Math.max(0, Math.floor(value)),
  );
  if (!shared) {
    const before = steps.map((_, i) => old[i] ?? 0);
    const after = before.map((count, i) => (i === index ? next : count));
    const targets = steps.map(({ target }) => target);
    return withCounts(character, id, targets, { before, after }, after);
  }
  let result = character;
  for (const [questId, rules] of Object.entries(STEPS)) {
    const own = rules.find((rule) => rule.shared?.id === shared.id);
    if (!own) continue;
    result = withCounts(
      result,
      questId,
      [own.target],
      { before: old, after: [next] },
      questId === shared.id ? [next] : undefined,
    );
  }
  return result;
};

/** The player's own mark; the "Zielarz" quests have none. */
export const setQuestDone = (
  character: Character,
  id: string,
  done: boolean,
): Character =>
  !isQuest(id) || isHerbalismQuest(id)
    ? character
    : withRecord(character, id, { ...character.quests?.[id], done });

/** Records from a save, with anything malformed dropped. */
export const cleanQuestRecords = (value: unknown): QuestRecords => {
  if (typeof value !== "object" || value === null || Array.isArray(value))
    return {};
  const result: QuestRecords = {};
  for (const [id, record] of Object.entries(value)) {
    if (typeof record !== "object" || record === null) continue;
    const { counts, done } = record as Record<string, unknown>;
    const clean: QuestRecord = {};
    if (Array.isArray(counts))
      clean.counts = counts.map((count) =>
        typeof count === "number" && Number.isFinite(count)
          ? Math.max(0, Math.floor(count))
          : 0,
      );
    if (typeof done === "boolean") clean.done = done;
    if (clean.counts || clean.done !== undefined) result[id] = clean;
  }
  return result;
};
