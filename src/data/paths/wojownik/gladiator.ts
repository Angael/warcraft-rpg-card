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
          description:
            "Zwiększa Siłę (STR) o 4. Rozpoczynasz z umiejętnością „Parada (2)”.",
          grants: {
            statBonuses: { STR: 4 },
            skills: [{ name: "Parada", rank: 2 }],
          },
        },
        {
          optionId: "niewolnik",
          title: "Niewolnik",
          description:
            "Zwiększa Żywotność (STA) o 4. Rozpoczynasz z umiejętnością „Wytrzymałość (2)”.",
          grants: {
            statBonuses: { STA: 4 },
            skills: [{ name: "Wytrzymałość", rank: 2 }],
          },
        },
        {
          optionId: "awanturnik",
          title: "Awanturnik",
          description:
            "Zwiększa Charyzmę (CHA) o 6. Rozpoczynasz z umiejętnością „Sztuki Walki (2)”.",
          grants: {
            statBonuses: { CHA: 6 },
            skills: [{ name: "Sztuki Walki", rank: 2 }],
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
          description:
            "Kiedy korzystasz z samych mieczy, twoje szanse na Paradę i Unik rosną o 4+1/20 WS.",
          grants: {
            abilities: [PATH_GLADIATOR_ABILITIES.specjalizacja_miecze],
          },
        },
        {
          optionId: "spec-mloty",
          title: "Specjalizacja: Młoty",
          description:
            "Kiedy wykonujesz atak podstawowy młotem, jego obrażenia penetrują dodatkowo 1 punkt Pancerza.",
          grants: {
            abilities: [PATH_GLADIATOR_ABILITIES.specjalizacja_mloty],
          },
        },
        {
          optionId: "spec-topory",
          title: "Specjalizacja: Topory",
          description:
            "Atak podstawowy przy użyciu topora, który trafił w zakresie 01-08, będzie zadawał 200% obrażeń.",
          grants: {
            abilities: [PATH_GLADIATOR_ABILITIES.specjalizacja_topory],
          },
        },
        {
          optionId: "spec-drzewcowa",
          title: "Specjalizacja: Broń Drzewcowa",
          description:
            "Ataki podstawowe wyprowadzone przy pomocy broni drzewcowej mogą być wyprowadzane w cele w zasięgu 2,5 jednostki.",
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
          description:
            "Jeśli korzystasz z tarczy, jej szansa na blok rośnie o 5, a twój Pancerz o 1.",
          grants: {
            abilities: [PATH_GLADIATOR_ABILITIES.specjalizacja_tarcze],
          },
        },
        {
          optionId: "blizniacze-ostrza",
          title: "Specjalizacja: Bliźniacze Ostrza",
          description:
            "Jeśli oba twoje ataki podstawowe trafiły, możesz wyprowadzić kolejny atak podstawowy ze zmniejszoną szansą trafienia.",
          grants: {
            abilities: [
              PATH_GLADIATOR_ABILITIES.specjalizacja_blizniacze_ostrza,
            ],
          },
        },
        {
          optionId: "wielkie-ostrze",
          title: "Specjalizacja: Wielkie Ostrze",
          description:
            "Jeśli korzystasz z jednej broni dwuręcznej, obrażenia „Heroicznego Ciosu” rosną.",
          grants: {
            abilities: [PATH_GLADIATOR_ABILITIES.specjalizacja_wielkie_ostrze],
          },
        },
        {
          optionId: "ulubieniec-tlumu",
          title: "Ulubieniec Tłumu",
          description:
            "Użycie okrzyku bojowego zwiększa obrażenia kolejnego trafionego ataku podstawowego lub szarży.",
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
          description: "Wybierz cechę, która rośnie o +2.",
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
          description: "Zaczynasz każdą walkę z 1 dodatkowym punktem Gniewu.",
          grants: {
            abilities: [PATH_GLADIATOR_ABILITIES.dodatkowy_gniew_na_start],
          },
        },
        {
          optionId: "minus1zycia-plus5cecha",
          title: "-1 Życia, +5 wybranej Cechy",
          description: "Kosztem 1 Życia zwiększasz wybraną cechę o 5.",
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
          description: "Zwiększa Charyzmę o 4.",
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
          description:
            "Jeśli w promieniu 8-1/10 CHA [min. 2,5 j.] jest tylko jeden wróg, twoja szansa na wszystkie akcje wymierzone przeciw niemu rośnie o 6, a także generujesz dodatkowo 1 punkt Gniewu na koniec tury. Zwiększa STR o 2 i CHA o 2.",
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
          description:
            "Ataki podstawowe generują dodatkowo 1 punkt Gniewu i utrudniają Paradę przeciwnika.",
          grants: {
            abilities: [PATH_GLADIATOR_ABILITIES.ostrze_gniewu],
          },
        },
        {
          optionId: "rozdzierajace-uderzenia",
          title: "Rozdzierające Uderzenia",
          description:
            "Kolejne ataki podstawowe mogą ignorować pancerz celu, z limitem kumulacji.",
          grants: {
            abilities: [PATH_GLADIATOR_ABILITIES.rozdzierajace_uderzenia],
          },
        },
      ],
    },
  ],
};
