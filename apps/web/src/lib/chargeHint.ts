/**
 * Why: the handbook text behind a charge's bar: the ability that gives it, in its own words.
 * Use in: SidebarResourcesPanel. Keep out: Energia and Gniew (poolHint.ts).
 */
import { ABILITY_TEXT_INDEX, stripLinks } from "@wrpg/handbook";

export const chargeHint = (entryId: string): string | undefined => {
  const entry = ABILITY_TEXT_INDEX.abilities[entryId];
  return entry && `${entry.name}\n\n${stripLinks(entry.text)}`;
};
