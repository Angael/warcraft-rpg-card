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
      activation: "pasywna",
      circle: 1,
    },
    {
      id: "ability:ksiega_zmierzchu:inkantacja_wezwania",
      kind: "ability",
      name: "Inkantacja Wezwania",
      page: 454,
      text: "Szaman ma możliwość komunikowania się z duchami pobliskich żywiołów. Wypełniając 30-minutowy Rytuał, może zmusić do przybycia pobliskiego ducha danego Żywiołu – przy czym jego forma jest najczęściej jedynie eteryczna.\n\nJeśli Duch nie chce udzielać odpowiedzi na pytania, Kultysta Zmierzchu może zmusić go do odpowiedzi wykonując z nim przeciwstawny rzut: UM Kultysty przeciwko Koncentracji ducha żywiołu.",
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
      activation: "pasywna",
      circle: 1,
      grants: [
        {
          kind: "ability",
          abilityId: "ability:ksiega_zaklinania:odczarowanie",
        },
      ],
    },
    {
      id: "ability:ksiega_zmierzchu:zasoby_rytualne",
      kind: "ability",
      name: "Zasoby Rytualne",
      page: 454,
      text: "Masz możliwość przesunięcia jednego ze swoich Punktów Przygotowania do Puli Rytualnej. Można użyć raz na dzień. Wymaga to skupienia się i poświęcenia na tą czynność 30 minut [spędzonych na medytacji]. Po osiągnięciu poziomu 20, zyskujesz możliwość używania tej zdolności maksymalnie 2 razy na dzień.\n\n### Pula Rytualna\n\nspecjalne Punkty Przygotowania, które nie resetują się na początku każdego dnia. Można posiadać maksymalnie 15 Punktów Przygotowania w tej Puli. Punkty z tej puli nie mogą być używane do zasilenia zdolności o czasie rzucania krótszym niż 30 minut.",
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
      grants: [
        {
          kind: "derivedStat",
          stat: "criticalChance",
          amount: 10,
          when: { active: "ability:ksiega_zmierzchu:krzyki_zywiolow" },
        },
      ],
      page: 455,
      text: "Do końca tury zwiększa szansę na trafienie krytyczne o +10%.",
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowe",
        Koszt: "1 Punkt Przygotowania, +2 Szaleństwa",
        Szansa: "pewne",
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
      activation: "pasywna",
      circle: 2,
    },
    {
      id: "ability:ksiega_zmierzchu:przywolanie_zywiolaka",
      kind: "ability",
      name: "Przywołanie Żywiołaka",
      page: 455,
      text: "Przywołujesz Duchy Żywiołów. Wybierasz, którego z nich chcesz wezwać. Utrzymuje się przez 10 tur. (licząc od kolejnej tury Szamana, do końca ostatniej tury).\n\nŻywiołak będzie silniejszy, jeśli poznasz tajniki 3 Kręgu z danej księgi. Żywiołak wspiera Cię według twoich poleceń. Możesz odwołać przywołanego Żywiołaka [0,5 tury].\n\nDostępne Duchy Żywiołów to:\n1. Żywiołak Powietrza\n2. Żywiołak Wody\n3. Żywiołak Ognia\n4. Żywiołak Ziemi",
      summons: [
        {
          text: "Duchy Żywiołów",
          creatures: [
            "creature:zywiolak_ognia_przywolany",
            "creature:zywiolak_powietrza_przywolany",
            "creature:zywiolak_wody_przywolany",
            "creature:zywiolak_ziemi_przywolany",
          ],
        },
      ],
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
      summons: [{ text: "Furiat", creatures: ["creature:furiat_przywolany"] }],
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "przywołanie",
        "Czas rzucania": "30 minut",
        Koszt:
          "ustawia Energię na 50% wartości maksymalnej na cały czas rzucania, 2 Punkty Przygotowania",
        Szansa: "pewne",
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
      text: "Kiedy poziom postaci Szaleństwa osiągnie Próg Obłędu, nie zyskujesz już efektu „Obłęd”. Twoje Szaleństwo nie może zwiększyć się powyżej tego poziomu. Zamiast tego, za każdym razem, kiedy masz otrzymać kolejne punkty Szaleństwa, wykonujesz Trudny Test na Szaleństwo.\n\nJeśli go zdasz, otrzymasz 1 punkt prawdziwych obrażeń za każdy nadliczbowy punkt Szaleństwa. Jeśli nie zdasz natomiast tego testu, szansa na sukces wszystkich akcji do końca dnia spada o 5 [kumuluje się].\n\nPierwsze 5 Punktów Szaleństwa każdego dnia nie wymaga wykonywania testów, o ile ich źródłem są zdolności i efekty Szamana, a nie czynniki zewnętrzne.",
      activation: "pasywna",
      circle: 3,
      puCost: 3,
    },
  ],
};

export default data;
