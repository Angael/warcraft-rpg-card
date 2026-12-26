import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:kaplan:opiekun_swietych_plomieni",
    kind: "classPath",
    name: "Opiekun Świętych Płomieni",
    page: 114,
    images: [
      {
        src: "/wiki/images/classPath/kaplan_opiekun_swietych_plomieni.avif",
        page: 114,
        width: 572,
        height: 691,
      },
      {
        src: "/wiki/images/classPath/kaplan_opiekun_swietych_plomieni_02.avif",
        page: 114,
        width: 541,
        height: 623,
      },
      {
        src: "/wiki/images/classPath/kaplan_opiekun_swietych_plomieni_03.avif",
        page: 115,
        width: 613,
        height: 584,
      },
      {
        src: "/wiki/images/classPath/kaplan_opiekun_swietych_plomieni_04.avif",
        page: 115,
        width: 608,
        height: 433,
      },
      {
        src: "/wiki/images/classPath/kaplan_opiekun_swietych_plomieni_05.avif",
        page: 115,
        width: 1250,
        height: 563,
      },
    ],
    text: "",
    classId: "class:kaplan",
  },
  levels: [
    {
      level: {
        id: "pathLevel:kaplan:opiekun_swietych_plomieni:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 114,
        text: "",
        classPathId: "classPath:kaplan:opiekun_swietych_plomieni",
        level: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:opiekun_swietych_plomieni:1:swiete_plomienie",
          kind: "pathOption",
          name: "Święte Płomienie",
          page: 114,
          text: "Kapłan zyskuje dostęp do Księgi Ognia Maga, ale traci dostęp do zdolności Księgi Cienia Kapłana. Modyfikatory obrażeń z Inteligencji (INT) zostają zamienione na Ducha (SPT).",
          classPathId: "classPath:kaplan:opiekun_swietych_plomieni",
          level: 1,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_ognia",
            },
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:cien",
            },
            {
              kind: "modifySchool",
              schoolId: "abilitySchool:ksiega_ognia",
              note: "Modyfikatory obrażeń z Inteligencji (INT) zostają zamienione na Ducha (SPT).",
            },
          ],
        },
        {
          id: "pathOption:kaplan:opiekun_swietych_plomieni:1:swietliste_uderzenie",
          kind: "pathOption",
          name: "Świetliste Uderzenie",
          page: 114,
          text: "postać zyskuje zdolność „Uderzenie Płomieni”. Koszt zdolności jest zwiększony o 2 punkty Energii i 1 Kondycji, a jej obrażenia zostają zmieniona na 1d8+1/15 SPT.\n\n„Uderzenie Płomieni” nie zadaje już obrażeń sojusznikom, a zamiast tego uzdrawia ich za połowę wartości zadanych obrażeń [jeśli zdolność została użyta w zakresie trafienia krytycznego, wartość uzdrowienia wynosi 100% obrażeń].",
          classPathId: "classPath:kaplan:opiekun_swietych_plomieni",
          level: 1,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:ksiega_ognia:uderzenie_plomieni",
            },
            {
              kind: "modifyAbility",
              abilityId: "ability:ksiega_ognia:uderzenie_plomieni",
              ops: [
                { op: "addCost", resource: "energy", amount: 2 },
                { op: "addCost", resource: "stamina", amount: 1 },
                { op: "setValue", value: "damage", formula: "1d8+1/15 SPT" },
              ],
            },
          ],
        },
        {
          id: "pathOption:kaplan:opiekun_swietych_plomieni:1:2_spt_2_per",
          kind: "pathOption",
          name: "+2 SPT, +2 PER",
          page: 114,
          text: "+2 SPT, +2 PER",
          classPathId: "classPath:kaplan:opiekun_swietych_plomieni",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "PER",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:opiekun_swietych_plomieni:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 114,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:kaplan:opiekun_swietych_plomieni",
        level: 4,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:opiekun_swietych_plomieni:4:uzdrawiajace_plomienie",
          kind: "pathOption",
          name: "Uzdrawiające Płomienie",
          page: 114,
          text: "postać otrzymuje zdolność „Podpalenie”. „Podpalenia” można użyć na sojuszniku, by zdolność uzdrawiała cel zamiast zadawać mu obrażenia.",
          classPathId: "classPath:kaplan:opiekun_swietych_plomieni",
          level: 4,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:ksiega_ognia:podpalenie",
            },
          ],
        },
        {
          id: "pathOption:kaplan:opiekun_swietych_plomieni:4:puryfikacja",
          kind: "pathOption",
          name: "Puryfikacja",
          page: 114,
          text: "zwiększa szansę na sukces akcji ofensywnych wymierzonych przeciwko Nieumarłym o 5, oraz zadawane im obrażenia o 1. Jeśli „Uderzenie Płomieni” zada obrażenia przynajmniej 1 istocie Nieumałej, wszyscy sojusznicy w jej zasięgu zostają uzdrowieni o dodatkowe 1d4 punkty Życia.",
          classPathId: "classPath:kaplan:opiekun_swietych_plomieni",
          level: 4,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:opiekun_swietych_plomieni:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 114,
        text: "Wybierz 2 z poniższych:",
        classPathId: "classPath:kaplan:opiekun_swietych_plomieni",
        level: 9,
        choose: 2,
      },
      options: [
        {
          id: "pathOption:kaplan:opiekun_swietych_plomieni:9:pocisk_zlotych_plomieni",
          kind: "pathOption",
          name: "Pocisk Złotych Płomieni",
          page: 114,
          text: "postać zyskuje talent „Ognisty Pocisk”. Na poziomie 10-tym może wybrać talent „Specjalizacja w Magii Ognia”.\n\nJeśli postać wybierze talent „Zawierzenie Światłości”, użycie „Ognistego Pocisku” wywołuje również uzdrowienie wybranego rannego sojusznika w zasięgu do 4 j. od celu o 1d4+1. Jeśli postać wybierze talent „Służba Dyscyplinarna”, zyskuje +2 [[Odporności na Magię|keyword:odpornosc_na_magie]].",
          classPathId: "classPath:kaplan:opiekun_swietych_plomieni",
          level: 9,
          grants: [
            {
              kind: "talentOption",
              level: 10,
              talentIds: ["talent:mag:10:specjalizacja_w_magii_ognia"],
            },
          ],
        },
        {
          id: "pathOption:kaplan:opiekun_swietych_plomieni:9:kult_ognia",
          kind: "pathOption",
          name: "Kult Ognia",
          page: 114,
          text: "postać zyskuje +2% szansy na trafienie krytyczne.\n\nUżycie zdolności w zakresie trafienia krytycznego pozwala użyć jako akcji darmowej zdolności „Podpalenie”. Jeśli postać posiada zdolność „Piromania”, czas działania „Podpalenia” na celu zdolności jest wydłużony o 1 turę, ale efekt darmowego użycia „Podpalenia” z tego bonusu nie jest aktywowany. Efekt może aktywować się nie częściej niż raz na turę.",
          classPathId: "classPath:kaplan:opiekun_swietych_plomieni",
          level: 9,
          grants: [{ kind: "derivedStat", stat: "criticalChance", amount: 2 }],
        },
        {
          id: "pathOption:kaplan:opiekun_swietych_plomieni:9:konsekrowane_uderzenie",
          kind: "pathOption",
          name: "Konsekrowane Uderzenie",
          page: 114,
          text: "postać zyskuje zdolność „Konsekracja” Paladyna.\n\nPo użyciu „Uderzenia Płomieni” w zakresie podwojonej wartości trafienia krytycznego, postać może użyć zdolności „Konsekracja” jako akcji darmowej (wycentrowana na jednym z celów „Uderzenia Płomieni”), z kosztem obniżonym o 2 Energii – efekt może nastąpić nie częściej niż raz na 3 tury. Począwszy od poziomu 14-tego, obszar objęty „Konsekracją” liczy się dla istot Nieumałych jako trudny teren.",
          classPathId: "classPath:kaplan:opiekun_swietych_plomieni",
          level: 9,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:ochrona:konsekracja",
            },
          ],
        },
        {
          id: "pathOption:kaplan:opiekun_swietych_plomieni:9:przybylem_oczyscic_te_kraine",
          kind: "pathOption",
          name: "Przybyłem oczyścić tę krainę!",
          page: 114,
          text: "postać zyskuje zdolności „Gwałtowny Wzrost” i „Orzeźwienie” Druida, jak również „Oczyszczenie” Paladyna.\n\nJeśli postać przywróciła w ciągu walki 75 punktów Życia, może użyć jednej z powyższych zdolności jako akcji darmowej, bez kosztu Energii, pomijając ewentualny czas odnowienia. Po aktywacji powyższego efektu, licznik uzdrowienia jest resetowany, jednak potencjalne Życie przywrócone przez tak aktywowane darmowe użycie zdolności, nie jest brane pod uwagę przy określaniu progu kolejnej aktywacji.",
          classPathId: "classPath:kaplan:opiekun_swietych_plomieni",
          level: 9,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:odnowienie:gwaltowny_wzrost",
            },
            {
              kind: "ability",
              abilityId: "ability:odnowienie:orzezwienie",
            },
            {
              kind: "ability",
              abilityId: "ability:swiatlo:oczyszczenie",
            },
          ],
        },
        {
          id: "pathOption:kaplan:opiekun_swietych_plomieni:9:fanatyzm",
          kind: "pathOption",
          name: "Fanatyzm",
          page: 114,
          text: "postać zyskuje efekt „Fanatyk”.",
          classPathId: "classPath:kaplan:opiekun_swietych_plomieni",
          level: 9,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:opiekun_swietych_plomieni:14",
        kind: "pathLevel",
        name: "Poziom 14",
        page: 114,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:kaplan:opiekun_swietych_plomieni",
        level: 14,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:opiekun_swietych_plomieni:14:plomien_nadziei",
          kind: "pathOption",
          name: "Płomień Nadziei",
          page: 114,
          text: "kiedy jeden z sojuszników Kapłana (nie istota przywołana, nie Zwierzęcy Towarzysz) zostaje po raz pierwszy w walce pozbawiony przytomności/umiera, Kapłan może jako darmowej reakcji użyć zdolności o czasie rzucania 0,5 tury.\n\nJeśli zdolność miałaby przywrócić sojusznika powyżej 0 Życia, zachowa przytomność, ale wciąż zostanie Powalony. Efekt może aktywować się do 1+1/15 SPT razy na godzinę.",
          classPathId: "classPath:kaplan:opiekun_swietych_plomieni",
          level: 14,
        },
        {
          id: "pathOption:kaplan:opiekun_swietych_plomieni:14:surowa_pokuta",
          kind: "pathOption",
          name: "Surowa Pokuta",
          page: 115,
          text: "„Pokuta” staje się gradem (4) [zamiast gradem (3)]. Każda z instancji „gradu” tej zdolności, która zada obrażenia zwiększa, zwiększa szansę na trafienie krytyczne Kapłana o +2% do końca następnej tury.\n\nJeśli co najmniej 3 instancje gradu „Pokuty” zadadzą obrażenia, czas działania „Podpalenia” na wszystkich celach objętych przez Kapłana tą zdolnością zostaje wydłużony o 1 turę.",
          classPathId: "classPath:kaplan:opiekun_swietych_plomieni",
          level: 14,
        },
        {
          id: "pathOption:kaplan:opiekun_swietych_plomieni:14:samobiczowanie",
          kind: "pathOption",
          name: "Samobiczowanie",
          page: 115,
          text: "jeśli postać posiada efekt „Fanatyk”, może poświęcić 1 Punkt Przygotowania i 1 godzinę swojego czasu, by odpokutować za swoje błędy i oczyścić z grzechów.\n\nPostać generuje sobie 1 Punkt Wskaźnika Fanatyzmu, zyskuje na okres 1 dnia bonus +1 do zadawnych wrogom obrażeń od Ognia i Mocy Świętej, jednak jej Maksymalne Życia na ten okres spada o 15%. Można użyć 1 raz na dzień.",
          classPathId: "classPath:kaplan:opiekun_swietych_plomieni",
          level: 14,
          mechanics: {
            cooldown: {
              every: 1,
              unit: "day",
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:opiekun_swietych_plomieni:18",
        kind: "pathLevel",
        name: "Poziom 18",
        page: 115,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:kaplan:opiekun_swietych_plomieni",
        level: 18,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:opiekun_swietych_plomieni:18:kapelan",
          kind: "pathOption",
          name: "Kapelan",
          page: 115,
          text: "na koniec swojej tury Kapłan zyskuje +1 [[Odporności na Magię|keyword:odpornosc_na_magie]] za każde 4 cele, które są objęte rzuconą przez niego zdolnością „Podpalenie” (maksymalnie +2 Odporności na Magię). Bonus utrzymuje się do końca następnej tury.",
          classPathId: "classPath:kaplan:opiekun_swietych_plomieni",
          level: 18,
        },
        {
          id: "pathOption:kaplan:opiekun_swietych_plomieni:18:inkwizytor",
          kind: "pathOption",
          name: "Inkwizytor",
          page: 115,
          text: "na koniec swojej tury Kapłan zyskuje +1 Szybkości za każde 2 cele, które są objęte rzuconą przez niego zdolnością „Podpalenie” (maksymalnie +4 Szybkości). Bonus utrzymuje się do końca następnej tury.",
          classPathId: "classPath:kaplan:opiekun_swietych_plomieni",
          level: 18,
        },
        {
          id: "pathOption:kaplan:opiekun_swietych_plomieni:18:infulat",
          kind: "pathOption",
          name: "Infułat",
          page: 115,
          text: "postać zyskuje bonus +5 do szanys na sukces swoich umiejętności interpersonalnych. Postać zyskuje dodatkową Energię o wartości 1/10 szansy na sukces „Przekonywania & Dyplomacji”.",
          classPathId: "classPath:kaplan:opiekun_swietych_plomieni",
          level: 18,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:opiekun_swietych_plomieni:23",
        kind: "pathLevel",
        name: "Poziom 23",
        page: 115,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:kaplan:opiekun_swietych_plomieni",
        level: 23,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:opiekun_swietych_plomieni:23:osad_swiatlosci",
          kind: "pathOption",
          name: "Osąd Światłości",
          page: 115,
          text: "kiedy Kapłan pozbawi przytomności/zabije istotę [nie przywołaną], może zadać wybranemu celowi w zasięgu 10 j. natychmiastowe obrażenia [[przebijające|keyword:przebijajace]] o wartości 2d6+3.\n\nJeśli istota będąca celem tych obrażeń jest objęta „Podpaleniem” rzuconym przez Kapłana, wszyscy sojusznicy objęci „Podpaleniem” zostają uzdrowieni o 1d6+3 punktów Życia. Efekt może wystąpić nie częściej niż raz na 5 tury.",
          classPathId: "classPath:kaplan:opiekun_swietych_plomieni",
          level: 23,
        },
        {
          id: "pathOption:kaplan:opiekun_swietych_plomieni:23:duch_swietych_plomieni",
          kind: "pathOption",
          name: "Duch Świętych Płomieni",
          page: 115,
          text: "postać może przywołać na okres 10 tur Ducha Świętych Płomieni. W momencie przywołania Duch uzdrawia do 1/20 SPT (Kapłana) najbardziej rannych sojuszników w promieniu do 20 j. wokół siebie za 1d6+3 punktów Życia. Jest to akcja pewna, o czasie rzucania 0,5 tury, zasięgu 10 j. i koszcie 12 punktów Energii. Można użyć raz na dzień.",
          summons: [
            {
              text: "Ducha Świętych Płomieni",
              creatures: ["creature:duch_swietych_plomieni_przywolany"],
            },
          ],
          classPathId: "classPath:kaplan:opiekun_swietych_plomieni",
          level: 23,
          mechanics: {
            cooldown: {
              every: 1,
              unit: "day",
            },
          },
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
