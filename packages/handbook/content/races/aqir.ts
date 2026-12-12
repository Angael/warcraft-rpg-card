import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:aqir",
    kind: "race",
    name: "Aqir",
    page: 38,
    images: [
      {
        src: "/wiki/images/origin/aqir_mantydzi.avif",
        page: 38,
        width: 575,
        height: 575,
      },
      {
        src: "/wiki/images/race/aqir.avif",
        page: 38,
        width: 1266,
        height: 338,
      },
    ],
    text: "### Dzieci Przedwiecznych Bogów\n\nAqir to zdecydowanie jedna z najstarszych ras zamieszkujących Azeroth. Zostali stworzeni przez samych Przedwiecznych Bogów jeszcze za czasów Czarnego Imperium. Niegdyś występowali niemal na całym świecie, jednak w wyniku wielu konfliktów i pojawiania się nowych ras, rasa ta została rozdzielona.",
    fields: {
      "Cechy rasowe": "+4 PER, -2 STR",
      Języki: "wspólny, Aqir",
      Przynależność: "Neutralne",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "PER",
        amount: 4,
      },
      {
        kind: "characteristic",
        stat: "STR",
        amount: -2,
      },
      {
        kind: "ability",
        abilityId: "ability:aqir:wyslannik_przedwiecznych_bogow",
      },
      {
        kind: "ability",
        abilityId: "ability:aqir:dzieci_pustki",
      },
    ],
  },
  abilities: [
    {
      id: "ability:aqir:wyslannik_przedwiecznych_bogow",
      kind: "ability",
      name: "Wysłannik Przedwiecznych Bogów",
      page: 38,
      text: "zwiększa Odporność na Magię o 1. Jeśli masz przynajmniej 33 Szaleństwa, uzyskujesz dodatkowo 4 Szybkości.",
      combat: {
        passive: [
          {
            kind: "stat",
            grant: { kind: "speed", amount: 4 },
            when: [{ kind: "judged", note: "Masz co najmniej 33 Szaleństwa." }],
          },
        ],
        pending: [{ need: "passive", note: "Odporność na Magię rośnie o 1." }],
      },
    },
    {
      id: "ability:aqir:dzieci_pustki",
      kind: "ability",
      name: "Dzieci Pustki",
      page: 38,
      text: "podnosi wartość Progu Obłędu o 25.",
      combat: {
        pending: [{ need: "passive", note: "Próg Obłędu rośnie o 25." }],
      },
    },
  ],
  origins: [
    {
      origin: {
        id: "origin:aqir:nerubianie",
        kind: "origin",
        name: "Nerubianie",
        page: 38,
        images: [
          {
            src: "/wiki/images/origin/aqir_nerubianie.avif",
            page: 38,
            width: 609,
            height: 707,
          },
        ],
        text: "Nerubianie to lud Aqir, który zamieszkuje podziemne królestwo Azjol’Nerub. Jego korytarze rozciągają się niemal pod całym Northrend. Przez tysiąclecia prowadziły wojny z Trollami i Vrykulami, jednak stopniowo ich cywilizacja zaczęła coraz bardziej cenić rozwój kultury i nauki. Kiedy Król Lisz rozszerzał swoje wpływy na Northrendzie, mroczne imperium stało naprzeciwko jego mocy. Po straszliwej wojnie, armie umarłych wdarły się do podziemnych korytarzy. Większość populacji Nerubii straciła życie. Wielu zostało wskrzeszonych do służby po stronie Plagi. Ci którzy przeżyli, schronili się w najbardziej niedostępnych z korytarzy. Upadek Króla Lisza dał Nerubianom szansę na odbudowę swojego państwa. Zadanie to nie będzie łatwe, jednak Nerubianie nie zamierzają się poddawać.",
        fields: {
          Rozmiar: "duży [1,7 - 2,5 m]",
          "Cechy rasowe": "+5 INT, -2 STA",
          Otrzymuje: "„Spostrzegawczość (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "INT",
            amount: 5,
          },
          {
            kind: "characteristic",
            stat: "STA",
            amount: -2,
          },
          {
            kind: "skillRank",
            skillId: "skill:spostrzegawczosc",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:aqir_nerubianie:pajeczyna_smierci",
          },
        ],
      },
      abilities: [
        {
          id: "ability:aqir_nerubianie:pajeczyna_smierci",
          kind: "ability",
          name: "Pajęczyna Śmierci",
          page: 38,
          text: "będąc w odległości 2 j., możesz owinąć cel w lepki kokon. Otrzymuje on 1d6+2 [[prawdziwych|keyword:prawdziwe]] obrażeń i zostaje [[Spętany|keyword:spetanie]] na 1 turę. Otrzymanie obrażeń przez cel przerwie Spętanie. Po skończeniu efektu Spętania, cel zostaje [[spowolniony|keyword:spowolnienie_x_y]] (1,3). Można użyć raz na godzinę.",
          combat: {},
          mechanics: {
            cooldown: {
              every: 1,
              unit: "hour",
            },
          },
        },
      ],
    },
    {
      origin: {
        id: "origin:aqir:mantydzi",
        kind: "origin",
        name: "Mantydzi",
        page: 38,
        images: [
          {
            src: "/wiki/images/origin/aqir_mantydzi.avif",
            page: 38,
            width: 575,
            height: 575,
          },
        ],
        text: "Rasa Aqir, która zamieszkuje rejony zachodniej Pandarii. Tworzą Imperium niezachwianych wojownik i knujących Panów feudalnych. Co sto lat dorasta nowe pokolenie tych istot. Rozpoczynają wtedy wielką inwazję na wschodnią część kontynentu, z której wracają tylko najlepiej przystosowani. Dzięki temu, każde kolejne pokolenie jest szybsze, silniejsze i sprytniejsze.",
        fields: {
          Rozmiar: "średni [1,6-2,2 m]",
          "Cechy rasowe": "+3 AGY",
          Otrzymuje: "„Wyczucie Aury (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "AGY",
            amount: 3,
          },
          {
            kind: "skillRank",
            skillId: "skill:wyczucie_aury",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:aqir_mantydzi:metamorfoza",
          },
        ],
      },
      abilities: [
        {
          id: "ability:aqir_mantydzi:metamorfoza",
          kind: "ability",
          name: "Metamorfoza",
          page: 38,
          text: "na poziomie 8-mym możesz wybrać jedną metamorfozę z tabeli. Możesz wybrać dodatkową metamorfozę na poziomach 16-tym i 24-tym.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Lot 4/-/-, bez skomplikowanych akcji, w tym ofensywnych. Po obrażeniach innych niż obrażenia w czasie zdaj test Wytrzymałości albo w kolejnej turze leć z połową prędkości. Po utracie przytomności spadasz.",
                when: [{ kind: "judged", note: "Wybrano Skrzydła." }],
              },
              {
                kind: "stat",
                grant: {
                  kind: "skillChance",
                  skillId: "skill:ukrycie",
                  amount: 5,
                },
                when: [
                  {
                    kind: "judged",
                    note: "Wybrano Naturalny Kamuflaż i jesteś w wybranym środowisku.",
                  },
                ],
              },
              {
                kind: "reminder",
                note: "W wybranym środowisku możesz wejść w Ukrycie również na otwartym terenie.",
                when: [{ kind: "judged", note: "Wybrano Naturalny Kamuflaż." }],
              },
              {
                kind: "stat",
                grant: {
                  kind: "skillChance",
                  skillId: "skill:sztuka_przetrwania",
                  amount: 10,
                },
                when: [
                  {
                    kind: "judged",
                    note: "Wybrano Termowizję i tropisz cel po śladach ciepła sprzed najwyżej godziny.",
                  },
                ],
              },
              {
                kind: "reminder",
                note: "Żuwaczki zadają 1d8+1/15 STR i po zranieniu celu 2 obrażenia prawdziwe przez 3 kolejne tury.",
                when: [{ kind: "judged", note: "Wybrano Gruczoł Jadowy." }],
              },
              {
                kind: "stat",
                grant: {
                  kind: "skillChance",
                  skillId: "skill:spostrzegawczosc",
                  amount: 5,
                },
                when: [{ kind: "judged", note: "Wybrano Oczy Mozaikowe." }],
              },
              {
                kind: "critRange",
                scope: { kind: "all" },
                amount: 1,
                when: [{ kind: "judged", note: "Wybrano Oczy Mozaikowe." }],
              },
              {
                kind: "reminder",
                note: "Zasięg ataku wręcz i strefa kontroli rosną o 1 j. Istota lub przeszkoda uniemożliwiająca kontakt blokuje atak.",
                when: [
                  {
                    kind: "judged",
                    note: "Wybrano Przedłużone kończyny chwytne.",
                  },
                ],
              },
            ],
            pending: [
              {
                need: "conditionalBonus",
                note: "Gruczoły Adrenaliny dają +0,5 tury teraz i −0,5 w kolejnej, raz na 4 tury. Odnóża pozwalają wybrać Bieg +3 j., 0,5 tury, za +2 Kondycji.",
              },
              {
                need: "usesPerDay",
                note: "Wybrane metamorfozy pozwalają na dzienny przerzut Spostrzegawczości, Ukrycia lub testu tropienia.",
              },
            ],
          },
          grants: [
            {
              kind: "choice",
              id: "metamorfoza_8",
              options: [
                {
                  id: "skrzydla",
                  label: "Skrzydła",
                  grants: [],
                },
                {
                  id: "gruczoly_adrenaliny",
                  label: "Gruczoły Adrenaliny",
                  grants: [],
                },
                {
                  id: "odnoza_skoczne",
                  label: "Odnóża skoczne",
                  grants: [],
                },
                {
                  id: "przedluzone_konczyny_chwytne",
                  label: "Przedłużone kończyny chwytne",
                  grants: [],
                },
                {
                  id: "oczy_mozaikowe",
                  label: "Oczy Mozaikowe",
                  grants: [],
                },
                {
                  id: "naturalny_kamuflaz",
                  label: "Naturalny Kamuflaż",
                  grants: [],
                },
                {
                  id: "termowizja",
                  label: "Termowizja",
                  grants: [],
                },
                {
                  id: "gruczol_jadowy",
                  label: "Gruczoł Jadowy",
                  grants: [],
                },
              ],
              when: {
                level: 8,
              },
            },
            {
              kind: "choice",
              id: "metamorfoza_16",
              options: [
                {
                  id: "skrzydla",
                  label: "Skrzydła",
                  grants: [],
                },
                {
                  id: "gruczoly_adrenaliny",
                  label: "Gruczoły Adrenaliny",
                  grants: [],
                },
                {
                  id: "odnoza_skoczne",
                  label: "Odnóża skoczne",
                  grants: [],
                },
                {
                  id: "przedluzone_konczyny_chwytne",
                  label: "Przedłużone kończyny chwytne",
                  grants: [],
                },
                {
                  id: "oczy_mozaikowe",
                  label: "Oczy Mozaikowe",
                  grants: [],
                },
                {
                  id: "naturalny_kamuflaz",
                  label: "Naturalny Kamuflaż",
                  grants: [],
                },
                {
                  id: "termowizja",
                  label: "Termowizja",
                  grants: [],
                },
                {
                  id: "gruczol_jadowy",
                  label: "Gruczoł Jadowy",
                  grants: [],
                },
              ],
              when: {
                level: 16,
              },
            },
            {
              kind: "choice",
              id: "metamorfoza_24",
              options: [
                {
                  id: "skrzydla",
                  label: "Skrzydła",
                  grants: [],
                },
                {
                  id: "gruczoly_adrenaliny",
                  label: "Gruczoły Adrenaliny",
                  grants: [],
                },
                {
                  id: "odnoza_skoczne",
                  label: "Odnóża skoczne",
                  grants: [],
                },
                {
                  id: "przedluzone_konczyny_chwytne",
                  label: "Przedłużone kończyny chwytne",
                  grants: [],
                },
                {
                  id: "oczy_mozaikowe",
                  label: "Oczy Mozaikowe",
                  grants: [],
                },
                {
                  id: "naturalny_kamuflaz",
                  label: "Naturalny Kamuflaż",
                  grants: [],
                },
                {
                  id: "termowizja",
                  label: "Termowizja",
                  grants: [],
                },
                {
                  id: "gruczol_jadowy",
                  label: "Gruczoł Jadowy",
                  grants: [],
                },
              ],
              when: {
                level: 24,
              },
            },
          ],
        },
      ],
    },
  ],
};

export default data;
