/**
 * Why: the handbook text behind the Energia and Gniew bars, the same on the sheet and on the campaign's screens.
 * Use in: SidebarResourcesPanel and campaign/characterResources.ts. Keep out: numbers and names of the bars.
 */
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { handbookNameOf } from "@/domain/engine/handbookUnlocks";
import type { Character } from "@/types/character";
import { RAGE_ID } from "@wrpg/campaign";
import { GAME_TOOLTIPS } from "./gameTooltips";

export const poolHint = (
  character: Character,
  pool: "energy" | "rage",
): string => {
  const { energia, gniew } = GAME_TOOLTIPS;
  const { resources } = deriveCharacter(character);
  const { entryId, formula } = resources[pool] ?? {};
  // „Gniew” itself counts with Energia's maximum, so without that bar its text goes along.
  const text =
    pool === "energy"
      ? energia
      : resources.energy
        ? gniew
        : `${energia}\n\n${gniew}`;
  return entryId && entryId !== RAGE_ID
    ? `${text}\n\n${handbookNameOf(entryId)}, maksimum: ${formula}`
    : text;
};
