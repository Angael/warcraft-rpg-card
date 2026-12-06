/** Stores the Kraina Bogów pick from the wizard or sheet for handbook derivation. */
import {
  ZANDALARI_LOA_CHOICE_KEY,
  type ZandalariLoaId,
  isZandalariLoaId,
} from "@/domain/character/zandalariLoaIds";
import type { Character } from "@/types/character";

export {
  ZANDALARI_LOA_CHOICE_KEY,
  ZANDALARI_LOA_IDS,
  type ZandalariLoaId,
  isZandalariLoaId,
} from "@/domain/character/zandalariLoaIds";

export interface ZandalariLoaInfo {
  id: ZandalariLoaId;
  name: string;
  title: string;
  /** Short summary of the blessing (full text: handbook, "Kraina Bogów"). */
  summary: string;
}

export const ZANDALARI_LOA: readonly ZandalariLoaInfo[] = [
  {
    id: "rezan",
    name: "Rezan",
    title: "Loa Królów",
    summary:
      "+1 Punkt Przeznaczenia; przerzut Punktem Przeznaczenia: rzucasz 2 razy i wybierasz wynik.",
  },
  {
    id: "gonk",
    name: "Gonk",
    title: "Władca Łowów",
    summary: "Ruch +1/+1/+2. „Sztuka Przetrwania (1)”.",
  },
  {
    id: "paku",
    name: "Pa’ku",
    title: "Mistrzyni Wiatrów",
    summary: "+5 do szansy na „Unik” i „Paradę”.",
  },
  {
    id: "bwonsamdi",
    name: "Bwonsamdi",
    title: "Loa Śmierci",
    summary:
      "Przy utracie przytomności od obrażeń: dodatkowa 1 tura (raz na godzinę).",
  },
  {
    id: "torga",
    name: "Torga",
    title: "Mądry Loa Żółwi",
    summary: "3 PU na zdolności aktywne. „Koncentracja (1)”.",
  },
  {
    id: "kragwa",
    name: "Krag’wa",
    title: "Pan Żab",
    summary:
      "Energia poniżej 1/3: przywracasz 1/3 maks. Energii (raz na godzinę, akcja darmowa).",
  },
  {
    id: "akunda",
    name: "Akunda",
    title: "Loa Nowego Początku",
    summary:
      "2 PU na um. podstawowe, 2 na bitewne i 2 na zaawansowane. Nowe imię: „Akunda”.",
  },
  {
    id: "jani",
    name: "Jani",
    title: "Władca Śmieci",
    summary:
      "99–100 to krytyczny sukces. Raz na dzień możesz znaleźć tani przedmiot (SPT+10−wartość).",
  },
];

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
