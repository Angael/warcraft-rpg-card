import { PATH_PIESNIARZ_BITEWNY_ABILITIES } from "@/data/abilities/paths/wojownik/piesniarz_bitewny";
import type { ClassPathDefinition } from "@/data/paths/types";
import { CLASS_ID, CLASS_PATH_ID } from "@/types/enums";

// TODO(sourcebook): Ciężka muzyka, nie pancerz removes plate armor access.
// The character model has no armor proficiency ledger, so the restriction is
// preserved in granted ability text only.
export const PATH_WOJOWNIK_PIESNIARZ_BITEWNY: ClassPathDefinition = {
  classId: CLASS_ID.wojownik,
  pathId: CLASS_PATH_ID.wojownik_piesniarz_bitewny,
  decisions: [
    {
      level: 1,
      chooseCount: 1,
      prompt: "Poziom 1: Otrzymujesz:",
      options: [
        {
          optionId: "piesniarz-bitewny-podstawy",
          title: "Wojenna Pieśń, Bitewny Rytm, Ciężka muzyka i premie",
          grants: {
            statBonuses: { CHA: 4, WS: 2 },
            skillRanks: [{ skillKey: "odgrywanie", rank: 2 }],
            pointsBonuses: { triumfBaseline: 2 },
            abilities: [
              PATH_PIESNIARZ_BITEWNY_ABILITIES.wojenna_piesn,
              PATH_PIESNIARZ_BITEWNY_ABILITIES.bitewny_rytm,
              PATH_PIESNIARZ_BITEWNY_ABILITIES.ciezka_muzyka_nie_pancerz,
            ],
          },
        },
      ],
    },
    {
      level: 3,
      chooseCount: 1,
      prompt: "Poziom 3: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "piesniarz-bitewny-chorysta",
          title: "Chórzysta",
          grants: {
            abilities: [PATH_PIESNIARZ_BITEWNY_ABILITIES.chorysta],
          },
        },
        {
          optionId: "piesniarz-bitewny-instrumentalista",
          title: "Instrumentalista",
          grants: {
            abilities: [PATH_PIESNIARZ_BITEWNY_ABILITIES.instrumentalista],
          },
        },
      ],
    },
    {
      level: 7,
      chooseCount: 1,
      prompt: "Poziom 7: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "piesniarz-bitewny-mocny-akord",
          title: "Mocny Akord",
          grants: {
            abilities: [PATH_PIESNIARZ_BITEWNY_ABILITIES.mocny_akord],
          },
        },
        {
          optionId: "piesniarz-bitewny-ogluszajace-nuty",
          title: "Ogłuszające nuty",
          grants: {
            abilities: [PATH_PIESNIARZ_BITEWNY_ABILITIES.ogluszajace_nuty],
          },
        },
      ],
    },
    {
      level: 11,
      chooseCount: 1,
      prompt: "Poziom 11: Otrzymujesz:",
      options: [
        {
          optionId: "piesniarz-bitewny-inspiracja-i-zryw",
          title: "Bardowska Inspiracja i Triumfalny zryw",
          grants: {
            abilities: [
              PATH_PIESNIARZ_BITEWNY_ABILITIES.bardowska_inspiracja,
              PATH_PIESNIARZ_BITEWNY_ABILITIES.triumfalny_zryw,
            ],
          },
        },
      ],
    },
    {
      level: 17,
      chooseCount: 2,
      prompt: "Poziom 17: Wybierz 2 z poniższych",
      options: [
        {
          optionId: "piesniarz-bitewny-godna-prezencja",
          title: "Godna Prezencja",
          grants: {
            statBonuses: { CHA: 10 },
            abilities: [PATH_PIESNIARZ_BITEWNY_ABILITIES.godna_prezencja],
          },
        },
        {
          optionId: "piesniarz-bitewny-piesn-potegi",
          title: "Pieśń Potęgi",
          grants: {
            abilities: [PATH_PIESNIARZ_BITEWNY_ABILITIES.piesn_potegi],
          },
        },
        {
          optionId: "piesniarz-bitewny-wzmacniajaca-piesn",
          title: "Wzmacniająca Pieśń",
          grants: {
            abilities: [PATH_PIESNIARZ_BITEWNY_ABILITIES.wzmacniajaca_piesn],
          },
        },
        {
          optionId: "piesniarz-bitewny-wirtuoz",
          title: "Wirtuoz",
          grants: {
            abilities: [PATH_PIESNIARZ_BITEWNY_ABILITIES.wirtuoz],
          },
        },
        {
          optionId: "piesniarz-bitewny-dzwieczna-tarcza",
          title: "Dźwięczna tarcza",
          grants: {
            abilities: [PATH_PIESNIARZ_BITEWNY_ABILITIES.dzwieczna_tarcza],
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
          optionId: "piesniarz-bitewny-oniemiajace-solo",
          title: "Oniemiające Solo",
          grants: {
            abilities: [PATH_PIESNIARZ_BITEWNY_ABILITIES.oniemiajace_solo],
          },
        },
      ],
    },
  ],
};
