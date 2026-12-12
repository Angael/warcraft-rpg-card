import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:gnomy",
    kind: "race",
    name: "Gnomy",
    page: 23,
    images: [
      {
        src: "/wiki/images/race/gnomy.avif",
        page: 23,
        width: 597,
        height: 737,
      },
    ],
    text: "### Dzieci Tytanów\nGnomy zostały stworzone przez wszechmocnych Tytanów, by sprawować pieczę nad ich placówkami. Były istotami z metalu i magii tajemnej. Na skutek tajemniczej Klątwy Ciała stały się jednak śmiertelne (podobnie jak ich krewniacy – Krasnoludy).\n\n### Kult Postępu\nGnomy to rasa drobnych i wysoce inteligentnych istot, znanych ze swojego mistrzostwa w dziedzinie technologii. Są stworzeniami ciekawskimi. Kiedy jednego z nich zafascynuje jakaś tajemnica, będzie dążyć z całych sił, by ją rozwikłać. Wierzą, że życie jest kontrolowane przez cudowne prawa wszechświata, którym podlegają wszystkie istoty. Powyższe cechy świetnie predysponują ich rodzaj do poznawania tajników Magii. Każdy Gnom nienawidzi natomiast, gdy przedstawiciele innych ras oceniają go inaczej, ze względu na ich niski wzrost.\n\n### Cuda Technologiczne\nTechnologia Gnomów uchodzi za najbardziej zaawansowaną na Azeroth. Są w stanie tworzyć potężne machiny wojenne, pojazdy, jak również urządzenia zamieniające obiekty testowe w kurczaki. Od wieków otwarcie rywalizują na polu technologicznym z chciwymi i nieprzewidywalnymi Goblinami.",
    fields: {
      Rozmiar: "mały [0,7 -0,9 m]",
      Języki: "wspólny, gnomski, krasnoludzki lub gobliński",
      "Cechy rasowe": "+2 INT, +2 PER, -2 STR",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "INT",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "PER",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "STR",
        amount: -2,
      },
      {
        kind: "ability",
        abilityId: "ability:gnomy:mistrzowie_ucieczki",
      },
      {
        kind: "ability",
        abilityId: "ability:gnomy:inzynieria_gnomow",
      },
    ],
  },
  abilities: [
    {
      id: "ability:gnomy:mistrzowie_ucieczki",
      kind: "ability",
      name: "Mistrzowie Ucieczki",
      page: 23,
      text: "Gnom może zużyć 2 punkty Energii / Gniewu i 1 Kondycji, by w tej turze nie wywoływać ataków okazji.",
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 1 },
          bonuses: [
            {
              kind: "reminder",
              note: "W tej turze nie wywołujesz ataków okazji.",
            },
          ],
          noManualExit: true,
        },
        ways: [
          {
            id: "energia",
            label: "Energia",
            mechanics: {
              cost: [
                { resource: "energy", amount: 2 },
                { resource: "stamina", amount: 1 },
              ],
            },
          },
          {
            id: "gniew",
            label: "Gniew",
            mechanics: {
              cost: [
                { resource: "rage", amount: 2 },
                { resource: "stamina", amount: 1 },
              ],
            },
          },
        ],
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
          {
            resource: "stamina",
            amount: 1,
          },
        ],
      },
    },
    {
      id: "ability:gnomy:inzynieria_gnomow",
      kind: "ability",
      name: "Inżynieria Gnomów",
      page: 23,
      text: "zyskujesz dostęp do Księgi Technologii. Otrzymujesz za darmo zdolność „Majster” oraz 3 PU do wydania na projekty z tejże Księgi.",
      combat: {},
      grants: [
        {
          kind: "schoolAccess",
          schoolId: "abilitySchool:ksiega_technologii",
        },
        {
          kind: "ability",
          abilityId: "ability:ksiega_technologii:majster",
        },
        {
          kind: "abilityPoints",
          amount: 3,
          schoolIds: ["abilitySchool:ksiega_technologii"],
        },
      ],
    },
  ],
  origins: [
    {
      origin: {
        id: "origin:gnomy:gnomy_gnomeregan",
        kind: "origin",
        name: "Gnomy Gnomereganu",
        page: 23,
        text: "Pierwsze Gnomy zawędrowały w Góry Khaz Modan, gdzie założyli miasto Gnomeregan i zostały sojusznikami Krasnoludów. W trakcie Drugiej Wojny, Gnomy wstąpiły do przymierza, któremu zapewniały wsparcie ich wysokiej technologii oraz siły przemysłowej. Na skutek niedawnej inwazji Troggów i radiacji, populacja Gnomów znacząco się skurczyła – szacuje się, że nawet o 80%.",
        fields: {
          Przynależność: "Przymierze",
          "Cechy rasowe": "+3 INT",
          Otrzymuje: "„Wiedza o Świecie (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "INT",
            amount: 3,
          },
          {
            kind: "skillRank",
            skillId: "skill:wiedza_o_swiecie",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:gnomy_gnomy_gnomeregan:blyskotliwosc",
          },
          {
            kind: "ability",
            abilityId: "ability:gnomy_gnomy_gnomeregan:spelniony_geniusz",
          },
        ],
      },
      abilities: [
        {
          id: "ability:gnomy_gnomy_gnomeregan:blyskotliwosc",
          kind: "ability",
          name: "Błyskotliwość",
          page: 23,
          text: "zwiększa Współczynnik Doświadczenia o 10%. Gnom rozpoczyna z dodatkowym Punktem Umiejętności.",
          combat: {
            pending: [
              {
                need: "passive",
                note: "+10% do Współczynnika Doświadczenia.",
              },
            ],
          },
          grants: [
            {
              kind: "points",
              pool: "generalPu",
              amount: 1,
            },
          ],
        },
        {
          id: "ability:gnomy_gnomy_gnomeregan:spelniony_geniusz",
          kind: "ability",
          name: "Spełniony Geniusz",
          page: 23,
          text: "po osiągnięciu poziomu 20-tego, Gnom otrzymuje 1 dodatkowy PU, a jego Inteligencja (INT) i Charyzma (CHA) rosną o 2.",
          combat: {},
          grants: [
            {
              kind: "points",
              pool: "generalPu",
              amount: 1,
              when: {
                level: 20,
              },
            },
            {
              kind: "characteristic",
              stat: "INT",
              amount: 2,
              when: {
                level: 20,
              },
            },
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 2,
              when: {
                level: 20,
              },
            },
          ],
        },
      ],
    },
    {
      origin: {
        id: "origin:gnomy:gnomy_mechagon",
        kind: "origin",
        name: "Gnomy Mechagonu",
        page: 23,
        images: [
          {
            src: "/wiki/images/origin/gnomy_gnomy_mechagon.avif",
            page: 23,
            width: 545,
            height: 552,
          },
        ],
        text: "Część Gnomów wyruszyła w przeszłości z bezpiecznego Gnomereganu. Kierowali się na Zachód, gdzie na samotnej wyspie odnaleźli starożytny kompleks Tytanów. Uczynili z niego swój nowy dom, który nazwali Mechagonem. Poprzez wszczepianie mechanicznych implantów, Gnomy te starają się ograniczyć skutki Klątwy Ciała.",
        fields: {
          Przynależność: "Neutralne",
          "Cechy rasowe": "+3 STA",
          Otrzymuje: "„Majsterkowanie (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "STA",
            amount: 3,
          },
          {
            kind: "skillRank",
            skillId: "skill:majsterkowanie",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:gnomy_gnomy_mechagon:analiza_bitewna",
          },
        ],
      },
      abilities: [
        {
          id: "ability:gnomy_gnomy_mechagon:analiza_bitewna",
          kind: "ability",
          name: "Analiza Bitewna",
          page: 23,
          text: "jako darmową akcję możesz rozpocząć skanowanie wybranego celu. Możesz skanować na raz tylko jeden cel. Przez cały ten czas musisz widzieć cel. Po upływie 5 tur [30 sekund] szansa na sukces wszystkich akcji ofensywnych wymierzonych w ten cel wzrasta o 5, a zadawane mu obrażenia rosną o 1. Możesz wtedy zacząć skanować kolejny cel. Analiza celu utrzymuje się 10 minut. Możesz mieć zeskanowane na raz do 3 istot.\n\nJeśli zeskanowany cel wejdzie w Ukrycie, nadal możesz go atakować, jednak z karą -20 na sukces. Dodatkowo, wszelkie testy na „Spostrzegawczość” lub „Przeszukiwanie” wobec zeskanowanego celu mają szanse na sukcez zwiększoną o 15.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Skanuj 1 widoczny cel przez 5 tur (30 sekund). Analiza trwa 10 minut, jednocześnie do 3 istot.",
              },
              {
                kind: "reminder",
                note: "Wobec zeskanowanego celu: +5 do akcji ofensywnych, +1 do zadawanych obrażeń oraz +15 do Spostrzegawczości lub Przeszukiwania. Jeśli cel jest w Ukryciu, nadal możesz go atakować z karą -20 do sukcesu.",
              },
            ],
          },
          fields: {
            "Czas rzucania": "darmowe",
          },
          mechanics: {
            castTime: {
              free: true,
            },
          },
        },
      ],
    },
  ],
};

export default data;
