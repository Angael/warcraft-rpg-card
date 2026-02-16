/**
 * Starting stat bonuses and skills for each race and origin.
 * Source: warcraft-rpg-9.2.0.txt (race descriptions)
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
  origins: Record<string, RaceStartingData>;
}

const RACE_STARTING_DATA: Record<string, RaceEntry> = {
  Ludzie: {
    base: {
      stats: { STA: 2 },
      skills: [],
    },
    origins: {
      "KRÓLESTWO STORMWIND": {
        stats: { CHA: 3 },
        skills: [{ name: "Zbieranie Informacji", rank: 1 }],
      },
      "KRÓLESTWO KUL'TIRAS": {
        stats: { PER: 3 },
        skills: [{ name: "Żegluga & Nawigacja", rank: 1 }],
      },
      "UPADŁE KRÓLESTWA": {
        stats: { SPT: 3 },
        skills: [{ name: "Sztuka Przetrwania", rank: 1 }],
      },
    },
  },
  Krasnoludy: {
    base: {
      stats: { STA: 4, AGY: -2 },
      skills: [],
    },
    origins: {
      "KLAN DZIKIEGO MŁOTA": {
        stats: { AGY: 3 },
        skills: [{ name: "Jeździectwo", rank: 1 }],
      },
      "KLAN CZARNORYTNYCH": {
        stats: { PER: 3 },
        skills: [{ name: "Majsterkowanie", rank: 1 }],
      },
      "KLAN MIEDZIOBRODYCH": {
        stats: { STR: 3 },
        skills: [{ name: "Majsterkowanie", rank: 1 }],
      },
    },
  },
  Gnomy: {
    base: {
      stats: { INT: 2, PER: 2, STR: -2 },
      skills: [],
    },
    origins: {
      "GNOMY GNOMEREGANU": {
        stats: { INT: 3 },
        skills: [{ name: "Wiedza o Świecie", rank: 1 }],
      },
      "GNOMY MECHAGONU": {
        stats: { STA: 3 },
        skills: [{ name: "Majsterkowanie", rank: 1 }],
      },
    },
  },
  "Królestwo Gilneas": {
    base: {
      stats: { STA: 2 },
      skills: [],
    },
    origins: {
      "LUDZIE Z GILNEAS": {
        stats: { PER: 3 },
        skills: [{ name: "Wyczucie Aury", rank: 1 }],
      },
      WORGENI: {
        stats: { STR: 3, AGY: 3, INT: -3 },
        skills: [{ name: "Zastraszanie & Przesłuchiwanie", rank: 1 }],
      },
    },
  },
  Draenei: {
    base: {
      stats: { SPT: 2 },
      skills: [],
    },
    origins: {
      "ARMIA ŚWIATŁOŚCI": {
        stats: { STA: 3, SPT: 2, INT: -2 },
        skills: [{ name: "Przekonywanie & Dyplomacja", rank: 1 }],
      },
      ZŁAMANI: {
        stats: { AGY: 3, PER: 3, CHA: -3 },
        skills: [{ name: "Ukrycie", rank: 1 }],
      },
      "DRAENEI Z EXODARU": {
        stats: { STA: 3 },
        skills: [{ name: "Mistycyzm", rank: 1 }],
      },
    },
  },
  "Nocne Elfy": {
    base: {
      stats: { AGY: 2 },
      skills: [],
    },
    origins: {
      KALDOREI: {
        stats: { SPT: 3, STA: 2, INT: -2 },
        skills: [{ name: "Sztuka Przetrwania", rank: 1 }],
      },
      "WYSOKO URODZENI": {
        stats: { INT: 3, CHA: 3, SPT: -3 },
        skills: [{ name: "Mistycyzm", rank: 1 }],
      },
    },
  },
  "Wysokie Elfy": {
    base: {
      stats: { AGY: 2, PER: 2, STA: -2 },
      skills: [],
    },
    origins: {
      "PAKT UPADKU": {
        stats: { PER: 3, INT: 3, SPT: -3 },
        skills: [],
      },
      "ŚWIATŁO STUDNI": {
        stats: { SPT: 3, CHA: 3, INT: -3 },
        skills: [],
      },
      "TAJEMNA CZYSTOŚĆ": {
        stats: { INT: 3 },
        skills: [],
      },
    },
  },
  Orkowie: {
    base: {
      stats: { STR: 2 },
      skills: [],
    },
    origins: {
      "ORKOWIE MAG'HAR": {
        stats: { SPT: 3 },
        skills: [{ name: "Sztuka Przetrwania", rank: 1 }],
      },
      "ORKOWIE HORDY": {
        stats: { STA: 3 },
        skills: [{ name: "Atletyka", rank: 1 }],
      },
      "SPACZENI ORKOWIE": {
        stats: { STR: 2, INT: 2, AGY: 2, SPT: -2 },
        skills: [{ name: "Zastraszanie & Przesłuchiwanie", rank: 1 }],
      },
    },
  },
  Taureni: {
    base: {
      stats: { STR: 2, STA: 4, AGY: -2, PER: -2 },
      skills: [],
    },
    origins: {
      "TAURENI WYSOKOGÓRSCY": {
        stats: { AGY: 2 },
        skills: [],
      },
      "KLAN KRWAWEGO KOPYTA": {
        stats: { SPT: 2 },
        skills: [],
      },
      TAUNKA: {
        stats: { STA: 2 },
        skills: [],
      },
    },
  },
  Ogry: {
    base: {
      stats: { STR: 2, STA: 2, AGY: -2 },
      skills: [],
    },
    origins: {
      "OGRZY MAGOWIE": {
        stats: { INT: 3, STA: 3, AGY: -3 },
        skills: [{ name: "Koncentracja", rank: 1 }],
      },
      "MOK'NATHAL": {
        stats: { AGY: 3 },
        skills: [{ name: "Ukrycie", rank: 1 }],
      },
      "OGRY WOJOWNICY": {
        stats: { STR: 3, STA: 3, INT: -3 },
        skills: [{ name: "Wytrzymałość", rank: 1 }],
      },
    },
  },
  "Plemiona Trolli": {
    base: {
      stats: { AGY: 2 },
      skills: [],
    },
    origins: {
      "TROLLE DRAKKARI": {
        stats: { STA: 3, CHA: 3, SPT: -3 },
        skills: [{ name: "Sztuka Przetrwania", rank: 1 }],
      },
      "TROLLE AMANI": {
        stats: { PER: 3 },
        skills: [{ name: "Akrobatyka", rank: 1 }],
      },
      "TROLLE GURUBASHI": {
        stats: { STR: 3, STA: 3, INT: -3 },
        skills: [{ name: "Atletyka", rank: 1 }],
      },
      "TROLLE FARRAKI": {
        stats: { SPT: 3, STA: 2, PER: -2 },
        skills: [{ name: "Przeszukiwanie", rank: 1 }],
      },
    },
  },
  "Plemię Mrocznej Włóczni": {
    base: {
      stats: { AGY: 2, SPT: 3 },
      skills: [],
    },
    origins: {},
  },
  Gobliny: {
    base: {
      stats: { AGY: 2, INT: 3 },
      skills: [{ name: "Targowanie", rank: 1 }],
    },
    origins: {},
  },
  Nieumarli: {
    base: {
      stats: { SPT: 2, PER: 2, CHA: -2 },
      skills: [],
    },
    origins: {
      "PORZUCENI: UMARŁE ELFY": {
        stats: { PER: 3 },
        skills: [{ name: "Wyczucie Aury", rank: 1 }],
      },
      "PORZUCENI: NIEUMARŁE UMYSŁY": {
        stats: { STA: 3 },
        skills: [{ name: "Zbieranie Informacji", rank: 1 }],
      },
      "SAN'LAYN": {
        stats: { AGY: 3 },
        skills: [],
      },
    },
  },
  Pandareni: {
    base: {
      stats: { AGY: 2, STA: 3 },
      skills: [{ name: "Koncentracja", rank: 1 }],
    },
    origins: {},
  },
  Tuskarrowie: {
    base: {
      stats: { SPT: 3, STA: 5, AGY: -3 },
      skills: [
        { name: "Pływanie", rank: 1 },
        { name: "Żegluga & Nawigacja", rank: 1 },
      ],
    },
    origins: {},
  },
  Tortollanie: {
    base: {
      stats: { STA: 5, SPT: 3, AGY: -3 },
      skills: [],
    },
    origins: {},
  },
  Sethrakowie: {
    base: {
      stats: { PER: 2, SPT: 3 },
      skills: [{ name: "Unik", rank: 1 }],
    },
    origins: {},
  },
  "Trolle Zandalari": {
    base: {
      stats: { AGY: 2, SPT: 3 },
      skills: [{ name: "Mistycyzm", rank: 1 }],
    },
    origins: {},
  },
  Arakkoa: {
    base: {
      stats: { INT: 3, SPT: 2, STA: -3 },
      skills: [],
    },
    origins: {
      "WYSOCY ARAKKOA": {
        stats: { CHA: 3 },
        skills: [{ name: "Spostrzegawczość", rank: 1 }],
      },
      "PRZEKLĘTY ARAKKOA": {
        stats: { SPT: 3 },
        skills: [{ name: "Wyczucie Aury", rank: 1 }],
      },
    },
  },
  Aqir: {
    base: {
      stats: { PER: 4, STR: -2 },
      skills: [],
    },
    origins: {
      MANTYDZI: {
        stats: { AGY: 3 },
        skills: [{ name: "Wyczucie Aury", rank: 1 }],
      },
      NERUBIANIE: {
        stats: { INT: 5, STA: -2 },
        skills: [{ name: "Spostrzegawczość", rank: 1 }],
      },
    },
  },
  Mogu: {
    base: {
      stats: { STR: 2, INT: 2, STA: 3, AGY: -2 },
      skills: [
        { name: "Mistycyzm", rank: 1 },
        { name: "Atletyka", rank: 1 },
      ],
    },
    origins: {},
  },
  "Tol'vir": {
    base: {
      stats: { STR: 3, INT: 2 },
      skills: [],
    },
    origins: {},
  },
  Murloki: {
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
      skills: [{ name: "Unik", rank: 1 }],
    },
    origins: {},
  },
  Nagi: {
    base: {
      stats: { AGY: 3 },
      skills: [],
    },
    origins: {
      SYRENA: {
        stats: { STR: 4, INT: -2 },
        skills: [{ name: "Parada", rank: 1 }],
      },
    },
  },
  Jinyu: {
    base: {
      stats: { SPT: 3 },
      skills: [],
    },
    origins: {
      "JINYU Z PEARLFIN": {
        stats: { AGY: 2, STR: 2, SPT: -2 },
        skills: [{ name: "Sztuka Przetrwania", rank: 2 }],
      },
    },
  },
  Hozeni: {
    base: {
      stats: { AGY: 3, CHA: 2, PER: 2, INT: -2 },
      skills: [],
    },
    origins: {},
  },
  Furbolgi: {
    base: {
      stats: { STA: 4, SPT: 3, STR: 2, CHA: -2, INT: -2 },
      skills: [],
    },
    origins: {},
  },
  "Smoczy Służebnicy": {
    base: {
      stats: { STA: 2 },
      skills: [{ name: "Atletyka", rank: 1 }],
    },
    origins: {
      DRAKONIDZI: {
        stats: { STR: 3, STA: 2, AGY: -2 },
        skills: [],
      },
      DRACTHYR: {
        stats: { AGY: 3 },
        skills: [],
      },
      "SMOCZE POMIOTY": {
        stats: { SPT: 3 },
        skills: [],
      },
    },
  },
  Vrykule: {
    base: {
      stats: { STR: 2, STA: 2, SPT: -2 },
      skills: [],
    },
    origins: {
      "KLANY BURZOWYCH SZCZYTÓW": {
        stats: { SPT: 5, AGY: -2 },
        skills: [{ name: "Mistycyzm", rank: 1 }],
      },
      "NADMORSKIE KLANY": {
        stats: { PER: 3 },
        skills: [{ name: "Żegluga & Nawigacja", rank: 1 }],
      },
      "VRYKULE YMIRJAR": {
        stats: { STA: 5, CHA: -2 },
        skills: [],
      },
    },
  },
  Centaury: {
    base: {
      stats: { STR: 3, AGY: 4, INT: -2 },
      skills: [],
    },
    origins: {},
  },
  Kolcobestie: {
    base: {
      stats: { STA: 4, SPT: 3, INT: -2 },
      skills: [{ name: "Sztuka Przetrwania", rank: 1 }],
    },
    origins: {},
  },
  Gnolle: {
    base: {
      stats: { STR: 2, AGY: 3 },
      skills: [],
    },
    origins: {},
  },
  Koboldy: {
    base: {
      stats: { STA: 3, PER: 2, STR: 2, INT: -2 },
      skills: [{ name: "Spostrzegawczość", rank: 1 }],
    },
    origins: {},
  },
  Eteryczni: {
    base: {
      stats: { CHA: 3, INT: 2, SPT: 2, STA: -2 },
      skills: [
        { name: "Targowanie", rank: 2 },
        { name: "Mistycyzm", rank: 1 },
      ],
    },
    origins: {},
  },
  Vulpera: {
    base: {
      stats: { AGY: 3, PER: 2 },
      skills: [{ name: "Targowanie", rank: 1 }],
    },
    origins: {},
  },
};

const normalizeLabel = (value: string): string =>
  value.trim().toLocaleLowerCase("pl-PL");

export const getRaceStartingData = (raceName: string): RaceEntry | null => {
  const target = normalizeLabel(raceName);
  for (const [key, data] of Object.entries(RACE_STARTING_DATA)) {
    if (normalizeLabel(key) === target) {
      return data;
    }
  }
  return null;
};

export const getOriginStartingData = (
  raceName: string,
  originName: string,
): RaceStartingData | null => {
  const entry = getRaceStartingData(raceName);
  if (!entry) return null;
  const target = normalizeLabel(originName);
  for (const [key, data] of Object.entries(entry.origins)) {
    if (normalizeLabel(key) === target) {
      return data;
    }
  }
  return null;
};
