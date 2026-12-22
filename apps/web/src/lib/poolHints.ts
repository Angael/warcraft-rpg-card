/**
 * Why: the handbook text behind the Energia and Gniew bars, the same on the sheet and on the campaign's screens.
 * Use in: SidebarResourcesPanel and campaign/characterResources.ts. Keep out: numbers and names of the bars.
 */
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { handbookNameOf } from "@/domain/engine/handbookUnlocks";
import type { Character } from "@/types/character";
import { isRageName } from "@wrpg/campaign";
import { GAME_TOOLTIPS } from "./gameTooltips";

export const poolHints = (
  character: Character,
): { main: string; second: string } => {
  const { energia, gniew } = GAME_TOOLTIPS;
  const isRage = isRageName(character.resources.energyName);
  const { secondPool } = deriveCharacter(character).resources;
  if (!secondPool)
    return { main: isRage ? `${energia}\n\n${gniew}` : energia, second: "" };
  return {
    main: isRage ? gniew : energia,
    second: `${isRage ? energia : gniew}\n\n${
      handbookNameOf(secondPool.entryId) ?? secondPool.name
    }, maksimum: ${secondPool.formula}`,
  };
};
