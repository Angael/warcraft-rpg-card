/**
 * Why: the spell-card layout (AbilityCard) pulls the core stats (Szansa, Typ, Koszt, Czas rzucania,
 * Odnowienie, Zasięg) out of an ability's stat rows into a fixed side column; this sorts them, adds
 * the range unit the handbook often omits and splits a cost into one part per resource.
 * Use in: AbilityCard. Keep out: React.
 */
import {
  type AbilityTextStat,
  abilityTextView,
} from "@/components/abilities/abilityText";
import type { DerivedAbilityView } from "@/components/abilities/derivedAbilityView";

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

export const splitSpellStats = (stats: AbilityTextStat[]): SpellStats => {
  const out: SpellStats = { side: {}, rest: [] };
  for (const stat of stats) {
    const label = stat.label.toLowerCase();
    const field = FIELD_BY_LABEL[label];
    if (label === "szansa" && !out.chance) out.chance = stat;
    else if (label === "typ" && !out.type) out.type = stat;
    else if (field && !out.side[field]) out.side[field] = stat;
    else out.rest.push(stat);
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

export const isEmptyValue = (value?: string) =>
  !value || /^(brak|-|—)$/i.test(value.trim());

export type ResourceKey =
  | "energy"
  | "stamina"
  | "preparation"
  | "rage"
  | "health"
  | "triumph"
  | "other";

/** Colour per resource, matching the resource meters (Energia blue, Kondycja yellow…). */
export const RESOURCE_TONE: Record<ResourceKey, string> = {
  energy: "info",
  stamina: "warning",
  preparation: "success",
  rage: "danger",
  health: "danger",
  triumph: "magic",
  other: "magic",
};

const RESOURCE_MATCH: [ResourceKey, RegExp][] = [
  ["energy", /energi/i],
  ["stamina", /kondycj/i],
  ["preparation", /przygotowa/i],
  ["rage", /gniew/i],
  ["health", /życi|zdrow/i],
  ["triumph", /triumf/i],
];

export interface CostPart {
  /** The whole part as printed ("4 Energii"). */
  text: string;
  /** The amount alone ("4"), when the part names a known resource. */
  amount?: string;
  resource: ResourceKey;
}

/** "4 Energii, 2 Kondycji, 1 Punkt Przygotowania": one part per resource. */
export const splitCost = (value: string): CostPart[] =>
  value
    .split(/\s*,\s+|\s+(?:i|oraz)\s+/u)
    .map((text) => text.trim())
    .filter(Boolean)
    .map((text) => {
      const resource =
        RESOURCE_MATCH.find(([, re]) => re.test(text))?.[0] ?? "other";
      const amount = /^([\d\s,.+\-/A-Z]*\d[\d\s,.+\-/A-Z]*?)\s+\p{L}/u.exec(
        text,
      )?.[1];
      return {
        text,
        resource,
        ...(amount && resource !== "other" ? { amount: amount.trim() } : {}),
      };
    });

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
