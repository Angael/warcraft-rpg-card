import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:ksiega_zmierzchu",
    kind: "abilitySchool",
    name: "Księga Zmierzchu",
    page: 454,
    text: "",
    circleNotes: {
      "3": "Dostęp do tej zdolności tej księgi nie wymaga wyboru talentu na poziomie 10-tym, a zamiast tego są one dostępne dla każdego Szamana po osiągnięciu poziomu 15-tego.",
    },
    pageEnd: 456,
    images: [
      {
        src: "/wiki/images/abilitySchool/ksiega_zmierzchu.avif",
        page: 454,
        width: 250,
        height: 223,
      },
    ],
  },
  abilities: [
    {
      id: "ability:ksiega_zmierzchu:dziedzictwo_czarnego_imperium",
      kind: "ability",
      name: "Dziedzictwo Czarnego Imperium",
      page: 454,
      text: "Szaman wymusza na Żywiołach swoją wolę – czy to poprzez starożytne pakty, czy też łamanie ich woli za pomocą przedwiecznych inkantacji. Wszystkie modyfikatory z Inteligencji [INT] z pozostałych ksiąg Szamana są zamienione na średnią wartość Ducha i Charyzmy [1/2 (SPT+CHA)].",
      combat: {
        pending: [
          {
            need: "passive",
            note: "W pozostałych księgach Szamana zastąp INT przez 1/2 (SPT+CHA).",
          },
        ],
      },
      activation: "pasywna",
      circle: 1,
    },
    {
      id: "ability:ksiega_zmierzchu:inkantacja_wezwania",
      kind: "ability",
      name: "Inkantacja Wezwania",
      page: 454,
      text: "Szaman ma możliwość komunikowania się z duchami pobliskich żywiołów. Wypełniając 30-minutowy Rytuał, może zmusić do przybycia pobliskiego ducha danego Żywiołu – przy czym jego forma jest najczęściej jedynie eteryczna. Jeśli Duch nie chce udzielać odpowiedzi na pytania, Kultysta Zmierzchu może zmusić go do odpowiedzi wykonując z nim przeciwstawny rzut: UM Kultysty przeciwko Koncentracji ducha żywiołu.",
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "przywołanie",
        Koszt: "1 Punkt Przygotowania",
        "Czas rzucania": "30 minut",
        Szansa: "pewne",
      },
      puCost: 0,
      requirements: ["SPT >= 40"],
      combat: {},
      mechanics: {
        cost: [
          {
            resource: "preparation",
            amount: 1,
          },
        ],
        castTime: {
          minutes: 30,
        },
      },
      requirementRules: [
        [
          {
            kind: "stat",
            stats: ["SPT"],
            min: 40,
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_zmierzchu:nagiecie_woli_zywiolow",
      kind: "ability",
      name: "Nagięcie Woli Żywiołów",
      page: 454,
      text: "Twoje mroczne komendy mogą zmusić Duchy do usłuchania niemal każdego rozkazu. W turze rzucenia tej zdolności z sukcesem masz możliwość używania 1 wybranej zdolności aktywnej z dostępnych Ci Ksiąg, która nie została przez Ciebie wykupiona. Zdolności można użyć nie częściej niż raz na 4 tury.",
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "natychmiastowe",
        Koszt: "1 Energii, +1 Punkt Szaleństwa",
        "Czas rzucania": "darmowe",
        Szansa: "Zastraszanie & Przesłuchiwanie + 5",
      },
      puCost: 0,
      requirements: [
        "umiejętność podstawowa „Zastraszanie & Przesłuchiwanie (3)”",
      ],
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 1 },
          bonuses: [
            {
              kind: "reminder",
              note: "Po sukcesie możesz użyć 1 niewykupionej zdolności aktywnej z dostępnych ksiąg.",
            },
          ],
        },
        pending: [
          { need: "missingCost", note: "Użycie dodaje 1 Punkt Szaleństwa." },
        ],
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
      },
      mechanics: {
        castTime: {
          free: true,
        },
        cooldown: {
          every: 4,
          unit: "turn",
        },
      },
      requirementRules: [
        [
          {
            kind: "skill",
            skillId: "skill:zastraszanie_przesluchiwanie",
            rank: 3,
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_zmierzchu:zaklinanie",
      kind: "ability",
      name: "Zaklinanie",
      page: 454,
      text: "Otrzymujesz dostęp do Księgi Zaklinania. Otrzymujesz zdolność pasywną „Odczarowanie” z tejże księgi.",
      combat: {},
      grants: [
        { kind: "schoolAccess", schoolId: "abilitySchool:ksiega_zaklinania" },
        {
          kind: "ability",
          abilityId: "ability:ksiega_zaklinania:odczarowanie",
        },
      ],
      activation: "pasywna",
      circle: 1,
    },
    {
      id: "ability:ksiega_zmierzchu:zasoby_rytualne",
      kind: "ability",
      name: "Zasoby Rytualne",
      page: 454,
      text: "Masz możliwość przesunięcia jednego ze swoich Punktów Przygotowania do Puli Rytualnej. Można użyć raz na dzień. Wymaga to skupienia się i poświęcenia na tą czynność 30 minut [spędzonych na medytacji]. Po osiągnięciu poziomu 20, zyskujesz możliwość używania tej zdolności maksymalnie 2 razy na dzień.\n\n### Pula Rytualna\n\nspecjalne Punkty Przygotowania, które nie resetują się na początku każdego dnia. Można posiadać maksymalnie 15 Punktów Przygotowania w tej Puli. Punkty z tej puli nie mogą być używane do zasilenia zdolności o czasie rzucania krótszym niż 30 minut.",
      combat: {
        counters: [{ id: "pula_rytualna", name: "Pula Rytualna", max: 15 }],
        pending: [
          {
            need: "usesPerDay",
            note: "Medytacja raz dziennie, od poziomu 20 do 2 razy dziennie.",
          },
          {
            need: "counter",
            note: "Pula Rytualna zastępuje Punkty Przygotowania tylko przy czasie rzucania co najmniej 30 minut.",
          },
        ],
        triggers: [
          {
            on: "use",
            scope: {
              kind: "ability",
              abilityId: "ability:ksiega_zmierzchu:zasoby_rytualne",
            },
            gain: [
              { pool: { resource: "preparation" }, amount: -1 },
              { pool: { counter: "pula_rytualna" }, amount: 1 },
            ],
          },
        ],
      },
      activation: "pasywna",
      fields: {
        "Czas rzucania": "30 minut",
        Odnowienie: "raz na dzień [2 razy od poziomu 20]",
      },
      circle: 1,
      mechanics: {
        castTime: {
          minutes: 30,
        },
      },
    },
    {
      id: "ability:ksiega_zmierzchu:krzyki_zywiolow",
      kind: "ability",
      name: "Krzyki Żywiołów",
      page: 455,
      text: "Do końca tury zwiększa szansę na trafienie krytyczne o +10%.",
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 1 },
          bonuses: [{ kind: "critRange", scope: { kind: "all" }, amount: 10 }],
        },
        pending: [
          { need: "missingCost", note: "Użycie dodaje 2 punkty Szaleństwa." },
        ],
      },
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowe",
        Koszt: "1 Punkt Przygotowania, +2 Szaleństwa",
        Szansa: "pewne",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "preparation",
            amount: 1,
          },
        ],
      },
      mechanics: {
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:ksiega_zmierzchu:znak_czarnego_imperium",
      kind: "ability",
      name: "Znak Czarnego Imperium",
      page: 455,
      text: "Co czwarty (4) trafione ataki podstawowe (niezależnie od reakcji celu) sprawiają, że twoja kolejna zdolność ofensywna (jeśli trafi cel, niezależnie od reakcji celu) przywróci Szamanowi 1d4 Życia.",
      combat: {
        counters: [
          { id: "trafienia", name: "Trafienia atakiem podstawowym", max: 4 },
        ],
        triggers: [
          {
            on: "success",
            scope: { kind: "basicAttack" },
            gain: [{ pool: { counter: "trafienia" }, amount: 1 }],
          },
        ],
        pending: [
          {
            need: "trigger",
            note: "Co 4 trafienia następna trafiona zdolność ofensywna przywraca 1d4 Życia niezależnie od reakcji. Liczenie zaczyna się od nowa.",
          },
        ],
      },
      activation: "pasywna",
      circle: 2,
    },
    {
      id: "ability:ksiega_zmierzchu:przywolanie_zywiolaka",
      kind: "ability",
      name: "Przywołanie Żywiołaka",
      page: 455,
      text: "Przywołujesz Duchy Żywiołów. Wybierasz, którego z nich chcesz wezwać. Utrzymuje się przez 10 tur. (licząc od kolejnej tury Szamana, do końca ostatniej tury). Żywiołak będzie silniejszy, jeśli poznasz tajniki 3 Kręgu z danej księgi. Żywiołak wspiera Cię według twoich poleceń. Możesz odwołać przywołanego Żywiołaka [0,5 tury]. Dostępne Duchy Żywiołów to: 1. Żywiołak Powietrza 2. Żywiołak Wody 3. Żywiołak Ognia 4. Żywiołak Ziemi",
      combat: {
        pending: [
          {
            need: "summon",
            note: "1 z 4 Żywiołaków na 10 tur od następnej tury, silniejszy z Kręgiem III. Odwołanie za 0,5 tury.",
          },
        ],
      },
      activation: "aktywna",
      circle: 2,
      fields: {
        "Dostępne Duchy Żywiołów to": "",
        Typ: "przywołanie",
        Koszt: "6 Energii",
        "Czas rzucania": "1 tura",
        Zasięg: "3+1/20 INT",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 6,
          },
        ],
        range: {
          base: 3,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_zmierzchu:przywolanie_furiata",
      kind: "ability",
      name: "Przywołanie Furiata",
      page: 455,
      text: "Przeprowadzasz rytuał, który ma na celu wyzwolenie rozgniewanego Ducha Żywiołu spod dominacji tytanicznych uzurpatorów. Powstały Furiat nie jest bezpośrednio kontrolowany przez Szamana. Furiat nie ma określonego czas przywołania – utrzymuje się do momentu, gdy jego Życie nie spadnie do 0. Żywiołaki tego typu są agresywne w stosunku do istot innych niż żywiołaki tego samego żywiołu.\n\nPrzebywanie w obszarze odpowiednim dla danego Żywiołu, skraca czas rzucania do 10 minut i obniża koszt do 1 Punkt Przygotowania. Furiat zyskuje dodatkowe bonusy zależne od swego Żywiołu.\n- Powietrze – Furiat może powtarzać w swojej turze akcje jednego typu. Zwiększa zasięg ruchów o +1/+2/+3. Przywołanie ułatwia przebywanie w obszarze burzy lub wichury, a także na szczytach najwyższych gór.\n- Woda – Furiat zyskuje +2 Odporności na Magię. Ataki podstawowe istoty wywołują spowolnienie (1,2), a Pocisk Gniewu wywołuje test na Wytrzymałość celu – jeśli nie zda, cel zostaje spętany. Przywołanie jest łatwiejsze w podwodnych głębinach, w okolicach wirów wodnych, czy w czasie powodzi.\n- Ogień – zwiększa obrażenia ataku podstawowego o +2. Istota może zadawać obrażenia kryt. z szansą 15%. Przywołanie ułatwia przebywanie w bezpośredniej okolicy aktywnego wulkanu lub w obszarze pożaru.\n- Ziemia – zwiększa Pancerz Furiata o +1, jak również jego Maksymalne Życie o +10. Przywołanie ułatwia przebywanie w masywnych podziemnych korytarzach, sieciach jaskiń.",
      combat: {
        ways: [
          {
            id: "zwykle",
            label: "Zwykły rytuał",
            mechanics: {
              cost: [{ resource: "preparation", amount: 2 }],
              castTime: { minutes: 30 },
            },
          },
          {
            id: "obszar",
            label: "W obszarze odpowiednim dla Żywiołu",
            mechanics: {
              cost: [{ resource: "preparation", amount: 1 }],
              castTime: { minutes: 10 },
            },
          },
        ],
        pending: [
          {
            need: "missingCost",
            note: "Podczas rytuału Energia pozostaje na 50% maksimum.",
          },
          {
            need: "summon",
            note: "Furiat z premiami wybranego Żywiołu pozostaje do spadku Życia do 0.",
          },
        ],
      },
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "przywołanie",
        "Czas rzucania": "30 minut",
        Koszt:
          "ustawia Energię na 50% wartości maksymalnej na cały czas rzucania, 2 Punkty Przygotowania",
        Szansa: "pewne",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "preparation",
            amount: 2,
          },
        ],
      },
      mechanics: {
        castTime: {
          minutes: 30,
        },
      },
    },
    {
      id: "ability:ksiega_zmierzchu:wyzwolone_zywiolaki",
      kind: "ability",
      name: "Wyzwolone Żywiołaki",
      page: 456,
      text: "Podwaja czas utrzymywania się wszystkich Żywiołaków. Twoje żywiołaki zyskują +10 maksymalnego Życia. Zyskujesz możliwość przywołania Żywiołaka na nieokreślony czas (do snu bądź utraty przytomności), jednak zmniejsza to maksymalną Energię o 4 przez cały czas, kiedy istota jest przywołana.",
      combat: {
        effect: {
          kind: "buff",
          bonuses: [
            {
              kind: "stat",
              grant: { kind: "resourceMax", resource: "energy", amount: -4 },
            },
            {
              kind: "reminder",
              note: "Włącz tylko przy bezterminowym przywołaniu. Zakończ przy śnie lub utracie przytomności.",
            },
          ],
        },
        pending: [
          {
            need: "summon",
            note: "Dwukrotnie dłuższe przywołania Żywiołaków i +10 do ich maksymalnego Życia.",
          },
        ],
      },
      activation: "pasywna",
      circle: 3,
      puCost: 2,
    },
    {
      id: "ability:ksiega_zmierzchu:wypietrzenie",
      kind: "ability",
      name: "Wypiętrzenie",
      page: 456,
      text: "Uderzasz w ziemię lub podłoże wykonane z metalu, nasycając je energią mroku i żywiołów. Wysyłasz falę energii (liczącą się jako pocisk) w linii o długości równej zasięgowi zdolności i szerokości 3 j. (jeśli rzucający jest istotą średnią lub mniejszą) lub 4 j. (jeśli rzucający jest istotą dużą lub większą). Fala uderzeniowa zadaje obrażenia i pozostawia obszar strzaskania, który spowalnia wszystkie istoty, które zaczynają na nim swoją turę.\n\nNa początku kolejnej tury Szamana obszar ulega nagłemu wypiętrzeniu, zadając wszystkim istotom będącym na nim 2d4 obrażeń [[prawdziwych|keyword:prawdziwe]] natychmiastowych (Cień) i przyciągając istoty o 1d4 j. (średnie lub mniejsze) lub 1 j. (duże) w stronę pierwotnego użycia zdolności przez Szamana. Efekt przyciągnięcia nie działa na istoty bardzo duże lub większe.",
      combat: {},
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "uderzenie, pocisk, spowolnienie (2,1), natychmiastowe",
        "Obrażenia (pierwotne)": "2d8+1/20 STR + 1/20 SPT (fizyczne)",
        Koszt: "10 Energii",
        "Czas rzucania": "0,5 tury",
        Zasięg: "5+1/20 STR + 1/20 SPT",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 10,
          },
        ],
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ksiega_zmierzchu:granica_poczytalnosci",
      kind: "ability",
      name: "Granica Poczytalności",
      page: 456,
      text: "Kiedy poziom postaci Szaleństwa osiągnie Próg Obłędu, nie zyskujesz już efektu „Obłęd”. Twoje Szaleństwo nie może zwiększyć się powyżej tego poziomu. Zamiast tego, za każdym razem, kiedy masz otrzymać kolejne punkty Szaleństwa, wykonujesz Trudny Test na Szaleństwo. Jeśli go zdasz, otrzymasz 1 punkt prawdziwych obrażeń za każdy nadliczbowy punkt Szaleństwa. Jeśli nie zdasz natomiast tego testu, szansa na sukces wszystkich akcji do końca dnia spada o 5 [kumuluje się].\n\nPierwsze 5 Punktów Szaleństwa każdego dnia nie wymaga wykonywania testów, o ile ich źródłem są zdolności i efekty Szamana, a nie czynniki zewnętrzne.",
      combat: {
        pending: [
          {
            need: "counter",
            note: "Szaleństwo ograniczone do Progu Obłędu bez Obłędu. Pierwsze 5 punktów dziennie z własnych zdolności i efektów bez testów.",
          },
          {
            need: "trigger",
            note: "Nadmiar wymaga Trudnego Testu na Szaleństwo. Sukces zadaje 1 obrażeń prawdziwych za punkt, porażka kumuluje −5 do wszystkich szans do końca dnia.",
          },
        ],
      },
      activation: "pasywna",
      circle: 3,
      puCost: 3,
    },
  ],
};

export default data;
