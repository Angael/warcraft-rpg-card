/**
 * Why: the sheet works formulas out for the character who carries the item. That is right for weapons and gadgets,
 * but a potion counts the characteristics of the alchemist who brewed it, so its numbers need a check by the player.
 * Use in: GearRow. Own brews are not gear: they wait in the alchemy stock.
 */
import type { BackpackToken } from "@/lib/backpackNotes";
import { ruleExcerpt } from "@/lib/handbookRules";
import { CHARACTERISTICS } from "@/types/enums";
import type { GearItem } from "@/types/schemas";

export const BREWER_RULE = ruleExcerpt(
  "supplement:prawa_mikstur",
  "Jeżeli efekt mikstury zależy od Cech",
  // The joke after the rule.
  "„Prawdziwy alchemik",
);

/** The first number of a potion worked out from the carrier's characteristics; none once it is written as a number. */
export function brewerRoll(
  { type }: Pick<GearItem, "type">,
  tokens: readonly BackpackToken[],
) {
  if (type !== "potion") return null;
  for (const token of tokens) {
    // A bare "INT" in a sentence is not a roll.
    if (token.kind !== "formula" || !/\d/.test(token.segment.text)) continue;
    const { terms } = token.segment;
    // The level is not a characteristic, so it stays the carrier's.
    const characteristic = CHARACTERISTICS.find((name) =>
      terms.some((term) => term.kind === "stat" && term.token === name),
    );
    if (characteristic)
      return { start: token.start, end: token.end, characteristic };
  }
  return null;
}
