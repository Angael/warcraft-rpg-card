import { PATH_BERSERKER_ABILITIES } from "@/data/abilities/paths/wojownik/berserker";
import type { ClassPathDefinition } from "@/data/paths/types";
import { CLASS_ID, CLASS_PATH_ID } from "@/types/enums";

export const PATH_WOJOWNIK_BERSERKER: ClassPathDefinition = {
  classId: CLASS_ID.wojownik,
  pathId: CLASS_PATH_ID.wojownik_berserker,
  decisions: [
    {
      level: 1,
      chooseCount: 1,
      prompt: "Poziom 1: Otrzymujesz",
      options: [
        {
          optionId: "prawdziwy-berserker",
          title: "Prawdziwy Berserker, +2 STR, +2 STA",
          grants: {
            statBonuses: { STR: 2, STA: 2 },
            abilities: [
              PATH_BERSERKER_ABILITIES.zmniejszony_wspolczynnik_doswiadczenia,
              PATH_BERSERKER_ABILITIES.prawdziwy_berserker,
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
          optionId: "ramiona-ponad-bronie",
          title: "Ramiona ponad bronie",
          grants: {
            abilities: [PATH_BERSERKER_ABILITIES.ramiona_ponad_bronie],
          },
        },
        {
          optionId: "rzez",
          title: "Rzeź",
          grants: {
            abilities: [PATH_BERSERKER_ABILITIES.rzez],
          },
        },
      ],
    },
    {
      level: 6,
      chooseCount: 2,
      prompt: "Poziom 6: Wybierz 2 z poniższych",
      options: [
        {
          optionId: "adrenalina",
          title: "Adrenalina",
          grants: {
            abilities: [PATH_BERSERKER_ABILITIES.adrenalina],
          },
        },
        {
          optionId: "emocje",
          title: "Emocje",
          grants: {
            abilities: [PATH_BERSERKER_ABILITIES.emocje],
          },
        },
        {
          optionId: "wola-przetrwania",
          title: "Wola Przetrwania",
          grants: {
            abilities: [PATH_BERSERKER_ABILITIES.wola_przetrwania],
          },
        },
        {
          optionId: "ujscie-szalu",
          title: "Ujście Szału",
          grants: {
            abilities: [PATH_BERSERKER_ABILITIES.ujscie_szalu],
          },
        },
        {
          optionId: "zaprzeczenie",
          title: "Zaprzeczenie",
          grants: {
            abilities: [PATH_BERSERKER_ABILITIES.zaprzeczenie],
          },
        },
        {
          optionId: "desperacja",
          title: "Desperacja",
          grants: {
            abilities: [PATH_BERSERKER_ABILITIES.desperacja],
          },
        },
      ],
    },
    {
      level: 11,
      chooseCount: 1,
      prompt: "Poziom 11: Otrzymujesz",
      options: [
        {
          optionId: "krew-na-rekach-demoralizujace-jeki",
          title: "Krew na rękach, Demoralizujące Jęki",
          grants: {
            abilities: [
              PATH_BERSERKER_ABILITIES.krew_na_rekach,
              PATH_BERSERKER_ABILITIES.demoralizujace_jeki,
            ],
          },
        },
      ],
    },
    {
      level: 16,
      chooseCount: 1,
      prompt: "Poziom 16: Otrzymujesz",
      options: [
        {
          optionId: "bastion-gniewu-niezniszczalny-taran",
          title: "Bastion Gniewu, Niezniszczalny Taran",
          grants: {
            abilities: [
              PATH_BERSERKER_ABILITIES.bastion_gniewu,
              PATH_BERSERKER_ABILITIES.niezniszczalny_taran,
            ],
          },
        },
      ],
    },
    {
      level: 23,
      chooseCount: 1,
      prompt: "Poziom 23: Otrzymujesz",
      options: [
        {
          optionId: "niepohamowany-szal",
          title: "Niepohamowany szał",
          grants: {
            abilities: [PATH_BERSERKER_ABILITIES.niepohamowany_szal],
          },
        },
      ],
    },
  ],
};
