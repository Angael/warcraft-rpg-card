import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:krolestwo_gilneas",
    kind: "race",
    name: "Królestwo Gilneas",
    page: 24,
    images: [
      {
        src: "/wiki/images/origin/krolestwo_gilneas_worgeni.avif",
        page: 24,
        width: 585,
        height: 770,
      },
    ],
    text: "### Królestwo za Murem\nPodczas gdy reszta Wschodnich Królestw zmagała się z kryzysami Trzeciej Wojny, Królestwo Gilneas postanowiło osłonić się przed zmartwieniami budując ogromny mur. Państwo zerwało kontakty z zewnętrznym światem i rozpoczęło politykę izolacyjną.\n\n### Klątwa Wilka\nW ciągu ostatnich lat, na granicach Gilneas zaczęły pojawiać się dziwne, podobne do wilków humanoidalne istoty. Nie wiadomo dokładnie skąd pochodziły – niektórzy twierdzą, że były efektem eksperymentów\n\n### Magów Królewskich, Mającym na Celu Powstrzymanie\n\nNieumarłych, inni mówią, że to starożytne potwory stworzone przez magię starszą niż ludzkość. Pewnym jest natomiast, że ugryzienie przez taką istotę nakłada na nieszczęsną ofiarę klątwę. Po kilku dniach gorączki i omamów, człowiek przemienia się w potwora.\n\n### Inwazja Porzuconych\nZ kryzysu wewnętrznego wywołanego pojawieniem się Worgenów skorzystali Porzuceni. Wypowiedzieli ukrytemu za murem Królestwu otwartą wojnę, której Gilneas nie mógł wygrać. Większość populacji udała się na tułaczkę po wielkim, nieznanym świecie.",
    fields: {
      Rozmiar: "średni [człowiek: 1,6-1,9 m, Worgen: 1,8-2,1 m]",
      Języki: "wspólny, ludzki",
      Przynależność: "Przymierze",
      "Cechy rasowe": "+2 STA",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "STA",
        amount: 2,
      },
      {
        kind: "ability",
        abilityId: "ability:krolestwo_gilneas:widmo_wilka",
      },
      {
        kind: "ability",
        abilityId: "ability:krolestwo_gilneas:niestygnacy_gniew",
      },
    ],
  },
  abilities: [
    {
      id: "ability:krolestwo_gilneas:widmo_wilka",
      kind: "ability",
      name: "Widmo Wilka",
      page: 24,
      text: "na początku tury, Bohater ma 25 szansy na oczyszczenie 1 negatywnego (wybranego) efektu magicznego, którym jest objęty.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Na początku tury masz 25 szansy na oczyszczenie 1 wybranego negatywnego efektu magicznego, którym jesteś objęty.",
            when: [
              {
                kind: "inFight",
              },
            ],
          },
        ],
      },
    },
    {
      id: "ability:krolestwo_gilneas:niestygnacy_gniew",
      kind: "ability",
      name: "Niestygnący gniew",
      page: 24,
      text: "zwiększa o 5 szansę na sukces wszystkich akcji ofensywnych wymierzonych przeciwko Nieumarłym.",
      combat: {
        passive: [
          {
            kind: "chance",
            scope: {
              kind: "all",
            },
            amount: 5,
            when: [
              {
                kind: "judged",
                note: "Tylko akcje ofensywne przeciwko Nieumarłym.",
              },
            ],
          },
        ],
      },
    },
  ],
  origins: [
    {
      origin: {
        id: "origin:krolestwo_gilneas:ludzie_z_gilneas",
        kind: "origin",
        name: "Ludzie z Gilneas",
        page: 24,
        images: [
          {
            src: "/wiki/images/origin/krolestwo_gilneas_ludzie_z_gilneas.avif",
            page: 24,
            width: 607,
            height: 718,
          },
        ],
        text: "Nie wszyscy mieszkańcy Gilneas doświadczyli Klątwy Wilka. Wielu z nich nadal próbuje wieść spokojne życie na uchodźctwie. Niektórzy jednak wybrali ryzykowny żywot. Przemierzają całe Azeroth polując na siły nieczyste. Szczególną nienawiść odczuwają w stosunku do wszystkiego co jest nieumarłe.\n\n- +5 Odwagi",
        fields: {
          "Cechy rasowe": "+3 PER",
          Otrzymuje: "„Wyczucie Aury (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "PER",
            amount: 3,
          },
          {
            kind: "skillRank",
            skillId: "skill:wyczucie_aury",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId:
              "ability:krolestwo_gilneas_ludzie_z_gilneas:determinacja",
          },
        ],
      },
      abilities: [
        {
          id: "ability:krolestwo_gilneas_ludzie_z_gilneas:determinacja",
          kind: "ability",
          name: "Determinacja",
          page: 24,
          text: "jeżeli postać nie zda testu, otrzymuje ładunek „Determinacji” [maksymalnie 7 ładunków]. Postać może zużyć (jako darmową akcję) wszystkie zebrane przez siebie ładunki, gdy ma nie zdać wybranego testu, by obniżyć wyrzucony wynik o 2 x liczba ładunków. Obniżenie wartości rzutu nie może wywołać krytycznego sukcesu.",
          combat: {
            counters: [
              {
                id: "determinacja",
                name: "Determinacja",
                max: 7,
              },
            ],
            triggers: [
              {
                on: "fail",
                gain: [
                  {
                    pool: {
                      counter: "determinacja",
                    },
                    amount: 1,
                  },
                ],
              },
            ],
            pending: [
              {
                need: "counter",
                note: "Wydaj wszystkie ładunki jako darmową akcję, aby obniżyć wynik wybranego nieudanego testu o 2 za ładunek, bez uzyskania sukcesu krytycznego.",
              },
            ],
          },
        },
      ],
    },
    {
      origin: {
        id: "origin:krolestwo_gilneas:worgeni",
        kind: "origin",
        name: "Worgeni",
        page: 24,
        images: [
          {
            src: "/wiki/images/origin/krolestwo_gilneas_worgeni.avif",
            page: 24,
            width: 585,
            height: 770,
          },
        ],
        text: "Dotknięci Klątwą Wilka obywatele Gilneas uczą się kontrolować swoje zwierzęce instynkty. To co wydało się z początku koszmarem na jawie, rozpoczęło rodzić owoce. Worgeni poprzysięgli przekuć tę klątwę w swoją siłę. Wielu zaciągnęło się do armii Przymierza, inni podróżują po świecie jako poszukiwacze przygód. Każdy chce odnaleźć swoje miejsce w wielkim świecie.",
        fields: {
          "Cechy rasowe": "+3 STR, +3 AGY, -3 INT",
          Otrzymuje: "„Zastraszenie & Przesłuchiwanie (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "STR",
            amount: 3,
          },
          {
            kind: "characteristic",
            stat: "AGY",
            amount: 3,
          },
          {
            kind: "characteristic",
            stat: "INT",
            amount: -3,
          },
          {
            kind: "skillRank",
            skillId: "skill:zastraszanie_przesluchiwanie",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:krolestwo_gilneas_worgeni:forma_wilka",
          },
          {
            kind: "ability",
            abilityId: "ability:krolestwo_gilneas_worgeni:klatwa_wilka",
          },
        ],
      },
      abilities: [
        {
          id: "ability:krolestwo_gilneas_worgeni:forma_wilka",
          kind: "ability",
          name: "Forma Wilka",
          page: 24,
          text: "przeklęty człowiek może zmieniać swoją formę w Worgena. W tej postaci zasięg jego Szarży i Biegu jest zwiększony o 1, a jego szansa na trafienie krytyczne rośnie o 3%. Twoje ataki bez broni liczą się jako broń jednoręczna zadająca 1d6 + 1/20 AGY (zwarcie). Transformacja jest darmową, pewną akcją. Powrót do formy Człowieka zajmuje 0,5 tury i jest pewną akcją typu „Inne”.",
          combat: {
            effect: {
              kind: "form",
              exitCastTime: {
                turns: 0.5,
              },
              bonuses: [
                {
                  kind: "stat",
                  grant: {
                    kind: "movement",
                    movement: 0,
                    charge: 1,
                    run: 1,
                  },
                },
                {
                  kind: "critRange",
                  scope: {
                    kind: "all",
                  },
                  amount: 3,
                },
              ],
            },
            pending: [
              {
                need: "transformation",
                note: "W formie atak bez broni liczy się jako broń jednoręczna do walki w zwarciu i zadaje 1d6+1/20 AGY.",
              },
            ],
          },
        },
        {
          id: "ability:krolestwo_gilneas_worgeni:klatwa_wilka",
          kind: "ability",
          name: "Klątwa Wilka",
          page: 24,
          text: "tej istoty nie można wskrzesić jako nieumarłego. Zwiększa szansę na sukces akcji ofensywnych przeciwko Nieumarłym o 5.",
          combat: {
            passive: [
              {
                kind: "chance",
                scope: {
                  kind: "all",
                },
                amount: 5,
                when: [
                  {
                    kind: "judged",
                    note: "Tylko akcje ofensywne przeciwko Nieumarłym.",
                  },
                ],
              },
            ],
          },
        },
      ],
    },
  ],
};

export default data;
