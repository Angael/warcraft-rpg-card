/**
 * Why: explains a resource's maximum: what its handbook formula gives this character, then every bonus with the ability, talent or change it comes from.
 * Use in: the hints of the sheet's resource bars (SidebarResourcesPanel).
 * Keep out: the maxima themselves (domain/engine/derive.ts) and the rules' texts (poolHint, gameTooltips).
 */
import {
  type CharacterDerived,
  sourceLabel,
} from "@/domain/engine/characterDerived";
import { statFormula } from "@/lib/handbookRules";
import type { StatBreakdown } from "@/lib/statBreakdowns";

type ResourceKey = keyof CharacterDerived["resources"];

const HANDBOOK_NAMES: Partial<Record<ResourceKey, string>> = {
  health: "Życie",
  energy: "Energia",
  stamina: "Kondycja",
  preparationPoints: "Punkty Przygotowania",
  destinyPoints: "Punkty Przeznaczenia",
};

/** Undefined for a resource the character does not have. */
export const maxBreakdown = (
  { resources, modifierLabels }: CharacterDerived,
  key: ResourceKey,
): StatBreakdown | undefined => {
  const resource = resources[key];
  if (!resource) return undefined;
  const { max, bonus } = resource;
  const own = "formula" in resource ? resource.formula : undefined;
  const name = HANDBOOK_NAMES[key];
  return {
    type: "formula",
    text: `Maksimum: ${own ?? (name ? statFormula(name) : "")}`,
    result: String(max),
    terms: [
      {
        kind: "bonus",
        sign: 1,
        label: "Według wzoru",
        value: max - bonus.total,
      },
      ...bonus.parts.map(({ sourceId, amount }) => ({
        kind: "bonus" as const,
        sign: amount < 0 ? (-1 as const) : (1 as const),
        label: sourceLabel(sourceId, modifierLabels),
        value: Math.abs(amount),
      })),
    ],
  };
};
