import { SCHOOL_KSIEGA_HARPUNNIKA } from "@/data/abilities/classes/schools";
import { PATH_POGROMCA_ABILITIES } from "@/data/abilities/paths/wojownik/pogromca";
import type { ClassPathDefinition } from "@/data/paths/types";
import { ABILITY_SCHOOL_ID, CLASS_ID, CLASS_PATH_ID } from "@/types/enums";

// TODO(sourcebook): Pogromca grants a named harpoon item, removes light/plate
// armor access, and adds one reaction per turn. The current grant model has no
// item, armor proficiency, or reaction ledger, so those mechanics are preserved
// in granted ability text instead of rollback-aware effects.
export const PATH_WOJOWNIK_POGROMCA: ClassPathDefinition = {
  classId: CLASS_ID.wojownik,
  pathId: CLASS_PATH_ID.wojownik_pogromca,
  decisions: [
    {
      level: 1,
      chooseCount: 1,
      prompt: "Poziom 1: Otrzymujesz:",
      options: [
        {
          optionId: "pogromca-podstawy",
          title: "Harpun, Techniki Pogromcy, Wilk Morski i premie",
          grants: {
            statBonuses: { STR: 2, PER: 2 },
            skillRanks: [
              { skillKey: "plywanie", rank: 1 },
              { skillKey: "zegluga", rank: 1 },
            ],
            abilitySchoolUnlocks: [ABILITY_SCHOOL_ID.ksiega_harpunnika],
            abilitySchoolCircleUnlocks: [
              { schoolId: ABILITY_SCHOOL_ID.ksiega_harpunnika, circle: 1 },
            ],
            pointsBonuses: { freeBasicPu: 2 },
            abilities: [
              PATH_POGROMCA_ABILITIES.harpun,
              SCHOOL_KSIEGA_HARPUNNIKA.abilities.rzut_harpunem,
              SCHOOL_KSIEGA_HARPUNNIKA.abilities.zasoby_morz,
              PATH_POGROMCA_ABILITIES.wilk_morski,
            ],
          },
        },
      ],
    },
    {
      level: 3,
      chooseCount: 1,
      prompt: "Poziom 3: Otrzymujesz:",
      options: [
        {
          optionId: "pogromca-krakenow-i-upor",
          title: "Pogromca Krakenów, +2 Kondycji i Upór Pogromcy",
          grants: {
            resourceMaxBonuses: { stamina: 5 },
            abilities: [
              PATH_POGROMCA_ABILITIES.pogromca_krakenow,
              PATH_POGROMCA_ABILITIES.upor_pogromcy,
            ],
          },
        },
      ],
    },
    {
      level: 10,
      chooseCount: 1,
      prompt: "Poziom 10: Wybierz zgodnie ze specjalizacją talentu poziomu 10",
      options: [
        {
          optionId: "pogromca-furia-mysliwego",
          title: "Furia Myśliwego",
          grants: {
            abilities: [PATH_POGROMCA_ABILITIES.furia_mysliwego],
          },
        },
        {
          optionId: "pogromca-orez-pogromcy",
          title: "Oręż Pogromcy",
          grants: {
            abilities: [PATH_POGROMCA_ABILITIES.orez_pogromcy],
          },
        },
      ],
    },
    {
      level: 14,
      chooseCount: 1,
      prompt: "Poziom 14: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "pogromca-okrzyk-pogromcy",
          title: "Okrzyk Pogromcy",
          grants: {
            statBonuses: { CHA: 5 },
            abilities: [PATH_POGROMCA_ABILITIES.okrzyk_pogromcy],
          },
        },
        {
          optionId: "pogromca-cel-gniewu",
          title: "Cel Gniewu",
          grants: {
            abilities: [PATH_POGROMCA_ABILITIES.cel_gniewu],
          },
        },
        {
          optionId: "pogromca-bez-litosci",
          title: "Bez litości!",
          grants: {
            skillRanks: [{ skillKey: "mbs", rank: 3 }],
            abilities: [PATH_POGROMCA_ABILITIES.bez_litosci],
          },
        },
      ],
    },
    {
      level: 17,
      chooseCount: 1,
      prompt: "Poziom 17: Otrzymujesz:",
      options: [
        {
          optionId: "pogromca-zatwardzialy-mysliwy",
          title: "Zatwardziały Myśliwy",
          grants: {
            abilities: [PATH_POGROMCA_ABILITIES.zatwardzialy_mysliwy],
          },
        },
      ],
    },
    {
      level: 21,
      chooseCount: 1,
      prompt: "Poziom 21: Otrzymujesz:",
      options: [
        {
          optionId: "pogromca-harpun-przeznaczenia",
          title: "Harpun Przeznaczenia i +1 Punkt Przeznaczenia",
          grants: {
            resourceMaxBonuses: { destinyPoints: 1 },
            abilities: [PATH_POGROMCA_ABILITIES.harpun_przeznaczenia],
          },
        },
      ],
    },
  ],
};
