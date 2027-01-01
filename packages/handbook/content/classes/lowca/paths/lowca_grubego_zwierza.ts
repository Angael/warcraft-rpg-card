import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:lowca:lowca_grubego_zwierza",
    kind: "classPath",
    name: "Łowca Grubego Zwierza",
    page: 81,
    images: [
      {
        src: "/wiki/images/classPath/lowca_lowca_grubego_zwierza.avif",
        page: 81,
        width: 563,
        height: 542,
      },
      {
        src: "/wiki/images/classPath/lowca_lowca_grubego_zwierza_02.avif",
        page: 81,
        width: 606,
        height: 525,
      },
      {
        src: "/wiki/images/classPath/lowca_lowca_grubego_zwierza_03.avif",
        page: 81,
        width: 1072,
        height: 447,
      },
    ],
    text: "",
    classId: "class:lowca",
  },
  levels: [
    {
      level: {
        id: "pathLevel:lowca:lowca_grubego_zwierza:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 81,
        text: "",
        classPathId: "classPath:lowca:lowca_grubego_zwierza",
        level: 1,
        choose: 2,
      },
      options: [
        {
          id: "pathOption:lowca:lowca_grubego_zwierza:1:treser",
          kind: "pathOption",
          name: "Treser",
          page: 81,
          text: "podnosi Charyzmę (CHA) o 3. Otrzymujesz zdolność „Trik”.",
          classPathId: "classPath:lowca:lowca_grubego_zwierza",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 3,
            },
            {
              kind: "ability",
              abilityId: "ability:wladza_nad_zwierzetami:trik",
            },
          ],
        },
        {
          id: "pathOption:lowca:lowca_grubego_zwierza:1:mysliwy",
          kind: "pathOption",
          name: "Myśliwy",
          page: 81,
          text: "rozpoczynasz z umiejętnością „Przeszukiwanie (1)”. Podnosi Percepcję (PER) o 3.",
          classPathId: "classPath:lowca:lowca_grubego_zwierza",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:przeszukiwanie",
              rank: 1,
            },
            {
              kind: "characteristic",
              stat: "PER",
              amount: 3,
            },
          ],
        },
        {
          id: "pathOption:lowca:lowca_grubego_zwierza:1:poszukiwacz_przygod",
          kind: "pathOption",
          name: "Poszukiwacz Przygód",
          page: 81,
          text: "podnosi Zręczność (AGY) o 3. Rozpoczynasz z umiejętnością „Wiedza o świecie (1)”.",
          classPathId: "classPath:lowca:lowca_grubego_zwierza",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:wiedza_o_swiecie",
              rank: 1,
            },
            {
              kind: "characteristic",
              stat: "AGY",
              amount: 3,
            },
          ],
        },
        {
          id: "pathOption:lowca:lowca_grubego_zwierza:1:pustelnik",
          kind: "pathOption",
          name: "Pustelnik",
          page: 81,
          text: "podnosi Ducha (SPT) o 3. Rozpoczynasz z umiejętnością „Koncentracja (1)”.",
          classPathId: "classPath:lowca:lowca_grubego_zwierza",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:koncentracja",
              rank: 1,
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 3,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:lowca_grubego_zwierza:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 81,
        text: "",
        classPathId: "classPath:lowca:lowca_grubego_zwierza",
        level: 4,
      },
      options: [
        {
          id: "pathOption:lowca:lowca_grubego_zwierza:4:przewaga_liczebna",
          kind: "pathOption",
          name: "Przewaga liczebna",
          page: 81,
          text: "jeśli masz przewagę liczebną nad przeciwnikiem, szansa na sukces wszystkich twoich akcji jest większa o 5. Podczas obliczeń nie brane są pod uwagę istoty przywołane.",
          classPathId: "classPath:lowca:lowca_grubego_zwierza",
          level: 4,
        },
        {
          id: "pathOption:lowca:lowca_grubego_zwierza:4:opt_2",
          kind: "pathOption",
          name: "+3 STA lub +3 CHA",
          page: 81,
          text: "+3 STA lub +3 CHA",
          classPathId: "classPath:lowca:lowca_grubego_zwierza",
          level: 4,
          grants: [
            {
              kind: "choice",
              id: "characteristic",
              options: [
                {
                  id: "sta",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "STA",
                      amount: 3,
                    },
                  ],
                },
                {
                  id: "cha",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "CHA",
                      amount: 3,
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:lowca_grubego_zwierza:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 81,
        text: "",
        classPathId: "classPath:lowca:lowca_grubego_zwierza",
        level: 8,
      },
      options: [
        {
          id: "pathOption:lowca:lowca_grubego_zwierza:8:trofea_mysliwskie",
          kind: "pathOption",
          name: "Trofea Myśliwskie",
          page: 81,
          text: "po zabiciu wroga dużego lub większego, możesz przygotować z jego truchła Trofeum. Stworzenie trofeum zajmuje 10 minut.\n\nTrofeum zapewnia Łowcy 1+1/10 najwyżej Cechy celu. Każde Trofeum waży 1 j. Łowca może korzystać na raz z bonusu zapewnianego przez co najwyżej 3 (wybrane) Trofea (ich ilość rośnie o 1 na poziomach 13 i 18). Ustalenie wartości bonusu wymaga „Mistycyzmu (1)”.",
          classPathId: "classPath:lowca:lowca_grubego_zwierza",
          level: 8,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:lowca_grubego_zwierza:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 81,
        text: "",
        classPathId: "classPath:lowca:lowca_grubego_zwierza",
        level: 12,
      },
      options: [
        {
          id: "pathOption:lowca:lowca_grubego_zwierza:12:pewna_reka",
          kind: "pathOption",
          name: "Pewna Ręka",
          grants: [
            {
              kind: "derivedStat",
              stat: "criticalChance",
              amount: 3,
              when: { situation: "againstLarge" },
            },
          ],
          page: 81,
          text: "maksymalnie 3 razy na dzień masz możliwość przerzucenia rzutu na atak lub [[strzał podstawowy|keyword:strzal_podstawowy]], który jest wymierzony w cel duży lub większy [rzut na trafienie lub obrażenia]. Zwiększa szansę na [[trafienie krytyczne|keyword:trafienie_krytyczne]] wobec celów dużych lub większych o 3%.",
          fields: {
            Odnowienie: "3 razy na dzień",
          },
          classPathId: "classPath:lowca:lowca_grubego_zwierza",
          level: 12,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:lowca_grubego_zwierza:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 81,
        text: "",
        classPathId: "classPath:lowca:lowca_grubego_zwierza",
        level: 16,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lowca:lowca_grubego_zwierza:16:jak_na_strzelnicy",
          kind: "pathOption",
          name: "Jak na strzelnicy",
          page: 81,
          text: "jeśli w promieniu 4 j. nie ma ani sojuszników ani wrogów, twoje [[strzały podstawowe|keyword:strzal_podstawowy]] z trzema (3) stopniami sukcesu odbijają się w innego (wybranego) wroga w promieniu 3 j. od pierwotnego celu [osobny rzut na trafienie drugiego celu].",
          classPathId: "classPath:lowca:lowca_grubego_zwierza",
          level: 16,
        },
        {
          id: "pathOption:lowca:lowca_grubego_zwierza:16:zabojcza_precyzja",
          kind: "pathOption",
          name: "Zabójcza Precyzja",
          grants: [
            {
              kind: "derivedStat",
              stat: "meleeDamage",
              amount: 0,
              per: { of: "PER", every: 20 },
            },
          ],
          page: 81,
          text: "[[ataki podstawowe|keyword:atak_podstawowy]] zadają obrażenia zwiększone o 1/20 PER. Zwiększa bonus do [[trafienia krytycznego|keyword:trafienie_krytyczne]] wobec dużych lub większych celów o dodatkowe 2%.",
          classPathId: "classPath:lowca:lowca_grubego_zwierza",
          level: 16,
        },
        {
          id: "pathOption:lowca:lowca_grubego_zwierza:16:pewne_oko",
          kind: "pathOption",
          name: "Pewne Oko",
          page: 81,
          text: "[[trafienie krytyczne|keyword:trafienie_krytyczne]] [[strzału|keyword:strzal]] lub [[ataku podstawowego|keyword:atak_podstawowy]] wyprowadzonego powoduje odnowienie 1 użycia „Pewnej Ręki”.",
          classPathId: "classPath:lowca:lowca_grubego_zwierza",
          level: 16,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:lowca_grubego_zwierza:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 81,
        text: "",
        classPathId: "classPath:lowca:lowca_grubego_zwierza",
        level: 22,
      },
      options: [
        {
          id: "pathOption:lowca:lowca_grubego_zwierza:22:prosto_w_czache",
          kind: "pathOption",
          name: "Prosto w Czachę!",
          page: 81,
          text: "[[trafienia krytyczne|keyword:trafienie_krytyczne]] twoich ataków i strzałów podstawowych wyprowadzonych z odległości nie większej niż 3+1/20 PER, zadają 200% obrażeń (zamiast 150%). Kiedy zadajesz obrażenia celowi bardzo dużemu lub większemu, wartość twoich obrażeń od ataków i strzałów podstawowych rośnie o 1.",
          classPathId: "classPath:lowca:lowca_grubego_zwierza",
          level: 22,
        },
        {
          id: "pathOption:lowca:lowca_grubego_zwierza:22:opt_2",
          kind: "pathOption",
          name: "+2 STR, +2 STA, +2 PER",
          page: 81,
          text: "+2 STR, +2 STA, +2 PER",
          classPathId: "classPath:lowca:lowca_grubego_zwierza",
          level: 22,
          grants: [
            {
              kind: "characteristic",
              stat: "STR",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "STA",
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
  ],
  talentTiers: [],
};

export default data;
