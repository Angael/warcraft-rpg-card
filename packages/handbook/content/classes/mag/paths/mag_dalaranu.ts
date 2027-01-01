import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:mag:mag_dalaranu",
    kind: "classPath",
    name: "Mag Dalaranu",
    page: 160,
    images: [
      {
        src: "/wiki/images/classPath/mag_mag_dalaranu.avif",
        page: 160,
        width: 317,
        height: 428,
      },
      {
        src: "/wiki/images/classPath/mag_mag_dalaranu_02.avif",
        page: 160,
        width: 535,
        height: 691,
      },
    ],
    text: "",
    classId: "class:mag",
  },
  levels: [
    {
      level: {
        id: "pathLevel:mag:mag_dalaranu:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 160,
        text: "",
        classPathId: "classPath:mag:mag_dalaranu",
        level: 1,
      },
      options: [
        {
          id: "pathOption:mag:mag_dalaranu:1:autorytet_kirin_tor",
          kind: "pathOption",
          name: "Autorytet Kirin Tor",
          page: 160,
          text: "Twoja Maksymalna Energia zwiększa się o 1+1/10 CHA. Zwiększa Współczynnik Doświadczenia o 1/5 CHA %.",
          classPathId: "classPath:mag:mag_dalaranu",
          level: 1,
          grants: [
            {
              kind: "resourceMax",
              resource: "energy",
              amount: 1,
              per: { of: "CHA", every: 10 },
            },
          ],
        },
        {
          id: "pathOption:mag:mag_dalaranu:1:ksiega_zaklec",
          kind: "pathOption",
          name: "Księga Zaklęć",
          page: 160,
          text: "zaczynasz grę z Księgą, którą możesz używać trzymając w drugiej dłoni. Księga zapewnia 1+1/5 poziomu INT oraz CHA.\n\nDodatkowo, daje Ci możliwość korzystania z wybranych zdolności aktywnych z ksiąg Maga, które zapisane są w księdze, bez potrzeby ich wykupywania. Zdolności z księgi mogą być warte 4+1/5 poziomu PU. Możesz zmienić zaklęcie zapisane w księdze za koszt 1 [[Punktu Przygotowania|keyword:punkty_przygotowania]] za każdy PU wartości zdolności.",
          classPathId: "classPath:mag:mag_dalaranu",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 1,
              when: { gear: "pathOption:mag:mag_dalaranu:1:ksiega_zaklec" },
              per: { of: "level", every: 5 },
            },
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 1,
              when: { gear: "pathOption:mag:mag_dalaranu:1:ksiega_zaklec" },
              per: { of: "level", every: 5 },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:mag_dalaranu:11",
        kind: "pathLevel",
        name: "Poziom 11",
        page: 160,
        text: "",
        classPathId: "classPath:mag:mag_dalaranu",
        level: 11,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:mag_dalaranu:11:dekonstrukcja",
          kind: "pathOption",
          name: "Dekonstrukcja",
          page: 160,
          text: "skraca czas rzucania Kuli Ognia, Lodowego Pocisku i Tajemnego Wybuchu do 0,5 tury. Możesz zużyć 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]], by skrócić czas rzucania dowolnej zdolności o 0,5 tury (można użyć raz na turę). Jeśli czas rzucania zostaje skrócony do 0, akcja liczy się jako darmowa i nie zużywa limitu akcji danego typu.",
          fields: {
            Koszt: "1 Punkt Przygotowania",
            Odnowienie: "raz na turę",
          },
          classPathId: "classPath:mag:mag_dalaranu",
          level: 11,
          mechanics: {
            cost: [
              {
                resource: "preparation",
                amount: 1,
              },
            ],
            cooldown: {
              every: 1,
              unit: "turn",
            },
          },
        },
        {
          id: "pathOption:mag:mag_dalaranu:11:wirtuoz_magii",
          kind: "pathOption",
          name: "Wirtuoz Magii",
          grants: [{ kind: "derivedStat", stat: "resistance", amount: 1 }],
          page: 160,
          text: "zwiększa [[Odporność na Magię|keyword:odpornosc_na_magie]] Maga o 1. Jeśli w promieniu 3 j. od Maga nie ma innej istoty [poza istotami przywołanymi przez Maga], może on użyć reakcji, by zmniejszyć obrażenia dowolnego ataku magicznego [typu: Pocisk lub Natychmiastowe] o 1d6+1/10 INT.",
          classPathId: "classPath:mag:mag_dalaranu",
          level: 11,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:mag_dalaranu:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 160,
        text: "",
        classPathId: "classPath:mag:mag_dalaranu",
        level: 16,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:mag_dalaranu:16:aura_wiedzy",
          kind: "pathOption",
          name: "Aura Wiedzy",
          page: 160,
          text: "zwiększasz szansę na sukces akcji ofensywnych sojuszników (nie swoich) w zasięgu 5 j. o 1+1/10 CHA oraz ich szansę na trafienie krytyczne o 3.",
          classPathId: "classPath:mag:mag_dalaranu",
          level: 16,
        },
        {
          id: "pathOption:mag:mag_dalaranu:16:magister_cytadeli",
          kind: "pathOption",
          name: "Magister Cytadeli",
          page: 160,
          text: "podnosisz swój maksymalny poziom do 27, jak również podnosi twój Współczynnik Doświadczenia o 7%. Możesz poświęcić 2 [[Punkty Przygotowania|keyword:punkty_przygotowania]] i 4 godziny czasu, by wyedukować chętną istotę, co zwiększa trwale jej Współczynnik Doświadczenia o 5%. Efektu można użyć raz na danej istocie.",
          classPathId: "classPath:mag:mag_dalaranu",
          level: 16,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:mag_dalaranu:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 160,
        text: "",
        classPathId: "classPath:mag:mag_dalaranu",
        level: 3,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:mag_dalaranu:3:nauczyciel",
          kind: "pathOption",
          name: "Nauczyciel",
          page: 160,
          text: "Mag i jego towarzysze mogą jednorazowo (każdy z osobna) zwiększyć swoją Inteligencję o 3 za 50 punktów Doświadczenia. Podnosi „Wiedzę o Świecie” na poziom wyżej. Zapewnia +3 STA.",
          classPathId: "classPath:mag:mag_dalaranu",
          level: 3,
          grants: [
            {
              kind: "skillRankIncrease",
              skillId: "skill:wiedza_o_swiecie",
              levels: 1,
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 3,
            },
          ],
        },
        {
          id: "pathOption:mag:mag_dalaranu:3:pycha_magow",
          kind: "pathOption",
          name: "Pycha Magów",
          page: 160,
          text: "Mag i jego towarzysze mogą jednorazowo (każdy z osobna) zwiększyć swoją Charyzmę o 3 za 50 punktów Doświadczenia. Podnosi „Zastraszanie” na poziom wyżej. Zapewnia +3 CHA.",
          classPathId: "classPath:mag:mag_dalaranu",
          level: 3,
          grants: [
            {
              kind: "skillRankIncrease",
              skillId: "skill:zastraszanie_przesluchiwanie",
              levels: 1,
            },
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 3,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:mag_dalaranu:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 160,
        text: "",
        classPathId: "classPath:mag:mag_dalaranu",
        level: 8,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:mag_dalaranu:8:mistrzostwo_pociskow",
          kind: "pathOption",
          name: "Mistrzostwo Pocisków",
          grants: [
            {
              kind: "modifySchool",
              books: "all",
              ofType: "pocisk",
              ops: [{ op: "addValue", value: "damage", formula: "1/15 CHA" }],
            },
          ],
          page: 160,
          text: "obrażenia zdolności typu „Pocisk” rzucanych przez Maga rosną o 1/15 CHA. Stają się one dodatkowo trudniejsze do uniknięcia za pomocą „Bloku” oraz „Uniku ”o 10.",
          classPathId: "classPath:mag:mag_dalaranu",
          level: 8,
        },
        {
          id: "pathOption:mag:mag_dalaranu:8:przewaga",
          kind: "pathOption",
          name: "Przewaga",
          page: 160,
          text: "zwiększa zasięg zdolności ofensywnych Maga o 1/10 CHA. Zwiększa zasięg strzału podstawowego o 1+1/10 CHA.",
          classPathId: "classPath:mag:mag_dalaranu",
          level: 8,
        },
        {
          id: "pathOption:mag:mag_dalaranu:8:ksiega_wiekszej_magii",
          kind: "pathOption",
          name: "Księga Większej Magii",
          page: 160,
          text: "możesz zapisać w Księdze więcej zaklęć – o wartości dodatkowych 2 PU. Zwiększa szansę na sukces zdolności zapisanych w Księdze o +5.",
          classPathId: "classPath:mag:mag_dalaranu",
          level: 8,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:mag_dalaranu:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 160,
        text: "",
        classPathId: "classPath:mag:mag_dalaranu",
        level: 21,
      },
      options: [
        {
          id: "pathOption:mag:mag_dalaranu:21:arcymag",
          kind: "pathOption",
          name: "Arcymag",
          page: 160,
          text: "",
          classPathId: "classPath:mag:mag_dalaranu",
          level: 21,
          activation: "zadanie",
          quest: {
            task: "Posiadaj 40 punktów Inteligencji i Charyzmy (nie licząc ekwipunku).",
            reward:
              "Zyskujesz dostęp do zdolności Kręgu 3-ciego ze wszystkich Ksiąg Maga. Możesz zapisać w swojej Księdze zaklęcia o dodatkowej wartości 4 PU.",
          },
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:magia_uniwersalna",
              circle: 3,
            },
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:ksiega_ognia",
              circle: 3,
            },
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:ksiega_mrozu",
              circle: 3,
            },
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:ksiega_mocy_tajemnych",
              circle: 3,
            },
          ],
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
