import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:wojownik:piesniarz_bitewny",
    kind: "classPath",
    name: "Pieśniarz Bitewny",
    page: 68,
    images: [
      {
        src: "/wiki/images/classPath/wojownik_piesniarz_bitewny.avif",
        page: 68,
        width: 584,
        height: 539,
      },
      {
        src: "/wiki/images/classPath/wojownik_piesniarz_bitewny_02.avif",
        page: 68,
        width: 618,
        height: 804,
      },
    ],
    text: "",
    classId: "class:wojownik",
  },
  levels: [
    {
      level: {
        id: "pathLevel:wojownik:piesniarz_bitewny:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 68,
        text: "",
        classPathId: "classPath:wojownik:piesniarz_bitewny",
        level: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:piesniarz_bitewny:1:wojenna_piesn",
          kind: "pathOption",
          name: "Wojenna Pieśń",
          page: 68,
          text: "podczas użycia zdolności typu „Okrzyk”, możesz wywołać dodatkowe efekty:\n- Przywracasz 1 celowi 1d4+1 [[Życia|keyword:zycie]]\n- Przywracasz 1 celowi 1 [[Energii|keyword:energia]]/Gniewu\n- Zadajesz 1 celowi 1d4 [[obrażeń przebijających|keyword:przebijajace]] Nie możesz być celem tych efektów. Zasięg efektu jest równy okrzykowi. Jeśli efekt wywołany jest czymś innym niż okrzyk, zasięg wynosi 6 j.",
          classPathId: "classPath:wojownik:piesniarz_bitewny",
          level: 1,
        },
        {
          id: "pathOption:wojownik:piesniarz_bitewny:1:bitewny_rytm",
          kind: "pathOption",
          name: "Bitewny Rytm",
          page: 68,
          text: "możesz użyć akcji „Skupienie” obejmując jednocześnie sojusznicze istoty w zasięgu 1/10 CHA j. Jest to akcja typu „inne”, zajmuje 0,5 tury i ma szansę równą „Odgrywanie i Występy”+10.",
          classPathId: "classPath:wojownik:piesniarz_bitewny",
          level: 1,
        },
        {
          id: "pathOption:wojownik:piesniarz_bitewny:1:ciezka_muzyka_nie_pancerz",
          kind: "pathOption",
          name: "Ciężka muzyka, nie pancerz",
          page: 68,
          text: "tracisz dostęp do [[pancerzy|keyword:pancerz]] płytowych. Otrzymujesz 2 Maksymalnego Triumfu i „Odgrywanie i Występy (1 i 2)”.",
          classPathId: "classPath:wojownik:piesniarz_bitewny",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:odgrywanie_wystepy",
              rank: 2,
            },
          ],
        },
        {
          id: "pathOption:wojownik:piesniarz_bitewny:1:opt_4",
          kind: "pathOption",
          name: "+4 CHA, +2 WS",
          page: 68,
          text: "+4 CHA, +2 WS",
          classPathId: "classPath:wojownik:piesniarz_bitewny",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 4,
            },
            {
              kind: "characteristic",
              stat: "WS",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:piesniarz_bitewny:11",
        kind: "pathLevel",
        name: "Poziom 11",
        page: 68,
        text: "",
        classPathId: "classPath:wojownik:piesniarz_bitewny",
        level: 11,
      },
      options: [
        {
          id: "pathOption:wojownik:piesniarz_bitewny:11:bardowska_inspiracja",
          kind: "pathOption",
          name: "Bardowska Inspiracja",
          page: 68,
          text: "za 1 Punkt Przygotowania i 1h czasu, możesz zainspirować sojuszników. Rzuć na „Odgrywanie i Występy”. Za każdy stopień sukcesu, sojusznicy otrzymują 1 bonus +10 do szans na dowolny test na 24h [można użyć 1 bonusu na akcję, po rzucie].",
          classPathId: "classPath:wojownik:piesniarz_bitewny",
          level: 11,
        },
        {
          id: "pathOption:wojownik:piesniarz_bitewny:11:triumfalny_zryw",
          kind: "pathOption",
          name: "Triumfalny zryw",
          page: 68,
          text: "utrata przytomności wroga regeneruje 1 Triumfu i aktywuje „Wojenną Pieśń”. Może aktywować się raz na turę.",
          classPathId: "classPath:wojownik:piesniarz_bitewny",
          level: 11,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:piesniarz_bitewny:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 68,
        text: "",
        classPathId: "classPath:wojownik:piesniarz_bitewny",
        level: 17,
        choose: 2,
      },
      options: [
        {
          id: "pathOption:wojownik:piesniarz_bitewny:17:godna_prezencja",
          kind: "pathOption",
          name: "Godna Prezencja",
          page: 68,
          text: "jeśli nie korzystasz z żadnego elementu [[pancerza|keyword:pancerz]] lekkiego, otrzymujesz +10 CHA.",
          classPathId: "classPath:wojownik:piesniarz_bitewny",
          level: 17,
          grants: [
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 10,
              when: { gear: "noLightArmor" },
            },
          ],
        },
        {
          id: "pathOption:wojownik:piesniarz_bitewny:17:piesn_potegi",
          kind: "pathOption",
          name: "Pieśń Potęgi",
          page: 68,
          text: "otrzymujesz dodatkowe użycie „Wojennej Pieśni” do wyboru: zwiększasz [[trafienie krytyczne|keyword:trafienie_krytyczne]] celu o 3 do końca jego następnej tury.",
          classPathId: "classPath:wojownik:piesniarz_bitewny",
          level: 17,
        },
        {
          id: "pathOption:wojownik:piesniarz_bitewny:17:wzmacniajaca_piesn",
          kind: "pathOption",
          name: "Wzmacniająca Pieśń",
          page: 68,
          text: "otrzymujesz dodatkowe użycie „Wojennej Pieśni” do wyboru: zwiększasz kolejne obrażenia zadane przez cel o 1.",
          classPathId: "classPath:wojownik:piesniarz_bitewny",
          level: 17,
        },
        {
          id: "pathOption:wojownik:piesniarz_bitewny:17:wirtuoz",
          kind: "pathOption",
          name: "Wirtuoz",
          page: 68,
          text: "rzut w zakresie trafienia krytycznego na „Odgrywanie i Występy” aktywuje „Wojenną Pieśń”. Podwaja zarobki z twoich występów.",
          classPathId: "classPath:wojownik:piesniarz_bitewny",
          level: 17,
        },
        {
          id: "pathOption:wojownik:piesniarz_bitewny:17:dzwieczna_tarcza",
          kind: "pathOption",
          name: "Dźwięczna tarcza",
          grants: [
            {
              kind: "derivedStat",
              stat: "blockChance",
              amount: 1,
              per: { of: "CHA", every: 20 },
            },
          ],
          page: 68,
          text: "Blok aktywuje „Wojenną Pieśń”. Szansa na blok zwiększa się o 1+1/20 CHA.",
          classPathId: "classPath:wojownik:piesniarz_bitewny",
          level: 17,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:piesniarz_bitewny:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 68,
        text: "",
        classPathId: "classPath:wojownik:piesniarz_bitewny",
        level: 21,
      },
      options: [
        {
          id: "pathOption:wojownik:piesniarz_bitewny:21:oniemiajace_solo",
          kind: "pathOption",
          name: "Oniemiające Solo",
          page: 68,
          text: "wszyscy wrogowie wykonują rzut na „Koncentrację”. Jeśli nie zdadzą, w najbliższej turze będą zbliżać się do pieśniarza, nie wykonując żadnych akcji ofensywnych. Wszyscy sojusznicy w zasięgu zostają objęci jednym, wybranym efektem „Wojennej Pieśni”. Można użyć raz na godzinę.",
          classPathId: "classPath:wojownik:piesniarz_bitewny",
          level: 21,
          fields: {
            Typ: "okrzyk",
            "Czas rzucania": "1 tura",
            Koszt: "4 Triumfu",
            Zasięg: "3+1/10 CHA",
            Szansa: "„Odgrywanie i Występy”",
          },
          mechanics: {
            cost: [
              {
                resource: "triumph",
                amount: 4,
              },
            ],
            range: {
              base: 3,
              scale: {
                characteristic: "CHA",
                add: 1,
                per: 10,
              },
            },
            castTime: {
              turns: 1,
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
        id: "pathLevel:wojownik:piesniarz_bitewny:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 68,
        text: "",
        classPathId: "classPath:wojownik:piesniarz_bitewny",
        level: 3,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:piesniarz_bitewny:3:chorzysta",
          kind: "pathOption",
          name: "Chórzysta",
          page: 68,
          text: "jeśli nie korzystasz z instrumentu podczas walki, zasięg twoich [[Okrzyków|keyword:okrzyk]] zwiększa się o 4j. Gdy aktywujesz „Wojenną Pieśń”, możesz dopłacić 2 Gniewu by objąć 2 dodatkowe istoty.",
          classPathId: "classPath:wojownik:piesniarz_bitewny",
          level: 3,
        },
        {
          id: "pathOption:wojownik:piesniarz_bitewny:3:instrumentalista",
          kind: "pathOption",
          name: "Instrumentalista",
          page: 68,
          text: "możesz korzystać z instrumentów jako broni [instrumenty powyżej 70cm można używać jako broń dwuręczna]. Jeśli korzystasz z instrumentu, na początku walki rzuć na „Odgrywanie i Występy”, Za każde 2 stopnie sukcesu otrzymujesz 0,5 tury do wykorzystania w walce [raz na turę]. Efekty „Wojennej Pieśni” zwiększają się o 1/20 CHA.",
          classPathId: "classPath:wojownik:piesniarz_bitewny",
          level: 3,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:piesniarz_bitewny:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 68,
        text: "",
        classPathId: "classPath:wojownik:piesniarz_bitewny",
        level: 7,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:piesniarz_bitewny:7:mocny_akord",
          kind: "pathOption",
          name: "Mocny Akord",
          page: 68,
          text: "kosztem 1 Triumfu, możesz zmniejszyć koszt kolejnego wzmocnienia ataku o 3 Gniewu i zwiększyć obrażenia tego ataku o 1.",
          classPathId: "classPath:wojownik:piesniarz_bitewny",
          level: 7,
        },
        {
          id: "pathOption:wojownik:piesniarz_bitewny:7:ogluszajace_nuty",
          kind: "pathOption",
          name: "Ogłuszające nuty",
          page: 68,
          text: "wywołujesz [[Ogłuszenie|keyword:ogluszenie_x]] (10) u wybranego celu. Można użyć raz na 3 tury.",
          classPathId: "classPath:wojownik:piesniarz_bitewny",
          level: 7,
          fields: {
            Typ: "okrzyk",
            "Czas rzucania": "darmowe",
            Koszt: "2 Triumfu",
            Szansa: "Odgrywanie i Występy + 10",
          },
          mechanics: {
            cost: [
              {
                resource: "triumph",
                amount: 2,
              },
            ],
            castTime: {
              free: true,
            },
            cooldown: {
              every: 3,
              unit: "turn",
            },
          },
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
