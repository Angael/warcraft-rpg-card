import { SCHOOL_ZIEMIA } from "@/data/abilities/classes/schools/ziemia";
import { PATH_SZAMAN_BITEWNY_ABILITIES } from "@/data/abilities/paths/szaman/szaman_bitewny";
import type { ClassPathDefinition } from "@/data/paths/types";
import { ABILITY_SCHOOL_ID, CLASS_ID, CLASS_PATH_ID } from "@/types/enums";

// TODO(sourcebook): Furia Przodków grants a path-local Furia resource pool.
// The character model has no path-local resource pools, so the rule is preserved
// in the granted ability text only.
export const PATH_SZAMAN_SZAMAN_BITEWNY: ClassPathDefinition = {
  classId: CLASS_ID.szaman,
  pathId: CLASS_PATH_ID.szaman_szaman_bitewny,
  decisions: [
    {
      level: 1,
      chooseCount: 1,
      prompt: "Poziom 1: Otrzymujesz:",
      options: [
        {
          optionId: "szaman-bitewny-podstawy",
          title: "Bitewny Rytm, Podstawy obrony i premie",
          grants: {
            statBonuses: { WS: 2, STR: 2 },
            abilitySchoolUnlocks: [ABILITY_SCHOOL_ID.ziemia],
            abilities: [
              PATH_SZAMAN_BITEWNY_ABILITIES.bitewny_rytm,
              SCHOOL_ZIEMIA.abilities.ziemia_podstawy_obrony,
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
          optionId: "szaman-bitewny-furia-przodkow",
          title: "Furia Przodków",
          grants: {
            abilities: [PATH_SZAMAN_BITEWNY_ABILITIES.furia_przodkow],
          },
        },
      ],
    },
    {
      level: 9,
      chooseCount: 1,
      prompt: "Poziom 9: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "szaman-bitewny-kontratak",
          title: "Kontratak",
          grants: {
            abilities: [PATH_SZAMAN_BITEWNY_ABILITIES.kontratak],
          },
        },
        {
          optionId: "szaman-bitewny-wyladowanie",
          title: "Wyładowanie",
          grants: {
            abilities: [PATH_SZAMAN_BITEWNY_ABILITIES.wyladowanie],
          },
        },
      ],
    },
    {
      level: 12,
      chooseCount: 1,
      prompt: "Poziom 12: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "szaman-bitewny-specjalizacja-bronie-dwureczne",
          title: "Specjalizacja w broniach dwuręcznych",
          grants: {
            abilities: [
              PATH_SZAMAN_BITEWNY_ABILITIES.specjalizacja_bronie_dwureczne,
            ],
          },
        },
        {
          optionId: "szaman-bitewny-specjalizacja-bronie-jednoreczne",
          title: "Specjalizacja w broniach jednoręcznych",
          grants: {
            abilities: [
              PATH_SZAMAN_BITEWNY_ABILITIES.specjalizacja_bronie_jednoreczne,
            ],
          },
        },
        {
          optionId: "szaman-bitewny-specjalizacja-tarcze",
          title: "Specjalizacja w tarczach",
          grants: {
            abilities: [PATH_SZAMAN_BITEWNY_ABILITIES.specjalizacja_tarcze],
          },
        },
      ],
    },
    {
      level: 18,
      chooseCount: 1,
      prompt: "Poziom 18: Otrzymujesz:",
      options: [
        {
          optionId: "szaman-bitewny-reinkarnacja-i-ofensywa",
          title: "Reinkarnacja i Przeładowana ofensywa",
          grants: {
            abilities: [
              PATH_SZAMAN_BITEWNY_ABILITIES.reinkarnacja,
              PATH_SZAMAN_BITEWNY_ABILITIES.przeladowana_ofensywa,
            ],
          },
        },
      ],
    },
  ],
};
