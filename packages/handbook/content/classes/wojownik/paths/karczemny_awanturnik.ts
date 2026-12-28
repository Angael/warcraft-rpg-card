import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:wojownik:karczemny_awanturnik",
    kind: "classPath",
    name: "Karczemny Awanturnik",
    page: 63,
    images: [
      {
        src: "/wiki/images/classPath/wojownik_karczemny_awanturnik.avif",
        page: 63,
        width: 584,
        height: 769,
      },
      {
        src: "/wiki/images/classPath/wojownik_karczemny_awanturnik_02.avif",
        page: 63,
        width: 610,
        height: 426,
      },
    ],
    text: "",
    classId: "class:wojownik",
  },
  levels: [
    {
      level: {
        id: "pathLevel:wojownik:karczemny_awanturnik:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 63,
        text: "",
        classPathId: "classPath:wojownik:karczemny_awanturnik",
        level: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:karczemny_awanturnik:1:pijak",
          kind: "pathOption",
          name: "Pijak",
          page: 63,
          text: "postać traci dostęp do Księgi Protekcji, ale zyskuje dostęp do zdolności z Księgi Gorzelnika Mnicha. Szansa na sukces zdolności z tej księgi liczone z UM są zastępowane „Wytrzymałością” postaci. Otrzymujesz za darmo zdolności „Antałek” i Cios „Gasimy Światło””.\n\nKarczemny Awanturnik zyskuje zasób [[Energii|keyword:energia]] równy 4+1/5 STA, a na początku każdej swojej tury regeneruje 1 jej punkt. Na poziomie 10-tym może wybrać talent „Zawodowy Alkoholik” z drzewka Mnicha (zamiast „Specjalizacja: Protekcja”).",
          classPathId: "classPath:wojownik:karczemny_awanturnik",
          level: 1,
          grants: [
            { kind: "pool", resource: "energy", formula: "4+1/5 STA" },
            {
              kind: "talentOption",
              level: 10,
              talentIds: ["talent:mnich:10:zawodowy_alkoholik"],
              replaces: "talent:wojownik:10:specjalizacja_protekcja",
            },
            {
              kind: "ability",
              abilityId: "ability:gorzelnik:antalek",
            },
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:protekcja",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:gorzelnik",
            },
            {
              kind: "ability",
              abilityId: "ability:gorzelnik:cios_gasimy_swiatlo",
            },
            {
              kind: "modifySchool",
              schoolId: "abilitySchool:gorzelnik",
              note: "Szansa na sukces zdolności z tej księgi liczone z UM są zastępowane „Wytrzymałością” postaci.",
            },
          ],
        },
        {
          id: "pathOption:wojownik:karczemny_awanturnik:1:ulubiony_kufel",
          kind: "pathOption",
          name: "Ulubiony Kufel",
          page: 63,
          text: "rozpoczynasz grę z „Ulubionym Kuflem” – przedmiotem, który zapewnia +2 do STR, jak również +1+1/5 poziomu do STA i CHA. Kufel może liczyć się jako talizman lub maczuga jednoręczna (dla potrzeby bonusów liczy się jako przedmiot magiczny).",
          classPathId: "classPath:wojownik:karczemny_awanturnik",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "STR",
              amount: 2,
              when: {
                gear: "pathOption:wojownik:karczemny_awanturnik:1:ulubiony_kufel",
              },
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 1,
              when: {
                gear: "pathOption:wojownik:karczemny_awanturnik:1:ulubiony_kufel",
              },
              per: { of: "level", every: 5 },
            },
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 1,
              when: {
                gear: "pathOption:wojownik:karczemny_awanturnik:1:ulubiony_kufel",
              },
              per: { of: "level", every: 5 },
            },
          ],
        },
        {
          id: "pathOption:wojownik:karczemny_awanturnik:1:opt_3",
          kind: "pathOption",
          name: "+5 do szansy na „Wytrzymałość”",
          page: 63,
          text: "+5 do szansy na „Wytrzymałość”",
          classPathId: "classPath:wojownik:karczemny_awanturnik",
          level: 1,
          grants: [
            {
              kind: "skillChance",
              skillId: "skill:wytrzymalosc",
              amount: 5,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:karczemny_awanturnik:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 63,
        text: "",
        classPathId: "classPath:wojownik:karczemny_awanturnik",
        level: 13,
      },
      options: [
        {
          id: "pathOption:wojownik:karczemny_awanturnik:13:szal_od_gorzaly",
          kind: "pathOption",
          name: "Szał od gorzały",
          page: 63,
          text: "użycie „Antałka” albo „Szybkiego Łyku” zwiększa szansę na [[trafienie krytyczne|keyword:trafienie_krytyczne]] postaci do końca jej następnej tury o +4%.",
          classPathId: "classPath:wojownik:karczemny_awanturnik",
          level: 13,
        },
        {
          id: "pathOption:wojownik:karczemny_awanturnik:13:opt_2",
          kind: "pathOption",
          name: "+2 Energii",
          page: 63,
          text: "+2 [[Energii|keyword:energia]]",
          classPathId: "classPath:wojownik:karczemny_awanturnik",
          level: 13,
          grants: [
            {
              kind: "resourceMax",
              resource: "energy",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:karczemny_awanturnik:18",
        kind: "pathLevel",
        name: "Poziom 18",
        page: 63,
        text: "",
        classPathId: "classPath:wojownik:karczemny_awanturnik",
        level: 18,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:karczemny_awanturnik:18:rozsierdzony_pijak",
          kind: "pathOption",
          name: "Rozsierdzony Pijak",
          page: 63,
          text: "kiedy używasz zdolności „Antałek”, możesz użyć 1 Gniewu, by zwiększyć wartość pozyskiwanej [[Osłony|keyword:oslona]] o +1d4. Wartość rośnie do 2d4, jeśli obecna wartość [[Życia|keyword:zycie]] jest poniżej 1/3 wartości maksymalnej.",
          classPathId: "classPath:wojownik:karczemny_awanturnik",
          level: 18,
        },
        {
          id: "pathOption:wojownik:karczemny_awanturnik:18:karczemna_bojka",
          kind: "pathOption",
          name: "Karczemna Bójka",
          page: 63,
          text: "zadanie obrażeń [[atakiem podstawowym|keyword:atak_podstawowy]] lub „Heroicznym rzutem” wykonanych bronią improwizowaną regeneruje 1 punkt [[Energii|keyword:energia]], jak również zwiększa obrażenia „Heroicznego Rzutu” i „Heroicznego Ciosu” o 1 na okres 1 minuty (efekt utrzymuje się 3 tury i może kumulować się do maksymalnie 2 ładunków – kolejne użycia go odświeżają).",
          classPathId: "classPath:wojownik:karczemny_awanturnik",
          level: 18,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:karczemny_awanturnik:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 63,
        text: "",
        classPathId: "classPath:wojownik:karczemny_awanturnik",
        level: 4,
      },
      options: [
        {
          id: "pathOption:wojownik:karczemny_awanturnik:4:gniewne_popijanie",
          kind: "pathOption",
          name: "Gniewne Popijanie",
          page: 63,
          text: "jeśli w ciągu obecnej tury postać zużyła przynajmniej 5 punktów Gniewu, czas użycia „Antałka” zostaje zmniejszony o 0,5 tury [jeśli „Antałek” miałby być akcją darmową przed aktywacją, efekt ten wygeneruje postaci 0,5 tury].",
          classPathId: "classPath:wojownik:karczemny_awanturnik",
          level: 4,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:karczemny_awanturnik:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 63,
        text: "",
        classPathId: "classPath:wojownik:karczemny_awanturnik",
        level: 8,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:karczemny_awanturnik:8:rozwalmy_te_bude",
          kind: "pathOption",
          name: "Rozwalmy tę budę!",
          page: 63,
          text: "bronie improwizowane używane przez Karczemnego Awanturnika zadają obrażenia tożsame ze standardowym uzbrojeniem. Wykonanie „Heroicznego rzutu” przy pomocy kufli, butelek lub beczek, zadaje dodatkowo 1 obrażeń i generuje 1d4 Gniewu.",
          classPathId: "classPath:wojownik:karczemny_awanturnik",
          level: 8,
        },
        {
          id: "pathOption:wojownik:karczemny_awanturnik:8:pijany_zwyciezca",
          kind: "pathOption",
          name: "Pijany Zwycięzca",
          page: 63,
          text: "jeśli używasz swojego „Ulubionego Kufla” jako talizmanu, możesz sprawić, by przez najbliższą minutę nie być pod wpływem kar do szans na sukces w wyniku negatywnych efektów z Tabeli Mocnej Głowy, Ponadto 3 najbliższe akcje jakich użyjesz otrzymają bonus do szansy na sukces równy wcześniejszej karze.\n\nAktywacja „Pijanego Zwycięzcy” jest darmową, pewną akcją typu „inne”, którą można wykonać raz na godzinę bez kosztu zasobów (każde kolejne użycie wymaga 1 Punktu Przygotowania). Ta zdolność nie wpływa na efekty inne niż kara do szans na sukces.",
          fields: {
            Typ: "Inne",
            "Czas rzucania": "darmowe",
            Szansa: "pewne",
            Odnowienie: "raz na godzinę",
          },
          classPathId: "classPath:wojownik:karczemny_awanturnik",
          level: 8,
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
        {
          id: "pathOption:wojownik:karczemny_awanturnik:8:do_bitki_i_do_wypitki",
          kind: "pathOption",
          name: "Do bitki i do wypitki",
          page: 63,
          text: "istota trafiona [[atakiem podstawowym|keyword:atak_podstawowy]] twojego „Ulubionego Kufla” otrzymuje efekt Spowolnienia (1,2). Istota ta liczy się jako spowolniona gorzałką. Jeśli w tej turze Karczemny Awanturnik wydał przynajmniej 3 Gniewu, koszt „Ognistego Oddechu” spada do 1 punktu [[Energii|keyword:energia]], a jego obrażenia rosną o 1.",
          classPathId: "classPath:wojownik:karczemny_awanturnik",
          level: 8,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:karczemny_awanturnik:23",
        kind: "pathLevel",
        name: "Poziom 23",
        page: 63,
        text: "",
        classPathId: "classPath:wojownik:karczemny_awanturnik",
        level: 23,
      },
      options: [
        {
          id: "pathOption:wojownik:karczemny_awanturnik:23:zamykamy_bar",
          kind: "pathOption",
          name: "Zamykamy Bar",
          page: 63,
          text: "„Cios „Gasimy Światło” zwiększa obrażenia ataku podstawowego który obejmuje o +1d4. Efekt Ogłuszenia wywoływany przez to wzmocnienie ataku ignoruje potencjalną odporność na Ogłuszenie - po niezdanym teście takiego przeciwnika, traci 0,5 tury w swojej najbliższej turze.",
          classPathId: "classPath:wojownik:karczemny_awanturnik",
          level: 23,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
