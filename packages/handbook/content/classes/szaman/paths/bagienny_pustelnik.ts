import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:szaman:bagienny_pustelnik",
    kind: "classPath",
    name: "Bagienny Pustelnik",
    page: 147,
    images: [
      {
        src: "/wiki/images/classPath/szaman_bagienny_pustelnik.avif",
        page: 147,
        width: 459,
        height: 548,
      },
      {
        src: "/wiki/images/classPath/szaman_bagienny_pustelnik_02.avif",
        page: 147,
        width: 539,
        height: 608,
      },
    ],
    text: "",
    classId: "class:szaman",
  },
  levels: [
    {
      level: {
        id: "pathLevel:szaman:bagienny_pustelnik:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 147,
        text: "",
        classPathId: "classPath:szaman:bagienny_pustelnik",
        level: 1,
      },
      options: [
        {
          id: "pathOption:szaman:bagienny_pustelnik:1:magia_mokradel",
          kind: "pathOption",
          name: "Magia mokradeł",
          page: 147,
          text: "tracisz dostęp do zdolności z Księgi Ognia Szamana. Otrzymujesz dostęp do Księgi Moczarów. Otrzymujesz zdolność „Totemy Duchów Natury”.",
          classPathId: "classPath:szaman:bagienny_pustelnik",
          level: 1,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:ksiega_moczarow:totemy_duchow_natury",
            },
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:ogien",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_moczarow",
            },
          ],
        },
        {
          id: "pathOption:szaman:bagienny_pustelnik:1:zywiolak_moczarow",
          kind: "pathOption",
          name: "Żywiołak Moczarów",
          grants: [
            {
              kind: "resourceMax",
              resource: "energy",
              amount: -5,
              when: {
                active:
                  "pathOption:szaman:bagienny_pustelnik:1:zywiolak_moczarow",
              },
            },
          ],
          page: 147,
          text: "zyskujesz możliwość przywołania „Żywiołaka Moczarów”, by Ci służył. Możesz kontrolować na raz jedynie jednego takiego Żywiołaka. Kiedy kontrolujesz tego Żywiołaka, twoja maksymalna Energia zmniejsza się o 5. Przywołanie to akcja typu „Inne” o czasie rzucania 1 tury i szansie na sukces UM+5.",
          summons: [
            {
              text: "Żywiołaka Moczarów",
              creatures: ["creature:zywiolak_moczarow_przywolany"],
            },
          ],
          classPathId: "classPath:szaman:bagienny_pustelnik",
          level: 1,
        },
        {
          id: "pathOption:szaman:bagienny_pustelnik:1:bagienne_zycie",
          kind: "pathOption",
          name: "Bagienne Życie",
          page: 147,
          text: "zwiększa o +5 szansę na sukces „Atletyki”, „Akrobatyki”, „Sztuki Przetrwania”, „Pływania”, „Przeszukiwania” i „Żeglugi & Nawigacji”. Zmniejsza -5 szanse na sukces wszystkich innych umiejętności podstawowych.",
          classPathId: "classPath:szaman:bagienny_pustelnik",
          level: 1,
        },
        {
          id: "pathOption:szaman:bagienny_pustelnik:1:3_sta",
          kind: "pathOption",
          name: "+3 STA",
          page: 147,
          text: "+3 STA",
          classPathId: "classPath:szaman:bagienny_pustelnik",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "STA",
              amount: 3,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:bagienny_pustelnik:6",
        kind: "pathLevel",
        name: "Poziom 6",
        page: 147,
        text: "",
        classPathId: "classPath:szaman:bagienny_pustelnik",
        level: 6,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:szaman:bagienny_pustelnik:6:lacznik",
          kind: "pathOption",
          name: "Łącznik",
          page: 147,
          text: "możesz rzucać twoje zdolności z punktu położenia Żywiołaka Moczarów. Takie użycie zdolności kosztuje dodatkowo 1d4 Życia Żywiołaka, taka zdolność liczy się jako wykonana przez Szamana, jak i Żywiołaka. Otrzymujesz +3 SPT.",
          classPathId: "classPath:szaman:bagienny_pustelnik",
          level: 6,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 3,
            },
          ],
        },
        {
          id: "pathOption:szaman:bagienny_pustelnik:6:symbioza",
          kind: "pathOption",
          name: "Symbioza",
          page: 147,
          text: "przy użyciu „Kruszyskalnego Oręża” i „Oręża Fal Oceanów” możesz objąć efektem również Żywiołaka Moczarów. Takie użycie zdolności kosztuje dodatkowo 1d4 Życia Żywiołaka. Otrzymujesz +3 STR.",
          classPathId: "classPath:szaman:bagienny_pustelnik",
          level: 6,
          grants: [
            {
              kind: "characteristic",
              stat: "STR",
              amount: 3,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:bagienny_pustelnik:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 147,
        text: "",
        classPathId: "classPath:szaman:bagienny_pustelnik",
        level: 9,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:szaman:bagienny_pustelnik:9:bagienny_posilek",
          kind: "pathOption",
          name: "Bagienny Posiłek",
          page: 147,
          text: "Żywiołak Moczarów może rzucić raz na turę zdolność „Zły Urok” jako akcję darmową na istotę małą lub bardzo małą. Żywiołak może za 0,5 tury pochłonąć istotę zmienioną w Żabę znajdującą się obok niego, natychmiast ją uśmiercając i przywracając sobie 1d8+3 Życia.",
          classPathId: "classPath:szaman:bagienny_pustelnik",
          level: 9,
        },
        {
          id: "pathOption:szaman:bagienny_pustelnik:9:bagienny_osilek",
          kind: "pathOption",
          name: "Bagienny Osiłek",
          page: 147,
          text: "zwiększa Pancerz Żywiołaka Moczarów o +1. Żywiołak może od teraz powtarzać akcje jednego typu, jednak każde kolejne powtórzenie ma szansę mniejszą -10. Zwiększa szansę na sukces ataku podst. o +10.",
          classPathId: "classPath:szaman:bagienny_pustelnik",
          level: 9,
        },
        {
          id: "pathOption:szaman:bagienny_pustelnik:9:bagienny_wysilek",
          kind: "pathOption",
          name: "Bagienny Wysiłek",
          page: 147,
          text: "Zasięg ruchów Żywiołaka Moczarów zwiększa się o +1/+1/+2, a bonus do obrażeń z Szarży zwiększa się o 1d4+2. Możesz wydać 2 Kondycji na początku swojej tury, by podwoić wartości tych bonusów.",
          classPathId: "classPath:szaman:bagienny_pustelnik",
          level: 9,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:bagienny_pustelnik:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 147,
        text: "",
        classPathId: "classPath:szaman:bagienny_pustelnik",
        level: 13,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:szaman:bagienny_pustelnik:13:jestem_wcieleniem_bagna",
          kind: "pathOption",
          name: "Jestem wcieleniem Bagna!",
          page: 147,
          text: "zyskujesz dostęp do zdolności 3-ciego Kręgu Księgi Moczarów. Zyskujesz +2 PU, jak również +3 SPT.",
          classPathId: "classPath:szaman:bagienny_pustelnik",
          level: 13,
          grants: [
            {
              kind: "points",
              pool: "generalPu",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 3,
            },
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:ksiega_moczarow",
              circle: 3,
            },
          ],
        },
        {
          id: "pathOption:szaman:bagienny_pustelnik:13:ale_bagienna_ta_istota",
          kind: "pathOption",
          name: "Ale bagienna ta istota!",
          page: 147,
          text: "otrzymujesz 1 bonus poziomu 9 ścieżki, który nie został wybrany. Zwiększa Życie Żywiołaka Moczarów o +9, a jego [[Odporność na Magię|keyword:odpornosc_na_magie]] o +2.",
          classPathId: "classPath:szaman:bagienny_pustelnik",
          level: 13,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:bagienny_pustelnik:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 147,
        text: "",
        classPathId: "classPath:szaman:bagienny_pustelnik",
        level: 17,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:szaman:bagienny_pustelnik:17:totem_z_blotem",
          kind: "pathOption",
          name: "Totem z błotem",
          page: 147,
          text: "po zniszczeniu/zużyciu dowolnego totemu, wybucha on magicznym błotem. Wrogie istoty w zasięgu 3 j. od totemu otrzymują 1d4+2 obrażeń [[przebijających|keyword:przebijajace]] i zostają [[Spowolnione|keyword:spowolnienie_x_y]] [2,1], a sojusznicy zostają uzdrowieni oraz otrzymują [[Osłonę|keyword:oslona]], za tę samą wartość.",
          classPathId: "classPath:szaman:bagienny_pustelnik",
          level: 17,
        },
        {
          id: "pathOption:szaman:bagienny_pustelnik:17:to_moje_bagno",
          kind: "pathOption",
          name: "To moje bagno!",
          page: 147,
          text: "sprawiasz, że obszar 7 j. wokół Ciebie staje się [[Trudnym Terenem|keyword:trudny_teren]], na którym sojusznicy posiadają +2 Pancerza. Efekt trwa 2 tury. Koszt tej zdolności zmniejsza się o 1 za każdą [[spowolnioną|keyword:spowolnienie_x_y]] przez Ciebie istotę w ciągu ostatniej minuty.",
          classPathId: "classPath:szaman:bagienny_pustelnik",
          level: 17,
          fields: {
            Typ: "natychmiastowe",
            Koszt: "12 Energii",
            Szansa: "UM-5",
            "Czas rzucania": "darmowe",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 12,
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
        id: "pathLevel:szaman:bagienny_pustelnik:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 147,
        text: "",
        classPathId: "classPath:szaman:bagienny_pustelnik",
        level: 22,
      },
      options: [
        {
          id: "pathOption:szaman:bagienny_pustelnik:22:nasycone_trzesawisko",
          kind: "pathOption",
          name: "Nasycone trzęsawisko",
          page: 147,
          text: "po użyciu zdolności aktywnej o czasie rzucania ponad 0,5 tury, Żywiołak Moczarów zostaje objęty efektami zależnymi od Księgi użytej zdolności:\n- Harmonia Żywiołów: wybierasz jeden z poniższych efektów.\n- Wiatr: może wykonać 1 darmową akcję „Ruch”\n- Woda: przywraca sobie 1d6+1 Życia\n- Ziemia: otrzymuje 2 Pancerza do początku kolejnej tury\n- Moczary: kolejny atak podstawowy zada dodatkowe 1d4+1 obrażeń i nałoży [[Spowolnienie|keyword:spowolnienie_x_y]] [1,1]",
          classPathId: "classPath:szaman:bagienny_pustelnik",
          level: 22,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
