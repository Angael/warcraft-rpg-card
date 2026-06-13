import { PATH_SZYBKOSTRZELNY_ABILITIES } from "@/data/abilities/paths/lotr/szybkostrzelny";
import type { ClassPathDefinition } from "@/data/paths/types";
import { CLASS_ID, CLASS_PATH_ID } from "@/types/enums";

export const PATH_LOTR_SZYBKOSTRZELNY: ClassPathDefinition = {
  classId: CLASS_ID.lotr,
  pathId: CLASS_PATH_ID.lotr_szybkostrzelny,
  decisions: [
    {
      level: 1,
      chooseCount: 1,
      prompt: "Poziom 1: Otrzymujesz:",
      options: [
        {
          optionId: "szybkostrzelny-podstawy",
          title: "Podstawy Szybkostrzelnego",
          grants: {
            statBonuses: { AGY: 2, PER: 2 },
            skillRanks: [{ skillKey: "akrobatyka", rank: 1 }],
            abilities: [
              PATH_SZYBKOSTRZELNY_ABILITIES.podwojny_ostrzal,
              PATH_SZYBKOSTRZELNY_ABILITIES.pasy_z_amunicja,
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
          optionId: "szybkostrzelny-zwinny-krok",
          title: "Zwinny Krok",
          grants: {
            abilities: [PATH_SZYBKOSTRZELNY_ABILITIES.zwinny_krok],
          },
        },
        {
          optionId: "szybkostrzelny-motywacja",
          title: "Motywacja",
          grants: {
            abilities: [PATH_SZYBKOSTRZELNY_ABILITIES.motywacja],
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
          optionId: "szybkostrzelny-przeslizg",
          title: "Prześlizg",
          grants: {
            abilities: [PATH_SZYBKOSTRZELNY_ABILITIES.przeslizg],
          },
        },
        {
          optionId: "szybkostrzelny-msciwy-strzal",
          title: "Mściwy strzał",
          grants: {
            abilities: [PATH_SZYBKOSTRZELNY_ABILITIES.msciwy_strzal],
          },
        },
      ],
    },
    {
      level: 14,
      chooseCount: 1,
      prompt: "Poziom 14: Otrzymujesz:",
      options: [
        {
          optionId: "szybkostrzelny-ekscytacja",
          title: "Strzelecka satysfakcja",
          grants: {
            abilities: [
              PATH_SZYBKOSTRZELNY_ABILITIES.strzelecka_satysfakcja,
              PATH_SZYBKOSTRZELNY_ABILITIES.wzmocnione_kolby,
              PATH_SZYBKOSTRZELNY_ABILITIES.rozstrzelanie,
            ],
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
          optionId: "szybkostrzelny-ostrzal-na-oslep",
          title: "Ostrzał na oślep",
          grants: {
            abilities: [PATH_SZYBKOSTRZELNY_ABILITIES.ostrzal_na_oslep],
          },
        },
      ],
    },
    {
      level: 22,
      chooseCount: 1,
      prompt: "Poziom 22: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "szybkostrzelny-ciagly-ostrzal",
          title: "Ciągły ostrzał",
          grants: {
            abilities: [PATH_SZYBKOSTRZELNY_ABILITIES.ciagly_ostrzal],
          },
        },
        {
          optionId: "szybkostrzelny-dobry-omen",
          title: "Dobry omen",
          grants: {
            abilities: [PATH_SZYBKOSTRZELNY_ABILITIES.dobry_omen],
          },
        },
        {
          optionId: "szybkostrzelny-taniec-smierci",
          title: "Taniec śmierci",
          grants: {
            abilities: [PATH_SZYBKOSTRZELNY_ABILITIES.taniec_smierci],
          },
        },
      ],
    },
  ],
};
