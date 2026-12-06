import {
  ORIGIN_ID,
  type OriginId,
  RACE_ID,
  type RaceId,
  isOriginId,
  isRaceId,
} from "@/domain/character/v1IdentityIds";

/**
 * Starting stat bonuses and skills for each race and origin.
 * Source: warcraft-rpg-9.3.0.txt (race descriptions)
 *
 * Abilities are NOT stored here — they come from raceAbilityBook.ts.
 * This file only tracks stats and skill grants.
 */
import type { SkillGrant } from "./classStartingData";

export interface RaceStartingData {
  stats: Partial<Record<string, number>>;
  skills: SkillGrant[];
}

export interface RaceEntry {
  base: RaceStartingData;
  origins: Partial<Record<OriginId, RaceStartingData>>;
}

const RACE_STARTING_DATA: Record<RaceId, RaceEntry> = {
  [RACE_ID.ludzie]: {
    base: {
      stats: { STA: 2 },
      skills: [],
    },
    origins: {
      [ORIGIN_ID.ludzie__krolestwo_stormwind]: {
        stats: { CHA: 3 },
        skills: [{ skillKey: "zbieranie-informacji", rank: 1 }],
      },
      [ORIGIN_ID.ludzie__krolestwo_kul_tiras]: {
        stats: { PER: 3 },
        skills: [{ skillKey: "zegluga", rank: 1 }],
      },
      [ORIGIN_ID.ludzie__upadle_krolestwa]: {
        stats: { SPT: 3 },
        skills: [{ skillKey: "sztuka-przetrwania", rank: 1 }],
      },
    },
  },
  [RACE_ID.krasnoludy]: {
    base: {
      stats: { STA: 4, AGY: -2 },
      skills: [],
    },
    origins: {
      [ORIGIN_ID.krasnoludy__klan_dzikiego_mlota]: {
        stats: { AGY: 3 },
        skills: [{ skillKey: "jezdziectwo", rank: 1 }],
      },
      [ORIGIN_ID.krasnoludy__klan_czarnorytnych]: {
        stats: { PER: 3 },
        skills: [{ skillKey: "majsterkowanie", rank: 1 }],
      },
      [ORIGIN_ID.krasnoludy__klan_miedziobrodych]: {
        stats: { STR: 3 },
        skills: [{ skillKey: "majsterkowanie", rank: 1 }],
      },
    },
  },
  [RACE_ID.gnomy]: {
    base: {
      stats: { INT: 2, PER: 2, STR: -2 },
      skills: [],
    },
    origins: {
      [ORIGIN_ID.gnomy__gnomy_gnomereganu]: {
        stats: { INT: 3 },
        skills: [{ skillKey: "wiedza-o-swiecie", rank: 1 }],
      },
      [ORIGIN_ID.gnomy__gnomy_mechagonu]: {
        stats: { STA: 3 },
        skills: [{ skillKey: "majsterkowanie", rank: 1 }],
      },
    },
  },
  [RACE_ID.krolestwo_gilneas]: {
    base: {
      stats: { STA: 2 },
      skills: [],
    },
    origins: {
      [ORIGIN_ID.krolestwo_gilneas__ludzie_z_gilneas]: {
        stats: { PER: 3 },
        skills: [{ skillKey: "wyczucie-aury", rank: 1 }],
      },
      [ORIGIN_ID.krolestwo_gilneas__worgeni]: {
        stats: { STR: 3, AGY: 3, INT: -3 },
        skills: [{ skillKey: "zastraszanie", rank: 1 }],
      },
    },
  },
  [RACE_ID.draenei]: {
    base: {
      stats: { SPT: 2 },
      skills: [],
    },
    origins: {
      [ORIGIN_ID.draenei__armia_swiatlosci]: {
        stats: { STA: 3, SPT: 2, INT: -2 },
        skills: [{ skillKey: "przekonywanie", rank: 1 }],
      },
      [ORIGIN_ID.draenei__zlamani]: {
        stats: { AGY: 3, PER: 3, CHA: -3 },
        skills: [{ skillKey: "ukrycie", rank: 1 }],
      },
      [ORIGIN_ID.draenei__draenei_z_exodaru]: {
        stats: { STA: 3 },
        skills: [{ skillKey: "mistycyzm", rank: 1 }],
      },
    },
  },
  [RACE_ID.nocne_elfy]: {
    base: {
      stats: { AGY: 2 },
      skills: [],
    },
    origins: {
      [ORIGIN_ID.nocne_elfy__kaldorei]: {
        stats: { SPT: 3, STA: 2, INT: -2 },
        skills: [{ skillKey: "sztuka-przetrwania", rank: 1 }],
      },
      [ORIGIN_ID.nocne_elfy__wysoko_urodzeni]: {
        stats: { INT: 3, CHA: 3, SPT: -3 },
        skills: [{ skillKey: "mistycyzm", rank: 1 }],
      },
    },
  },
  [RACE_ID.wysokie_elfy]: {
    base: {
      stats: { AGY: 2, PER: 2, STA: -2 },
      skills: [{ skillKey: "wyczucie-aury", rank: 1 }],
    },
    origins: {
      [ORIGIN_ID.wysokie_elfy__pakt_upadku]: {
        stats: { PER: 3, INT: 3, SPT: -3 },
        skills: [],
      },
      [ORIGIN_ID.wysokie_elfy__swiatlo_studni]: {
        stats: { SPT: 3, CHA: 3, INT: -3 },
        skills: [],
      },
      [ORIGIN_ID.wysokie_elfy__tajemna_czystosc]: {
        stats: { INT: 3 },
        skills: [],
      },
    },
  },
  [RACE_ID.orkowie]: {
    base: {
      stats: { STR: 2 },
      skills: [],
    },
    origins: {
      [ORIGIN_ID.orkowie__orkowie_mag_har]: {
        stats: { SPT: 3 },
        skills: [{ skillKey: "sztuka-przetrwania", rank: 1 }],
      },
      [ORIGIN_ID.orkowie__orkowie_hordy]: {
        stats: { STA: 3 },
        skills: [{ skillKey: "atletyka", rank: 1 }],
      },
      [ORIGIN_ID.orkowie__spaczeni_orkowie]: {
        stats: { STR: 2, INT: 2, AGY: 2, SPT: -2 },
        skills: [{ skillKey: "zastraszanie", rank: 1 }],
      },
    },
  },
  [RACE_ID.taureni]: {
    base: {
      stats: { STR: 2, STA: 4, AGY: -2, PER: -2 },
      skills: [{ skillKey: "sztuka-przetrwania", rank: 1 }],
    },
    origins: {
      [ORIGIN_ID.taureni__taureni_wysokogorscy]: {
        stats: { AGY: 2 },
        skills: [],
      },
      [ORIGIN_ID.taureni__klan_krwawego_kopyta]: {
        stats: { SPT: 2 },
        skills: [],
      },
      [ORIGIN_ID.taureni__taunka]: {
        stats: { STA: 2 },
        skills: [],
      },
    },
  },
  [RACE_ID.ogry]: {
    base: {
      stats: { STR: 2, STA: 2, AGY: -2 },
      skills: [],
    },
    origins: {
      [ORIGIN_ID.ogry__ogrzy_magowie]: {
        stats: { INT: 3, STA: 3, AGY: -3 },
        skills: [{ skillKey: "koncentracja", rank: 1 }],
      },
      [ORIGIN_ID.ogry__mok_nathal]: {
        stats: { AGY: 3 },
        skills: [{ skillKey: "ukrycie", rank: 1 }],
      },
      [ORIGIN_ID.ogry__ogry_wojownicy]: {
        stats: { STR: 3, STA: 3, INT: -3 },
        skills: [{ skillKey: "wytrzymalosc", rank: 1 }],
      },
    },
  },
  [RACE_ID.plemiona_trolli]: {
    base: {
      stats: { AGY: 2 },
      skills: [],
    },
    origins: {
      [ORIGIN_ID.plemiona_trolli__trolle_drakkari]: {
        stats: { STA: 3, CHA: 3, SPT: -3 },
        skills: [{ skillKey: "sztuka-przetrwania", rank: 1 }],
      },
      [ORIGIN_ID.plemiona_trolli__trolle_amani]: {
        stats: { PER: 3 },
        skills: [{ skillKey: "akrobatyka", rank: 1 }],
      },
      [ORIGIN_ID.plemiona_trolli__trolle_gurubashi]: {
        stats: { STR: 3, STA: 3, INT: -3 },
        skills: [{ skillKey: "atletyka", rank: 1 }],
      },
      [ORIGIN_ID.plemiona_trolli__trolle_farraki]: {
        stats: { SPT: 3, STA: 2, PER: -2 },
        skills: [{ skillKey: "przeszukiwanie", rank: 1 }],
      },
    },
  },
  [RACE_ID.plemie_mrocznej_wloczni]: {
    base: {
      stats: { AGY: 2, SPT: 3 },
      skills: [
        { skillKey: "plywanie", rank: 1 },
        { skillKey: "zegluga", rank: 1 },
      ],
    },
    origins: {},
  },
  [RACE_ID.gobliny]: {
    base: {
      stats: { AGY: 2, INT: 3 },
      skills: [{ skillKey: "targowanie", rank: 1 }],
    },
    origins: {},
  },
  [RACE_ID.nieumarli]: {
    base: {
      stats: { SPT: 2, PER: 2, CHA: -2 },
      skills: [],
    },
    origins: {
      [ORIGIN_ID.nieumarli__porzuceni_umarle_elfy]: {
        stats: { PER: 3 },
        skills: [{ skillKey: "wyczucie-aury", rank: 1 }],
      },
      [ORIGIN_ID.nieumarli__porzuceni_nieumarle_umysly]: {
        stats: { STA: 3 },
        skills: [{ skillKey: "zbieranie-informacji", rank: 1 }],
      },
      [ORIGIN_ID.nieumarli__san_layn]: {
        stats: { AGY: 3 },
        skills: [{ skillKey: "wyczucie-aury", rank: 1 }],
      },
    },
  },
  [RACE_ID.pandareni]: {
    base: {
      stats: { AGY: 2, STA: 3 },
      skills: [{ skillKey: "koncentracja", rank: 1 }],
    },
    origins: {},
  },
  [RACE_ID.tuskarrowie]: {
    base: {
      stats: { SPT: 3, STA: 5, AGY: -3 },
      skills: [
        { skillKey: "plywanie", rank: 1 },
        { skillKey: "zegluga", rank: 1 },
      ],
    },
    origins: {},
  },
  [RACE_ID.tortollanie]: {
    base: {
      stats: { STA: 5, SPT: 3, AGY: -3 },
      skills: [{ skillKey: "plywanie", rank: 2 }],
    },
    origins: {},
  },
  [RACE_ID.sethrakowie]: {
    base: {
      stats: { PER: 2, SPT: 3 },
      skills: [{ skillKey: "unik", rank: 1 }],
    },
    origins: {},
  },
  [RACE_ID.trolle_zandalari]: {
    base: {
      stats: { AGY: 2, SPT: 3 },
      skills: [{ skillKey: "mistycyzm", rank: 1 }],
    },
    origins: {},
  },
  [RACE_ID.arakkoa]: {
    base: {
      stats: { INT: 3, SPT: 2, STA: -3 },
      skills: [],
    },
    origins: {
      [ORIGIN_ID.arakkoa__wysocy_arakkoa]: {
        stats: { CHA: 3 },
        skills: [{ skillKey: "spostrzegawczosc", rank: 1 }],
      },
      [ORIGIN_ID.arakkoa__przeklety_arakkoa]: {
        stats: { SPT: 3 },
        skills: [
          { skillKey: "wyczucie-aury", rank: 1 },
          { skillKey: "ukrycie", rank: 2 },
        ],
      },
    },
  },
  [RACE_ID.aqir]: {
    base: {
      stats: { PER: 4, STR: -2 },
      skills: [],
    },
    origins: {
      [ORIGIN_ID.aqir__mantydzi]: {
        stats: { AGY: 3 },
        skills: [{ skillKey: "wyczucie-aury", rank: 1 }],
      },
      [ORIGIN_ID.aqir__nerubianie]: {
        stats: { INT: 5, STA: -2 },
        skills: [{ skillKey: "spostrzegawczosc", rank: 1 }],
      },
    },
  },
  [RACE_ID.mogu]: {
    base: {
      stats: { STR: 2, INT: 2, STA: 3, AGY: -2 },
      skills: [
        { skillKey: "mistycyzm", rank: 1 },
        { skillKey: "atletyka", rank: 1 },
      ],
    },
    origins: {},
  },
  [RACE_ID.tol_vir]: {
    base: {
      stats: { STR: 3, INT: 2 },
      skills: [],
    },
    origins: {},
  },
  [RACE_ID.murloki]: {
    base: {
      stats: {
        WS: -2,
        BS: -2,
        STR: -2,
        AGY: -2,
        STA: -2,
        INT: -2,
        SPT: -2,
        PER: -2,
        CHA: -2,
      },
      skills: [
        { skillKey: "unik", rank: 1 },
        { skillKey: "plywanie", rank: 3 },
      ],
    },
    origins: {},
  },
  [RACE_ID.nagi]: {
    base: {
      stats: { AGY: 3 },
      skills: [{ skillKey: "plywanie", rank: 4 }],
    },
    origins: {
      [ORIGIN_ID.nagi__syrena]: {
        stats: { STR: 4, INT: -2 },
        skills: [{ skillKey: "wyczucie-aury", rank: 1 }],
      },
    },
  },
  [RACE_ID.jinyu]: {
    base: {
      stats: { SPT: 3 },
      skills: [
        { skillKey: "plywanie", rank: 3 },
        { skillKey: "koncentracja", rank: 1 },
      ],
    },
    origins: {
      [ORIGIN_ID.jinyu__jinyu_z_pearlfin]: {
        stats: { AGY: 2, STR: 2, SPT: -2 },
        skills: [{ skillKey: "wyczucie-aury", rank: 1 }],
      },
    },
  },
  [RACE_ID.hozeni]: {
    base: {
      stats: { AGY: 3, CHA: 2, PER: 2, INT: -2 },
      skills: [{ skillKey: "unik", rank: 1 }],
    },
    origins: {},
  },
  [RACE_ID.furbolgi]: {
    base: {
      stats: { STA: 4, SPT: 3, STR: 2, CHA: -2, INT: -2 },
      skills: [{ skillKey: "sztuka-przetrwania", rank: 1 }],
    },
    origins: {},
  },
  [RACE_ID.smoczy_sluzebnicy]: {
    base: {
      stats: { STA: 2 },
      skills: [{ skillKey: "atletyka", rank: 1 }],
    },
    origins: {
      [ORIGIN_ID.smoczy_sluzebnicy__drakonidzi]: {
        stats: { STR: 3, STA: 2, AGY: -2 },
        skills: [],
      },
      [ORIGIN_ID.smoczy_sluzebnicy__dracthyr]: {
        stats: { AGY: 3 },
        skills: [],
      },
      [ORIGIN_ID.smoczy_sluzebnicy__smocze_pomioty]: {
        stats: { SPT: 3 },
        skills: [],
      },
    },
  },
  [RACE_ID.vrykule]: {
    base: {
      stats: { STR: 2, STA: 2, SPT: -2 },
      skills: [],
    },
    origins: {
      [ORIGIN_ID.vrykule__klany_burzowych_szczytow]: {
        stats: { SPT: 5, AGY: -2 },
        skills: [{ skillKey: "mistycyzm", rank: 1 }],
      },
      [ORIGIN_ID.vrykule__nadmorskie_klany]: {
        stats: { PER: 3 },
        skills: [{ skillKey: "zegluga", rank: 1 }],
      },
      [ORIGIN_ID.vrykule__vrykule_ymirjar]: {
        stats: { STA: 5, CHA: -2 },
        skills: [{ skillKey: "wytrzymalosc", rank: 1 }],
      },
    },
  },
  [RACE_ID.centaury]: {
    base: {
      stats: { STR: 3, AGY: 4, INT: -2 },
      skills: [{ skillKey: "przeszukiwanie", rank: 1 }],
    },
    origins: {},
  },
  [RACE_ID.kolcobestie]: {
    base: {
      stats: { STA: 4, SPT: 3, INT: -2 },
      skills: [{ skillKey: "sztuka-przetrwania", rank: 1 }],
    },
    origins: {},
  },
  [RACE_ID.gnolle]: {
    base: {
      stats: { STR: 2, AGY: 3 },
      skills: [{ skillKey: "przeszukiwanie", rank: 1 }],
    },
    origins: {},
  },
  [RACE_ID.koboldy]: {
    base: {
      stats: { STA: 3, PER: 2, STR: 2, INT: -2 },
      skills: [{ skillKey: "spostrzegawczosc", rank: 1 }],
    },
    origins: {},
  },
  [RACE_ID.eteryczni]: {
    base: {
      stats: { CHA: 3, INT: 2, SPT: 2, STA: -2 },
      skills: [
        { skillKey: "targowanie", rank: 2 },
        { skillKey: "mistycyzm", rank: 1 },
      ],
    },
    origins: {},
  },
  [RACE_ID.vulpera]: {
    base: {
      stats: { AGY: 3, PER: 2 },
      skills: [
        { skillKey: "targowanie", rank: 1 },
        { skillKey: "sztuka-przetrwania", rank: 3 },
      ],
    },
    origins: {},
  },
  [RACE_ID.saurokowie]: {
    base: {
      stats: { STA: 4, STR: 3, CHA: -2 },
      skills: [{ skillKey: "ukrycie", rank: 1 }],
    },
    origins: {},
  },
  [RACE_ID.grummle]: {
    base: {
      stats: { STA: 3, INT: 2, CHA: 2, AGY: -2 },
      skills: [
        { skillKey: "targowanie", rank: 1 },
        { skillKey: "atletyka", rank: 1 },
      ],
    },
    origins: {},
  },
  [RACE_ID.zarodnikowce]: {
    base: {
      stats: { SPT: 3, AGY: 2, CHA: 2, STR: -2 },
      skills: [{ skillKey: "przekonywanie", rank: 1 }],
    },
    origins: {},
  },
  [RACE_ID.niffeni]: {
    base: {
      stats: { PER: 3, STR: 2, STA: 2, AGY: -2 },
      skills: [{ skillKey: "sztuka-przetrwania", rank: 1 }],
    },
    origins: {},
  },
};

const RACE_STARTING_DATA_BY_ID: Record<RaceId, RaceEntry> = Object.fromEntries(
  Object.entries(RACE_STARTING_DATA),
) as Record<RaceId, RaceEntry>;

export const getRaceStartingData = (raceId: string): RaceEntry | null =>
  isRaceId(raceId) ? RACE_STARTING_DATA_BY_ID[raceId] : null;

export const getOriginStartingData = (
  raceId: string,
  originId: string,
): RaceStartingData | null => {
  const entry = getRaceStartingData(raceId);
  if (!entry || !isOriginId(originId)) return null;
  return entry.origins[originId] ?? null;
};
