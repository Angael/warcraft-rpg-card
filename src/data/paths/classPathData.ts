import type { PathDecisionOption } from "@/types/classProgression";

export interface ClassPathDecisionDefinition {
  level: number;
  chooseCount: number;
  prompt: string;
  options: PathDecisionOption[];
}

export interface ClassPathDefinition {
  className: string;
  pathName: string;
  decisions: ClassPathDecisionDefinition[];
}

export const CLASS_PATH_DEFINITIONS: ClassPathDefinition[] = [
  {
    className: "Wojownik",
    pathName: "Gladiator",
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
            manualOnly: true,
          },
          {
            optionId: "spec-mloty",
            title: "Specjalizacja: Młoty",
            description:
              "Kiedy wykonujesz atak podstawowy młotem, jego obrażenia penetrują dodatkowo 1 punkt Pancerza.",
            manualOnly: true,
          },
          {
            optionId: "spec-topory",
            title: "Specjalizacja: Topory",
            description:
              "Atak podstawowy przy użyciu topora, który trafił w zakresie 01-08, będzie zadawał 200% obrażeń.",
            manualOnly: true,
          },
          {
            optionId: "spec-drzewcowa",
            title: "Specjalizacja: Broń Drzewcowa",
            description:
              "Ataki podstawowe wyprowadzone przy pomocy broni drzewcowej mogą być wyprowadzane w cele w zasięgu 2,5 jednostki.",
            manualOnly: true,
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
            manualOnly: true,
          },
          {
            optionId: "blizniacze-ostrza",
            title: "Specjalizacja: Bliźniacze Ostrza",
            description:
              "Jeśli oba twoje ataki podstawowe trafiły, możesz wyprowadzić kolejny atak podstawowy ze zmniejszoną szansą trafienia.",
            manualOnly: true,
          },
          {
            optionId: "wielkie-ostrze",
            title: "Specjalizacja: Wielkie Ostrze",
            description:
              "Jeśli korzystasz z jednej broni dwuręcznej, obrażenia „Heroicznego Ciosu” rosną.",
            manualOnly: true,
          },
          {
            optionId: "ulubieniec-tlumu",
            title: "Ulubieniec Tłumu",
            description:
              "Użycie okrzyku bojowego zwiększa obrażenia kolejnego trafionego ataku podstawowego lub szarży.",
            manualOnly: true,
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
            manualOnly: true,
          },
          {
            optionId: "bonus-gniew-start",
            title: "Dodatkowy punkt Gniewu na start walki",
            description: "Zaczynasz każdą walkę z 1 dodatkowym punktem Gniewu.",
            manualOnly: true,
          },
          {
            optionId: "minus1zycia-plus5cecha",
            title: "-1 Życia, +5 wybranej Cechy",
            description: "Kosztem 1 Życia zwiększasz wybraną cechę o 5.",
            manualOnly: true,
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
        prompt: "Poziom 16: Wybierz 1 z poniższych",
        options: [
          {
            optionId: "mistrz-areny",
            title: "Mistrz Areny",
            description:
              "Premie w walce 1v1 oraz dodatkowa generacja Gniewu na koniec tury.",
            manualOnly: true,
          },
          {
            optionId: "plus2str-plus2cha",
            title: "+2 STR, +2 CHA",
            description: "Zwiększa STR o 2 i CHA o 2.",
            grants: {
              statBonuses: { STR: 2, CHA: 2 },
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
            manualOnly: true,
          },
          {
            optionId: "rozdzierajace-uderzenia",
            title: "Rozdzierające Uderzenia",
            description:
              "Kolejne ataki podstawowe mogą ignorować pancerz celu, z limitem kumulacji.",
            manualOnly: true,
          },
        ],
      },
    ],
  },
];
