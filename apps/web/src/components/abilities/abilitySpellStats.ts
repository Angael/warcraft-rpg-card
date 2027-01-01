import {
  type AbilityTextStat,
  abilityTextView,
} from "@/components/abilities/abilityText";
import {
  type DerivedAbilityView,
  formatMechanic,
} from "@/components/abilities/derivedAbilityView";
import {
  type ResourceKey,
  resourceKeyOf,
} from "@/components/shared/resourceVisuals";
/**
 * Why: the spell-card layout (AbilityCard) pulls the core stats (Szansa, Typ, Koszt, Czas rzucania,
 * Odnowienie, Zasięg) out of an ability's stat rows into a fixed side column; this sorts them, adds
 * the range unit the handbook often omits and splits a cost into one part per resource.
 * Use in: AbilityCard. Keep out: React.
 */
import { costChoices, splitRepeatedCost } from "@wrpg/handbook";

export type SideField = "cost" | "castTime" | "cooldown" | "range";

/** Fixed order in the side column; the player learns where each one is. */
export const SIDE_FIELDS: { field: SideField; label: string }[] = [
  { field: "cost", label: "Koszt zdolności" },
  { field: "castTime", label: "Czas rzucania" },
  { field: "cooldown", label: "Odnowienie" },
  { field: "range", label: "Zasięg" },
];

const FIELD_BY_LABEL: Record<string, SideField> = {
  koszt: "cost",
  "czas rzucania": "castTime",
  odnowienie: "cooldown",
  zasięg: "range",
};

export interface SpellStats {
  chance?: AbilityTextStat;
  type?: AbilityTextStat;
  side: Partial<Record<SideField, AbilityTextStat>>;
  /** Everything else (Wartość, Obrażenia…), shown under the prose. */
  rest: AbilityTextStat[];
}

/** Too long for the narrow column even when wrapped. */
const LONG_SIDE_VALUE = 28;

/**
 * "2 Gniewu (gdy cel jest ogłuszony…)" → "2 Gniewu", "1 tura (aktywacja i …)" → "1 tura".
 * None when a second cost follows ("1 Energii + 1 Punkt Przygotowania"): the column shows it all.
 */
const leadOf = (value: string) =>
  /^([^,]+?)\s*(?:\((?!.*\), \d+ \p{L}+$)|;|\+\s*\d+\s+(?!Punkt)\p{L}{4,})/u.exec(
    value,
  )?.[1];

export const splitSpellStats = (stats: AbilityTextStat[]): SpellStats => {
  const out: SpellStats = { side: {}, rest: [] };
  for (const printed of stats) {
    const label = printed.label.toLowerCase();
    const field = FIELD_BY_LABEL[label];
    // Talents are printed as sentences ("brak.", "2 Energii."); "10 j." keeps its dot.
    const stat =
      label === "typ" || (field && field !== "range")
        ? { ...printed, value: printed.value.replace(/\.$/, "") }
        : printed;
    if (label === "szansa" && !out.chance) out.chance = stat;
    else if (label === "typ" && !out.type) out.type = stat;
    else if (field && !out.side[field]) {
      const choices = field === "cost" ? costChoices(stat.value) : undefined;
      if (choices) {
        out.side.cost = { ...stat, value: "Warianty", full: stat.value };
        for (const choice of choices)
          out.rest.push({
            ...stat,
            key: `${stat.key}-${choice.id}`,
            label: choice.label,
            value: formatMechanic("cost", { cost: choice.cost })!,
          });
        continue;
      }
      // A repeated cost is short in the column ("6+3", see splitCost) and worded under the prose.
      if (field === "cost" && splitRepeatedCost(stat.value)) {
        out.side.cost = { ...stat, full: stat.value };
        out.rest.push(stat);
        continue;
      }
      // A long value shows its lead in the column and its whole wording under the prose.
      const lead =
        stat.value.length > LONG_SIDE_VALUE ? leadOf(stat.value) : undefined;
      out.side[field] = lead
        ? { ...stat, value: lead, full: stat.value }
        : stat;
      if (lead) out.rest.push(stat);
    } else out.rest.push(stat);
  }
  return out;
};

/** Has a chance or one of the side stats: shown as a spell card, even when marked passive. */
export const hasSpellStats = ({ chance, side }: SpellStats) =>
  Boolean(chance) ||
  Object.values(side).some((stat) => !isEmptyValue(stat?.value));

/** A bare number or formula gets the handbook's range unit ("10" becomes "10 j."). */
export const withRangeUnit = (value: string) =>
  /\d/.test(value) && /^[\d\s,.+\-/A-Z]+$/.test(value.trim())
    ? `${value.trim()} j.`
    : value;

const COUNT_WORDS: Record<string, string> = {
  dwie: "2",
  dwa: "2",
  trzy: "3",
  cztery: "4",
  pięć: "5",
};

/** "raz na 5 tur" fits the column as "5 tur", "raz na dwie tury" as "2 tury"; the tooltip keeps the wording. */
export const shortCooldown = (value: string) =>
  value
    .replace(/^raz na (\p{L}+)(?= )/u, (whole, word: string) =>
      COUNT_WORDS[word] ? `raz na ${COUNT_WORDS[word]}` : whole,
    )
    .replace(/^raz na (?=\d)/, "");

export const isEmptyValue = (value?: string) =>
  !value || /^(brak|-|—)$/i.test(value.trim());

export interface CostPart {
  /** The whole part as printed ("4 Energii"). */
  text: string;
  /** The amount alone ("4"), when the part is only an amount of a known resource; "" when only `again` is paid. */
  amount?: string;
  /** What is paid again each turn (or for each use): "3" of "6 Energii + 3 Energii za każdą turę". */
  again?: string;
  resource: ResourceKey;
}

/** Nothing after the resource's name ("1 Punkt Przygotowania"), unlike "3 Energii za turę". */
const isPlainAmount = (text: string, amount: string) =>
  /^(?:punkt\p{L}* )?\p{L}+$/iu.test(text.slice(amount.length).trim());

const splitPlainCost = (value: string): CostPart[] =>
  value
    .split(/\s*,\s+|\s+(?:i|oraz)\s+|\s*\+\s*(?=\d+ \p{L}{3})/u)
    .map((text) => text.trim())
    .filter(Boolean)
    .map((text) => {
      const resource = resourceKeyOf(text);
      const amount = /^([\d\s,.+\-/A-Z]*\d[\d\s,.+\-/A-Z]*?)\s+\p{L}/u.exec(
        text,
      )?.[1];
      return {
        text,
        resource,
        ...(amount && resource !== "other" && isPlainAmount(text, amount)
          ? { amount: amount.trim() }
          : {}),
      };
    });

/**
 * "4 Energii, 2 Kondycji, 1 Punkt Przygotowania": one part per resource. A repeated cost joins the
 * part of its resource ("6+3"), or stands as a part of its own with only `again`.
 */
export const splitCost = (value: string): CostPart[] => {
  const repeated = splitRepeatedCost(value);
  if (!repeated) return splitPlainCost(value);
  const parts = splitPlainCost(repeated.first.replace(/\s*\+\s*(?=\d)/g, ", "));
  const again = /^\d+/.exec(repeated.again)![0];
  const resource = resourceKeyOf(repeated.again);
  const same = parts.find(
    (part) =>
      part.resource === resource &&
      // Resources without an icon of their own are told apart by name.
      (resource !== "other" ||
        repeated.again.includes(part.text.replace(/^\d+\s+/, ""))),
  );
  if (same) same.again = again;
  else parts.push({ text: repeated.again, amount: "", again, resource });
  return parts;
};

/** Card layout of an ability: a spell card unless it is a passive without a roll or core stats. */
export const isSpellAbility = (
  description: string,
  isPassive: boolean,
  derived?: DerivedAbilityView,
  isCustom = false,
) =>
  !isPassive ||
  (!isCustom &&
    hasSpellStats(
      splitSpellStats(abilityTextView(description, derived).stats),
    ));
