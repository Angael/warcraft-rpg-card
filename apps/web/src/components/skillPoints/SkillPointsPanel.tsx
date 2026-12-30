/**
 * Why: connects the PU settlement view (PuBreakdownView) to the store: pools from calculatePuPools
 * and calculateAbilityPuPools, the paid /
 * free item lists from calculateComputedPUSpending, and the basic-pool allocation per basic skill.
 * Use in: PuBreakdownDialog only (the "Rozliczenie PU" dialog). Sheet pages don't show PU tiles any more;
 * unspent PU surface in the floating PuDock instead.
 * Keep out: PU maths (src/lib/puSpending.ts), layout (PuBreakdownView).
 */
import { abilityPoolViews } from "@/lib/abilityPoolViews";
import { formatPu } from "@/lib/formatPu";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import {
  calculateAbilityPuPools,
  calculateComputedPUSpending,
  calculatePuPools,
} from "@/lib/puSpending";
import { getSkillReferenceByKey } from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { CHARACTERISTIC_NAMES } from "@/types/enums";
import { useMemo } from "react";
import { ExtraPuList } from "./ExtraPuList";
import { PuBreakdownView, type PuLineView } from "./PuBreakdownView";

const skillName = (skillKey: string) =>
  getSkillReferenceByKey(skillKey)?.name ?? skillKey;

export function SkillPointsPanel() {
  const character = useCharacterStore((state) => state.character);
  const addExtraPu = useCharacterStore((state) => state.addExtraPu);
  const updateExtraPu = useCharacterStore((state) => state.updateExtraPu);
  const removeExtraPu = useCharacterStore((state) => state.removeExtraPu);

  const { pools, abilityPools, paid, free } = useMemo(() => {
    const pools = calculatePuPools(character);
    const abilityPools = abilityPoolViews(calculateAbilityPuPools(character));
    const { details } = calculateComputedPUSpending(character);

    // Basic skills draw from the basic pool first (alphabetical, like the engine), the rest from general PU.
    let basicLeft = pools.basic.total;
    const basicSplit = new Map<string, { basic: number; general: number }>();
    for (const skill of details.skills
      .filter((entry) => entry.paidCost > 0 && entry.category === "basic")
      .sort((a, b) => a.skillKey.localeCompare(b.skillKey))) {
      const fromBasic = Math.min(basicLeft, skill.paidCost);
      basicSplit.set(skill.skillKey, {
        basic: fromBasic,
        general: skill.paidCost - fromBasic,
      });
      basicLeft -= fromBasic;
    }

    const paid: PuLineView[] = [
      ...details.characteristics
        .filter((entry) => entry.paidCost > 0)
        .map((entry) => ({
          key: `char-${entry.characteristicKey}`,
          kind: "Cecha",
          name: `${
            CHARACTERISTIC_NAMES[
              entry.characteristicKey as keyof typeof CHARACTERISTIC_NAMES
            ] ?? entry.characteristicKey
          } (rozwój ${entry.development})`,
          cost: `${entry.paidCost} PU`,
        })),
      ...details.skills
        .filter((entry) => entry.paidCost > 0)
        .map((entry) => {
          const split = basicSplit.get(entry.skillKey);
          const cost = split
            ? [
                split.basic > 0 ? `${split.basic} podst.` : null,
                split.general > 0 ? `${split.general} PU` : null,
              ]
                .filter(Boolean)
                .join(" + ")
            : `${entry.paidCost} PU`;
          return {
            key: `skill-${entry.skillKey}`,
            kind: "Umiejętność",
            name: `${skillName(entry.skillKey)} (${entry.rank})`,
            cost,
            tone: split ? ("success" as const) : undefined,
          };
        }),
      ...details.abilities
        .filter((entry) => entry.paidCost > 0)
        .map((entry) => ({
          key: `ability-${entry.abilityKey}`,
          kind: "Zdolność",
          name: entry.name,
          cost: [
            entry.restrictedCost > 0
              ? `${formatPu(entry.restrictedCost)} z puli`
              : null,
            entry.paidCost > entry.restrictedCost
              ? `${formatPu(entry.paidCost - entry.restrictedCost)} PU`
              : null,
          ]
            .filter(Boolean)
            .join(" + "),
          tone: entry.restrictedCost > 0 ? ("magic" as const) : undefined,
        })),
      ...details.alchemyRecipes
        .filter((entry) => entry.paidCost > 0 || entry.restrictedCost > 0)
        .map((entry) => ({
          key: `recipe-${entry.recipeId}`,
          kind: "Receptura",
          name: entry.name,
          cost: [
            entry.restrictedCost > 0
              ? `${entry.restrictedCost} PU alchemii`
              : null,
            entry.paidCost > 0 ? `${entry.paidCost} PU` : null,
          ]
            .filter(Boolean)
            .join(" + "),
          tone: "accent" as const,
        })),
    ];

    const free: PuLineView[] = [
      ...details.skills
        .filter(
          (entry) =>
            entry.rank > 0 &&
            entry.paidCost === 0 &&
            entry.grantedRank >= entry.rank,
        )
        .map((entry) => ({
          key: `skill-${entry.skillKey}`,
          kind: "Umiejętność",
          name: `${skillName(entry.skillKey)} (${entry.rank})`,
          cost: "darmowe",
          tone: "success" as const,
        })),
      ...details.abilities
        .filter((entry) => entry.paidCost === 0 && entry.granted)
        .map((entry) => ({
          key: `ability-${entry.abilityKey}`,
          kind: "Zdolność",
          name: entry.name,
          cost: "darmowe",
          tone: "success" as const,
        })),
      ...details.alchemyRecipes
        .filter((entry) => entry.isFree)
        .map((entry) => ({
          key: `recipe-${entry.recipeId}`,
          kind: "Receptura",
          name: entry.name,
          cost: "0 PU",
          tone: "success" as const,
        })),
    ];

    return { pools, abilityPools, paid, free };
  }, [character]);

  return (
    <PuBreakdownView
      general={pools.general}
      basic={pools.basic}
      abilityPools={abilityPools}
      generalHint={GAME_TOOLTIPS.puOgolne}
      basicHint={GAME_TOOLTIPS.puPodstawowe}
      paid={paid}
      free={free}
      extra={
        <ExtraPuList
          entries={character.extraPu}
          onAdd={addExtraPu}
          onUpdate={updateExtraPu}
          onRemove={removeExtraPu}
        />
      }
    />
  );
}
