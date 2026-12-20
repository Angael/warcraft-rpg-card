import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:trolle_zandalari",
    kind: "race",
    name: "Trolle Zandalari",
    page: 36,
    images: [
      {
        src: "/wiki/images/race/trolle_zandalari.avif",
        page: 36,
        width: 585,
        height: 721,
      },
      {
        src: "/wiki/images/race/trolle_zandalari_02.avif",
        page: 36,
        width: 1261,
        height: 610,
      },
    ],
    text: "### Kraina Bogów\n\nZandalari są niezwykle potężnym podgatunkiem Trolli. Byli pierwszym plemieniem, jakie osiedliło się w Górach Zandalaru, które są domem dla licznych Loa – bóstw czczonych przez Trolle. Stworzyli oni najstarszą rodzimą dla Azeroth cywilizację, która wkrótce przerodziła się w wielkie Imperium. Ośrodek ich mocy znajduje się w Złotym Mieście Zuldazar.\n\n### Miasto Złota\n\nUlice Zuldazaru są ponoć wybrukowane złotem. Zandalar jest jednak skąpany w magicznych mgłach, które chronią go przed światem zewnętrznym. Daremne starania awanturników, którzy szukali krainy płynącej złotem, sprowadziły na większość z nich jedynie tułaczkę i śmierć na otwartym oceanie.",
    fields: {
      Rozmiar: "średni [2,2-2,7 m]",
      Języki: "wspólny, zandali",
      Przynależność: "Neutralne lub Horda",
      "Cechy rasowe": "+2 AGY, +3 SPT",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "AGY",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "SPT",
        amount: 3,
      },
      {
        kind: "ability",
        abilityId:
          "ability:plemiona_trolli_trolle_zandalari:trollowa_regeneracja",
      },
      {
        kind: "ability",
        abilityId: "ability:plemiona_trolli_trolle_zandalari:kraina_bogow",
      },
    ],
  },
  abilities: [
    {
      id: "ability:plemiona_trolli_trolle_zandalari:trollowa_regeneracja",
      kind: "ability",
      name: "Trollowa regeneracja",
      page: 36,
      text: "jeśli troll jest ranny, a nie otrzymał obrażeń w ciągu tej i ostatniej tury, na końcu tury przywraca sobie 1d4-1 punktów [[Życia|keyword:zycie]] (1d2-1 jeśli troll jest nieprzytomny).",
      combat: {
        triggers: [
          {
            on: "manual",
            label: "Koniec tury bez obrażeń",
            gain: [{ pool: { resource: "health" }, amount: "1d4-1" }],
          },
        ],
        passive: [
          {
            kind: "reminder",
            note: "Tylko gdy jesteś ranny i nie otrzymałeś obrażeń w tej ani ostatniej turze, na końcu tury. Nieprzytomny: 1d2-1 zamiast 1d4-1.",
          },
        ],
      },
    },
    {
      id: "ability:plemiona_trolli_trolle_zandalari:kraina_bogow",
      kind: "ability",
      name: "Kraina Bogów",
      page: 36,
      text: "otrzymujesz „Mistycyzm (1)”. Wybierz Loa, którego czcisz, a otrzymasz Jego błogosławieństwo:\n- Rezan, Loa Królów – otrzymujesz 1 dodatkowy Punkt Przeznaczenia. Kiedy używasz Punktu Przeznaczenia w celu przerzutu, rzucasz 2 razy i wybierasz wynik.\n- Gonk, Władca Łowów – zwiększa zasięg ruchów twojej postaci o +1/+1/+2. Zaczynasz z umiejętnością „Sztuka Przetrwania (1)”.\n- Pa’ku, Mistrzyni Wiatrów – zwiększa szansę na sukces „Uniku” i „Parady” o 5.\n- Bwonsamdi, Loa Śmierci – kiedy otrzymujesz obrażenia i masz z tego powodu stracić przytomność, otrzymujesz dodatkową 1 turę (można użyć raz na godzinę). Zdolność nie aktywuje się, jeśli otrzymane obrażenia są wystarczające do zabicia postaci. Tracisz przytomność dopiero, jeśli na jej koniec twoje [[Życie|keyword:zycie]] nadal pozostaje ujemne.\n- Torga, Mądry Loa Żółwi –zyskujesz 3 PU do wykorzystania na zdolności aktywne. Otrzymujesz „Koncentrację (1)”.\n- Krag’wa, Pan Żab – kiedy twoja Energia spadnie poniżej 1/3 wartości maksymalnej, możesz przywrócić sobie 1/3 swojej maksymalnej Energii [efekt można aktywować raz na godzinę i jest to pewna akcja darmowa].\n- Akunda, Loa Nowego Początku – otrzymujesz 2 PU na um. podst., 2 PU na um. bitewne i 2 PU na um. zaawansowane. Twoje nowe imię brzmi „Akunda”.\n- Jani, Władca Śmieci – rzut 99-100 liczy się jak krytyczny sukces. Jeśli poszukujesz przedmiotu o wartości poniżej 10 srebra, masz szansę znaleźć go – rzut to SPT+10-wartość w srebrze [można użyć raz na dzień, a akcja zajmuje 1 minutę]. Znalezionego przedmiotu nie można sprzedać, trzeba zaś wyrzucić w okresie do 5 dni od znalezienia.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Rezan: przy przerzucie za Punkt Przeznaczenia rzuć 2 razy i wybierz wynik.",
          },
          {
            kind: "reminder",
            note: "Jani: rzut 99–100 liczy się jako krytyczny sukces.",
          },
        ],
        pending: [
          {
            need: "trigger",
            note: "Bwonsamdi: raz na godzinę po obrażeniach powodujących utratę przytomności, ale nie śmierć, zyskujesz 1 turę. Tracisz przytomność, jeśli Życie pozostanie ujemne.",
          },
          {
            need: "trigger",
            note: "Krag’wa: poniżej 1/3 Energii możesz odzyskać 1/3 maksymalnej Energii jako darmową akcję raz na godzinę.",
          },
          {
            need: "usesPerDay",
            note: "Jani: raz na dzień 1 minuta na szukanie przedmiotu o wartości poniżej 10 srebra.",
          },
        ],
      },
      grants: [
        {
          kind: "skillRank",
          skillId: "skill:mistycyzm",
          rank: 1,
        },
        {
          kind: "choice",
          id: "loa",
          options: [
            {
              id: "rezan",
              grants: [
                {
                  kind: "destinyPoints",
                  amount: 1,
                },
              ],
            },
            {
              id: "gonk",
              grants: [
                {
                  kind: "skillRank",
                  skillId: "skill:sztuka_przetrwania",
                  rank: 1,
                },
                {
                  kind: "movement",
                  movement: 1,
                  charge: 1,
                  run: 2,
                },
              ],
            },
            {
              id: "paku",
              grants: [
                {
                  kind: "skillChance",
                  skillId: "skill:unik",
                  amount: 5,
                },
                {
                  kind: "skillChance",
                  skillId: "skill:parada",
                  amount: 5,
                },
              ],
            },
            {
              id: "bwonsamdi",
              label: "Bwonsamdi",
              grants: [],
            },
            {
              id: "torga",
              grants: [
                {
                  kind: "skillRank",
                  skillId: "skill:koncentracja",
                  rank: 1,
                },
                {
                  kind: "abilityPoints",
                  amount: 3,
                  activeOnly: true,
                },
              ],
            },
            {
              id: "kragwa",
              label: "Krag’wa",
              grants: [],
            },
            {
              id: "akunda",
              grants: [
                {
                  kind: "points",
                  pool: "freeBasicPu",
                  amount: 2,
                },
                {
                  kind: "points",
                  pool: "battleSkillPu",
                  amount: 2,
                },
                {
                  kind: "points",
                  pool: "advancedSkillPu",
                  amount: 2,
                },
              ],
            },
            {
              id: "jani",
              label: "Jani",
              grants: [],
            },
          ],
        },
      ],
    },
  ],
  origins: [],
};

export default data;
