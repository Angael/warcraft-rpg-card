import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:czarnoksieznik:lamacz_umyslow",
    kind: "classPath",
    name: "Łamacz Umysłów",
    page: 158,
    images: [
      {
        src: "/wiki/images/classPath/czarnoksieznik_lamacz_umyslow.avif",
        page: 158,
        width: 551,
        height: 554,
      },
      {
        src: "/wiki/images/classPath/czarnoksieznik_lamacz_umyslow_02.avif",
        page: 158,
        width: 529,
        height: 569,
      },
      {
        src: "/wiki/images/classPath/czarnoksieznik_lamacz_umyslow_03.avif",
        page: 158,
        width: 597,
        height: 460,
      },
    ],
    text: "",
    classId: "class:czarnoksieznik",
  },
  levels: [
    {
      level: {
        id: "pathLevel:czarnoksieznik:lamacz_umyslow:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 158,
        text: "",
        classPathId: "classPath:czarnoksieznik:lamacz_umyslow",
        level: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:lamacz_umyslow:1:ciemiezyciel",
          kind: "pathOption",
          name: "Ciemiężyciel",
          page: 158,
          text: "tracisz dostęp do księgi Demonologii. Otrzymujesz dostęp do Księgi Dominacji. Otrzymujesz 2 PU na zdolności z tej Księgi. Na poziomie 10tym zamiast wybrać jeden z talentów, możesz otrzymać dostęp do Kręgu III Księgi Dominacji i bonus +5 do wszystkich zdolności z tej księgi.",
          classPathId: "classPath:czarnoksieznik:lamacz_umyslow",
          level: 1,
          grants: [
            {
              kind: "talentAlternative",
              level: 10,
              grants: [
                {
                  kind: "schoolCircle",
                  schoolId: "abilitySchool:ksiega_dominacji",
                  circle: 3,
                },
                {
                  kind: "schoolChance",
                  schoolId: "abilitySchool:ksiega_dominacji",
                  amount: 5,
                },
              ],
            },
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:demonologia",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_dominacji",
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: ["abilitySchool:ksiega_dominacji"],
            },
          ],
        },
        {
          id: "pathOption:czarnoksieznik:lamacz_umyslow:1:wyssanie_mysli",
          kind: "pathOption",
          name: "Wyssanie Myśli",
          page: 158,
          text: "przy użyciu zdolności „Wyssanie Życia” darmowy test odbywa się na Koncentrację i zadaje obrażenia zwiększone o 1/10 INT celu. Zdolności można użyć bez zadawania obrażeń, w celu poznania myśli celu.",
          classPathId: "classPath:czarnoksieznik:lamacz_umyslow",
          level: 1,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:lamacz_umyslow:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 158,
        text: "",
        classPathId: "classPath:czarnoksieznik:lamacz_umyslow",
        level: 4,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:lamacz_umyslow:4:ekstrakcja_pamieci",
          kind: "pathOption",
          name: "Ekstrakcja Pamięci",
          page: 158,
          text: "otrzymujesz zdolność „Kamień Duszy”. Użycie tej zdolności powoduje wchłonięcie wspomnień istoty, leczy o 1/20 INT celu więcej i generuje 1d4 [[Szaleństwa|keyword:szalenstwo]].",
          classPathId: "classPath:czarnoksieznik:lamacz_umyslow",
          level: 4,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:zakazana_ksiega_nekromancji:kamien_duszy",
            },
          ],
        },
        {
          id: "pathOption:czarnoksieznik:lamacz_umyslow:4:opt_2",
          kind: "pathOption",
          name: "+3 SPT, +2 INT",
          page: 158,
          text: "+3 SPT, +2 INT",
          classPathId: "classPath:czarnoksieznik:lamacz_umyslow",
          level: 4,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 3,
            },
            {
              kind: "characteristic",
              stat: "INT",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:lamacz_umyslow:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 158,
        text: "",
        classPathId: "classPath:czarnoksieznik:lamacz_umyslow",
        level: 8,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:lamacz_umyslow:8:opanowanie_bolu",
          kind: "pathOption",
          name: "Opanowanie Bólu",
          page: 158,
          text: "użycie zdolności z Księgi Dominacji zmniejsza kolejne obrażenia własne o 2 [kumuluje się do 2 razy]",
          classPathId: "classPath:czarnoksieznik:lamacz_umyslow",
          level: 8,
        },
        {
          id: "pathOption:czarnoksieznik:lamacz_umyslow:8:wzmozenie_bolu",
          kind: "pathOption",
          name: "Wzmożenie Bólu",
          page: 158,
          text: "użycie zdolności z Księgi Dominacji na celu objętym twoją zdolnością zadającą obrażenia w czasie przedłuża jej efekt o 1 turę [raz na cel na 10 tur].",
          classPathId: "classPath:czarnoksieznik:lamacz_umyslow",
          level: 8,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:lamacz_umyslow:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 158,
        text: "",
        classPathId: "classPath:czarnoksieznik:lamacz_umyslow",
        level: 12,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:lamacz_umyslow:12:krytyczne_szalenstwo",
          kind: "pathOption",
          name: "Krytyczne Szaleństwo",
          page: 158,
          text: "otrzymujesz zdolności „Kryzys Egzystencjalny” i „Krytyk Wewnętrzny”. „Kryzys Egzystencjalny” działa teraz również na obrażenia typu „Fel”, a „Krytyk Wewnętrzny” aktywuje się przy rzucie na zdolności zadające obrażenia własne. Zwiększa szansę na trafienie krytyczne o 1/20 [[Szaleństwa|keyword:szalenstwo]].",
          classPathId: "classPath:czarnoksieznik:lamacz_umyslow",
          level: 12,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:ksiega_dominacji:kryzys_egzystencjalny",
            },
            {
              kind: "ability",
              abilityId: "ability:ksiega_dominacji:krytyk_wewnetrzny",
            },
            {
              kind: "derivedStat",
              stat: "criticalChance",
              amount: 0,
              per: { of: "madness", every: 20 },
            },
          ],
        },
        {
          id: "pathOption:czarnoksieznik:lamacz_umyslow:12:wypaczenie_mentalne",
          kind: "pathOption",
          name: "Wypaczenie Mentalne",
          page: 158,
          text: "przedłużasz wszystkie nałożone przez Ciebie efekty negatywne o 1 turę. Można użyć raz na turę. Koszt to 3 Energii, 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]] i generacja 1d4 [[Szaleństwa|keyword:szalenstwo]].",
          classPathId: "classPath:czarnoksieznik:lamacz_umyslow",
          level: 12,
          mechanics: {
            cooldown: {
              every: 1,
              unit: "turn",
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:lamacz_umyslow:15",
        kind: "pathLevel",
        name: "Poziom 15",
        page: 158,
        text: "",
        classPathId: "classPath:czarnoksieznik:lamacz_umyslow",
        level: 15,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:lamacz_umyslow:15:demoniczne_podszepty",
          kind: "pathOption",
          name: "Demoniczne Podszepty",
          page: 158,
          text: "otrzymujesz talent „Demoniczne Opętanie”. Możesz użyć go w walce, wywołując rzut na „Koncentrację”. Jeśli wróg nie zda, demon przejmie kontrolę nad wybranym wrogiem w walce na 0,5 tury, po czym opuści ciało. Można użyć raz na cel na godzinę.",
          fields: {
            Typ: "natychmiastowe, klątwa (1)",
            Koszt: "3 Energii",
            "Czas rzucania": "1 tura",
            Odnowienie: "raz na godzinę na cel",
          },
          classPathId: "classPath:czarnoksieznik:lamacz_umyslow",
          level: 15,
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 3,
              },
            ],
            castTime: {
              turns: 1,
            },
          },
        },
        {
          id: "pathOption:czarnoksieznik:lamacz_umyslow:15:chaos_i_panika",
          kind: "pathOption",
          name: "Chaos i Panika",
          page: 158,
          text: "utrata przytomności wroga z rąk Czarnoksiężnika wywołuje rzut na Strach (-10) u wrogów w zasięgu 6 j. od upadającego. Efekt może aktywować się raz na godzinę. Śmierć dowolnego wroga resetuje efekt i generuje 1d4 [[Szaleństwa|keyword:szalenstwo]].",
          classPathId: "classPath:czarnoksieznik:lamacz_umyslow",
          level: 15,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:lamacz_umyslow:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 158,
        text: "",
        classPathId: "classPath:czarnoksieznik:lamacz_umyslow",
        level: 22,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:lamacz_umyslow:22:mroczna_triada",
          kind: "pathOption",
          name: "Mroczna Triada",
          page: 158,
          text: "",
          classPathId: "classPath:czarnoksieznik:lamacz_umyslow",
          level: 22,
          activation: "zadanie",
          quest: {
            task: "Posiadaj co najmniej 99 Szaleństwa.",
            reward:
              "Twoja wypaczona moralność ułatwia magię opartą na manipulacji i krzywdzie. Otrzymujesz następujące efekty:\n- Psychopatia - Twoje Szaleństwo wynosi zawsze 99. Teraz zamiast generować Szaleństwo, odzyskujesz równowartość Życia.\n- Narcyzm – zwiększa efekty leczące obejmujące Ciebie o 1.\n- Makiawelizm – zmniejsza szansę na „Koncentrację” o 10 u wszystkich istot w zasięgu 15 j. od Czarnoksiężnika.",
          },
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
