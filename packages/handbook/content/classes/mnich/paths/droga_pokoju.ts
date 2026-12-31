import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:mnich:droga_pokoju",
    kind: "classPath",
    name: "Droga Pokoju",
    page: 124,
    images: [
      {
        src: "/wiki/images/classPath/mnich_droga_pokoju.avif",
        page: 124,
        width: 584,
        height: 468,
      },
      {
        src: "/wiki/images/classPath/mnich_droga_pokoju_02.avif",
        page: 124,
        width: 565,
        height: 520,
      },
    ],
    text: "",
    classId: "class:mnich",
  },
  levels: [
    {
      level: {
        id: "pathLevel:mnich:droga_pokoju:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 124,
        text: "",
        classPathId: "classPath:mnich:droga_pokoju",
        level: 8,
      },
      options: [
        {
          id: "pathOption:mnich:droga_pokoju:8:przytroczony_antalek",
          kind: "pathOption",
          name: "Przytroczony antałek",
          page: 124,
          text: "możesz przywiązać swój antałek do broni drzewcowej, by spowalniała gorzałką (1,1). Jeśli „Pacyfizm” jest aktywny, trafienie krytyczne „Niegroźnym pchnięciem” zapewnia 1d4+2/ +3 [[Osłony|keyword:oslona]] oraz kolejną, dodatkową reakcję do początku kolejnej tury.",
          classPathId: "classPath:mnich:droga_pokoju",
          level: 8,
        },
        {
          id: "pathOption:mnich:droga_pokoju:8:pelny_brzuch",
          kind: "pathOption",
          name: "Pełny brzuch",
          page: 124,
          text: 'otrzymujesz dostęp do Księgi Kucharskiej i zdolność „Podstawy Kuchni". Jeśli do „Poczęstunku” użyjesz dania stworzonego z Księgu Kucharskiej, otrzymujesz bonus +10 do rzutu na „Przekonywanie & Dyplomację” z tego efektu.',
          classPathId: "classPath:mnich:droga_pokoju",
          level: 8,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_kucharska",
            },
            {
              kind: "ability",
              abilityId: "ability:ksiega_kucharska:podstawy_kuchni",
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_pokoju:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 124,
        text: "",
        classPathId: "classPath:mnich:droga_pokoju",
        level: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_pokoju:1:niegrozne_pchniecie",
          kind: "pathOption",
          name: "Niegroźne pchnięcie",
          page: 124,
          text: "masz możliwość wykonania ataków podstawowych z użyciem gołej pięści lub broni drzewcowej, bez zadania obrażeń (jednak z nałożeniem wszelkich efektów z ewentualnych wzmocnień ataku). Po użyciu takiego ataku podstawowego, zyskujesz dodatkową reakcję do początku kolejnej tury.",
          classPathId: "classPath:mnich:droga_pokoju",
          level: 1,
        },
        {
          id: "pathOption:mnich:droga_pokoju:1:pacyfizm",
          kind: "pathOption",
          name: "Pacyfizm",
          grants: [
            {
              kind: "derivedStat",
              stat: "meleeHit",
              amount: 10,
              when: { situation: "beforeDamage" },
            },
            {
              kind: "derivedStat",
              stat: "shotHit",
              amount: 10,
              when: { situation: "beforeDamage" },
            },
            {
              kind: "derivedStat",
              stat: "throwHit",
              amount: 10,
              when: { situation: "beforeDamage" },
            },
            {
              kind: "abilityChance",
              amount: 10,
              when: { situation: "beforeDamage" },
            },
            {
              kind: "skillChance",
              skillId: "skill:unik",
              amount: 10,
              when: { situation: "beforeDamage" },
            },
            {
              kind: "skillChance",
              skillId: "skill:parada",
              amount: 10,
              when: { situation: "beforeDamage" },
            },
            {
              kind: "skillChance",
              skillId: "skill:wytrzymalosc",
              amount: 10,
              when: { situation: "beforeDamage" },
            },
            {
              kind: "skillChance",
              skillId: "skill:koncentracja",
              amount: 10,
              when: { situation: "beforeDamage" },
            },
            {
              kind: "derivedStat",
              stat: "blockChance",
              amount: 10,
              when: { situation: "beforeDamage" },
            },
          ],
          page: 124,
          text: "jeśli w walce postać nie wykonała jeszcze żadnej akcji wywołującej obrażenia, posiada +10 do szans na wszystkie akcje i reakcje.",
          classPathId: "classPath:mnich:droga_pokoju",
          level: 1,
        },
        {
          id: "pathOption:mnich:droga_pokoju:1:opt_3",
          kind: "pathOption",
          name: "+2 WS, +2 SPT, +2 PU na Um. Podstawowe",
          page: 124,
          text: "+2 WS, +2 SPT, +2 PU na Um. Podstawowe",
          classPathId: "classPath:mnich:droga_pokoju",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "WS",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 2,
            },
            {
              kind: "points",
              pool: "freeBasicPu",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_pokoju:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 124,
        text: "",
        classPathId: "classPath:mnich:droga_pokoju",
        level: 13,
      },
      options: [
        {
          id: "pathOption:mnich:droga_pokoju:13:cios_i_rzut",
          kind: "pathOption",
          name: "Cios i rzut",
          page: 124,
          text: "możesz używać standardowych chwytów rozpisanych w opisie „Sztuk Walki” w jednej turze obok innych akcji typu „Atak”.",
          classPathId: "classPath:mnich:droga_pokoju",
          level: 13,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_pokoju:18",
        kind: "pathLevel",
        name: "Poziom 18",
        page: 124,
        text: "",
        classPathId: "classPath:mnich:droga_pokoju",
        level: 18,
      },
      options: [
        {
          id: "pathOption:mnich:droga_pokoju:18:rozwijajaca_sztuka",
          kind: "pathOption",
          name: "Rozwijająca Sztuka",
          page: 124,
          text: "otrzymujesz dwa niewybrane bonusy z poziomu 4. Dodatkowo, wybierz jeden z poniższych efektów: o Jeśli posiadasz 5 Um. Podstawowych na Poziomie 5, otrzymujesz +5 WS. o Jeśli posiadasz 5 Um. Podstawowych na Poziomie 5, otrzymujesz 1 Punkt Przygotowania i +5 SPT.",
          classPathId: "classPath:mnich:droga_pokoju",
          level: 18,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_pokoju:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 124,
        text: "Wybierz jedno z poniższych:",
        classPathId: "classPath:mnich:droga_pokoju",
        level: 22,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_pokoju:22:wezwanie_podniebnego_weza",
          kind: "pathOption",
          name: "Wezwanie Podniebnego Węża",
          page: 124,
          text: "postać może poświęcić 10 minut i 2 punkty przygotowania, by przyzwać Podniebnego Węża, który będzie jej służył przez kolejne 9 godzin - po tym czasie traci nad nim kontrolę. Za każdą akcję ofensywną wykonaną w zasięgu 25 j. od Węża (przez dowolną istotę), czas ten skraca się o 15 minut.",
          summons: [
            { text: "Podniebnego Węża", creatures: ["creature:podniebny_waz"] },
          ],
          classPathId: "classPath:mnich:droga_pokoju",
          level: 22,
        },
        {
          id: "pathOption:mnich:droga_pokoju:22:strefa_zen",
          kind: "pathOption",
          name: "Strefa Zen",
          page: 124,
          text: "tworzysz magiczną strefę na 2 tury, która przytłacza agresywne jednostki. Jeśli istota znajdzie się w strefie, przed pierwszą wykonaną akcją zadającą obrażenia musi wykonać test na Ogłuszenie (20). Następnie staje się odporna na ten efekt. W strefie nie można zadać obrażeń krytycznych. Można użyć raz na dzień.",
          classPathId: "classPath:mnich:droga_pokoju",
          level: 22,
          fields: {
            Typ: "natychmiastowe, obszarowe (40) – postać musi znajdować się w centrum obszaru",
            "Czas rzucania": "1 tura",
            Koszt: "5 Energii, 2 Punkty Przygotowania",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 5,
              },
              {
                resource: "preparation",
                amount: 2,
              },
            ],
            castTime: {
              turns: 1,
            },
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
        id: "pathLevel:mnich:droga_pokoju:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 124,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:mnich:droga_pokoju",
        level: 4,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_pokoju:4:poczestunek",
          kind: "pathOption",
          name: "Poczęstunek",
          page: 124,
          text: "wręczasz wybranemu wrogowi prowiant na 0,25 dnia, by nie wywoływać dla niego Ataków Okazji w tej turze. Możesz wykonać darmowy rzut na „Przekonywanie & Dyplomację”. Jeśli zdasz z 3 stopniami sukcesu, szanse na sukces akcji i reakcji wroga zmniejszają się o 5+1/5 poziomu, do czasu pozbycia się prowiantu.\n\nWróg może upuścić prowiant jako darmową akcję. Akcja nie działa na Konstrukty.",
          classPathId: "classPath:mnich:droga_pokoju",
          level: 4,
          fields: {
            Typ: "inne",
            Zasięg: "dotyk",
            Koszt: "2 Energii",
            "Czas rzucania": "0,5 tury",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 2,
              },
            ],
            castTime: {
              turns: 0.5,
            },
          },
        },
        {
          id: "pathOption:mnich:droga_pokoju:4:wytracenie",
          kind: "pathOption",
          name: "Wytrącenie",
          page: 124,
          text: "zwiększa szansę na sukces akcji „Rozbrojenie” o 10. Od teraz zajmuje ona 0,5 tury. Po sukcesie tej akcji, możesz wykonać darmowy rzut na „Kuglarstwo”. Jeśli zdasz z przynajmniej 3 stopniami sukcesu, wytrącasz broń na 1d4 j. w wybranym kierunku. Ten rzut na Kuglarstwo może odbyć się raz na 4 tury.",
          classPathId: "classPath:mnich:droga_pokoju",
          level: 4,
        },
        {
          id: "pathOption:mnich:droga_pokoju:4:natchnienie_niebian",
          kind: "pathOption",
          name: "Natchnienie Niebian",
          page: 124,
          text: "jeśli korzystasz z instrumentu podczas użycia „Pieśni Chi-Ji”, koszt użycia zmniejsza się o 1, a obszar zwiększa się do obszarowe (4).\n\nPrzy użyciu tej zdolności możesz wykonać darmowy rzut na „Odgrywanie i Występy” – jeśli zdasz z przynajmniej 3 stopniami sukcesu, zwiększasz próg reakcji i leczenie z efektu „Pieśni Nadziei” oraz kary do szans z efektu „Uspokojającej Pieśni” o 3.",
          classPathId: "classPath:mnich:droga_pokoju",
          level: 4,
        },
        {
          id: "pathOption:mnich:droga_pokoju:4:oniemiajace_rzezby",
          kind: "pathOption",
          name: "Oniemiające rzeźby",
          page: 124,
          text: "jeśli przywołujesz dowolną Statuetkę ze zdolności Mnicha, możesz wykonać darmowy rzut na „Rękodzielnictwo”. Jeśli zdasz z 3 stopniami sukcesu lub więcej, Statuetka otrzymuje +5 Życia, a zasięg jej efektu zwiększa się o 1.",
          classPathId: "classPath:mnich:droga_pokoju",
          level: 4,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
