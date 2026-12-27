import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:wojownik:wojownik_zywiolow",
    kind: "classPath",
    name: "Wojownik Żywiołów",
    page: 62,
    images: [
      {
        src: "/wiki/images/classPath/wojownik_wojownik_zywiolow.avif",
        page: 62,
        width: 580,
        height: 650,
      },
      {
        src: "/wiki/images/classPath/wojownik_wojownik_zywiolow_02.avif",
        page: 62,
        width: 568,
        height: 706,
      },
    ],
    text: "",
    classId: "class:wojownik",
  },
  levels: [
    {
      level: {
        id: "pathLevel:wojownik:wojownik_zywiolow:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 62,
        text: "",
        classPathId: "classPath:wojownik:wojownik_zywiolow",
        level: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:wojownik_zywiolow:1:moc_zywiolow",
          kind: "pathOption",
          name: "Moc Żywiołów",
          page: 62,
          text: "obok Gniewu, zyskujesz również zasoby [[Energii|keyword:energia]]. Twoja Energia jest równa 5+1/5 poziomu.\n\nMożesz wykupywać zdolności 1-wszego Kręgu Szamana z Ksiąg: Powietrza, Ognia, Ziemi i Wody. Przeliczniki do obrażeń z Inteligencji obecne w tych Księgach zostają zamienione na przeliczniki z Ducha (SPT). Zyskujesz 3 PU do wydania na zdolności z tych Ksiąg.",
          classPathId: "classPath:wojownik:wojownik_zywiolow",
          level: 1,
          grants: [
            { kind: "pool", resource: "energy", formula: "5+1/5 poziomu" },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:powietrze",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ogien",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ziemia",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:woda",
              maxCircle: 1,
            },
            {
              kind: "abilityPoints",
              amount: 3,
              schoolIds: [
                "abilitySchool:powietrze",
                "abilitySchool:ogien",
                "abilitySchool:ziemia",
                "abilitySchool:woda",
              ],
            },
            {
              kind: "modifySchool",
              schoolId: "abilitySchool:powietrze",
              note: "Przeliczniki do obrażeń z Inteligencji obecne w tych Księgach zostają zamienione na przeliczniki z Ducha (SPT).",
            },
            {
              kind: "modifySchool",
              schoolId: "abilitySchool:ogien",
              note: "Przeliczniki do obrażeń z Inteligencji obecne w tych Księgach zostają zamienione na przeliczniki z Ducha (SPT).",
            },
            {
              kind: "modifySchool",
              schoolId: "abilitySchool:ziemia",
              note: "Przeliczniki do obrażeń z Inteligencji obecne w tych Księgach zostają zamienione na przeliczniki z Ducha (SPT).",
            },
            {
              kind: "modifySchool",
              schoolId: "abilitySchool:woda",
              note: "Przeliczniki do obrażeń z Inteligencji obecne w tych Księgach zostają zamienione na przeliczniki z Ducha (SPT).",
            },
          ],
        },
        {
          id: "pathOption:wojownik:wojownik_zywiolow:1:opt_2",
          kind: "pathOption",
          name: "+2 STR , +2 SPT",
          page: 62,
          text: "+2 STR, +2 SPT",
          classPathId: "classPath:wojownik:wojownik_zywiolow",
          level: 1,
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
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:wojownik_zywiolow:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 62,
        text: "",
        classPathId: "classPath:wojownik:wojownik_zywiolow",
        level: 13,
      },
      options: [
        {
          id: "pathOption:wojownik:wojownik_zywiolow:13:wieksze_dary_zywiolow",
          kind: "pathOption",
          name: "Większe Dary Żywiołów",
          page: 62,
          text: "możesz użyć Daru Żywiołów dwa razy na godzinę [zamiast raz]. Dary Żywiołów otrzymują dodatkowy efekt:\n- Dar Powietrza – na koniec tury, jako akcja darmowa, możesz zadać wybranemu celowi w zasięgu 5 j. 1d4 [[obrażeń prawdziwych|keyword:prawdziwe]].\n- Dar Ognia – na koniec tury zadajesz wszystkim celom na obszarze [[rozbłysku|keyword:rozblysk]] wokół Ciebie 1 punkt obrażeń prawdziwych.\n- Dar Wody – na koniec każdej tury regenerujesz 2 punkty [[Życia|keyword:zycie]].\n- Dar Ziemi – na koniec każdej tury, możesz dać [[osłonę|keyword:oslona]] o wartości 3 punktów Życia wybranemu sojusznikowi w zasięgu 5 j. Osłona utrzymuje się do końca twojej kolejnej tury.",
          classPathId: "classPath:wojownik:wojownik_zywiolow",
          level: 13,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:wojownik_zywiolow:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 62,
        text: "",
        classPathId: "classPath:wojownik:wojownik_zywiolow",
        level: 4,
      },
      options: [
        {
          id: "pathOption:wojownik:wojownik_zywiolow:4:dary_zywiolow",
          kind: "pathOption",
          name: "Dary Żywiołów",
          page: 62,
          text: "zyskujesz możliwość otoczyć się Mocą konkretnego Żywiołu, która wspomoże Cię w walce. Raz na godzinę, jako akcja darmowa, możesz na okres 10 tur wzmocnić się jednym z poniższych efektów:\n- Dar Powietrza – zwiększa twój zasięg ruchu o +1/+1/+2.\n- Dar Ognia – na koniec tury generujesz 1 punkt Gniewu.\n- Dar Wody – na koniec każdej tury regenerujesz 1 punkt [[Energii|keyword:energia]].\n- Dar Ziemi – na koniec tury zyskujesz [[Osłonę|keyword:oslona]] o wartości 2, która utrzymuje się do końca kolejnej tury. Wartość otrzymywanej osłony rośnie o 1 na poziomach 10-tym i 20-tym.",
          fields: {
            "Czas rzucania": "darmowe",
            Odnowienie: "raz na godzinę",
          },
          classPathId: "classPath:wojownik:wojownik_zywiolow",
          level: 4,
          mechanics: {
            castTime: {
              free: true,
            },
            cooldown: {
              every: 1,
              unit: "hour",
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:wojownik_zywiolow:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 62,
        text: "",
        classPathId: "classPath:wojownik:wojownik_zywiolow",
        level: 17,
      },
      options: [
        {
          id: "pathOption:wojownik:wojownik_zywiolow:17:znajomosc_duchow",
          kind: "pathOption",
          name: "Znajomość Duchów",
          page: 62,
          text: "zyskujesz dostęp do zdolności 2-giego Kręgu z wybranej z Ksiąg Szamana: Powietrza, Ognia, Ziemi lub Wody. Zyskujesz 3 PU do wydania w tej księdze.",
          classPathId: "classPath:wojownik:wojownik_zywiolow",
          level: 17,
          grants: [
            {
              kind: "choice",
              id: "ksiega",
              options: [
                {
                  id: "powietrze",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:powietrze",
                      maxCircle: 2,
                    },
                    {
                      kind: "abilityPoints",
                      amount: 3,
                      schoolIds: ["abilitySchool:powietrze"],
                    },
                  ],
                },
                {
                  id: "ogien",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:ogien",
                      maxCircle: 2,
                    },
                    {
                      kind: "abilityPoints",
                      amount: 3,
                      schoolIds: ["abilitySchool:ogien"],
                    },
                  ],
                },
                {
                  id: "ziemia",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:ziemia",
                      maxCircle: 2,
                    },
                    {
                      kind: "abilityPoints",
                      amount: 3,
                      schoolIds: ["abilitySchool:ziemia"],
                    },
                  ],
                },
                {
                  id: "woda",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:woda",
                      maxCircle: 2,
                    },
                    {
                      kind: "abilityPoints",
                      amount: 3,
                      schoolIds: ["abilitySchool:woda"],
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
        id: "pathLevel:wojownik:wojownik_zywiolow:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 62,
        text: "",
        classPathId: "classPath:wojownik:wojownik_zywiolow",
        level: 7,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:wojownik_zywiolow:7:barbarzynca",
          kind: "pathOption",
          name: "Barbarzyńca",
          page: 62,
          text: "jeśli wszystkie elementy twojego [[Pancerza|keyword:pancerz]] są typu „Skóry”, zyskujesz 1 [[akcję reakcji|keyword:reakcja]] na turę, szansa na sukces zdolności oraz [[ataków podstawowych|keyword:atak_podstawowy]] rośnie o 5, szansa na [[trafienie krytyczne|keyword:trafienie_krytyczne]] rośnie o 2%, a maksymalna [[Energia|keyword:energia]] rośnie o 2.",
          classPathId: "classPath:wojownik:wojownik_zywiolow",
          level: 7,
          grants: [
            {
              kind: "derivedStat",
              stat: "meleeHit",
              amount: 5,
              when: { gear: "allLeather" },
            },
            {
              kind: "derivedStat",
              stat: "criticalChance",
              amount: 2,
              when: { gear: "allLeather" },
            },
            {
              kind: "resourceMax",
              resource: "energy",
              amount: 2,
              when: { gear: "allLeather" },
            },
          ],
        },
        {
          id: "pathOption:wojownik:wojownik_zywiolow:7:gniew_zywiolow",
          kind: "pathOption",
          name: "Gniew Żywiołów",
          page: 62,
          text: "każdy zużyty przez Ciebie punkt Gniewu zwiększa szansę na sukces kolejnej zdolności Szamana o 5.",
          classPathId: "classPath:wojownik:wojownik_zywiolow",
          level: 7,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:wojownik_zywiolow:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 62,
        text: "",
        classPathId: "classPath:wojownik:wojownik_zywiolow",
        level: 22,
      },
      options: [
        {
          id: "pathOption:wojownik:wojownik_zywiolow:22:ryk_zywiolow",
          kind: "pathOption",
          name: "Ryk Żywiołów",
          page: 62,
          text: "jeśli posiadasz przynajmniej 40 Charyzmy (CHA), możesz wzmocnić Dary Żywiołów.\n\nW momencie kiedy decydujesz się użyć Daru Żywiołów, wszystkie wybrane przez Ciebie istoty w promieniu do 10 j. muszą zdać test na Koncentrację. Jeśli go nie zdadzą, otrzymują 2d4 [[obrażeń prawdziwych|keyword:prawdziwe]] i zostają [[Ogłuszone|keyword:ogluszenie_x]]. Jeśli zaś zdadzą, nie zostają Ogłuszone, i otrzymują jedynie połowę obrażeń.",
          classPathId: "classPath:wojownik:wojownik_zywiolow",
          level: 22,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
