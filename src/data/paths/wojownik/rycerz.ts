import { PATH_RYCERZ_ABILITIES } from "@/data/abilities/paths/wojownik/rycerz";
import type { ClassPathDefinition } from "@/data/paths/types";
import { ABILITY_SCHOOL_ID, CLASS_ID, CLASS_PATH_ID } from "@/types/enums";

// TODO(sourcebook): Rycerz lets the player choose one Paladin 2nd-circle book
// and later its 3rd circle. The current path decision model cannot express
// "choose a school subset from another class and use it for later dependency",
// so all Paladin schools are unlocked at the relevant circles and the exact
// sourcebook constraint is preserved in ability text.
export const PATH_WOJOWNIK_RYCERZ: ClassPathDefinition = {
  classId: CLASS_ID.wojownik,
  pathId: CLASS_PATH_ID.wojownik_rycerz,
  decisions: [
    {
      level: 1,
      chooseCount: 1,
      prompt: "Poziom 1: Otrzymujesz",
      options: [
        {
          optionId: "rycerz-swiety-wojownik-giermek",
          title: "Święty Wojownik, Giermek i premie",
          grants: {
            statBonuses: { SPT: 5 },
            skillRanks: [{ skillKey: "koncentracja", rank: 1 }],
            resourceMaxBonuses: { energy: 5 },
            abilitySchoolUnlocks: [
              ABILITY_SCHOOL_ID.swiatlo,
              ABILITY_SCHOOL_ID.ochrona,
              ABILITY_SCHOOL_ID.pomsta,
            ],
            abilitySchoolCircleUnlocks: [
              { schoolId: ABILITY_SCHOOL_ID.swiatlo, circle: 1 },
              { schoolId: ABILITY_SCHOOL_ID.ochrona, circle: 1 },
              { schoolId: ABILITY_SCHOOL_ID.pomsta, circle: 1 },
              { schoolId: ABILITY_SCHOOL_ID.swiatlo, circle: 2 },
              { schoolId: ABILITY_SCHOOL_ID.ochrona, circle: 2 },
              { schoolId: ABILITY_SCHOOL_ID.pomsta, circle: 2 },
            ],
            pointsBonuses: { freeBasicPu: 2 },
            abilities: [
              PATH_RYCERZ_ABILITIES.swiety_wojownik,
              PATH_RYCERZ_ABILITIES.giermek,
            ],
          },
        },
      ],
    },
    {
      level: 4,
      chooseCount: 1,
      prompt: "Poziom 4: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "rycerz-tarcza-pomsty",
          title: "Tarcza Pomsty",
          grants: {
            abilities: [PATH_RYCERZ_ABILITIES.tarcza_pomsty],
          },
        },
        {
          optionId: "rycerz-samotna-walka",
          title: "Samotna walka",
          grants: {
            statBonuses: { STA: 4 },
            abilities: [PATH_RYCERZ_ABILITIES.samotna_walka],
          },
        },
      ],
    },
    {
      level: 8,
      chooseCount: 1,
      prompt: "Poziom 8: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "rycerz-szpica",
          title: "Szpica",
          grants: {
            abilities: [PATH_RYCERZ_ABILITIES.szpica],
          },
        },
        {
          optionId: "rycerz-dowodzenie",
          title: "Dowodzenie",
          grants: {
            abilities: [PATH_RYCERZ_ABILITIES.dowodzenie],
          },
        },
      ],
    },
    {
      level: 13,
      chooseCount: 1,
      prompt: "Poziom 13: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "rycerz-duma-komandora",
          title: "Duma Komandora",
          grants: {
            statBonuses: { CHA: 4 },
            abilities: [PATH_RYCERZ_ABILITIES.duma_komandora],
          },
        },
        {
          optionId: "rycerz-ferwor",
          title: "Ferwor",
          grants: {
            abilities: [PATH_RYCERZ_ABILITIES.ferwor],
          },
        },
        {
          optionId: "rycerz-heroiczny-cios-krzyzowca",
          title: "Heroiczny Cios Krzyżowca",
          grants: {
            abilities: [PATH_RYCERZ_ABILITIES.heroiczny_cios_krzyzowca],
          },
        },
      ],
    },
    {
      level: 18,
      chooseCount: 1,
      prompt: "Poziom 18: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "rycerz-obronca-krolestwa",
          title: "Obrońca Królestwa",
          grants: {
            abilities: [PATH_RYCERZ_ABILITIES.obronca_krolestwa],
          },
        },
        {
          optionId: "rycerz-czempion",
          title: "Czempion",
          grants: {
            resourceMaxBonuses: { energy: 5 },
            abilities: [PATH_RYCERZ_ABILITIES.czempion],
          },
        },
      ],
    },
    {
      level: 22,
      chooseCount: 1,
      prompt: "Poziom 22: Otrzymujesz",
      options: [
        {
          optionId: "rycerz-pelne-uswiecenie",
          title: "Pełne Uświęcenie",
          grants: {
            abilitySchoolCircleUnlocks: [
              { schoolId: ABILITY_SCHOOL_ID.swiatlo, circle: 3 },
              { schoolId: ABILITY_SCHOOL_ID.ochrona, circle: 3 },
              { schoolId: ABILITY_SCHOOL_ID.pomsta, circle: 3 },
            ],
            pointsBonuses: { freeBasicPu: 2 },
            abilities: [PATH_RYCERZ_ABILITIES.pelne_uswiecenie],
          },
        },
      ],
    },
  ],
};
