import type { AbilityMention } from "@/domain/abilities/abilityMentions";
/**
 * Why: turns an engine ability (#35, `DerivedAbility` from deriveCharacter) into what an ability card
 * shows: the effective name, the transformation's text, the stats the rules changed (cost, cast
 * time, cooldown, range: new value, handbook value, which source) and one line per source.
 * Text comes from the handbook data, never from v1 `replaceText`-style writes.
 * Use in: AbilitiesTable and BattleTab (via abilityItems → AbilityList/AbilityCard); the card puts
 * the changed values into its stat rows (./abilityText.ts).
 * Keep out: store writes, UI, rule data.
 */
import {
  type CharacterDerived,
  situationSheets,
  sourceLabel,
} from "@/domain/engine/characterDerived";
import type { DerivedAbility } from "@/domain/engine/derive";
import {
  handbookNameOf,
  handbookSchoolOf,
} from "@/domain/engine/handbookUnlocks";
import type { ChanceBonus } from "@/lib/formula";
import { plural } from "@/lib/plural";
import { signed } from "@/lib/signed";
import {
  ABILITY_VALUE_LABELS,
  type AbilityMechanics,
  type AbilityMechanicsOp,
  type AbilitySummon,
  type ResourceId,
  SITUATIONS,
  type TimeUnit,
  type WordChange,
  stripLinks,
} from "@wrpg/handbook";

/** The mechanics the engine computes, by the stat label the handbook prints for them. */
export const MECHANIC_LABELS = {
  cost: "Koszt",
  castTime: "Czas rzucania",
  cooldown: "Odnowienie",
  range: "Zasięg",
} as const;
export type MechanicField = keyof typeof MECHANIC_LABELS;
const MECHANIC_FIELDS = Object.keys(MECHANIC_LABELS) as MechanicField[];

/** Resource names in the genitive, as the handbook prints a cost ("1 Energii"). */
const RESOURCE_GENITIVE: Record<ResourceId, string> = {
  energy: "Energii",
  rage: "Gniewu",
  stamina: "Kondycji",
  health: "Życia",
  preparation: "Punktów Przygotowania",
  triumph: "Triumfu",
  runicPower: "Mocy Runicznej",
  vengeance: "Mocy Pomsty",
  scrap: "Złomu",
  soulShard: "Fragmentów Duszy",
  patronFavor: "SP",
  cosmicPower: "KM",
  voltage: "ładunki „Napięcia”",
  agilityCharge: "ładunki Zwinności",
  comboPoints: "ładunków Zabójczej Kombinacji",
};

const decimal = (n: number) => String(n).replace(".", ",");

const UNIT_FORMS: Record<TimeUnit, [string, string, string]> = {
  turn: ["turę", "tury", "tur"],
  minute: ["minutę", "minuty", "minut"],
  hour: ["godzinę", "godziny", "godzin"],
  day: ["dzień", "dni", "dni"],
};

/** One mechanic as the handbook would print it ("1 Energii", "raz na 5 tur", "0,5 tury"). */
export const formatMechanic = (
  field: MechanicField,
  mechanics: AbilityMechanics | undefined,
): string | undefined => {
  if (!mechanics || !(field in mechanics)) return undefined;
  switch (field) {
    case "cost": {
      const cost = mechanics.cost ?? [];
      return cost.length
        ? cost
            .map(
              (part) =>
                `${decimal(part.amount)} ${part.resource === "comboPoints" ? `${plural(part.amount, "ładunek", "ładunki", "ładunków")} Zabójczej Kombinacji` : RESOURCE_GENITIVE[part.resource]}`,
            )
            .join(", ")
        : "brak";
    }
    case "castTime": {
      const cast = mechanics.castTime;
      if (!cast) return undefined;
      if ("free" in cast) return "darmowe";
      if ("minutes" in cast) return `${decimal(cast.minutes)} min`;
      return `${decimal(cast.turns)} ${plural(cast.turns, "tura", "tury", "tur")}`;
    }
    case "cooldown": {
      const cooldown = mechanics.cooldown;
      if (!cooldown) return "brak";
      const [one, few, many] = UNIT_FORMS[cooldown.unit];
      return cooldown.every === 1
        ? `raz na ${one}`
        : `raz na ${decimal(cooldown.every)} ${plural(cooldown.every, one, few, many)}`;
    }
    case "range": {
      const range = mechanics.range;
      if (!range) return undefined;
      const scale = range.scale
        ? ` +${decimal(range.scale.add)}/${range.scale.per} ${range.scale.characteristic}`
        : "";
      return `${decimal(range.base)}${scale} j.`;
    }
  }
};

type MechanicOp = Exclude<AbilityMechanicsOp, { op: "addValue" | "setValue" }>;
const OP_FIELD: Record<MechanicOp["op"], MechanicField> = {
  setCost: "cost",
  addCost: "cost",
  convertCost: "cost",
  setCooldown: "cooldown",
  addCooldown: "cooldown",
  setRange: "range",
  addRange: "range",
  setCastTime: "castTime",
};

const isValueOp = (
  op: AbilityMechanicsOp,
): op is Exclude<AbilityMechanicsOp, MechanicOp> =>
  op.op === "addValue" || op.op === "setValue";

/** The stat an op changes, as its label reads in a sentence. */
const opField = (op: AbilityMechanicsOp): string =>
  (isValueOp(op)
    ? ABILITY_VALUE_LABELS[op.value][0]!
    : MECHANIC_LABELS[OP_FIELD[op.op]]
  ).toLowerCase();

/** An op in words, for the "not applied" warning only. */
const opText = (op: AbilityMechanicsOp): string => {
  switch (op.op) {
    case "setCost":
      return op.amount === 0
        ? `bez kosztu ${RESOURCE_GENITIVE[op.resource]}`
        : `koszt ${op.amount} ${RESOURCE_GENITIVE[op.resource]}`;
    case "convertCost":
      return `zamiana kosztu ${RESOURCE_GENITIVE[op.from]} na koszt ${RESOURCE_GENITIVE[op.to]}`;
    case "addCost":
      return `koszt ${signed(op.amount)} ${RESOURCE_GENITIVE[op.resource]}`;
    case "setCooldown":
      return `odnowienie ${formatMechanic("cooldown", { cooldown: op.cooldown ?? undefined })}`;
    case "addCooldown":
      return `odnowienie ${signed(op.every)}`;
    case "setRange":
      return `zasięg ${op.base} j.`;
    case "addRange":
      return `zasięg ${signed(op.amount)} j.`;
    case "setCastTime":
      return `czas rzucania ${formatMechanic("castTime", { castTime: op.castTime })}`;
    case "addValue":
      return `${opField(op)} +${op.formula}`;
    case "setValue":
      return `${opField(op)} ${op.formula}`;
  }
};

/** A stat the engine knows for this ability; `changed` when a modification moved it. */
export interface MechanicStat {
  field: MechanicField | "value";
  label: string;
  /** Effective value, handbook wording. */
  value: string;
  changed?: {
    /** The handbook value, when it had one. */
    was?: string;
    /** Labels of the sources that changed it, in apply order. */
    sources: string[];
  };
}

export interface AbilityModificationLine {
  key: string;
  source: string;
  /** A path renamed the ability: the handbook name (when known) and the new one. */
  rename?: { from?: string; to: string };
  /** Stats it changed, lower case ("koszt", "odnowienie"). */
  fields: string[];
  note?: string;
  /** Ops that could not be applied (no base value); shown so nothing is silently lost. */
  unapplied: string[];
}

/** A stat in one situation: a new value, or for the chance the change alone. */
export interface OtherwiseStat {
  label: string;
  value?: string;
  change?: number;
  from?: string;
}

export interface DerivedAbilityView {
  missingGear?: CharacterDerived["missingGear"][string];
  /** Effective name when a modification renames the ability. */
  rename?: string;
  /** The ability's prose when a transformation replaced it. */
  text?: string;
  /** Words of the text and the stat lines that are different for this character (domain/abilities/changedText.ts). */
  words?: readonly WordChange[];
  /** Whom it calls in place of the printed creatures. */
  summons?: readonly AbilitySummon[];
  /** Every mechanic the engine knows (handbook or modification), changed ones marked. */
  stats: MechanicStat[];
  modifications: AbilityModificationLine[];
  /** Owned only because v1 had it; no handbook grant gives it (#35 legacy source). */
  legacy: boolean;
  /** Labels of the sources that took it away or refunded its book. */
  lostBy?: string[];
  /** Bought from a circle that is closed now ("Krąg III"). */
  closedCircle?: string;
  /** Book-wide chance bonuses for the card's "Szansa:" line, labelled by source. */
  chanceBonuses: ChanceBonus[];
  /** A stance or another temporary bonus changes the chance now. */
  chanceChanged?: boolean;
  /** The level it was gained at and the advances since; no level while the player has not said it. */
  gainedAt?: number;
  advances?: number;
  isBought?: boolean;
  /** What a stat is in some situations, by its label in lower case ("szansa", "obrażenia"). */
  otherwise?: Record<string, OtherwiseStat[]>;
}

/** The chance bonuses an ability would have once bought, so its price tag shows the chance the player will get. */
export const offeredChanceBonuses = (
  abilityId: string,
  derived: CharacterDerived,
): ChanceBonus[] => {
  if (!abilityId.startsWith("ability:")) return [];
  const book = handbookSchoolOf(abilityId);
  return [
    ...derived.abilityChance.parts,
    ...((book && derived.schoolChance[book]?.parts) || []),
  ].map(({ sourceId, amount }) => ({
    label: sourceLabel(sourceId, derived.modifierLabels),
    amount,
  }));
};

export const derivedAbilityView = (
  ability: DerivedAbility,
  modifierLabels: Record<string, string> = {},
  /** What the character's other entries say about it (abilityMentions). */
  mentions: readonly AbilityMention[] = [],
): DerivedAbilityView => {
  const label = (sourceId: string) => sourceLabel(sourceId, modifierLabels);
  const renamed = [...ability.modifications]
    .reverse()
    .find((part) => part.rename)?.rename;
  const baseName = ability.handbookId
    ? handbookNameOf(ability.handbookId)
    : undefined;

  const changedBy = new Map<MechanicField, string[]>();
  for (const part of ability.modifications) {
    for (const op of part.ops) {
      if (part.unapplied.includes(op) || isValueOp(op)) continue;
      const field = OP_FIELD[op.op];
      const sources = changedBy.get(field) ?? [];
      if (!sources.includes(label(part.sourceId)))
        sources.push(label(part.sourceId));
      changedBy.set(field, sources);
    }
  }
  const stats = MECHANIC_FIELDS.flatMap((field): MechanicStat[] => {
    const value = formatMechanic(field, ability.mechanics);
    const was = formatMechanic(field, ability.baseMechanics);
    const sources = changedBy.get(field);
    // A removed cooldown ("bez odnowienia") leaves no key behind.
    const known =
      value ?? (sources && field === "cooldown" ? "brak" : undefined);
    if (known === undefined) return [];
    const changed = sources && known !== was;
    return [
      {
        field,
        label: MECHANIC_LABELS[field],
        value: known,
        ...(changed ? { changed: { ...(was ? { was } : {}), sources } } : {}),
      },
    ];
  });

  for (const { label: name, value, was, sourceIds } of ability.values ?? [])
    stats.push({
      field: "value",
      label: name,
      value: stripLinks(value),
      changed: { was: stripLinks(was), sources: sourceIds.map(label) },
    });
  const wordsOfRule = new Map(mentions.map((it) => [it.ruleId, it]));
  const curated = new Set(ability.modifications.map(({ ruleId }) => ruleId));

  return {
    ...(renamed ? { rename: renamed } : {}),
    ...(ability.text ? { text: ability.text } : {}),
    stats,
    modifications: [
      ...ability.modifications.map((part, index) => {
        const fields = [
          ...new Set(
            part.ops.filter((op) => !part.unapplied.includes(op)).map(opField),
          ),
        ];
        // A change that is only numbers borrows the words of its rule, which often say more.
        const note =
          part.note ??
          (part.rename || part.text
            ? undefined
            : wordsOfRule.get(part.ruleId)?.text);
        return {
          key: `${part.sourceId}-${index}`,
          source: label(part.sourceId),
          ...(part.rename
            ? {
                rename: {
                  ...(baseName ? { from: baseName } : {}),
                  to: part.rename,
                },
              }
            : {}),
          fields,
          ...(note ? { note } : {}),
          unapplied: part.unapplied.map(opText),
        };
      }),
      ...mentions
        .filter(({ ruleId }) => !curated.has(ruleId))
        .map(({ ruleId, source, text }) => ({
          key: ruleId,
          source,
          fields: [],
          note: text,
          unapplied: [],
        })),
    ],
    legacy: ability.legacy,
    isBought: ability.bought,
    ...(ability.gainedAt === undefined
      ? {}
      : { gainedAt: ability.gainedAt, advances: ability.advances }),
    ...(ability.lost?.length ? { lostBy: ability.lost.map(label) } : {}),
    chanceBonuses: ability.chanceBonus.parts.map((part) => ({
      label: label(part.sourceId),
      amount: part.amount,
    })),
  };
};

/** What the text needs to say which "Awanse" work; nothing while the purchase level is unknown. */
export const advancesOfView = (
  view: Pick<DerivedAbilityView, "gainedAt" | "advances"> | undefined,
) =>
  view?.gainedAt === undefined
    ? undefined
    : { from: view.gainedAt, count: view.advances ?? 0 };

/** The stats of an ability that are different in some situation the character has a rule for ("w nocy"). */
export const situationalStats = (
  derived: CharacterDerived,
  abilityId: string,
): Record<string, OtherwiseStat[]> | undefined => {
  const now = derived.abilities[abilityId];
  if (!now) return undefined;
  const result: Record<string, OtherwiseStat[]> = {};
  const add = (stat: string, line: OtherwiseStat) => {
    result[stat.toLowerCase()] = [...(result[stat.toLowerCase()] ?? []), line];
  };
  const statsNow = derivedAbilityView(now, derived.modifierLabels).stats;
  for (const { situation, derived: sheet } of situationSheets(derived)) {
    const then = sheet.abilities[abilityId];
    if (!then) continue;
    const label = SITUATIONS[situation];
    const change = then.chanceBonus.total - now.chanceBonus.total;
    if (change)
      add("szansa", {
        label,
        change,
        from: then.chanceBonus.parts
          .filter(
            ({ sourceId, amount }) =>
              !now.chanceBonus.parts.some(
                (part) => part.sourceId === sourceId && part.amount === amount,
              ),
          )
          .map(
            ({ sourceId, amount }) =>
              `${sourceLabel(sourceId, derived.modifierLabels)} ${signed(amount)}`,
          )
          .join(", "),
      });
    const statsThen = derivedAbilityView(then, derived.modifierLabels).stats;
    for (const stat of new Set(
      [...statsNow, ...statsThen].map(({ label: name }) => name),
    )) {
      const before = statsNow.find((it) => it.label === stat);
      const after = statsThen.find((it) => it.label === stat);
      const value = after?.value ?? before?.changed?.was;
      if (!value || value === before?.value) continue;
      const from = after?.changed?.sources
        .filter((source) => !before?.changed?.sources.includes(source))
        .join(", ");
      add(stat, { label, value, ...(from ? { from } : {}) });
    }
  }
  return Object.keys(result).length ? result : undefined;
};
