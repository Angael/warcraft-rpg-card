/**
 * Why: turns an engine ability (#35, `DerivedAbility` from deriveFromV1) into what an ability card
 * shows: the effective name, mechanics chips and per-source modification notes. Text comes from
 * the handbook data plus notes, never from v1 `replaceText`-style writes or cooldowns parsed from
 * descriptions.
 * Use in: AbilitiesTable and BattleTab (via AbilityList/AbilityCard).
 * Keep out: store writes, Mantine, rule data.
 */
import type { DerivedAbility } from "@/domain/engine/derive";
import { sourceLabel } from "@/domain/engine/fromV1";
import type { ChanceBonus } from "@/lib/formula";
import type {
  AbilityMechanics,
  AbilityMechanicsOp,
  ResourceId,
  TimeUnit,
} from "@wrpg/handbook";

const RESOURCE_LABELS: Record<ResourceId, string> = {
  energy: "Energia",
  rage: "Furia",
  stamina: "Kondycja",
  health: "Zdrowie",
  preparation: "Przygotowanie",
  triumph: "Triumf",
  runicPower: "Moc Runiczna",
  vengeance: "Pomsta",
  scrap: "Złom",
  soulShard: "Odłamek Duszy",
  comboPoints: "Punkty Kombinacji",
};

const UNIT_LABELS: Record<TimeUnit, string> = {
  turn: "tur",
  minute: "min",
  hour: "godz.",
  day: "dni",
};

export interface MechanicsChip {
  key: string;
  label: string;
  value: string;
}

/** Chips for the effective mechanics (cost, cast time, cooldown, range). */
export const mechanicsChips = (
  mechanics: AbilityMechanics | undefined,
): MechanicsChip[] => {
  if (!mechanics) return [];
  const chips: MechanicsChip[] = [];
  if (mechanics.cost) {
    chips.push({
      key: "cost",
      label: "Koszt",
      value: mechanics.cost.length
        ? mechanics.cost
            .map((part) => `${part.amount} ${RESOURCE_LABELS[part.resource]}`)
            .join(", ")
        : "brak",
    });
  }
  const cast = mechanics.castTime;
  if (cast) {
    chips.push({
      key: "castTime",
      label: "Rzucanie",
      value:
        "free" in cast
          ? "darmowe"
          : "turns" in cast
            ? `${cast.turns} ${cast.turns === 1 ? "tura" : "tury"}`
            : `${cast.minutes} min`,
    });
  }
  if (mechanics.cooldown) {
    chips.push({
      key: "cooldown",
      label: "Odnowienie",
      value: `raz na ${mechanics.cooldown.every} ${UNIT_LABELS[mechanics.cooldown.unit]}`,
    });
  }
  if (mechanics.range) {
    const { base, scale } = mechanics.range;
    chips.push({
      key: "range",
      label: "Zasięg",
      value: scale
        ? `${base} j. (+${scale.add}/${scale.per} ${scale.characteristic})`
        : `${base} j.`,
    });
  }
  return chips;
};

const opText = (op: AbilityMechanicsOp): string => {
  const signed = (n: number) => (n >= 0 ? `+${n}` : String(n));
  switch (op.op) {
    case "setCost":
      return op.amount === 0
        ? `bez kosztu ${RESOURCE_LABELS[op.resource]}`
        : `koszt ${op.amount} ${RESOURCE_LABELS[op.resource]}`;
    case "addCost":
      return `${signed(op.amount)} ${RESOURCE_LABELS[op.resource]}`;
    case "setCooldown":
      return op.cooldown
        ? `raz na ${op.cooldown.every} ${UNIT_LABELS[op.cooldown.unit]}`
        : "bez odnowienia";
    case "addCooldown":
      return `odnowienie ${signed(op.every)}`;
    case "setRange":
      return `zasięg ${op.base} j.`;
    case "addRange":
      return `zasięg ${signed(op.amount)} j.`;
    case "setCastTime":
      return "free" in op.castTime
        ? "rzucanie darmowe"
        : "turns" in op.castTime
          ? `rzucanie ${op.castTime.turns} tur`
          : `rzucanie ${op.castTime.minutes} min`;
  }
};

export interface AbilityModificationLine {
  key: string;
  source: string;
  /** "Forma Kobry; bez kosztu Energia" style summary of the ops and rename. */
  change: string;
  note?: string;
  /** Ops that could not be applied (no base value); shown so nothing is silently lost. */
  unapplied: string[];
}

export interface DerivedAbilityView {
  /** Effective name when a modification renames the ability. */
  rename?: string;
  chips: MechanicsChip[];
  modifications: AbilityModificationLine[];
  /** Owned only because v1 had it; no handbook grant gives it (#35 legacy source). */
  legacy: boolean;
  /** Book-wide chance bonuses for the card's "Szansa:" line, labelled by source. */
  chanceBonuses: ChanceBonus[];
}

export const derivedAbilityView = (
  ability: DerivedAbility,
  modifierLabels: Record<string, string> = {},
): DerivedAbilityView => {
  const renamed = [...ability.modifications]
    .reverse()
    .find((part) => part.rename)?.rename;
  return {
    ...(renamed ? { rename: renamed } : {}),
    // Mechanics chips only when something changed them: otherwise the
    // description already states the handbook values.
    chips: ability.modifications.some((part) => part.ops.length > 0)
      ? mechanicsChips(ability.mechanics)
      : [],
    modifications: ability.modifications.map((part, index) => ({
      key: `${part.sourceId}-${index}`,
      source: sourceLabel(part.sourceId, modifierLabels),
      change: [
        ...(part.rename ? [`nazwa: ${part.rename}`] : []),
        ...part.ops.filter((op) => !part.unapplied.includes(op)).map(opText),
      ].join("; "),
      ...(part.note ? { note: part.note } : {}),
      unapplied: part.unapplied.map(opText),
    })),
    legacy: ability.legacy,
    chanceBonuses: ability.chanceBonus.parts.map((part) => ({
      label: sourceLabel(part.sourceId, modifierLabels),
      amount: part.amount,
    })),
  };
};
