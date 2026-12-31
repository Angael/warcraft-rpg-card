/**
 * Why: "w locie", "w ukryciu" or "przeciw Demonom" change some numbers, and the sheet cannot know when they hold. It
 * shows the usual number; this says what a stat is in every situation the character has a rule for.
 * Use in: the stats, skills, attacks and ability cards (components/shared/Otherwise).
 * Keep out: which rule holds when (@wrpg/handbook › situations, grantApplies) and React.
 */
import { signed } from "@/lib/signed";
import { SITUATIONS, type SituationId } from "@wrpg/handbook";
import {
  type CharacterDerived,
  situationSheets,
  sourceLabel,
} from "./characterDerived";
import type { Breakdown } from "./derive";

/** What a stat is in one situation. */
export interface Otherwise {
  /** "W locie". */
  label: string;
  value: string;
  /** What makes it so: "Zdolność: Forma Wrony +1". */
  from?: string;
}

/** The bonuses that count then and not now. */
const newParts = (then: Breakdown, now: Breakdown) =>
  then.parts.filter(
    ({ sourceId, amount }) =>
      !now.parts.some(
        (part) => part.sourceId === sourceId && part.amount === amount,
      ),
  );

/** Every situation in which `read` gives another number; `shown` is what the sheet says now. */
export const otherwise = (
  derived: CharacterDerived,
  read: (derived: CharacterDerived) => Breakdown | undefined,
  shown: number,
  unit = "",
  /** Situations the sheet has no total for: a character swims at another speed than it walks. */
  bonusOnly: readonly SituationId[] = [],
): Otherwise[] => {
  const now = read(derived);
  if (!now) return [];
  return situationSheets(derived).flatMap(({ situation, derived: sheet }) => {
    const then = read(sheet);
    if (!then) return [];
    const parts = newParts(then, now);
    const from = parts
      .map(
        ({ sourceId, amount }) =>
          `${sourceLabel(sourceId, derived.modifierLabels)} ${signed(amount)}`,
      )
      .join(", ");
    const isBonus = bonusOnly.includes(situation);
    const bonus = parts.reduce((sum, { amount }) => sum + amount, 0);
    if (isBonus ? !bonus : then.total === now.total) return [];
    return [
      {
        label: SITUATIONS[situation],
        value: isBonus
          ? `premia ${signed(bonus)}${unit}`
          : `${String(Math.round((shown + then.total - now.total) * 10) / 10).replace(".", ",")}${unit}`,
        ...(from ? { from } : {}),
      },
    ];
  });
};
