import type { ClassAbilityBookEntry } from "@/data/abilities/classes/classAbilityBook";
import { ABILITY_REGISTRY_BY_ID } from "@/lib/abilityCatalog";
import { CLASS_ID, type ClassId, isClassId } from "@/types/enums";

export interface SkillGrant {
  skillKey: string;
  rank: number;
}

export interface ClassStartingData {
  /** Characteristic bonuses, e.g. { WS: 2, STR: 2 }. */
  stats: Partial<Record<string, number>>;
  /** Optional choice stat: player picks one from this list */
  choiceStats?: { options: string[]; bonus: number };
  /** Free basic skills */
  basicSkills: SkillGrant[];
  /** Extra free PU to spend on basic skills */
  freePUBasic: number;
  /** Free combat skills */
  combatSkills: SkillGrant[];
  /** Free advanced skills */
  advancedSkills: SkillGrant[];
  /** Optional choice for advanced skills */
  advancedSkillChoice?: { options: SkillGrant[][]; pick: number };
  /** Starter abilities by ID — always granted + pick-one choice group */
  startingAbilities?: { alwaysGranted: string[]; choiceGroup: string[] };
}

export interface ClassStarterAbilities {
  alwaysGranted: ClassAbilityBookEntry[];
  choiceGroup: ClassAbilityBookEntry[];
}

/**
 * Starting characteristics, skills and free PU for each class.
 * Source: warcraft-rpg-9.2.0.txt, lines 3215-3463 (class descriptions)
 */
export const CLASS_STARTING_DATA: Record<ClassId, ClassStartingData> = {
  [CLASS_ID.wojownik]: {
    // Cechy: +2 WS, +2 STR, +2 STA lub +2 CHA
    stats: { WS: 2, STR: 2 },
    choiceStats: { options: ["STA", "CHA"], bonus: 2 },
    basicSkills: [
      { skillKey: "atletyka", rank: 2 },
      { skillKey: "zastraszanie", rank: 1 },
    ],
    freePUBasic: 3,
    combatSkills: [
      { skillKey: "parada", rank: 1 },
      { skillKey: "wytrzymalosc", rank: 1 },
      { skillKey: "sztuki-walki", rank: 1 },
    ],
    advancedSkills: [{ skillKey: "mbb", rank: 2 }],
    startingAbilities: {
      alwaysGranted: [
        "school:furia:furia_gniew",
        "school:orez:heroiczny_cios",
        "school:orez:triumf",
      ],
      choiceGroup: [],
    },
  },
  [CLASS_ID.paladyn]: {
    // Cechy: +2 WS, +2 SPT, +2 STA lub +2 CHA
    stats: { WS: 2, SPT: 2 },
    choiceStats: { options: ["STA", "CHA"], bonus: 2 },
    basicSkills: [
      { skillKey: "przekonywanie", rank: 1 },
      { skillKey: "jezdziectwo", rank: 1 },
      { skillKey: "pierwsza-pomoc", rank: 1 },
    ],
    freePUBasic: 3,
    combatSkills: [
      { skillKey: "wytrzymalosc", rank: 1 },
      { skillKey: "wyczucie-aury", rank: 1 },
      { skillKey: "parada", rank: 1 },
    ],
    advancedSkills: [
      { skillKey: "mbb", rank: 1 },
      { skillKey: "sm", rank: 1 },
    ],
    startingAbilities: {
      alwaysGranted: [],
      choiceGroup: [
        "school:swiatlo:swiete_swiatlo",
        "school:pomsta:cios_krzyzowca",
      ],
    },
  },
  [CLASS_ID.lowca]: {
    // Cechy: +2 AGY, +2 PER, +2 CHA
    stats: { AGY: 2, PER: 2, CHA: 2 },
    basicSkills: [
      { skillKey: "sztuka-przetrwania", rank: 2 },
      { skillKey: "akrobatyka", rank: 1 },
      { skillKey: "pierwsza-pomoc", rank: 1 },
      { skillKey: "plywanie", rank: 1 },
    ],
    freePUBasic: 2,
    combatSkills: [
      { skillKey: "unik", rank: 1 },
      { skillKey: "spostrzegawczosc", rank: 1 },
    ],
    advancedSkills: [],
    advancedSkillChoice: {
      options: [[{ skillKey: "mbb", rank: 2 }], [{ skillKey: "mbs", rank: 2 }]],
      pick: 1,
    },
    startingAbilities: {
      alwaysGranted: ["school:wladza_nad_zwierzetami:zwierzecy_towarzysz"],
      choiceGroup: [
        "school:strzelectwo:duchowy_strzal",
        "school:przetrwanie:cios_mangusty",
      ],
    },
  },
  [CLASS_ID.lotr]: {
    // Cechy: +2 AGY, +2 PER, +2 SPT
    stats: { AGY: 2, PER: 2, SPT: 2 },
    basicSkills: [
      { skillKey: "przeszukiwanie", rank: 1 },
      { skillKey: "otwieranie-zamkow", rank: 1 },
      { skillKey: "kuglarstwo", rank: 1 },
    ],
    freePUBasic: 5,
    combatSkills: [
      { skillKey: "ukrycie", rank: 1 },
      { skillKey: "spostrzegawczosc", rank: 1 },
      { skillKey: "unik", rank: 1 },
      { skillKey: "parada", rank: 1 },
    ],
    advancedSkills: [],
    advancedSkillChoice: {
      options: [
        [{ skillKey: "mbb", rank: 1 }],
        [{ skillKey: "mbs", rank: 1 }],
        [{ skillKey: "sm", rank: 1 }],
      ],
      pick: 1,
    },
    // lotr has no starter abilities
  },
  [CLASS_ID.kaplan]: {
    // Cechy: +4 SPT, +2 CHA
    stats: { SPT: 4, CHA: 2 },
    basicSkills: [
      { skillKey: "przekonywanie", rank: 1 },
      { skillKey: "mistycyzm", rank: 1 },
      { skillKey: "pierwsza-pomoc", rank: 1 },
    ],
    freePUBasic: 3,
    combatSkills: [
      { skillKey: "wyczucie-aury", rank: 1 },
      { skillKey: "koncentracja", rank: 1 },
    ],
    advancedSkills: [{ skillKey: "sm", rank: 2 }],
    startingAbilities: {
      alwaysGranted: ["school:dyscyplina:slowo_mocy_tarcza"],
      choiceGroup: [
        "school:swiatlo:uzdrowienie",
        "school:cien:uderzenie_umyslu",
      ],
    },
  },
  [CLASS_ID.mnich]: {
    // Cechy: +3 AGY, +3 SPT
    stats: { AGY: 3, SPT: 3 },
    basicSkills: [
      { skillKey: "atletyka", rank: 1 },
      { skillKey: "pierwsza-pomoc", rank: 1 },
      { skillKey: "akrobatyka", rank: 1 },
    ],
    freePUBasic: 2,
    combatSkills: [
      { skillKey: "wyczucie-aury", rank: 1 },
      { skillKey: "koncentracja", rank: 1 },
      { skillKey: "wytrzymalosc", rank: 1 },
      { skillKey: "sztuki-walki", rank: 1 },
    ],
    advancedSkills: [
      { skillKey: "mbb", rank: 1 },
      { skillKey: "sm", rank: 1 },
    ],
    startingAbilities: {
      alwaysGranted: [],
      choiceGroup: [
        "school:chodzacy_po_wietrze:ognista_piesc",
        "school:tkanie_mgiel:detoks",
        "school:gorzelnik:cios_gasimy_swiatlo",
      ],
    },
  },
  [CLASS_ID.druid]: {
    // Cechy: +2 AGY, +2 SPT, +2 STA
    stats: { AGY: 2, SPT: 2, STA: 2 },
    basicSkills: [
      { skillKey: "sztuka-przetrwania", rank: 1 },
      { skillKey: "wiedza-o-swiecie", rank: 1 },
      { skillKey: "zastraszanie", rank: 1 },
    ],
    freePUBasic: 3,
    combatSkills: [
      { skillKey: "ukrycie", rank: 1 },
      { skillKey: "wytrzymalosc", rank: 1 },
      { skillKey: "unik", rank: 1 },
    ],
    advancedSkills: [
      { skillKey: "mbb", rank: 1 },
      { skillKey: "sm", rank: 1 },
    ],
    startingAbilities: {
      alwaysGranted: ["school:odnowienie:orzezwienie"],
      choiceGroup: [],
    },
  },
  [CLASS_ID.szaman]: {
    // Cechy: +2 WS, +2 INT, +2 SPT
    stats: { WS: 2, INT: 2, SPT: 2 },
    basicSkills: [
      { skillKey: "wiedza-o-swiecie", rank: 1 },
      { skillKey: "sztuka-przetrwania", rank: 1 },
      { skillKey: "mistycyzm", rank: 1 },
    ],
    freePUBasic: 3,
    combatSkills: [
      { skillKey: "unik", rank: 1 },
      { skillKey: "parada", rank: 1 },
      { skillKey: "wyczucie-aury", rank: 1 },
    ],
    advancedSkills: [
      { skillKey: "mbb", rank: 1 },
      { skillKey: "sm", rank: 1 },
    ],
    startingAbilities: {
      alwaysGranted: [
        "school:harmonia_zywiolow:moc_duchow",
        "school:powietrze:pocisk_blyskawic",
      ],
      choiceGroup: [],
    },
  },
  [CLASS_ID.czarnoksieznik]: {
    // Cechy: +2 INT, +2 SPT, +2 STA lub +2 CHA
    stats: { INT: 2, SPT: 2 },
    choiceStats: { options: ["STA", "CHA"], bonus: 2 },
    basicSkills: [
      { skillKey: "mistycyzm", rank: 1 },
      { skillKey: "wiedza-o-swiecie", rank: 1 },
      { skillKey: "blefowanie", rank: 1 },
    ],
    freePUBasic: 3,
    combatSkills: [
      { skillKey: "wyczucie-aury", rank: 1 },
      { skillKey: "wytrzymalosc", rank: 1 },
      { skillKey: "ukrycie", rank: 1 },
    ],
    advancedSkills: [{ skillKey: "sm", rank: 2 }],
    startingAbilities: {
      alwaysGranted: [],
      choiceGroup: [
        "school:zniszczenie:pocisk_chaosu",
        "school:demonologia:demoniczny_pocisk",
      ],
    },
  },
  [CLASS_ID.mag]: {
    // Cechy: +3 INT, +3 SPT
    stats: { INT: 3, SPT: 3 },
    basicSkills: [
      { skillKey: "mistycyzm", rank: 1 },
      { skillKey: "przekonywanie", rank: 1 },
      { skillKey: "wiedza-o-swiecie", rank: 1 },
      { skillKey: "zbieranie-informacji", rank: 1 },
    ],
    freePUBasic: 2,
    combatSkills: [
      { skillKey: "wyczucie-aury", rank: 1 },
      { skillKey: "koncentracja", rank: 1 },
    ],
    advancedSkills: [{ skillKey: "sm", rank: 2 }],
    startingAbilities: {
      alwaysGranted: ["school:ksiega_mocy_tajemnych:blysk"],
      choiceGroup: [
        "school:ksiega_ognia:kula_ognia",
        "school:ksiega_mrozu:lodowy_pocisk",
      ],
    },
  },
};

const CLASS_STARTING_DATA_BY_ID: Record<ClassId, ClassStartingData> =
  Object.fromEntries(Object.entries(CLASS_STARTING_DATA)) as Record<
    ClassId,
    ClassStartingData
  >;

export const getClassStartingData = (
  classId: string,
): ClassStartingData | null => {
  if (!isClassId(classId)) return null;
  return CLASS_STARTING_DATA_BY_ID[classId];
};

const lookupAbilityById = (abilityId: string): ClassAbilityBookEntry | null => {
  const entry = ABILITY_REGISTRY_BY_ID[abilityId];
  if (!entry) return null;
  // Extract school name from the ID prefix (school:SCHOOL_ID:*)
  const parts = abilityId.split(":");
  const schoolName = parts.length >= 2 ? parts[1] : "";
  return {
    id: entry.id,
    name: entry.name,
    description: entry.description,
    isPassive: entry.isPassive,
    puCost: entry.puCost,
    krag: null,
    school: schoolName,
  };
};

export const getClassStarterAbilities = (
  classId: string,
): ClassStarterAbilities => {
  if (!isClassId(classId)) return { alwaysGranted: [], choiceGroup: [] };
  const data = CLASS_STARTING_DATA[classId];
  const ids = data.startingAbilities;
  if (!ids) return { alwaysGranted: [], choiceGroup: [] };

  const alwaysGranted = ids.alwaysGranted
    .map(lookupAbilityById)
    .filter((entry): entry is ClassAbilityBookEntry => entry !== null);
  const choiceGroup = ids.choiceGroup
    .map(lookupAbilityById)
    .filter((entry): entry is ClassAbilityBookEntry => entry !== null);

  return { alwaysGranted, choiceGroup };
};
