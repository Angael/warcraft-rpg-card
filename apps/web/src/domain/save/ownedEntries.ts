/**
 * Why: which handbook entries a character has (abilities, path options, talents, options picked inside a grant), and
 * the few of them the API needs to count its renewal: the API has no handbook engine, so the save's envelope names them.
 * Use in: persist.ts (`meta.renewalIds`) and the sheet's renewal (campaign/renewal). Keep out: what the rules do
 * (packages/campaign › renewalRules.ts).
 */
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { progressionOf } from "@/domain/engine/progression";
import type { Character } from "@/types/character";
import { RENEWAL_IDS } from "@wrpg/campaign";

/** A picked option of an entry is "<entry id>#<option id>", as in RENEWAL_RULES. */
const ownedEntryIds = (character: Character): Set<string> => {
  const owned = new Set([
    ...Object.keys(deriveCharacter(character).abilities),
    ...progressionOf(character).granted.map(({ entryId }) => entryId),
  ]);
  for (const [key, option] of Object.entries(character.grantChoices)) {
    const entryId = key.slice(0, key.lastIndexOf("/"));
    if (owned.has(entryId)) owned.add(`${entryId}#${option}`);
  }
  return owned;
};

/** The owned entries that the counting of renewal asks about, in a stable order. */
export const renewalIdsOf = (character: Character): string[] => {
  const owned = ownedEntryIds(character);
  return RENEWAL_IDS.filter((id) => owned.has(id));
};
