import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:wojownik:rycerz",
    kind: "classPath",
    name: "Rycerz",
    page: 58,
    images: [
      {
        src: "/wiki/images/classPath/wojownik_rycerz.avif",
        page: 58,
        width: 535,
        height: 579,
      },
      {
        src: "/wiki/images/classPath/wojownik_rycerz_02.avif",
        page: 58,
        width: 606,
        height: 359,
      },
      {
        src: "/wiki/images/classPath/wojownik_rycerz_03.avif",
        page: 58,
        width: 518,
        height: 588,
      },
    ],
    text: "",
    classId: "class:wojownik",
  },
  levels: [
    {
      level: {
        id: "pathLevel:wojownik:rycerz:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 58,
        text: "",
        classPathId: "classPath:wojownik:rycerz",
        level: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:rycerz:1:swiety_wojownik",
          kind: "pathOption",
          name: "Święty Wojownik",
          page: 58,
          text: "obok Gniewu, zyskujesz również zasoby [[Energii|keyword:energia]]. Twoja Energia jest równa 5+1/5 poziomu. Możesz wykupywać zdolności 1-wszego Kręgu Paladyna oraz zdolności jego wybranego 2-giego kręgu. Możesz za darmo wybrać 2 zdolności kręgu 1-wszego Paladyna.",
          classPathId: "classPath:wojownik:rycerz",
          level: 1,
          grants: [
            { kind: "pool", resource: "energy", formula: "5+1/5 poziomu" },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:swiatlo",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ochrona",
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
          id: "pathOption:wojownik:rycerz:1:giermek",
          kind: "pathOption",
          name: "Giermek",
          page: 58,
          text: "zwiększa Ducha (SPT) o 5. Rozpoczynasz z umiejętnością „Koncentracja (1)”",
          classPathId: "classPath:wojownik:rycerz",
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
              amount: 5,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:rycerz:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 58,
        text: "",
        classPathId: "classPath:wojownik:rycerz",
        level: 4,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:rycerz:4:tarcza_pomsty",
          kind: "pathOption",
          name: "Tarcza Pomsty",
          page: 58,
          text: "użycie „Grzmotnięcia Tarczą” zmniejsza czas rzucania „Tarczy Światłości” o 0,5 tury w tej lub kolejnej turze. Użycie „Tarczy Światłości” zwiększa obrażenia kolejnego „Grzmotnięcia Tarczą” w tej lub kolejnej turze o +1/15 CHA.",
          classPathId: "classPath:wojownik:rycerz",
          level: 4,
        },
        {
          id: "pathOption:wojownik:rycerz:4:ferwor",
          kind: "pathOption",
          name: "Ferwor",
          page: 58,
          text: "jeśli użyłeś 6 Gniewu w ciągu tury, twoja kolejna zdolność lecząca wyprowadzona na sojusznika ma czas rzucania skrócony o 0,5 tury.",
          classPathId: "classPath:wojownik:rycerz",
          level: 4,
        },
        {
          id: "pathOption:wojownik:rycerz:4:heroiczny_cios_krzyzowca",
          kind: "pathOption",
          name: "Heroiczny Cios Krzyżowca",
          page: 58,
          text: "wyprowadzasz potężny cios, który zadaje 1d12 + 1/20 STR + 1/20 CHA.\n\nUżycie jest darmową akcją typu „Uderzenie” o szansie na sukces równej WS+MBB+10 i koszcie 6 [[Energii|keyword:energia]] i 6 Gniewu. Zadanie obrażeń „Heroicznym Ciosem” zmniejsza koszt następnego użycia o 1 Energii, a zadanie obrażeń atakiem wzmocnionym „Ciosem Krzyżowca” zmniejsza koszt następnego użycia o 1 Gniewu.",
          fields: {
            Typ: "Uderzenie",
            "Czas rzucania": "darmowe",
            Koszt: "6 Energii, 6 Gniewu",
            Szansa: "WS+MBB+10",
          },
          classPathId: "classPath:wojownik:rycerz",
          level: 4,
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 6,
              },
              {
                resource: "rage",
                amount: 6,
              },
            ],
            castTime: {
              free: true,
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:rycerz:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 58,
        text: "",
        classPathId: "classPath:wojownik:rycerz",
        level: 13,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:rycerz:13:samotna_walka",
          kind: "pathOption",
          name: "Samotna walka",
          page: 58,
          text: "zwiększa Żywotność (STA) o 4. Jeśli w promieniu 5 j. nie ma żadnego sprzymierzeńca, twoja szansa na sukces [[ataków podstawowych|keyword:atak_podstawowy]] rośnie o 5, a szansa na [[trafienie krytyczne|keyword:trafienie_krytyczne]] rośnie o 3%.",
          classPathId: "classPath:wojownik:rycerz",
          level: 13,
          grants: [
            {
              kind: "characteristic",
              stat: "STA",
              amount: 4,
            },
          ],
        },
        {
          id: "pathOption:wojownik:rycerz:13:duma_komandora",
          kind: "pathOption",
          name: "Duma Komandora",
          page: 58,
          text: "zwiększa Charyzmę (CHA) o 4. Za każdym razem, kiedy wykonujesz [[Okrzyk|keyword:okrzyk]], zwiększasz dodatkowo szansę na sukces kolejnej akcji wszystkim sojusznikom w promieniu do 12 j. (nie sobie) o 5 oraz przywracasz im 1 punkt [[Energii|keyword:energia]].",
          classPathId: "classPath:wojownik:rycerz",
          level: 13,
          grants: [
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 4,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:rycerz:18",
        kind: "pathLevel",
        name: "Poziom 18",
        page: 58,
        text: "",
        classPathId: "classPath:wojownik:rycerz",
        level: 18,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:rycerz:18:obronca_krolestwa",
          kind: "pathOption",
          name: "Obrońca Królestwa",
          grants: [
            {
              kind: "derivedStat",
              stat: "blockChance",
              amount: 1,
              per: { of: "SPT", every: 10 },
              when: { gear: "shield" },
            },
          ],
          page: 58,
          text: "możesz używać jednocześnie jednej broni dwuręcznej do walki w zwarciu i tarczy. Obrażenia broni dwuręcznej pozostają niezmienione. Szansa na blok zapewniana przez tarczę rośnie o 1+1/10 SPT.",
          classPathId: "classPath:wojownik:rycerz",
          level: 18,
        },
        {
          id: "pathOption:wojownik:rycerz:18:czempion",
          kind: "pathOption",
          name: "Czempion",
          grants: [{ kind: "resourceMax", resource: "energy", amount: 5 }],
          page: 58,
          text: "twoja [[Energia|keyword:energia]] rośnie o 5. Zasięg [[Okrzyków|keyword:okrzyk]] rośnie o 1/20 SPT. Po użyciu zdolności Paladyna, twój kolejny [[atak podstawowy|keyword:atak_podstawowy]] zignoruje 2 punkty [[Pancerza|keyword:pancerz]] celu.",
          classPathId: "classPath:wojownik:rycerz",
          level: 18,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:rycerz:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 58,
        text: "",
        classPathId: "classPath:wojownik:rycerz",
        level: 22,
      },
      options: [
        {
          id: "pathOption:wojownik:rycerz:22:pelne_uswiecenie",
          kind: "pathOption",
          name: "Pełne Uświęcenie",
          page: 58,
          text: "możesz wykupywać zdolności 3 Kręgu z jednej z ksiąg Paladyna [uzależnionej od wyboru danego Kręgu 2 przy „Świętym Wojowniku”]. Otrzymujesz 2 PU.",
          classPathId: "classPath:wojownik:rycerz",
          level: 22,
          grants: [
            {
              kind: "points",
              pool: "generalPu",
              amount: 2,
            },
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:swiatlo",
              circle: 3,
              when: {
                pick: {
                  key: "pathOption:wojownik:rycerz:1:swiety_wojownik/krag_ii",
                  option: "swiatlo",
                },
              },
            },
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:ochrona",
              circle: 3,
              when: {
                pick: {
                  key: "pathOption:wojownik:rycerz:1:swiety_wojownik/krag_ii",
                  option: "ochrona",
                },
              },
            },
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:pomsta",
              circle: 3,
              when: {
                pick: {
                  key: "pathOption:wojownik:rycerz:1:swiety_wojownik/krag_ii",
                  option: "pomsta",
                },
              },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:rycerz:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 58,
        text: "",
        classPathId: "classPath:wojownik:rycerz",
        level: 8,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:rycerz:8:szpica",
          kind: "pathOption",
          name: "Szpica",
          grants: [
            {
              kind: "derivedStat",
              stat: "criticalChance",
              amount: 3,
              when: { situation: "chargeAlone" },
            },
          ],
          page: 58,
          text: "jeśli wykonujesz akcję „Szarża” wobec celu który nie sąsiaduje z żadnym z twoich sojuszników, zadajesz dodatkowo 1+1/20 CHA obrażeń, a twoja szansa na [[trafienie krytyczne|keyword:trafienie_krytyczne]] wobec tej akcji jest zwiększona o 3%.",
          classPathId: "classPath:wojownik:rycerz",
          level: 8,
        },
        {
          id: "pathOption:wojownik:rycerz:8:dowodzenie",
          kind: "pathOption",
          name: "Dowodzenie",
          page: 58,
          text: "za każdym razem, kiedy wykonujesz jeden ze swoich [[Okrzyków|keyword:okrzyk]], regenerujesz 1 punkt [[Energii|keyword:energia]].",
          classPathId: "classPath:wojownik:rycerz",
          level: 8,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
