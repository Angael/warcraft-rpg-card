import {
  type ClassAbilityBookEntry,
  getClassAbilityBook,
} from "@/data/abilities/classes/classAbilityBook";
import { CLASS_ID, type ClassId, isClassId } from "@/types/enums";

export interface SkillGrant {
  name: string;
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
      { name: "Atletyka", rank: 2 },
      { name: "Zastraszanie & Przesłuchiwanie", rank: 1 },
    ],
    freePUBasic: 3,
    combatSkills: [
      { name: "Parada", rank: 1 },
      { name: "Wytrzymałość", rank: 1 },
      { name: "Sztuki Walki", rank: 1 },
    ],
    advancedSkills: [{ name: "Mistrzostwo Broni Białej (MBB)", rank: 2 }],
  },
  [CLASS_ID.paladyn]: {
    // Cechy: +2 WS, +2 SPT, +2 STA lub +2 CHA
    stats: { WS: 2, SPT: 2 },
    choiceStats: { options: ["STA", "CHA"], bonus: 2 },
    basicSkills: [
      { name: "Przekonywanie & Dyplomacja", rank: 1 },
      { name: "Jeździectwo", rank: 1 },
      { name: "Pierwsza pomoc & Medycyna", rank: 1 },
    ],
    freePUBasic: 3,
    combatSkills: [
      { name: "Wytrzymałość", rank: 1 },
      { name: "Wyczucie Aury", rank: 1 },
      { name: "Parada", rank: 1 },
    ],
    advancedSkills: [
      { name: "Mistrzostwo Broni Białej (MBB)", rank: 1 },
      { name: "Sztuka Magiczna (SM)", rank: 1 },
    ],
  },
  [CLASS_ID.lowca]: {
    // Cechy: +2 AGY, +2 PER, +2 CHA
    stats: { AGY: 2, PER: 2, CHA: 2 },
    basicSkills: [
      { name: "Sztuka Przetrwania", rank: 2 },
      { name: "Akrobatyka", rank: 1 },
      { name: "Pierwsza pomoc & Medycyna", rank: 1 },
      { name: "Pływanie", rank: 1 },
    ],
    freePUBasic: 2,
    combatSkills: [
      { name: "Unik", rank: 1 },
      { name: "Spostrzegawczość", rank: 1 },
    ],
    advancedSkills: [],
    advancedSkillChoice: {
      options: [
        [{ name: "Mistrzostwo Broni Białej (MBB)", rank: 2 }],
        [{ name: "Mistrzostwo Broni Strzeleckiej (MBS)", rank: 2 }],
      ],
      pick: 1,
    },
  },
  [CLASS_ID.lotr]: {
    // Cechy: +2 AGY, +2 PER, +2 SPT
    stats: { AGY: 2, PER: 2, SPT: 2 },
    basicSkills: [
      { name: "Przeszukiwanie", rank: 1 },
      { name: "Otwieranie zamków", rank: 1 },
      { name: "Kuglarstwo", rank: 1 },
    ],
    freePUBasic: 5,
    combatSkills: [
      { name: "Ukrycie", rank: 1 },
      { name: "Spostrzegawczość", rank: 1 },
      { name: "Unik", rank: 1 },
      { name: "Parada", rank: 1 },
    ],
    advancedSkills: [],
    advancedSkillChoice: {
      options: [
        [{ name: "Mistrzostwo Broni Białej (MBB)", rank: 1 }],
        [{ name: "Mistrzostwo Broni Strzeleckiej (MBS)", rank: 1 }],
        [{ name: "Sztuka Magiczna (SM)", rank: 1 }],
      ],
      pick: 1,
    },
  },
  [CLASS_ID.kaplan]: {
    // Cechy: +4 SPT, +2 CHA
    stats: { SPT: 4, CHA: 2 },
    basicSkills: [
      { name: "Przekonywanie & Dyplomacja", rank: 1 },
      { name: "Mistycyzm", rank: 1 },
      { name: "Pierwsza pomoc & Medycyna", rank: 1 },
    ],
    freePUBasic: 3,
    combatSkills: [
      { name: "Wyczucie Aury", rank: 1 },
      { name: "Koncentracja", rank: 1 },
    ],
    advancedSkills: [{ name: "Sztuka Magiczna (SM)", rank: 2 }],
  },
  [CLASS_ID.mnich]: {
    // Cechy: +3 AGY, +3 SPT
    stats: { AGY: 3, SPT: 3 },
    basicSkills: [
      { name: "Atletyka", rank: 1 },
      { name: "Pierwsza pomoc & Medycyna", rank: 1 },
      { name: "Akrobatyka", rank: 1 },
    ],
    freePUBasic: 2,
    combatSkills: [
      { name: "Wyczucie Aury", rank: 1 },
      { name: "Koncentracja", rank: 1 },
      { name: "Wytrzymałość", rank: 1 },
      { name: "Sztuki Walki", rank: 1 },
    ],
    advancedSkills: [
      { name: "Mistrzostwo Broni Białej (MBB)", rank: 1 },
      { name: "Sztuka Magiczna (SM)", rank: 1 },
    ],
  },
  [CLASS_ID.druid]: {
    // Cechy: +2 AGY, +2 SPT, +2 STA
    stats: { AGY: 2, SPT: 2, STA: 2 },
    basicSkills: [
      { name: "Sztuka Przetrwania", rank: 1 },
      { name: "Wiedza o Świecie", rank: 1 },
      { name: "Zastraszanie & Przesłuchiwanie", rank: 1 },
    ],
    freePUBasic: 3,
    combatSkills: [
      { name: "Ukrycie", rank: 1 },
      { name: "Wytrzymałość", rank: 1 },
      { name: "Unik", rank: 1 },
    ],
    advancedSkills: [
      { name: "Mistrzostwo Broni Białej (MBB)", rank: 1 },
      { name: "Sztuka Magiczna (SM)", rank: 1 },
    ],
  },
  [CLASS_ID.szaman]: {
    // Cechy: +2 WS, +2 INT, +2 SPT
    stats: { WS: 2, INT: 2, SPT: 2 },
    basicSkills: [
      { name: "Wiedza o Świecie", rank: 1 },
      { name: "Sztuka Przetrwania", rank: 1 },
      { name: "Mistycyzm", rank: 1 },
    ],
    freePUBasic: 3,
    combatSkills: [
      { name: "Unik", rank: 1 },
      { name: "Parada", rank: 1 },
      { name: "Wyczucie Aury", rank: 1 },
    ],
    advancedSkills: [
      { name: "Mistrzostwo Broni Białej (MBB)", rank: 1 },
      { name: "Sztuka Magiczna (SM)", rank: 1 },
    ],
  },
  [CLASS_ID.czarnoksieznik]: {
    // Cechy: +2 INT, +2 SPT, +2 STA lub +2 CHA
    stats: { INT: 2, SPT: 2 },
    choiceStats: { options: ["STA", "CHA"], bonus: 2 },
    basicSkills: [
      { name: "Mistycyzm", rank: 1 },
      { name: "Wiedza o Świecie", rank: 1 },
      { name: "Blefowanie", rank: 1 },
    ],
    freePUBasic: 3,
    combatSkills: [
      { name: "Wyczucie Aury", rank: 1 },
      { name: "Wytrzymałość", rank: 1 },
      { name: "Ukrycie", rank: 1 },
    ],
    advancedSkills: [{ name: "Sztuka Magiczna (SM)", rank: 2 }],
  },
  [CLASS_ID.mag]: {
    // Cechy: +3 INT, +3 SPT
    stats: { INT: 3, SPT: 3 },
    basicSkills: [
      { name: "Mistycyzm", rank: 1 },
      { name: "Przekonywanie & Dyplomacja", rank: 1 },
      { name: "Wiedza o Świecie", rank: 1 },
      { name: "Zbieranie Informacji", rank: 1 },
    ],
    freePUBasic: 2,
    combatSkills: [
      { name: "Wyczucie Aury", rank: 1 },
      { name: "Koncentracja", rank: 1 },
    ],
    advancedSkills: [{ name: "Sztuka Magiczna (SM)", rank: 2 }],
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

export const getClassStarterAbilities = (
  classId: string,
): ClassStarterAbilities => {
  const book = getClassAbilityBook(classId);
  const alwaysGranted = book.filter((a) => a.isStarter === true);
  const choiceGroup = book.filter((a) => a.isStarter === "choice");
  return { alwaysGranted: [...alwaysGranted], choiceGroup: [...choiceGroup] };
};
