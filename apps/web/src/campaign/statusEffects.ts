/** Present campaign adjustments through the sheet's normal modifier breakdown.
 * Used only when rendering combat stats. Keep the original character for storage and edits. */
import type { Character } from "@/types/character";
import type { EngineModifier } from "@/types/modifiers";
import type { CampaignStatus, StatusStat } from "@wrpg/campaign";

export const STATUS_LABELS: Record<StatusStat, string> = {
  armor: "Pancerz",
  speed: "Szybkość",
  resistance: "Odporność na magię",
};

export function statusView(
  character: Character,
  statuses: readonly CampaignStatus[] = [],
): Character {
  const changes: EngineModifier[] = [];
  for (const { id, name, effect } of statuses) {
    if (!effect) continue;
    changes.push({
      id: `status:${id}`,
      target: { kind: effect.stat },
      amount: effect.amount,
      source: "gm",
      label: name,
      temporary: true,
      freeFromGm: true,
    });
  }
  return changes.length
    ? { ...character, modifiers: [...(character.modifiers ?? []), ...changes] }
    : character;
}
