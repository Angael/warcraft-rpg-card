import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:jinyu",
    kind: "race",
    name: "Jinyu",
    page: 42,
    images: [
      {
        src: "/wiki/images/origin/jinyu_jinyu_z_pearlfin.avif",
        page: 42,
        width: 562,
        height: 694,
      },
    ],
    text: "### Lud Magicznych Wód\n\nJinyu to rasa wywodząca się z Murloków, których ciała i umysły ewoluowały dzięki magicznym wodom w sadzawkach Doliny Wiecznego Rozkwitu na Pandarii. Pokojowe Jinyu czczą Niebian – duchy dzikich bogów strzegące Pandarii. W zamian za trybut, Niebianie jeszcze głębiej rozwinęli ich siły duchowe i inteligencję, błogosławiąc ich.\n\n### Ciężar Wojen\n\nImperium Jinyu było rozległe w okresie przed Rozbiciem świata. Gdy Lei Shen, legendarny cesarz Mogu, zaatakował ten pokojowy lud, bronili się dzielnie przez 40 dni i nocy, by ostatecznie ulec i zostać niewolnikami na wiele lat, wraz z Pandarenami i innymi cywilizacjami Pandarii.",
    fields: {
      Rozmiar: "średni [około 1,9-2,6 m]",
      Języki: "wspólny, nerglish, mogu",
      Przynależność: "Neutralne, Przymierze",
      "Cechy rasowe": "+3 SPT",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "SPT",
        amount: 3,
      },
      {
        kind: "ability",
        abilityId: "ability:jinyu:harmonia_wod",
      },
      {
        kind: "ability",
        abilityId: "ability:jinyu:jak_ryba_w_wodzie",
      },
    ],
  },
  abilities: [
    {
      id: "ability:jinyu:harmonia_wod",
      kind: "ability",
      name: "Harmonia Wód",
      page: 42,
      text: "otrzymuje „Koncentracja (1)”. Po zdaniu testu na Koncentrację, generujesz 1d4-1 Energii / Gniewu i redukujesz Szaleństwo o 1.",
      combat: {
        triggers: [
          {
            on: "manual",
            label: "Zdana Koncentracja",
            gain: [
              {
                pool: { resource: "energy" },
                amount: "1d4-1",
                or: [{ resource: "rage" }],
              },
            ],
          },
        ],
        passive: [
          {
            kind: "reminder",
            note: "Zdana Koncentracja zmniejsza też Szaleństwo o 1.",
          },
        ],
      },
      grants: [
        {
          kind: "skillRank",
          skillId: "skill:koncentracja",
          rank: 1,
        },
      ],
    },
    {
      id: "ability:jinyu:jak_ryba_w_wodzie",
      kind: "ability",
      name: "Jak ryba w wodzie",
      page: 42,
      text: "Jinyu rozpoczyna grę z umiejętnością podstawową „Pływanie (3)”. Zwiększa zasięg ruchu w wodzie o +1/+1/+3. Jinyu może swobodnie oddychać pod wodą, tak samo jak na lądzie.",
      combat: {
        passive: [
          {
            kind: "stat",
            grant: {
              kind: "movement",
              movement: 1,
              charge: 1,
              run: 3,
            },
            when: [
              {
                kind: "judged",
                note: "Podczas ruchu w wodzie.",
              },
            ],
          },
        ],
      },
      grants: [
        {
          kind: "skillRank",
          skillId: "skill:plywanie",
          rank: 3,
        },
      ],
    },
  ],
  origins: [
    {
      origin: {
        id: "origin:jinyu:ankoanie",
        kind: "origin",
        name: "Ankoanie",
        page: 42,
        images: [
          {
            src: "/wiki/images/origin/jinyu_ankoanie.avif",
            page: 42,
            width: 625,
            height: 579,
          },
        ],
        text: "Ankoanie to głębinowi kuzyni Jinyu, którzy opuścili Pandarię lata temu, by polować w morskich głębinach. Zostali praktycznie wytępieni przez Nagi, dlatego klan Ostrza Fali walczy z tymi stworzeniami od lat, poprzysięgając zemstę po tym, gdy ich lider został zabity przez Królową Azsharę. Ten dumny lud jest tak nieliczny, że nie mogą liczyć na odbudowę trwałej cywilizacji, ale pojedyncze klany zaskakują wielu swoją determinacją i zręcznością.",
        fields: {
          "Cechy rasowe": "+2 AGY, +2 STR, -2 SPT",
          Otrzymuje: "„Sztuka Przetrwania (1 i 2)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "AGY",
            amount: 2,
          },
          {
            kind: "characteristic",
            stat: "STR",
            amount: 2,
          },
          {
            kind: "characteristic",
            stat: "SPT",
            amount: -2,
          },
          {
            kind: "skillRank",
            skillId: "skill:sztuka_przetrwania",
            rank: 2,
          },
          {
            kind: "ability",
            abilityId: "ability:jinyu_ankoanie:taniec_ostrzy",
          },
          {
            kind: "ability",
            abilityId: "ability:jinyu_ankoanie:walczacy_o_przetrwanie",
          },
          {
            kind: "ability",
            abilityId: "ability:jinyu_ankoanie:nemezis_z_glebin",
          },
        ],
      },
      abilities: [
        {
          id: "ability:jinyu_ankoanie:taniec_ostrzy",
          kind: "ability",
          name: "Taniec ostrzy",
          page: 42,
          text: "jeśli w swojej turze przemieściłeś się o co najmniej 4 j., oraz wykonałeś akcję ofensywną, zyskujesz 1 ładunek Zwinności. Możesz posiadać maksymalnie 5 ładunków. Na początku tury, możesz jako darmowa akcja wykorzystać 2 Zwinności by podnieść pierwsze zadawane obrażenia w obecnej turze o 1+1/10 poziomu lub zwiększyć zasięg ruchów o +1/+1/+2 w tej turze.",
          combat: {
            counters: [{ id: "zwinnosc", name: "Zwinność", max: 5 }],
            ways: [
              {
                id: "obrazenia",
                label: "Pierwsze obrażenia",
                counterCost: [{ counter: "zwinnosc", amount: 2 }],
              },
              {
                id: "ruch",
                label: "Zasięg ruchów",
                counterCost: [{ counter: "zwinnosc", amount: 2 }],
              },
            ],
            pending: [
              {
                need: "buff",
                note: "Użyj na początku tury: do jej końca +1+1/10 poziomu do pierwszych zadawanych obrażeń lub +1/+1/+2 do ruchu, zależnie od wybranej opcji.",
              },
            ],
            triggers: [
              {
                on: "turnEnd",
                when: [
                  {
                    kind: "judged",
                    note: "Zyskaj 1 Zwinności, jeśli w swojej turze przemieściłeś się o co najmniej 4 j. i wykonałeś akcję ofensywną.",
                  },
                ],
                gain: [{ pool: { counter: "zwinnosc" }, amount: 1 }],
              },
            ],
          },
          fields: {
            "Czas rzucania": "darmowe",
            Koszt: "2 ładunki Zwinności",
          },
          mechanics: {
            castTime: {
              free: true,
            },
          },
        },
        {
          id: "ability:jinyu_ankoanie:walczacy_o_przetrwanie",
          kind: "ability",
          name: "Walczący o przetrwanie",
          page: 42,
          text: "Jeśli [[Życie|keyword:zycie]] Ankoana spadnie poniżej 1/3 maksymalnej wartości, otrzymuje dodatkową reakcję na turę.",
          combat: {
            passive: [
              {
                kind: "reactionsPerTurn",
                amount: 1,
                when: [
                  {
                    kind: "healthBelowPercent",
                    percent: 33.333333333333336,
                  },
                ],
              },
            ],
          },
        },
        {
          id: "ability:jinyu_ankoanie:nemezis_z_glebin",
          kind: "ability",
          name: "Nemezis z głębin",
          page: 42,
          text: "zwiększa o 5 szansę na sukces wszystkich akcji ofensywnych wymierzonych przeciwko Nagom.",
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
                    note: "Tylko akcje ofensywne przeciwko Nagom.",
                  },
                ],
              },
            ],
          },
        },
      ],
    },
    {
      origin: {
        id: "origin:jinyu:jinyu_z_pearlfin",
        kind: "origin",
        name: "Jinyu z Pearlfin",
        page: 42,
        images: [
          {
            src: "/wiki/images/origin/jinyu_jinyu_z_pearlfin.avif",
            page: 42,
            width: 562,
            height: 694,
          },
        ],
        text: "Lud Pearlfin w swojej świetności tysiąclecia temu pomógł Hozenom. Z czasem rośli w siłę, aż zepchnęli Jinyu zamieszkujących Pandarię niemal wyłącznie do wioski Pearlfin, ostatniego bastionu, gdzie wodny lud ma przewagę nad wrogiem. Niektórzy Jinyu wsłuchują się w płynący nurt, by czytać przyszłość i pomóc zrozumieć codzienne rozterki. Takich mędrców nazywa się Mówcami Wód i szanowani są nie tylko wśród Jinyu, ale również wśród innych ras.",
        fields: {
          "Cechy rasowe": "+4 INT, -2 STA",
          Otrzymuje: "„Wyczucie Aury (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "INT",
            amount: 4,
          },
          {
            kind: "characteristic",
            stat: "STA",
            amount: -2,
          },
          {
            kind: "skillRank",
            skillId: "skill:wyczucie_aury",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:jinyu_jinyu_z_pearlfin:magia_zrodel",
          },
          {
            kind: "ability",
            abilityId: "ability:jinyu_jinyu_z_pearlfin:strumien_swiadomosci",
          },
        ],
      },
      abilities: [
        {
          id: "ability:jinyu_jinyu_z_pearlfin:magia_zrodel",
          kind: "ability",
          name: "Magia Źródeł",
          page: 42,
          text: "po skutecznym wykonaniu zdolności w turze, na jej koniec możesz jednokrotnie przywrócić 1 punkt [[Życia|keyword:zycie]] sobie, lub wybranemu sojusznikowi w zasięgu 5 j.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Po skutecznym użyciu zdolności możesz na końcu tury raz przywrócić 1 Życia sobie lub sojusznikowi w zasięgu 5 j.",
              },
            ],
          },
        },
        {
          id: "ability:jinyu_jinyu_z_pearlfin:strumien_swiadomosci",
          kind: "ability",
          name: "Strumień Świadomości",
          page: 42,
          text: "Jinyu może zapytać duchy wody o odpowiedź na jasno określone przez siebie pytanie. Pytanie nie powinno tyczyć się wyników określonych akcji, a informacji statycznych [lokacja, tożsamość itp.]. Odpowiedź najczęściej pojawi się w formie wizji, nie zawsze łatwej do interpretacji. Nie musi ona zawierać dokładnej odpowiedzi na zadane pytanie. Przeprowadzenie rytuału zajmuje 30 minut i musi odbywać się pod wodą. Możesz przeprowadzić 1 rytuał dziennie.",
          combat: {
            pending: [
              {
                need: "usesPerDay",
                note: "Maksymalnie 1 rytuał na dzień.",
              },
            ],
          },
        },
      ],
    },
  ],
};

export default data;
