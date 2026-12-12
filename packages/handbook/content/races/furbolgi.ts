import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:furbolgi",
    kind: "race",
    name: "Furbolgi",
    page: 44,
    images: [
      {
        src: "/wiki/images/race/furbolgi.avif",
        page: 44,
        width: 537,
        height: 629,
      },
    ],
    text: "### Lud Lasów\n\nFurbolgi to dzieci Dzikich Bogów – Ursoca i Ursola. Żyją w plemionach, które upodobały sobie życie w wydrążonych przez nich pniach drzew i wielkich jaskiniach pod nimi. Ich społeczeństwo dzieli się na dwie główne kasty, z których każda wyznaje nauki jednego z dwóch boskich braci jako te, którymi kierować chce się w życiu. Wyznawcy Ursola to druidzi, szamani i mędrcy – dbają o naturę wokół, zwolennicy nauk Ursoca natomiast trenują fizycznie, by zostać wojownikami, myśliwymi i budowniczymi. Niezależnie od kasty, Furbolgi kochają oba swoje bóstwa, jako swoich przodków i obrońców. Furbolgi żyjące licznie w puszczach północnego Kalimdoru są od wieków sojusznikami Nocnych Elfów, jednak mają też przyjazne stosunki z Taurenami. Ich lud znaleźć można też w puszczy Ferelas, jak również na wschodnim Northrend.",
    fields: {
      Rozmiar: "duży [2,3-3,0 m]",
      Języki: "wspólny, furbolgów, darnassian lub taur-ahe",
      Przynależność: "Neutralne, Przymierze",
      "Cechy rasowe": "+4 STA, +3 SPT, +2 STR, -2 CHA, -2 INT",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "STA",
        amount: 4,
      },
      {
        kind: "characteristic",
        stat: "SPT",
        amount: 3,
      },
      {
        kind: "characteristic",
        stat: "STR",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "CHA",
        amount: -2,
      },
      {
        kind: "characteristic",
        stat: "INT",
        amount: -2,
      },
      {
        kind: "ability",
        abilityId: "ability:furbolgi:dar_ursola",
      },
      {
        kind: "ability",
        abilityId: "ability:furbolgi:dar_ursoca",
      },
      {
        kind: "ability",
        abilityId: "ability:furbolgi:lud_lasow",
      },
    ],
  },
  abilities: [
    {
      id: "ability:furbolgi:dar_ursola",
      kind: "ability",
      name: "Dar Ursola",
      page: 44,
      text: "zyskujesz 2 PU do wydania na zdolności 1-wszego Kręgu z jednej z poniższych Ksiąg: „Ziemi” Szamana, „Odnowienia” Druida lub „Cienia” Kapłana. Na poziomie 10-tym, możesz otrzymać jedną zdolność aktywną 2-giego Kręgu z tej samej Księgi. Jeśli nie masz dostępu do zasobów Energii, twoja Energia równa jest 6+1/5 poziomu.",
      combat: {
        pending: [
          {
            need: "passive",
            note: "Bez dostępu do Energii jej wartość wynosi 6+1/5 poziomu.",
          },
          {
            need: "passive",
            note: "Na poziomie 10 wybór 1 zdolności aktywnej Kręgu II z wybranej Księgi.",
          },
        ],
      },
      grants: [
        {
          kind: "choice",
          id: "ksiega",
          options: [
            {
              id: "ziemia",
              grants: [
                {
                  kind: "schoolAccess",
                  schoolId: "abilitySchool:ziemia",
                  maxCircle: 1,
                },
                {
                  kind: "abilityPoints",
                  amount: 2,
                  schoolIds: ["abilitySchool:ziemia"],
                  maxCircle: 1,
                },
              ],
            },
            {
              id: "odnowienie",
              grants: [
                {
                  kind: "schoolAccess",
                  schoolId: "abilitySchool:odnowienie",
                  maxCircle: 1,
                },
                {
                  kind: "abilityPoints",
                  amount: 2,
                  schoolIds: ["abilitySchool:odnowienie"],
                  maxCircle: 1,
                },
              ],
            },
            {
              id: "cien",
              grants: [
                {
                  kind: "schoolAccess",
                  schoolId: "abilitySchool:cien",
                  maxCircle: 1,
                },
                {
                  kind: "abilityPoints",
                  amount: 2,
                  schoolIds: ["abilitySchool:cien"],
                  maxCircle: 1,
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "ability:furbolgi:dar_ursoca",
      kind: "ability",
      name: "Dar Ursoca",
      page: 44,
      text: "jeśli w ciągu tury zużyłeś przynajmniej 3 Energii / Gniewu, zyskujesz na jej koniec 1 Odporności na Magię do końca swojej następnej tury. Raz na dzień, może wyzwolić z siebie okrzyk, który zwiększy [[Pancerz|keyword:pancerz]] wszystkich twoich sojuszników [nie twój] o +1 do początku twojej kolejnej tury.",
      combat: {
        effect: {
          kind: "buff",
          bonuses: [
            {
              kind: "stat",
              grant: {
                kind: "derivedStat",
                stat: "magicResistance",
                amount: 1,
              },
            },
          ],
          noManualExit: true,
          duration: { turns: 2 },
        },
        triggers: [
          {
            on: "turnEnd",
            when: [
              {
                kind: "spentThisTurn",
                resources: ["energy", "rage"],
                atLeast: 3,
              },
            ],
            startsEffect: true,
          },
        ],
      },
      fields: {
        Odnowienie: "raz na dzień",
      },
      mechanics: {
        cooldown: {
          every: 1,
          unit: "day",
        },
      },
    },
    {
      id: "ability:furbolgi:lud_lasow",
      kind: "ability",
      name: "Lud Lasów",
      page: 44,
      text: "rozpoczyna z umiejętnością „Sztuka Przetrwania (1)” Jeśli znajdujesz się na terenach leśnych [nie dżungla tropikalna], zyskujesz możliwość przerzucenia rzutu na tę umiejętność podstawową bez zużycia punktu przeznaczenia. Efekt można wykorzystać 3 razy na dzień.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Możesz przerzucić Sztukę Przetrwania bez Punktu Przeznaczenia.",
            when: [
              {
                kind: "judged",
                note: "W lesie, z wyjątkiem tropikalnej dżungli.",
              },
            ],
          },
        ],
        pending: [
          {
            need: "usesPerDay",
            note: "Maksymalnie 3 przerzuty na dzień.",
          },
        ],
      },
      fields: {
        Odnowienie: "3 razy na dzień",
      },
      grants: [
        {
          kind: "skillRank",
          skillId: "skill:sztuka_przetrwania",
          rank: 1,
        },
      ],
    },
  ],
  origins: [],
};

export default data;
