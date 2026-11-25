import { PATH_GLADIATOR_ABILITIES } from "@/data/abilities/paths/wojownik/gladiator";
import type { ClassPathDefinition } from "@/data/paths/types";
import { CLASS_ID, CLASS_PATH_ID } from "@/types/enums";

export const PATH_WOJOWNIK_GLADIATOR: ClassPathDefinition = {
  classId: CLASS_ID.wojownik,
  pathId: CLASS_PATH_ID.wojownik_gladiator,
  decisions: [
    {
      level: 1,
      chooseCount: 1,
      prompt: "Poziom 1: Wybierz 1 z poniższych",
      options: [
        {
          optionId: "zawodowiec",
          title: "Zawodowiec",
          grants: {
            statBonuses: { STR: 4 },
            skillRanks: [{ skillKey: "parada", rank: 2 }],
          },
        },
        {
          optionId: "niewolnik",
          title: "Niewolnik",
          grants: {
            statBonuses: { STA: 4 },
            skillRanks: [{ skillKey: "wytrzymalosc", rank: 2 }],
          },
        },
        {
          optionId: "awanturnik",
          title: "Awanturnik",
          grants: {
            statBonuses: { CHA: 6 },
            skillRanks: [{ skillKey: "sztuki-walki", rank: 2 }],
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
          optionId: "spec-miecze",
          title: "Specjalizacja: Miecze",
          grants: {
            abilities: [PATH_GLADIATOR_ABILITIES.specjalizacja_miecze],
          },
        },
        {
          optionId: "spec-mloty",
          title: "Specjalizacja: Młoty",
          grants: {
            abilities: [PATH_GLADIATOR_ABILITIES.specjalizacja_mloty],
          },
        },
        {
          optionId: "spec-topory",
          title: "Specjalizacja: Topory",
          grants: {
            abilities: [PATH_GLADIATOR_ABILITIES.specjalizacja_topory],
          },
        },
        {
          optionId: "spec-drzewcowa",
          title: "Specjalizacja: Broń Drzewcowa",
          grants: {
            abilities: [PATH_GLADIATOR_ABILITIES.specjalizacja_bron_drzewcowa],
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
          optionId: "spec-tarcze",
          title: "Specjalizacja: Tarcze",
          grants: {
            abilities: [PATH_GLADIATOR_ABILITIES.specjalizacja_tarcze],
          },
        },
        {
          optionId: "blizniacze-ostrza",
          title: "Specjalizacja: Bliźniacze Ostrza",
          grants: {
            abilities: [
              PATH_GLADIATOR_ABILITIES.specjalizacja_blizniacze_ostrza,
            ],
          },
        },
        {
          optionId: "wielkie-ostrze",
          title: "Specjalizacja: Wielkie Ostrze",
          grants: {
            abilities: [PATH_GLADIATOR_ABILITIES.specjalizacja_wielkie_ostrze],
          },
        },
        {
          optionId: "ulubieniec-tlumu",
          title: "Ulubieniec Tłumu",
          grants: {
            abilities: [PATH_GLADIATOR_ABILITIES.ulubieniec_tlumu],
          },
        },
      ],
    },
    {
      level: 11,
      chooseCount: 2,
      prompt: "Poziom 11: Wybierz 2 z poniższych",
      options: [
        {
          optionId: "plus2-cecha",
          title: "+2 do wybranej Cechy",
          parameters: [
            {
              parameterId: "selectedCharacteristic",
              label: "Wybierz cechę",
              kind: "characteristic",
            },
          ],
          grants: {
            selectedCharacteristicBonuses: [
              { parameterId: "selectedCharacteristic", amount: 2 },
            ],
          },
        },
        {
          optionId: "bonus-gniew-start",
          title: "Dodatkowy punkt Gniewu na start walki",
          grants: {
            abilities: [PATH_GLADIATOR_ABILITIES.dodatkowy_gniew_na_start],
          },
        },
        {
          optionId: "minus1zycia-plus5cecha",
          title: "-1 Życia, +5 wybranej Cechy",
          parameters: [
            {
              parameterId: "selectedCharacteristic",
              label: "Wybierz cechę",
              kind: "characteristic",
            },
          ],
          grants: {
            resourceMaxBonuses: { health: -1 },
            selectedCharacteristicBonuses: [
              { parameterId: "selectedCharacteristic", amount: 5 },
            ],
          },
        },
        {
          optionId: "plus4-cha",
          title: "+4 CHA",
          grants: {
            statBonuses: { CHA: 4 },
          },
        },
      ],
    },
    {
      level: 16,
      chooseCount: 1,
      prompt: "Poziom 16: Otrzymujesz:",
      options: [
        {
          optionId: "mistrz-areny-plus2str-plus2cha",
          title: "Mistrz Areny, +2 STR, +2 CHA",
          grants: {
            statBonuses: { STR: 2, CHA: 2 },
            abilities: [PATH_GLADIATOR_ABILITIES.mistrz_areny],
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
          optionId: "ostrze-gniewu",
          title: "Ostrze Gniewu",
          grants: {
            abilities: [PATH_GLADIATOR_ABILITIES.ostrze_gniewu],
          },
        },
        {
          optionId: "rozdzierajace-uderzenia",
          title: "Rozdzierające Uderzenia",
          grants: {
            abilities: [PATH_GLADIATOR_ABILITIES.rozdzierajace_uderzenia],
          },
        },
      ],
    },
  ],
};
