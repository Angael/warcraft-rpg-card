import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:paladyn:rycerz_srebrnej_dloni",
    kind: "classPath",
    name: "Rycerz Srebrnej Dłoni",
    page: 71,
    images: [
      {
        src: "/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni.avif",
        page: 71,
        width: 218,
        height: 354,
      },
      {
        src: "/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni_02.avif",
        page: 71,
        width: 333,
        height: 435,
      },
      {
        src: "/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni_03.avif",
        page: 71,
        width: 567,
        height: 436,
      },
      {
        src: "/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni_04.avif",
        page: 71,
        width: 585,
        height: 428,
      },
      {
        src: "/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni_05.avif",
        page: 72,
        width: 600,
        height: 1153,
      },
      {
        src: "/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni_06.avif",
        page: 72,
        width: 1335,
        height: 707,
      },
    ],
    text: "",
    classId: "class:paladyn",
  },
  levels: [
    {
      level: {
        id: "pathLevel:paladyn:rycerz_srebrnej_dloni:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 71,
        text: "",
        classPathId: "classPath:paladyn:rycerz_srebrnej_dloni",
        level: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:rycerz_srebrnej_dloni:1:wojownik_sprawiedliwosci",
          kind: "pathOption",
          name: "Wojownik Sprawiedliwości",
          page: 71,
          text: "obrażenia [[ataków podstawowych|keyword:atak_podstawowy]] wymierzane wobec Nieumarłych, Demonów i Istot Pustki są zwiększone o 1/10 SPT. Dodatkowo, jeśli w czasie sesji zadałeś ostateczny cios przynajmniej jednemu z przeciwników któregoś z tych typów, otrzymujesz dodatkowo 20 Punktów Doświadczenia na jej koniec.",
          classPathId: "classPath:paladyn:rycerz_srebrnej_dloni",
          level: 1,
        },
        {
          id: "pathOption:paladyn:rycerz_srebrnej_dloni:1:spowiednik",
          kind: "pathOption",
          name: "Spowiednik",
          page: 71,
          text: "Paladyn może uwalniać siebie lub innych od ciężaru spoczywającego na duszy. Za 10 Punktów Doświadczenia (spowiadanego) może obniżyć jego [[Szaleństwo|keyword:szalenstwo]] o 4+1d4.",
          classPathId: "classPath:paladyn:rycerz_srebrnej_dloni",
          level: 1,
        },
        {
          id: "pathOption:paladyn:rycerz_srebrnej_dloni:1:opt_3",
          kind: "pathOption",
          name: "+2 SPT, +2 STA",
          page: 71,
          text: "+2 SPT, +2 STA",
          classPathId: "classPath:paladyn:rycerz_srebrnej_dloni",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:rycerz_srebrnej_dloni:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 71,
        text: "",
        classPathId: "classPath:paladyn:rycerz_srebrnej_dloni",
        level: 4,
        choose: 2,
      },
      options: [
        {
          id: "pathOption:paladyn:rycerz_srebrnej_dloni:4:blogoslawieni_pokorni",
          kind: "pathOption",
          name: "Błogosławieni Pokorni",
          page: 71,
          text: "wszystkie twoje Cechy spadają o 1. Kiedy awansujesz na poziom 8, otrzymasz jednorazowo dodatkowe 3 PU.",
          classPathId: "classPath:paladyn:rycerz_srebrnej_dloni",
          level: 4,
          grants: [
            {
              kind: "characteristic",
              stat: "WS",
              amount: -1,
            },
            {
              kind: "characteristic",
              stat: "BS",
              amount: -1,
            },
            {
              kind: "characteristic",
              stat: "STR",
              amount: -1,
            },
            {
              kind: "characteristic",
              stat: "AGY",
              amount: -1,
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: -1,
            },
            {
              kind: "characteristic",
              stat: "INT",
              amount: -1,
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: -1,
            },
            {
              kind: "characteristic",
              stat: "CHA",
              amount: -1,
            },
            {
              kind: "characteristic",
              stat: "PER",
              amount: -1,
            },
            {
              kind: "points",
              pool: "generalPu",
              amount: 3,
              when: {
                level: 8,
              },
            },
          ],
        },
        {
          id: "pathOption:paladyn:rycerz_srebrnej_dloni:4:wiara_nad_nauka",
          kind: "pathOption",
          name: "Wiara nad nauką",
          page: 71,
          text: "zmniejsza twój Przelicznik Doświadczenia o 5%. Zyskujesz dostęp do zdolności pierwszego Kręgu z ksiąg Światła i Dyscypliny Kapłana.",
          classPathId: "classPath:paladyn:rycerz_srebrnej_dloni",
          level: 4,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:swiatlo_kaplana",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:dyscyplina",
              maxCircle: 1,
            },
          ],
        },
        {
          id: "pathOption:paladyn:rycerz_srebrnej_dloni:4:aura_czystosci",
          kind: "pathOption",
          name: "Aura Czystości",
          page: 71,
          text: "Szansa na sukces akcji ofensywnych każdego towarzysza Paladyna, który nie posiada punktów [[Szaleństwa|keyword:szalenstwo]], rośnie o 5.",
          classPathId: "classPath:paladyn:rycerz_srebrnej_dloni",
          level: 4,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:rycerz_srebrnej_dloni:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 71,
        text: "",
        classPathId: "classPath:paladyn:rycerz_srebrnej_dloni",
        level: 7,
      },
      options: [
        {
          id: "pathOption:paladyn:rycerz_srebrnej_dloni:7:przyjaciel_w_wierze",
          kind: "pathOption",
          name: "Przyjaciel w Wierze",
          page: 71,
          text: "kiedy jeden z twoich Sojuszników ma otrzymać punkty [[Szaleństwa|keyword:szalenstwo]], możesz obniżyć ilość otrzymanych przez niego punktów Szaleństwa o 1d4. Jest to darmowa reakcja, którą możesz wykonać raz na turę.",
          fields: {
            Typ: "reakcja",
            "Czas rzucania": "darmowe",
            Odnowienie: "raz na turę",
          },
          classPathId: "classPath:paladyn:rycerz_srebrnej_dloni",
          level: 7,
          mechanics: {
            castTime: {
              free: true,
            },
            cooldown: {
              every: 1,
              unit: "turn",
            },
          },
        },
        {
          id: "pathOption:paladyn:rycerz_srebrnej_dloni:7:opt_2",
          kind: "pathOption",
          name: "+3 SPT, +2 STA",
          page: 71,
          text: "+3 SPT, +2 STA",
          classPathId: "classPath:paladyn:rycerz_srebrnej_dloni",
          level: 7,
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
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:rycerz_srebrnej_dloni:11",
        kind: "pathLevel",
        name: "Poziom 11",
        page: 71,
        text: "",
        classPathId: "classPath:paladyn:rycerz_srebrnej_dloni",
        level: 11,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:rycerz_srebrnej_dloni:11:wzor_cnot",
          kind: "pathOption",
          name: "Wzór Cnót",
          page: 71,
          text: "jeśli Paladyn nie posiada żadnych punktów [[Szaleństwa|keyword:szalenstwo]], szansa na sukces jego akcji wzrasta o 5, a jego szansa na [[trafienie krytyczne|keyword:trafienie_krytyczne]] rośnie o 2%.",
          classPathId: "classPath:paladyn:rycerz_srebrnej_dloni",
          level: 11,
        },
        {
          id: "pathOption:paladyn:rycerz_srebrnej_dloni:11:ciezar_sprawiedliwosci",
          kind: "pathOption",
          name: "Ciężar Sprawiedliwości",
          page: 71,
          text: "zmniejsza [[Pancerz|keyword:pancerz]] o 1. Możesz używać jednocześnie broni dwuręcznej i tarczy. Trafienie wroga [[atakiem podstawowym|keyword:atak_podstawowy]] lub szarżą (nawet jeśli atak został zniweczony reakcją), zwiększa twoją szansę na blok o 7 do początku twojej następnej tury.",
          classPathId: "classPath:paladyn:rycerz_srebrnej_dloni",
          level: 11,
          grants: [{ kind: "armor", amount: -1 }],
        },
        {
          id: "pathOption:paladyn:rycerz_srebrnej_dloni:11:sprawiedliwosc_i_pomsta",
          kind: "pathOption",
          name: "Sprawiedliwość i Pomsta",
          grants: [
            {
              kind: "derivedStat",
              stat: "criticalChance",
              amount: 5,
              when: { situation: "againstEvil" },
            },
          ],
          page: 71,
          text: "kiedy w promieniu 10j. umiera lub wygnany zostaje Nieumarły, Demon lub Istota Pustki, Paladyn regeneruje 1 punkt [[Energii|keyword:energia]]. Szansa na [[trafienie krytyczne|keyword:trafienie_krytyczne]] wobec powyższych typów istot rośnie o 5%.",
          classPathId: "classPath:paladyn:rycerz_srebrnej_dloni",
          level: 11,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:rycerz_srebrnej_dloni:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 71,
        text: "",
        classPathId: "classPath:paladyn:rycerz_srebrnej_dloni",
        level: 16,
      },
      options: [
        {
          id: "pathOption:paladyn:rycerz_srebrnej_dloni:16:przysiega_srebrnej_dloni",
          kind: "pathOption",
          name: "Przysięga Srebrnej Dłoni",
          page: 71,
          text: "",
          classPathId: "classPath:paladyn:rycerz_srebrnej_dloni",
          level: 16,
          activation: "zadanie",
          quest: {
            task: "Udaj się do Sanktuarium Nadziei Światła i złóż uroczyste śluby.",
            reward:
              "Uzyskujesz dostęp do wszystkich zdolności 3 Kręgu Paladyna. Dodatkowo otrzymujesz 3 PU.",
          },
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:swiatlo",
              circle: 3,
            },
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:ochrona",
              circle: 3,
            },
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:pomsta",
              circle: 3,
            },
            { kind: "points", pool: "generalPu", amount: 3 },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:rycerz_srebrnej_dloni:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 72,
        text: "",
        classPathId: "classPath:paladyn:rycerz_srebrnej_dloni",
        level: 22,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:rycerz_srebrnej_dloni:22:boska_zemsta",
          kind: "pathOption",
          name: "Boska Zemsta",
          grants: [
            { kind: "derivedStat", stat: "meleeDamage", amount: 1 },
            {
              kind: "derivedStat",
              stat: "meleeHit",
              amount: 7,
              when: { situation: "againstEvil" },
            },
            {
              kind: "derivedStat",
              stat: "shotHit",
              amount: 7,
              when: { situation: "againstEvil" },
            },
            {
              kind: "derivedStat",
              stat: "throwHit",
              amount: 7,
              when: { situation: "againstEvil" },
            },
            {
              kind: "abilityChance",
              amount: 7,
              when: { situation: "againstEvil" },
            },
          ],
          page: 72,
          text: "zwiększa obrażenia zadawane przez twoje [[ataki podstawowe|keyword:atak_podstawowy]] o 1. Szansa na sukces akcji przeciwko wszystkim Nieumarłym, Demonom i Istotom Pustki rośnie o 7.\n\nKiedy zadajesz atak podstawowy Nieumarłemu, Istocie Pustki lub Demonowi, twoje rzuty na szansę o wartościach: 11, 22, 33, 44, 55, 66, 77 i 88 powodują możliwość zadania kolejnego ataku podstawowego jako akcji darmowej.",
          classPathId: "classPath:paladyn:rycerz_srebrnej_dloni",
          level: 22,
        },
        {
          id: "pathOption:paladyn:rycerz_srebrnej_dloni:22:poszukiwanie_srebrnej_dloni",
          kind: "pathOption",
          name: "Poszukiwanie Srebrnej Dłoni",
          page: 72,
          text: "",
          classPathId: "classPath:paladyn:rycerz_srebrnej_dloni",
          level: 22,
          activation: "zadanie",
          quest: {
            task: "Odnajdź Srebrną Dłoń Tyra.",
            reward:
              "Wybierz 1 z poniższych mądrości:\n- Odwaga Tyra– nie utracisz przytomności poniżej 0 punktów Życia.\n- Poświęcenie Tyra – kiedy jeden z twoich sprzymierzeńców (w zasięgu do 5+1/20 SPT j.) otrzymuje obrażenia (po redukcji przez Pancerz), możesz je przekierować na siebie (jako obrażenia prawdziwe, darmowa reakcja raz na turę), jednak zmniejszone o 1 punkt;\n- Niezachwianie Tyra – automatycznie zdajesz wszystkie testy na Szaleństwo. Zwiększasz swojego Ducha (SPT) o 12.\n- Światło Tyra – co trzy ataki podstawowe, które nie zadały obrażeń krytycznych (cios musiał być wyprowadzony, ale nie być w zakresie trafienia krytycznego lub pozostał bez skutku przez akcje reakcji / blok przeciwnika), twój następny atak podstawowy zada 1+1/10 SPT dodatkowych obrażeń i przywróci Ci 2 punkt Energii [nawet jeśli chybisz]. Efekt może wystąpić nie częściej niż raz na 3 tury.",
          },
          grants: [
            {
              kind: "choice",
              id: "madrosc",
              options: [
                { id: "odwaga", label: "Odwaga Tyra", grants: [] },
                { id: "poswiecenie", label: "Poświęcenie Tyra", grants: [] },
                {
                  id: "niezachwianie",
                  label: "Niezachwianie Tyra",
                  grants: [{ kind: "characteristic", stat: "SPT", amount: 12 }],
                },
                { id: "swiatlo", label: "Światło Tyra", grants: [] },
              ],
            },
          ],
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
