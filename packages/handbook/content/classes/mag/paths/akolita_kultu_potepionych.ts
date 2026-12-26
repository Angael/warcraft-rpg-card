import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:mag:akolita_kultu_potepionych",
    kind: "classPath",
    name: "Akolita Kultu Potępionych",
    page: 163,
    images: [
      {
        src: "/wiki/images/classPath/mag_akolita_kultu_potepionych.avif",
        page: 163,
        width: 256,
        height: 256,
      },
      {
        src: "/wiki/images/classPath/mag_akolita_kultu_potepionych_02.avif",
        page: 163,
        width: 551,
        height: 667,
      },
    ],
    text: "",
    classId: "class:mag",
  },
  levels: [
    {
      level: {
        id: "pathLevel:mag:akolita_kultu_potepionych:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 163,
        text: "",
        classPathId: "classPath:mag:akolita_kultu_potepionych",
        level: 1,
      },
      options: [
        {
          id: "pathOption:mag:akolita_kultu_potepionych:1:sciezka_potepionych",
          kind: "pathOption",
          name: "Ścieżka Potępionych",
          page: 163,
          text: "daje Magowi możliwość wykupywania zdolności zawartych w Zakazanej Księdze Nekromancji. Otrzymujesz zdolność „Kolekcjoner Dusz” z tejże księgi. Tracisz dostęp do zdolności z Księgi Mocy Tajemnych.",
          classPathId: "classPath:mag:akolita_kultu_potepionych",
          level: 1,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:zakazana_ksiega_nekromancji:kolekcjoner_dusz",
            },
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:ksiega_mocy_tajemnych",
            },
          ],
        },
        {
          id: "pathOption:mag:akolita_kultu_potepionych:1:wola_umarlych",
          kind: "pathOption",
          name: "Wola umarłych",
          page: 163,
          text: "na poziomach 5, 10, 15, 20 i 25 otrzymujesz +2 Ducha (SPT).",
          classPathId: "classPath:mag:akolita_kultu_potepionych",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 2,
              when: {
                level: 5,
              },
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 2,
              when: {
                level: 10,
              },
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 2,
              when: {
                level: 15,
              },
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 2,
              when: {
                level: 20,
              },
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 2,
              when: {
                level: 25,
              },
            },
          ],
        },
        {
          id: "pathOption:mag:akolita_kultu_potepionych:1:opt_3",
          kind: "pathOption",
          name: "+ 10 Szaleństwa",
          page: 163,
          text: "",
          classPathId: "classPath:mag:akolita_kultu_potepionych",
          level: 1,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:akolita_kultu_potepionych:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 163,
        text: "",
        classPathId: "classPath:mag:akolita_kultu_potepionych",
        level: 13,
      },
      options: [
        {
          id: "pathOption:mag:akolita_kultu_potepionych:13:ozywienie_nieumarlego_ranga_ii",
          kind: "pathOption",
          name: "Ożywienie nieumarłego [ranga II]",
          page: 163,
          text: "możesz od teraz kontrolować 2 Nieumarłych poziomu pospolitego zapewnianych przez Ożywienie nieumarłego.\n\nDodatkowo, masz możliwość ożywienia istot nieumarłych poziomu awanturniczego, jednak w tym przypadku istota taka liczy się jako dwie istoty poziomu pospolitego, jeśli chodzi o limit kontroli. [[Przywołanie|keyword:przywolanie]] istoty poziomu awanturniczego wymaga 2 ciał [lub jednego rozmiaru dużego], jak również 2 [[Punktów Przygotowania|keyword:punkty_przygotowania]].",
          summons: [
            {
              text: "istot nieumarłych poziomu awanturniczego",
              creatures: [
                "creature:dzierzyciel_plagi",
                "creature:kosciany_golem",
                "creature:banshee",
              ],
            },
          ],
          classPathId: "classPath:mag:akolita_kultu_potepionych",
          level: 13,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:akolita_kultu_potepionych:18",
        kind: "pathLevel",
        name: "Poziom 18",
        page: 163,
        text: "",
        classPathId: "classPath:mag:akolita_kultu_potepionych",
        level: 18,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:akolita_kultu_potepionych:18:sluga_chlodu_i_ciemnosci",
          kind: "pathOption",
          name: "Sługa Chłodu i Ciemności",
          page: 163,
          text: "co trzeci raz kiedy spowalniasz jakiegoś wroga, generujesz dodatkowo 2 Fragmenty Duszy.",
          classPathId: "classPath:mag:akolita_kultu_potepionych",
          level: 18,
        },
        {
          id: "pathOption:mag:akolita_kultu_potepionych:18:armia_umarlych",
          kind: "pathOption",
          name: "Armia Umarłych",
          page: 163,
          text: "jeśli rozpoczynasz turę kontrolując co najmniej 5 istot przywołanych, generujesz 1 punkt Energii.",
          classPathId: "classPath:mag:akolita_kultu_potepionych",
          level: 18,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:akolita_kultu_potepionych:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 163,
        text: "",
        classPathId: "classPath:mag:akolita_kultu_potepionych",
        level: 4,
      },
      options: [
        {
          id: "pathOption:mag:akolita_kultu_potepionych:4:ozywienie_nieumarlego_ranga_i",
          kind: "pathOption",
          name: "Ożywienie Nieumarłego [ranga I]",
          page: 163,
          text: "możesz powołać do życia Nieumarłą Istotę poziomu pospolitego. Na raz możesz mieć przywołaną jedną taką istotę. Możesz wydawać istocie polecenia myślami o ile znajduje się w odległości do 100 metrów, jednak nie widzisz oczami istoty.\n\nJeśli dystans dzielący Cię od istoty jest większy niż 100 metrów, tracisz przytomność lub umierasz, Nieumarły staje się dziki i wykazuje agresję do wszystkich istot. Jeśli odzyskasz przytomność lub wejdziesz z powrotem w zasięg kontroli (i posiadasz kontakt wzrokowy z Nieumarłym), wykonaj rzut na SPT – jeśli zdasz, przejmujesz kontrolę nad istotą. Możesz pozbawić życia kontrolowanego nieumarłego [1 tura, pewna].",
          summons: [
            {
              text: "Nieumarłą Istotę poziomu pospolitego",
              creatures: [
                "creature:ghoul",
                "creature:zombie",
                "creature:cien",
                "creature:fantom",
              ],
            },
          ],
          classPathId: "classPath:mag:akolita_kultu_potepionych",
          level: 4,
          fields: {
            Typ: "przywołanie",
            "Czas rzucania": "1 tura",
            Koszt: "4 Energii + 1 Punkt Przygotowania + 1 ciało",
            Zasięg: "5+1/20 SPT",
            Szansa: "pewne",
          },
          mechanics: {
            range: {
              base: 5,
              scale: {
                characteristic: "SPT",
                add: 1,
                per: 20,
              },
            },
            castTime: {
              turns: 1,
            },
          },
        },
        {
          id: "pathOption:mag:akolita_kultu_potepionych:4:istota_nocy",
          kind: "pathOption",
          name: "Istota Nocy",
          page: 163,
          text: "Nekromanta nie musi spać. Dodatkowo zapewnia +1 [[Punkt Przygotowania|keyword:punkty_przygotowania]].",
          classPathId: "classPath:mag:akolita_kultu_potepionych",
          level: 4,
          grants: [
            {
              kind: "resourceMax",
              resource: "preparationPoints",
              amount: 1,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:akolita_kultu_potepionych:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 163,
        text: "",
        classPathId: "classPath:mag:akolita_kultu_potepionych",
        level: 9,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:akolita_kultu_potepionych:9:pochloniecie_dusz",
          kind: "pathOption",
          name: "Pochłonięcie Dusz",
          page: 163,
          text: "możesz zużyć część Fragmentów Duszy, by przywrócić sobie brakujące Życie.",
          classPathId: "classPath:mag:akolita_kultu_potepionych",
          level: 9,
          fields: {
            Typ: "natychmiastowe",
            "Wartość Leczenia": "1d6+1/20 SPT",
            "Czas rzucania": "darmowe",
            Koszt: "2 Fragmenty Duszy",
            Szansa: "UM+15",
          },
          mechanics: {
            cost: [
              {
                resource: "soulShard",
                amount: 2,
              },
            ],
            castTime: {
              free: true,
            },
          },
        },
        {
          id: "pathOption:mag:akolita_kultu_potepionych:9:kosa_smierci",
          kind: "pathOption",
          name: "Kosa Śmierci",
          page: 163,
          text: "jeśli posiadasz co najmniej 6 Fragmentów Dusz, twoje ataki podstawowe zadają obrażenia zwiększone o 1/20 SPT. Zwiększa Walkę Wręcz (WS) o 5.",
          classPathId: "classPath:mag:akolita_kultu_potepionych",
          level: 9,
          grants: [
            {
              kind: "characteristic",
              stat: "WS",
              amount: 5,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:akolita_kultu_potepionych:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 163,
        text: "",
        classPathId: "classPath:mag:akolita_kultu_potepionych",
        level: 22,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:akolita_kultu_potepionych:22:nekrolord",
          kind: "pathOption",
          name: "Nekrolord",
          page: 163,
          text: "jeśli posiadasz co najmniej 6 Fragmentów Duszy, stajesz się ciągle objęty zdolnością „Tarcza Dusz”. Zdolność „Udręczone Dusze” (jeśli aktywna) przywraca na koniec tury zarówno 1 punkt Życia, jak i Energii.",
          classPathId: "classPath:mag:akolita_kultu_potepionych",
          level: 22,
        },
        {
          id: "pathOption:mag:akolita_kultu_potepionych:22:ozywienie_nieumarlego_ranga_iii",
          kind: "pathOption",
          name: "Ożywienie nieumarłego [ranga III]",
          page: 163,
          text: "możesz kontrolować 3 nieumarłych poziomu pospolitego.\n\nZyskujesz również możliwość [[przywołania|keyword:przywolanie]] istot nieumarłych poziomu rycerskiego. Do ich utworzenia potrzebne są 6 pobliskich zwłok [zwłoki istoty dużej liczą się za 2 średnie lub mniejsze], jak również 3 [[Punkty Przygotowania|keyword:punkty_przygotowania]]. Istota taka liczy się za 3 istoty poziomu pospolitego.",
          summons: [
            {
              text: "istot nieumarłych poziomu rycerskiego",
              creatures: [
                "creature:abominacja",
                "creature:miesny_olbrzym",
                "creature:strzyga",
              ],
            },
          ],
          classPathId: "classPath:mag:akolita_kultu_potepionych",
          level: 22,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
