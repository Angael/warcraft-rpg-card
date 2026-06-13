import { SCHOOL_KSIEGA_MAGII_CHAOSU } from "@/data/abilities/classes/schools/ksiega_magii_chaosu";
import { PATH_LOWCA_DEMONOW_ABILITIES } from "@/data/abilities/paths/czarnoksieznik/lowca_demonow";
import type { ClassPathDefinition } from "@/data/paths/types";
import { ABILITY_SCHOOL_ID, CLASS_ID, CLASS_PATH_ID } from "@/types/enums";

// TODO(sourcebook): Ścieżka Illidari removes access to Demonologia and grants
// leather armor access. The grant model can unlock schools, but cannot revoke a
// default school or represent armor proficiencies yet, so those rules are kept
// in the granted ability text.
export const PATH_CZARNOKSIEZNIK_LOWCA_DEMONOW: ClassPathDefinition = {
  classId: CLASS_ID.czarnoksieznik,
  pathId: CLASS_PATH_ID.czarnoksieznik_lowca_demonow,
  decisions: [
    {
      level: 1,
      chooseCount: 1,
      prompt: "Poziom 1: Otrzymujesz:",
      options: [
        {
          optionId: "lowca-demonow-podstawy",
          title: "Ścieżka Illidari, Zwinny Myśliwy i premie",
          grants: {
            statBonuses: { WS: 5, STA: 2 },
            abilitySchoolUnlocks: [ABILITY_SCHOOL_ID.ksiega_magii_chaosu],
            abilities: [
              PATH_LOWCA_DEMONOW_ABILITIES.sciezka_illidari,
              PATH_LOWCA_DEMONOW_ABILITIES.zwinny_mysliwy,
              SCHOOL_KSIEGA_MAGII_CHAOSU.abilities.wypalone_oczy,
            ],
          },
        },
      ],
    },
    {
      level: 4,
      chooseCount: 1,
      prompt: "Poziom 4: Wybierz premię do cechy",
      options: [
        {
          optionId: "lowca-demonow-zwierzyna-sta",
          title: "Zwierzyna i +3 STA",
          grants: {
            statBonuses: { STA: 3 },
            abilities: [PATH_LOWCA_DEMONOW_ABILITIES.zwierzyna],
          },
        },
        {
          optionId: "lowca-demonow-zwierzyna-spt",
          title: "Zwierzyna i +3 SPT",
          grants: {
            statBonuses: { SPT: 3 },
            abilities: [PATH_LOWCA_DEMONOW_ABILITIES.zwierzyna],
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
          optionId: "lowca-demonow-gola-doskonalosc",
          title: "Goła Doskonałość",
          grants: {
            abilities: [PATH_LOWCA_DEMONOW_ABILITIES.gola_doskonalosc],
          },
        },
        {
          optionId: "lowca-demonow-lowca-czarnoksieznikow",
          title: "Łowca Czarnoksiężników",
          grants: {
            abilities: [PATH_LOWCA_DEMONOW_ABILITIES.lowca_czarnoksieznikow],
          },
        },
        {
          optionId: "lowca-demonow-kopyta",
          title: "Kopyta",
          grants: {
            abilities: [PATH_LOWCA_DEMONOW_ABILITIES.kopyta],
          },
        },
      ],
    },
    {
      level: 12,
      chooseCount: 1,
      prompt: "Poziom 12: Wybierz 1 z poniższych i premię do cechy",
      options: [
        {
          optionId: "lowca-demonow-wyrzeczenia-sta",
          title: "Wyrzeczenia i +3 STA",
          grants: {
            statBonuses: { STA: 3 },
            abilities: [PATH_LOWCA_DEMONOW_ABILITIES.wyrzeczenia],
          },
        },
        {
          optionId: "lowca-demonow-wyrzeczenia-spt",
          title: "Wyrzeczenia i +3 SPT",
          grants: {
            statBonuses: { SPT: 3 },
            abilities: [PATH_LOWCA_DEMONOW_ABILITIES.wyrzeczenia],
          },
        },
        {
          optionId: "lowca-demonow-rogi-sta",
          title: "Rogi i +3 STA",
          grants: {
            statBonuses: { STA: 3 },
            abilities: [PATH_LOWCA_DEMONOW_ABILITIES.rogi],
          },
        },
        {
          optionId: "lowca-demonow-rogi-spt",
          title: "Rogi i +3 SPT",
          grants: {
            statBonuses: { SPT: 3 },
            abilities: [PATH_LOWCA_DEMONOW_ABILITIES.rogi],
          },
        },
      ],
    },
    {
      level: 17,
      chooseCount: 1,
      prompt: "Poziom 17: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "lowca-demonow-cienisty-calun",
          title: "Cienisty całun",
          grants: {
            abilities: [PATH_LOWCA_DEMONOW_ABILITIES.cienisty_calun],
          },
        },
        {
          optionId: "lowca-demonow-wladza-nad-swoim-przeznaczeniem",
          title: "Władza nad swoim przeznaczeniem",
          grants: {
            abilities: [
              PATH_LOWCA_DEMONOW_ABILITIES.wladza_nad_swoim_przeznaczeniem,
            ],
          },
        },
        {
          optionId: "lowca-demonow-skrzydla",
          title: "Skrzydła",
          grants: {
            abilities: [PATH_LOWCA_DEMONOW_ABILITIES.skrzydla],
          },
        },
      ],
    },
    {
      level: 22,
      chooseCount: 1,
      prompt: "Poziom 22: Otrzymujesz:",
      options: [
        {
          optionId: "lowca-demonow-forma-demona",
          title: "Forma Demona",
          grants: {
            abilities: [PATH_LOWCA_DEMONOW_ABILITIES.forma_demona],
          },
        },
      ],
    },
  ],
};
