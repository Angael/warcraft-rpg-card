import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:nocne_elfy",
    kind: "race",
    name: "Nocne Elfy",
    page: 26,
    images: [
      {
        src: "/wiki/images/race/nocne_elfy.avif",
        page: 26,
        width: 582,
        height: 742,
      },
    ],
    text: "### Świt Imperium\nElfy to starożytna rasa, która rozwinęła się nad brzegami Studni Wieczności. Ich Imperium, które poczęło rozwijać się około 12 000 lat temu zdominowało świat, dzięki mistrzostwu we władaniu magią tajemną. Pokonując stare Imperia Trolli i zapędzając je w najbardziej niedostępne lasy i góry, Imperium Dzieci Gwiazd zdobyło kontrolę niemal nad całym Azeroth.\n\n### Legion i Wielkie Rozdarcie\nPotęga Elfów i ich zaklęć nie uszła uwadze istot z innych planów egzystencji. Demony z Wirującej Otchłani wysłały do Królowej Elfów Azshary swoich posłańców, obiecując wielką moc i spełnienie wszelkich jej marzeń, jeśli ta pomoże przywołać na Azeroth ich armie. Azshara w swojej pysze zgodziła się na układ. Tak rozpoczęła się pierwsza inwazja Legionu na Azeroth. Walki trwały latami, Imperium drżało, miliony umierało. Ostatecznie plany Legionu zostały powstrzymane, lecz odbyło się to wielkim kosztem – Studnia Wieczności eksplodowała, powodując największy kataklizm jaki widział świat. Wielki kontynent rozpadł się, tworząc mapę świata jaką znamy dzisiaj. Pozbawione źródła siły, mniej liczne i wyczerpane wojną, państwo Elfów nigdy nie wróciło już do pełni swojej siły. Wyczekują oni jednak ciągle powrotu Legionu, by być gotowi stanąć z nim do walki i ponownie ocalić Azeroth.",
    fields: {
      Rozmiar: "średni [2,0 m -2,4 m]",
      Języki: "wspólny, darnassian",
      "Cechy rasowe": "+2 AGY",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "AGY",
        amount: 2,
      },
      {
        kind: "ability",
        abilityId: "ability:nocne_elfy:dzieci_gwiazd",
      },
      {
        kind: "ability",
        abilityId: "ability:nocne_elfy:pamiec_wojny_starozytnych",
      },
    ],
  },
  abilities: [
    {
      id: "ability:nocne_elfy:dzieci_gwiazd",
      kind: "ability",
      name: "Dzieci Gwiazd",
      page: 26,
      text: "co piąty poziom otrzymujesz dodatkowo 2 Ducha (SPT)[poziomy: 5, 10, 15, 20, 25].",
      combat: {},
      grants: [
        {
          kind: "characteristic",
          stat: "SPT",
          amount: 2,
          when: {
            level: 5,
          },
        },
        {
          kind: "characteristic",
          stat: "SPT",
          amount: 2,
          when: {
            level: 10,
          },
        },
        {
          kind: "characteristic",
          stat: "SPT",
          amount: 2,
          when: {
            level: 15,
          },
        },
        {
          kind: "characteristic",
          stat: "SPT",
          amount: 2,
          when: {
            level: 20,
          },
        },
        {
          kind: "characteristic",
          stat: "SPT",
          amount: 2,
          when: {
            level: 25,
          },
        },
      ],
    },
    {
      id: "ability:nocne_elfy:pamiec_wojny_starozytnych",
      kind: "ability",
      name: "Pamięć Wojny Starożytnych",
      page: 26,
      text: "zwiększa o 5 szansę na sukces wszystkich akcji ofensywnych wymierzonych przeciwko Demonom.",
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
                note: "Tylko akcje ofensywne przeciwko Demonom.",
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
        id: "origin:nocne_elfy:kaldorei",
        kind: "origin",
        name: "Kaldorei",
        page: 26,
        text: "Po katastrofalnej eksplozji Studni Wieczności i rozdarciu Azeroth, potrzebna była znacząca zmiana sposobu życia Elfów. Wielkie Imperium obróciło się w perzynę, wiele milionów niewinnych żyć zostało utraconych. Przywódcy byłej rebelii stanęli na czele nowo powstającej społeczności. Postanowili obarczyć winą za kataklizm lekkomyślne używanie mocy tajemnej, które to miało zwrócić na świat uwagę Legionu. Oficjalnie zakazano studiowania mocy tajemnej – akademie zamykano, a wszelkie księgi jej nauczające zostały niszczone. Postanowiono, że nowe państwo elfów będzie utrzymane w duchu nauk druidycznych i skupione wokół kultu Elune.",
        fields: {
          Przynależność: "Przymierze",
          "Cechy rasowe": "+3 SPT, +2 STA, -2 INT",
          Otrzymuje: "„Sztuka Przetrwania (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "SPT",
            amount: 3,
          },
          {
            kind: "characteristic",
            stat: "STA",
            amount: 2,
          },
          {
            kind: "characteristic",
            stat: "INT",
            amount: -2,
          },
          {
            kind: "skillRank",
            skillId: "skill:sztuka_przetrwania",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:nocne_elfy_kaldorei:nocni_lowcy",
          },
          {
            kind: "ability",
            abilityId: "ability:nocne_elfy_kaldorei:nocne_istoty",
          },
        ],
      },
      abilities: [
        {
          id: "ability:nocne_elfy_kaldorei:nocni_lowcy",
          kind: "ability",
          name: "Nocni łowcy",
          page: 26,
          text: "zwiększa szansę na trafienie krytyczne Nocnego Elfa o 2% (4% podczas starć odbywających się po zachodzie Słońca).",
          combat: {
            passive: [
              {
                kind: "critRange",
                scope: {
                  kind: "all",
                },
                amount: 2,
              },
              {
                kind: "critRange",
                scope: {
                  kind: "all",
                },
                amount: 2,
                when: [
                  {
                    kind: "inFight",
                  },
                  {
                    kind: "judged",
                    note: "W starciu po zachodzie słońca łączny bonus wynosi +4%.",
                  },
                ],
              },
            ],
          },
        },
        {
          id: "ability:nocne_elfy_kaldorei:nocne_istoty",
          kind: "ability",
          name: "Nocne Istoty",
          page: 26,
          text: "po zachodzie Słońca, szansa na sukces akcji „Unik”, „Parada” i „Ukrycie” rośnie o 5.",
          combat: {
            passive: [
              {
                kind: "chance",
                scope: {
                  kind: "reaction",
                  skillIds: ["skill:unik", "skill:parada"],
                },
                amount: 5,
                when: [
                  {
                    kind: "judged",
                    note: "Po zachodzie słońca.",
                  },
                ],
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
                    note: "Po zachodzie słońca.",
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
        id: "origin:nocne_elfy:wysoko_urodzeni",
        kind: "origin",
        name: "Wysoko Urodzeni",
        page: 26,
        images: [
          {
            src: "/wiki/images/origin/nocne_elfy_wysoko_urodzeni.avif",
            page: 26,
            width: 605,
            height: 499,
          },
        ],
        text: "Nie wszystkie Elfy porzuciły swoje kontakty z magią tajemną. W różnych zakątkach Azeroth znaleźć można odizolowane kolonie Wysoko Urodzonych, pozostałości po Imperium, które zniknęło 10 000 lat temu. Przeważnie otoczone są potężnymi zaklęciami, które skutecznie zapewniają im bezpieczeństwo niezależnie od zmian w otaczającym świecie. Część z nich przyłączyło się oficjalnie do Przymierza, inne do Hordy, lecz większość pozostała neutralna i obojętna na konflikty gorszych ras.",
        fields: {
          Przynależność: "Przymierze lub Neutralne lub Horda",
          "Cechy rasowe": "+3 INT, +3 CHA, -3 SPT",
          Otrzymuje: "„Mistycyzm (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "INT",
            amount: 3,
          },
          {
            kind: "characteristic",
            stat: "CHA",
            amount: 3,
          },
          {
            kind: "characteristic",
            stat: "SPT",
            amount: -3,
          },
          {
            kind: "skillRank",
            skillId: "skill:mistycyzm",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:nocne_elfy_wysoko_urodzeni:sztuczki",
          },
          {
            kind: "ability",
            abilityId: "ability:nocne_elfy_wysoko_urodzeni:magia_w_zylach",
          },
        ],
      },
      abilities: [
        {
          id: "ability:nocne_elfy_wysoko_urodzeni:sztuczki",
          kind: "ability",
          name: "Sztuczki",
          page: 26,
          text: "otrzymujesz dostęp do Księgi Magii Uniwersalnej Maga i otrzymujesz 2 PU do wydania na zdolności z tejże księgi. Jeśli posiadałeś już do niej dostęp, zamiast tego zyskujesz 3 PU do wydania na zdolności z tejże księgi. Otrzymujesz dodatkowe 1 PU na poziomie 5, 10, 15, 20 i 25.",
          combat: {},
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:magia_uniwersalna",
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: ["abilitySchool:magia_uniwersalna"],
            },
            {
              kind: "abilityPoints",
              amount: 1,
              schoolIds: ["abilitySchool:magia_uniwersalna"],
              when: {
                has: "class:mag",
              },
            },
            {
              kind: "abilityPoints",
              amount: 1,
              schoolIds: ["abilitySchool:magia_uniwersalna"],
              when: {
                has: "pathOption:czarnoksieznik:czarnoksieznik_czarnego_zniwa:1:chciwy_mag_na_sciezce_upadku",
              },
            },
            {
              kind: "points",
              pool: "generalPu",
              amount: 1,
              when: {
                level: 5,
              },
            },
            {
              kind: "points",
              pool: "generalPu",
              amount: 1,
              when: {
                level: 10,
              },
            },
            {
              kind: "points",
              pool: "generalPu",
              amount: 1,
              when: {
                level: 15,
              },
            },
            {
              kind: "points",
              pool: "generalPu",
              amount: 1,
              when: {
                level: 20,
              },
            },
            {
              kind: "points",
              pool: "generalPu",
              amount: 1,
              when: {
                level: 25,
              },
            },
          ],
        },
        {
          id: "ability:nocne_elfy_wysoko_urodzeni:magia_w_zylach",
          kind: "ability",
          name: "Magia w Żyłach",
          page: 26,
          text: "rozpoczyna z umiejętnością zaawansowaną „Sztuka Magiczna (1)”. Jeśli już posiadasz [z klasy], zamiast tego „Sztuka Magiczna (2)”. Jeśli również posiadasz, zyskujesz umiejętność „Sztuka Magiczna (3)”.",
          combat: {},
          grants: [
            {
              kind: "skillRankIncrease",
              skillId: "skill:sztuka_magiczna",
              levels: 1,
            },
          ],
        },
      ],
    },
  ],
};

export default data;
