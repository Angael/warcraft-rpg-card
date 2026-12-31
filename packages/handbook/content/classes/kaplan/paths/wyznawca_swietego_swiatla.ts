import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:kaplan:wyznawca_swietego_swiatla",
    kind: "classPath",
    name: "Wyznawca Świętego Światła",
    page: 101,
    images: [
      {
        src: "/wiki/images/classPath/kaplan_wyznawca_swietego_swiatla.avif",
        page: 101,
        width: 376,
        height: 461,
      },
      {
        src: "/wiki/images/classPath/kaplan_wyznawca_swietego_swiatla_02.avif",
        page: 101,
        width: 527,
        height: 375,
      },
      {
        src: "/wiki/images/classPath/kaplan_wyznawca_swietego_swiatla_03.avif",
        page: 101,
        width: 473,
        height: 598,
      },
    ],
    text: "",
    classId: "class:kaplan",
  },
  levels: [
    {
      level: {
        id: "pathLevel:kaplan:wyznawca_swietego_swiatla:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 101,
        text: "",
        classPathId: "classPath:kaplan:wyznawca_swietego_swiatla",
        level: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:wyznawca_swietego_swiatla:1:osadzenie",
          kind: "pathOption",
          name: "Osądzenie",
          grants: [
            {
              kind: "derivedStat",
              stat: "meleeDamage",
              amount: 0,
              per: { of: "CHA", every: 20 },
            },
            {
              kind: "modifySchool",
              schoolId: "abilitySchool:swiatlo_kaplana",
              ops: [{ op: "addValue", value: "damage", formula: "1/20 CHA" }],
            },
          ],
          page: 101,
          text: "ataki podstawowe Kapłana i jego zdolności ofensywne z Księgi Światła zadają dodatkowo 1/20 CHA obrażeń.",
          classPathId: "classPath:kaplan:wyznawca_swietego_swiatla",
          level: 1,
        },
        {
          id: "pathOption:kaplan:wyznawca_swietego_swiatla:1:spowiednik",
          kind: "pathOption",
          name: "Spowiednik",
          page: 101,
          text: "Kapłan może uwalniać siebie lub innych od ciężaru spoczywającego na duszy. Za 10 punktów Doświadczenia (spowiadanego) może obniżyć [[Szaleństwo|keyword:szalenstwo]] spowiadanego o 4+1d4.",
          classPathId: "classPath:kaplan:wyznawca_swietego_swiatla",
          level: 1,
        },
        {
          id: "pathOption:kaplan:wyznawca_swietego_swiatla:1:opt_3",
          kind: "pathOption",
          name: "+2 CHA, +2 STA",
          page: 101,
          text: "+2 CHA, +2 STA",
          classPathId: "classPath:kaplan:wyznawca_swietego_swiatla",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "CHA",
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
        id: "pathLevel:kaplan:wyznawca_swietego_swiatla:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 101,
        text: "",
        classPathId: "classPath:kaplan:wyznawca_swietego_swiatla",
        level: 3,
      },
      options: [
        {
          id: "pathOption:kaplan:wyznawca_swietego_swiatla:3:nauczyciel_wiary",
          kind: "pathOption",
          name: "Nauczyciel Wiary",
          page: 101,
          text: "Kapłan i jego towarzysze mogą jednorazowo (każdy z osobna) zwiększyć swój Duch (SPT) o 4 za 50 punktów Doświadczenia.",
          classPathId: "classPath:kaplan:wyznawca_swietego_swiatla",
          level: 3,
        },
        {
          id: "pathOption:kaplan:wyznawca_swietego_swiatla:3:opt_2",
          kind: "pathOption",
          name: "+3 SPT",
          page: 101,
          text: "+3 SPT",
          classPathId: "classPath:kaplan:wyznawca_swietego_swiatla",
          level: 3,
          grants: [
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
        id: "pathLevel:kaplan:wyznawca_swietego_swiatla:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 101,
        text: "",
        classPathId: "classPath:kaplan:wyznawca_swietego_swiatla",
        level: 7,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:wyznawca_swietego_swiatla:7:kaplan_bitewny",
          kind: "pathOption",
          name: "Kapłan Bitewny",
          page: 101,
          text: "umożliwia Kapłanowi korzystanie z pancerzy lekkich. Zasięg zdolności, które rzucasz na sojuszników rośnie o 2.",
          classPathId: "classPath:kaplan:wyznawca_swietego_swiatla",
          level: 7,
        },
        {
          id: "pathOption:kaplan:wyznawca_swietego_swiatla:7:odrzucenie_mroku",
          kind: "pathOption",
          name: "Odrzucenie Mroku",
          page: 101,
          text: "za każdym razem, gdy otrzymujesz punkty [[Szaleństwa|keyword:szalenstwo]], otrzymujesz ich o 1 mniej [nie mniej niż 1]. Uniemożliwia Ci korzystanie ze zdolności Księgi Cienia. Wszystkie PU wykorzystanie na zdolności z tej księgi zostają zwrócone.\n\nMożesz wzmocnić swoje zdolności ofensywne. Za nadliczbową jednostkę (1) Energii możesz wzmocnić obrażenia zadawane przez tą zdolność o 1d4 [maksymalnie do 2 jednostek nadliczbowej Energii na użycie]. Decyzja o wzmocnieniu przed rzutem na obrażenia.",
          classPathId: "classPath:kaplan:wyznawca_swietego_swiatla",
          level: 7,
          grants: [
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:cien",
              refund: true,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:wyznawca_swietego_swiatla:11",
        kind: "pathLevel",
        name: "Poziom 11",
        page: 101,
        text: "",
        classPathId: "classPath:kaplan:wyznawca_swietego_swiatla",
        level: 11,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:wyznawca_swietego_swiatla:11:sluzebnik_tyra",
          kind: "pathOption",
          name: "Służebnik Tyra",
          page: 101,
          text: "łaska Tytana Światłości spływa na Ciebie. Możesz wykupywać zdolności 1-wszego Kręgu Paladyna oraz zdolności jego wybranego 2-giego kręgu. Możesz za darmo wybrać 1 zdolność kręgu 1-wszego Paladyna.",
          classPathId: "classPath:kaplan:wyznawca_swietego_swiatla",
          level: 11,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ochrona",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:swiatlo",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:pomsta",
              maxCircle: 1,
            },
            {
              kind: "choice",
              id: "krag_ii",
              options: [
                {
                  id: "ochrona",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:ochrona",
                      maxCircle: 2,
                    },
                  ],
                },
                {
                  id: "swiatlo",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:swiatlo",
                      maxCircle: 2,
                    },
                  ],
                },
                {
                  id: "pomsta",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:pomsta",
                      maxCircle: 2,
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "pathOption:kaplan:wyznawca_swietego_swiatla:11:swiatlo_naaru",
          kind: "pathOption",
          name: "Światło Naaru",
          page: 101,
          text: "za każdą turę (licząc od początku walki) w której nie zadałeś obrażeń, wartości leczenia jakie wyprowadzasz są zwiększone o 2 [maksymalna kumulacja do 4; reset przy zadaniu obrażeń]. Dodatkowo twój Duch (SPT) rośnie o 4.",
          classPathId: "classPath:kaplan:wyznawca_swietego_swiatla",
          level: 11,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 4,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:wyznawca_swietego_swiatla:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 101,
        text: "",
        classPathId: "classPath:kaplan:wyznawca_swietego_swiatla",
        level: 16,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:wyznawca_swietego_swiatla:16:flary",
          kind: "pathOption",
          name: "Flary",
          page: 101,
          text: "wokół Ciebie krążyć zaczynają 3 Kule Mocy Światłości. Jeśli masz zostać trafiony atakiem podstawowym, strzałem podstawowym lub zdolnością typu: „Uderzenie”, „Strzał” lub „Pocisk”, możesz zasłonić się jedną z Kul jako darmowa reakcja, by zmniejszyć obrażenia od tej akcji ofensywnej o 1d8+1/20 SPT.\n\nUżycie zużywa 1 kulę. Regenerujesz 1 Kulę na 4 godziny.",
          classPathId: "classPath:kaplan:wyznawca_swietego_swiatla",
          level: 16,
        },
        {
          id: "pathOption:kaplan:wyznawca_swietego_swiatla:16:swiety_ogien",
          kind: "pathOption",
          name: "Święty Ogień",
          page: 101,
          text: "otaczasz się aurą Świętego Ognia. Na koniec tury wyzwalasz rozbłysk, który zadaje 1 punkt [[prawdziwych|keyword:prawdziwe]] obrażeń wrogom i przywraca Ci 1 punkt Energii, jeśli zranił przynajmniej 1 cel.",
          classPathId: "classPath:kaplan:wyznawca_swietego_swiatla",
          level: 16,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:wyznawca_swietego_swiatla:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 101,
        text: "",
        classPathId: "classPath:kaplan:wyznawca_swietego_swiatla",
        level: 22,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:wyznawca_swietego_swiatla:22:ostatnia_nadzieja",
          kind: "pathOption",
          name: "Ostatnia Nadzieja",
          page: 101,
          text: "kiedy zostajesz jedynym przytomnym członkiem drużyny, możesz za darmo uzdrowić / wskrzesić 2 wybranych sojuszników (Życie ustawione na 4d4). Dodatkowo zwiększa Charyzmę o 4. [może aktywować się raz dziennie]",
          classPathId: "classPath:kaplan:wyznawca_swietego_swiatla",
          level: 22,
        },
        {
          id: "pathOption:kaplan:wyznawca_swietego_swiatla:22:niebianska_forma",
          kind: "pathOption",
          name: "Niebiańska Forma",
          page: 101,
          text: "możesz przybrać formę z czystego Światła. Będąc w tej formie, twoje „Porażenie” oślepia cel, zmniejszając jego szansę na wszystkie akcje w kolejnej turze o 10. Co czwarta instancja uzdrowienia sojusznika regeneruje Ci 1d4 punkty Energii.",
          classPathId: "classPath:kaplan:wyznawca_swietego_swiatla",
          level: 22,
          fields: {
            Typ: "stan",
            "Czas rzucania": "1 tura",
            Koszt: "4 Energii",
            Szansa: "pewne",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 4,
              },
            ],
            castTime: {
              turns: 1,
            },
          },
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
