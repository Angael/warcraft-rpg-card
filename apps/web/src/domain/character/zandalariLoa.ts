/**
 * Why: a Zandalari Troll picks one Loa in "Kraina Bogów" (handbook ability
 * `ability:plemiona_trolli_trolle_zandalari:kraina_bogow`, choice `loa`). v1 stores
 * the pick by id and applies the parts it has a grant kind for, under one ledger
 * source so a changed pick undoes the old one.
 * Use from: the creation wizard, the sheet's Loa prompt, the store, and
 * `inputsFromV1Character` (maps the pick to the engine's grantChoices key).
 * Keep out: other races' choices; effects v1 has no grant kind for stay as text.
 */
import { applyDerivedFields } from "@/domain/character/persistence";
import type { ZandalariLoaId } from "@/domain/character/zandalariLoaIds";
import { applyUnifiedGrantEffectsToCharacter } from "@/lib/grants/applyUnifiedEffects";
import { applyGrantBundle } from "@/lib/grants/engine";
import { rollbackCharacterGrantSource } from "@/store/characterStore.helpers";
import type { Character } from "@/types/character";
import { RACE_ID } from "@/types/enums";
import type { UnifiedGrantEffects } from "@/types/grants/unified";
import { produce } from "immer";

export {
  ZANDALARI_LOA_CHOICE_KEY,
  ZANDALARI_LOA_IDS,
  type ZandalariLoaId,
  isZandalariLoaId,
} from "@/domain/character/zandalariLoaIds";

/** Ledger source of the Loa blessing; rolled back when the pick changes. */
export const ZANDALARI_LOA_SOURCE_ID = `race:${RACE_ID.trolle_zandalari}:loa`;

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

/**
 * The parts of each blessing v1 has a grant kind for. Gonk/Torga skills match
 * the handbook grants the engine reads; Rezan's destiny point is v1-only (the
 * engine has no resource grants yet). Pa'ku's +5 chance is left out on purpose:
 * the engine has no chance grant, so shadow compare would report it.
 */
export const zandalariLoaEffects = (
  loaId: ZandalariLoaId,
): UnifiedGrantEffects => {
  switch (loaId) {
    case "gonk":
      return { skillRanks: [{ skillKey: "sztuka-przetrwania", rank: 1 }] };
    case "torga":
      return { skillRanks: [{ skillKey: "koncentracja", rank: 1 }] };
    case "rezan":
      return { resourceMaxBonuses: { destinyPoints: 1 } };
    default:
      return {};
  }
};

export const isZandalariCharacter = (character: Pick<Character, "raceId">) =>
  character.raceId === RACE_ID.trolle_zandalari;

/** Undoes the skill ranks a source raised, back to the rank before it (or the next grant). */
const rollbackSourceSkillRanks = (
  character: Character,
  sourceId: string,
): Character => {
  const ledger = character.grantLedger;
  return produce(character, (draft) => {
    for (const [skillKey, sourceMap] of Object.entries(
      ledger.skillRankGrantsByKey,
    )) {
      if (!sourceMap || !(sourceId in sourceMap)) continue;
      const granted = sourceMap[sourceId] ?? 0;
      if ((draft.skills[skillKey]?.rank ?? 0) !== granted) continue;
      const others = Object.entries(sourceMap)
        .filter(([id]) => id !== sourceId)
        .map(([, rank]) => rank);
      const previous =
        ledger.skillPreviousRanksBySource[sourceId]?.[skillKey] ?? 0;
      const next = Math.max(previous, ...others, 0);
      if (next <= 0) delete draft.skills[skillKey];
      else draft.skills[skillKey] = { rank: next };
    }
  });
};

/** Sets (or clears, with null) the Loa pick, undoing the old blessing's grants first. */
export const setZandalariLoa = (
  character: Character,
  loaId: ZandalariLoaId | null,
): Character => {
  if (!isZandalariCharacter(character)) return character;
  if ((character.raceCreationChoices.zandalariLoa ?? null) === loaId) {
    return character;
  }
  // v1 keeps the destiny maximum as a plain number; move it with the grant so
  // normalisation does not clamp the granted point away.
  const oldDestiny =
    character.grantLedger.resourceMaxBonuses.destinyPoints?.[
      ZANDALARI_LOA_SOURCE_ID
    ] ?? 0;
  const newDestiny = loaId
    ? (zandalariLoaEffects(loaId).resourceMaxBonuses?.destinyPoints ?? 0)
    : 0;
  let next = rollbackSourceSkillRanks(character, ZANDALARI_LOA_SOURCE_ID);
  next = rollbackCharacterGrantSource(next, ZANDALARI_LOA_SOURCE_ID);
  if (loaId) {
    const base = zandalariLoaEffects(loaId);
    const current = next;
    const effects: UnifiedGrantEffects = {
      ...base,
      skillRanks: base.skillRanks?.map((grant) => ({
        ...grant,
        previousRank: current.skills[grant.skillKey]?.rank ?? 0,
      })),
    };
    next = applyUnifiedGrantEffectsToCharacter(
      next,
      effects,
      ZANDALARI_LOA_SOURCE_ID,
    );
    next = {
      ...next,
      grantLedger: applyGrantBundle(next.grantLedger, {
        sourceId: ZANDALARI_LOA_SOURCE_ID,
        effects,
      }),
    };
  }
  next = {
    ...next,
    resources: {
      ...next.resources,
      maxDestinyPoints: Math.max(
        0,
        next.resources.maxDestinyPoints + newDestiny - oldDestiny,
      ),
    },
    raceCreationChoices: {
      ...next.raceCreationChoices,
      zandalariLoa: loaId ?? undefined,
    },
  };
  return applyDerivedFields(next);
};
