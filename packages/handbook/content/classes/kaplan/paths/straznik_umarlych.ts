import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:kaplan:straznik_umarlych",
    kind: "classPath",
    name: "Strażnik Umarłych",
    page: 109,
    images: [
      {
        src: "/wiki/images/classPath/kaplan_straznik_umarlych.avif",
        page: 109,
        width: 530,
        height: 694,
      },
      {
        src: "/wiki/images/classPath/kaplan_straznik_umarlych_02.avif",
        page: 109,
        width: 590,
        height: 505,
      },
    ],
    text: "Dusze przychodzące na pomoc za pomocą „Armii Umarłych” mogą mieć różne pochodzenie, np.: zmarli przodkowie, czy ofiary wroga z którym herosi się mierzą. Mogą być to również polegli Bohaterowie Graczy lub Postacie Niezależne, które mimo swego upadku, przybywają by wspomóc dawnych towarzyszy w trudnej godzinie.\n\nZaleca się, by w takim przypadku Mistrz Gry modyfikował cechy i zdolności Wiernego Zmarłego, by ten odpowiadał bardziej swojej żywej wersji, zachowując jednak podobny poziom mocy, co standardowy duch.",
    classId: "class:kaplan",
  },
  levels: [
    {
      level: {
        id: "pathLevel:kaplan:straznik_umarlych:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 109,
        text: "",
        classPathId: "classPath:kaplan:straznik_umarlych",
        level: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:straznik_umarlych:1:moc_cmentarzy",
          kind: "pathOption",
          name: "Moc Cmentarzy",
          page: 109,
          text: "Kapłan zyskuje dostęp do Księgi Nekromancji. Zyskuje zdolność „Kolekcjoner Dusz” i 2 PU na inne zdolności z tej księgi. Jeśli Kapłan uwalnia po walce przynajmniej 3 fragmenty dusz, regeneruje on 1 użyty Punkt Przeznaczenia.",
          classPathId: "classPath:kaplan:straznik_umarlych",
          level: 1,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:zakazana_ksiega_nekromancji:kolekcjoner_dusz",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:zakazana_ksiega_nekromancji",
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: ["abilitySchool:zakazana_ksiega_nekromancji"],
            },
          ],
        },
        {
          id: "pathOption:kaplan:straznik_umarlych:1:kaplan_smierci",
          kind: "pathOption",
          name: "Kapłan Śmierci",
          page: 109,
          text: "zwiększa obrażenia zadawane przez Kapłana istotom Nieumarłym o +2.",
          classPathId: "classPath:kaplan:straznik_umarlych",
          level: 1,
        },
        {
          id: "pathOption:kaplan:straznik_umarlych:1:wytrzymalosc",
          kind: "pathOption",
          name: "Wytrzymałość",
          page: 109,
          text: "Otrzymujesz umiejętność „Wytrzymałość (1)”.",
          classPathId: "classPath:kaplan:straznik_umarlych",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:wytrzymalosc",
              rank: 1,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:straznik_umarlych:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 109,
        text: "",
        classPathId: "classPath:kaplan:straznik_umarlych",
        level: 3,
      },
      options: [
        {
          id: "pathOption:kaplan:straznik_umarlych:3:opiekun_grobow",
          kind: "pathOption",
          name: "Opiekun Grobów",
          page: 109,
          text: "Kapłan zyskuje zdolność „Studnia Dusz”.\n\nJeśli zmarły jest traktowany z szacunkiem (Kapłan dba o jego spoczynek, jego motywacje są dyktowane spokojem zmarłego), a dusza nie jest wroga Kapłanowi, zyskuje on +30 bonusu do rzutu na Umiejętności Magiczne potrzebne do przywoływania ducha, a limit jednej próby przywołania duszy na dzień zostaje zamieniony na okres 10 minut.",
          classPathId: "classPath:kaplan:straznik_umarlych",
          level: 3,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:zakazana_ksiega_nekromancji:studnia_dusz",
            },
          ],
        },
        {
          id: "pathOption:kaplan:straznik_umarlych:3:2_str_2_spt_3_sta",
          kind: "pathOption",
          name: "+2 STR, +2 SPT, +3 STA",
          page: 109,
          text: "+2 STR, +2 SPT, +3 STA",
          classPathId: "classPath:kaplan:straznik_umarlych",
          level: 3,
          grants: [
            {
              kind: "characteristic",
              stat: "STR",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 3,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:straznik_umarlych:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 109,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:kaplan:straznik_umarlych",
        level: 8,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:straznik_umarlych:8:ryty_auchenai_ow",
          kind: "pathOption",
          name: "Ryty Auchenai’ów",
          page: 109,
          text: "jeśli w ciągu tury uzdrowiłeś sojusznika, generujesz na jej koniec 1 Fragment Duszy. Kumuluje się maksymalnie 2 razy. Zapewnia postaci +1 Punkt Przygotowania.",
          classPathId: "classPath:kaplan:straznik_umarlych",
          level: 8,
          grants: [
            {
              kind: "resourceMax",
              resource: "preparationPoints",
              amount: 1,
            },
          ],
        },
        {
          id: "pathOption:kaplan:straznik_umarlych:8:sluzba_bostwu_smierci",
          kind: "pathOption",
          name: "Służba Bóstwu Śmierci",
          page: 109,
          text: "obrażenia zadawane przez zdolności z Księgi Nekromancji rosną o 1+1/20 SPT, a Maksymalna Energia o +3.",
          classPathId: "classPath:kaplan:straznik_umarlych",
          level: 8,
          grants: [
            {
              kind: "resourceMax",
              resource: "energy",
              amount: 3,
            },
            {
              kind: "modifySchool",
              schoolId: "abilitySchool:zakazana_ksiega_nekromancji",
              ops: [{ op: "addValue", value: "damage", formula: "1+1/20 SPT" }],
            },
          ],
        },
        {
          id: "pathOption:kaplan:straznik_umarlych:8:aura_grobu",
          kind: "pathOption",
          name: "Aura Grobu",
          page: 109,
          text: "Kapłan, jak i wszystkie wybrane przez niego istoty w promieniu do 10 j. otrzymują +5 Odwagi, jak również bonus +1 do wszystkich obrażeń zadawanych Nieumarłym, jak również postaciom posiadającym dostęp do Księgi Nekromancji (z wyłączeniem Kapłana i innych Strażników Umarłych).",
          classPathId: "classPath:kaplan:straznik_umarlych",
          level: 8,
          grants: [{ kind: "derivedStat", stat: "courage", amount: 5 }],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:straznik_umarlych:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 109,
        text: "",
        classPathId: "classPath:kaplan:straznik_umarlych",
        level: 12,
      },
      options: [
        {
          id: "pathOption:kaplan:straznik_umarlych:12:laska_smierci",
          kind: "pathOption",
          name: "Łaska Śmierci",
          page: 109,
          text: "kiedy otrzymujesz obrażenia i masz z tego powodu stracić przytomność, otrzymujesz dodatkową pełną turę (można użyć raz na godzinę).\n\nZdolność nie aktywuje się, jeśli otrzymane obrażenia są wystarczające do zabicia postaci. Tracisz przytomność dopiero, jeśli na jej koniec twoje Życie nadal pozostaje ujemne.\n\nJeśli postać posiada już zdolność z tożsamym efektem, zamiast tego otrzymuje +4 Życia, +2 Energii, jak również +2 PU do wykorzystania na dowolne zdolności.",
          fields: {
            Odnowienie: "raz na godzinę",
          },
          classPathId: "classPath:kaplan:straznik_umarlych",
          level: 12,
          mechanics: {
            cooldown: {
              every: 1,
              unit: "hour",
            },
          },
        },
        {
          id: "pathOption:kaplan:straznik_umarlych:12:tozsamy_efekt",
          kind: "pathOption",
          name: "Tożsamy efekt",
          page: 109,
          text: "Jeśli postać posiada już zdolność z tożsamym efektem, zamiast tego otrzymuje +4 Życia, +2 Energii, jak również +2 PU do wykorzystania na dowolne zdolności.",
          classPathId: "classPath:kaplan:straznik_umarlych",
          level: 12,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:straznik_umarlych:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 109,
        text: "",
        classPathId: "classPath:kaplan:straznik_umarlych",
        level: 16,
      },
      options: [
        {
          id: "pathOption:kaplan:straznik_umarlych:16:calun_zmarlych",
          kind: "pathOption",
          name: "Całun Zmarłych",
          page: 109,
          text: "jeśli suma Energii i Fragmentów Dusz zużyta w ciągu tury przez postać wyniosła 10 lub więcej, na jej koniec Kapłan lub wybrana przez niego postać w zasięgu do 10 j. zyskuje 2d4+2 punktów [[Osłony|keyword:oslona]], która utrzymuje się do końca kolejnej tury Kapłana.",
          classPathId: "classPath:kaplan:straznik_umarlych",
          level: 16,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:straznik_umarlych:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 109,
        text: "",
        classPathId: "classPath:kaplan:straznik_umarlych",
        level: 21,
      },
      options: [
        {
          id: "pathOption:kaplan:straznik_umarlych:21:wsparcie_poleglych",
          kind: "pathOption",
          name: "Wsparcie Poległych",
          page: 109,
          text: "Kapłan wzywa na pomoc sprzymierzone duchy. W zasięgu do 12 j. od Kapłana pojawia się dwóch Wiernych Zmarłych. Istoty pomagają w walce, wykonując prośby Strażnika, utrzymując się przez 10 tur.\n\nJest to pewna akcja typu przywołanie o czasie rzucania 0,5 tury, której koszt wynosi 6 Energii i 1 Punkt Przygotowania. Jeśli wartość życia Kapłana jest obecnie niższa niż 50% wartości maksymalnej, zdolność ta staje się akcją darmową.",
          summons: [
            {
              text: "dwóch Wiernych Zmarłych",
              creatures: ["creature:wierny_zmarly"],
              count: 2,
            },
          ],
          classPathId: "classPath:kaplan:straznik_umarlych",
          level: 21,
        },
        {
          id: "pathOption:kaplan:straznik_umarlych:21:1_punkt_przygotowania_2_spt",
          kind: "pathOption",
          name: "+1 Punkt Przygotowania, +2 SPT",
          page: 109,
          text: "+1 Punkt Przygotowania, +2 SPT",
          classPathId: "classPath:kaplan:straznik_umarlych",
          level: 21,
          grants: [
            {
              kind: "resourceMax",
              resource: "preparationPoints",
              amount: 1,
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 2,
            },
          ],
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
