/**
 * Why: the Kraina Bogów pick: its options with their handbook text, and storing the pick for derivation.
 * Use in: the creation wizard and the sheet. Keep out: the blessings' effects (handbook grants).
 */
import {
  ZANDALARI_LOA_CHOICE_KEY,
  ZANDALARI_LOA_IDS,
  type ZandalariLoaId,
  isZandalariLoaId,
} from "@/domain/character/zandalariLoaIds";
import { ruleList } from "@/lib/handbookRules";
import type { Character } from "@/types/character";

export type { ZandalariLoaId } from "@/domain/character/zandalariLoaIds";

export interface ZandalariLoaInfo {
  id: ZandalariLoaId;
  name: string;
  title: string;
  /** The blessing, as the handbook prints it. */
  text: string;
}

/** The blessings listed by "Kraina Bogów": "- Pa’ku, Mistrzyni Wiatrów – …". */
const BLESSINGS = ruleList(
  "ability:plemiona_trolli_trolle_zandalari:kraina_bogow",
).map(({ name: heading, text }) => {
  const [name = "", title = ""] = heading.split(", ");
  return { id: name.toLowerCase().replace("’", ""), name, title, text };
});

export const ZANDALARI_LOA: readonly ZandalariLoaInfo[] = ZANDALARI_LOA_IDS.map(
  (id) => {
    const blessing = BLESSINGS.find((candidate) => candidate.id === id);
    if (!blessing) throw new Error(`No handbook blessing for Loa ${id}`);
    return { ...blessing, id };
  },
);

export const ZANDALARI_LOA_BY_ID = Object.fromEntries(
  ZANDALARI_LOA.map((loa) => [loa.id, loa]),
) as Record<ZandalariLoaId, ZandalariLoaInfo>;

export const isZandalariCharacter = (character: Pick<Character, "raceId">) =>
  character.raceId === "race:trolle_zandalari";

export const getZandalariLoa = (
  character: Pick<Character, "grantChoices" | "raceCreationChoices">,
): ZandalariLoaId | null => {
  const pick =
    character.grantChoices[ZANDALARI_LOA_CHOICE_KEY] ??
    character.raceCreationChoices.zandalariLoa;
  return isZandalariLoaId(pick) ? pick : null;
};

/** Sets or clears the handbook choice. Earlier saves may carry the pick in the race choices. */
export const setZandalariLoa = (
  character: Character,
  loaId: ZandalariLoaId | null,
): Character => {
  if (!isZandalariCharacter(character)) return character;
  if (getZandalariLoa(character) === loaId) return character;

  const grantChoices = { ...character.grantChoices };
  if (loaId) grantChoices[ZANDALARI_LOA_CHOICE_KEY] = loaId;
  else delete grantChoices[ZANDALARI_LOA_CHOICE_KEY];

  const { zandalariLoa: _legacy, ...raceCreationChoices } =
    character.raceCreationChoices;
  return { ...character, grantChoices, raceCreationChoices };
};
