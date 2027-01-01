import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:druid:mieszkaniec_moczarow",
    kind: "classPath",
    name: "Mieszkaniec Moczarów",
    page: 130,
    images: [
      {
        src: "/wiki/images/classPath/druid_mieszkaniec_moczarow.avif",
        page: 130,
        width: 578,
        height: 622,
      },
      {
        src: "/wiki/images/classPath/druid_mieszkaniec_moczarow_02.avif",
        page: 130,
        width: 596,
        height: 665,
      },
    ],
    text: "",
    classId: "class:druid",
  },
  levels: [
    {
      level: {
        id: "pathLevel:druid:mieszkaniec_moczarow:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 130,
        text: "",
        classPathId: "classPath:druid:mieszkaniec_moczarow",
        level: 1,
      },
      options: [
        {
          id: "pathOption:druid:mieszkaniec_moczarow:1:bagno_nie_niebo",
          kind: "pathOption",
          name: "Bagno, nie niebo",
          page: 130,
          text: "tracisz dostęp do zdolności z Księgi Równowagi Druida. Otrzymujesz dostęp do Księgi Moczarów. Otrzymujesz zdolność „Totemy Duchów Natury”.",
          classPathId: "classPath:druid:mieszkaniec_moczarow",
          level: 1,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:ksiega_moczarow:totemy_duchow_natury",
            },
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:rownowaga",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_moczarow",
            },
          ],
        },
        {
          id: "pathOption:druid:mieszkaniec_moczarow:1:zywiolak_moczarow",
          kind: "pathOption",
          name: "Żywiołak Moczarów",
          grants: [
            {
              kind: "resourceMax",
              resource: "energy",
              amount: -5,
              when: {
                active:
                  "pathOption:druid:mieszkaniec_moczarow:1:zywiolak_moczarow",
              },
            },
          ],
          page: 130,
          text: "zyskujesz możliwość przywołania „Żywiołaka Moczarów”, by Ci służył. Możesz kontrolować na raz jedynie jednego Żywiołaka. Kiedy kontrolujesz Żywiołaka, twoja maksymalna Energia zmniejsza się o 5. Przywołanie to akcja typu „Inne” o czasie rzucania 1 tury i szansie na sukces UM+5.",
          summons: [
            {
              text: "Żywiołaka Moczarów",
              creatures: ["creature:zywiolak_moczarow_przywolany"],
            },
          ],
          classPathId: "classPath:druid:mieszkaniec_moczarow",
          level: 1,
        },
        {
          id: "pathOption:druid:mieszkaniec_moczarow:1:bagienne_zycie",
          kind: "pathOption",
          name: "Bagienne Życie",
          page: 130,
          text: "zwiększa o +5 szansę na sukces „Atletyki”, „Akrobatyki”, „Sztuki Przetrwania”, „Pływania”, „Przeszukiwania” i „Żeglugi & Nawigacji”. Zmniejsza -5 szanse na sukces wszystkich innych umiejętności podstawowych.",
          classPathId: "classPath:druid:mieszkaniec_moczarow",
          level: 1,
        },
        {
          id: "pathOption:druid:mieszkaniec_moczarow:1:2_str_3_sta",
          kind: "pathOption",
          name: "+2 STR, +3 STA",
          page: 130,
          text: "+2 STR, +3 STA",
          classPathId: "classPath:druid:mieszkaniec_moczarow",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "STR",
              amount: 2,
            },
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
        id: "pathLevel:druid:mieszkaniec_moczarow:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 130,
        text: "",
        classPathId: "classPath:druid:mieszkaniec_moczarow",
        level: 4,
      },
      options: [
        {
          id: "pathOption:druid:mieszkaniec_moczarow:4:bagienne_zasoby",
          kind: "pathOption",
          name: "Bagienne Zasoby",
          page: 130,
          text: "zyskujesz dodatkową pulę [[Punktów Przygotowania|keyword:punkty_przygotowania]] o wartości twojego poziomu umiejętności „Sztuka Przetrwania”. Pula ta może zostać wykorzystana jedynie na zdolności z Księgi Moczarów.",
          classPathId: "classPath:druid:mieszkaniec_moczarow",
          level: 4,
        },
        {
          id: "pathOption:druid:mieszkaniec_moczarow:4:2_spt",
          kind: "pathOption",
          name: "+2 SPT",
          page: 130,
          text: "+2 SPT",
          classPathId: "classPath:druid:mieszkaniec_moczarow",
          level: 4,
          grants: [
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
        id: "pathLevel:druid:mieszkaniec_moczarow:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 130,
        text: "",
        classPathId: "classPath:druid:mieszkaniec_moczarow",
        level: 8,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:mieszkaniec_moczarow:8:zycie_moczarow",
          kind: "pathOption",
          name: "Życie Moczarów",
          page: 130,
          text: "dopóki jesteś w jednej z form i jesteś przytomny, na początek każdej tury regenerujesz 1 brakujący punkt Życia.",
          classPathId: "classPath:druid:mieszkaniec_moczarow",
          level: 8,
        },
        {
          id: "pathOption:druid:mieszkaniec_moczarow:8:magia_z_bagna",
          kind: "pathOption",
          name: "Magia z Bagna",
          page: 130,
          text: "Żywiołak Moczarów zyskuje osobną pulę Energii o wartości 4+1/10 STA + 1/5 SPT. Żywiołak poznaje 2 zdolności aktywne 1-wszego kręgu z Księgi Wody Szamana i 2 zdolności 1-wszego kręgu z Księgi Odnowienia Druida. Na początku każdej tury, Żywiołak regeneruje standardowo 1 punkt Energii.",
          classPathId: "classPath:druid:mieszkaniec_moczarow",
          level: 8,
        },
        {
          id: "pathOption:druid:mieszkaniec_moczarow:8:bagienny_osilek",
          kind: "pathOption",
          name: "Bagienny Osiłek",
          page: 130,
          text: "zwiększa Pancerz Żywiołaka Moczarów o +1. Żywiołak może od teraz powtarzać akcje jednego typu, jednak każde kolejne powtórzenie ma szansę mniejszą -10. Zwiększa szansę na sukces ataku podst. o +10.",
          classPathId: "classPath:druid:mieszkaniec_moczarow",
          level: 8,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:mieszkaniec_moczarow:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 130,
        text: "",
        classPathId: "classPath:druid:mieszkaniec_moczarow",
        level: 13,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:mieszkaniec_moczarow:13:jestem_wcieleniem_bagna",
          kind: "pathOption",
          name: "Jestem wcieleniem Bagna!",
          page: 130,
          text: "zyskujesz dostęp do zdolności 3-ciego Kręgu Księgi Moczarów. Zyskujesz +2 PU, jak również +3 SPT.",
          classPathId: "classPath:druid:mieszkaniec_moczarow",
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
          id: "pathOption:druid:mieszkaniec_moczarow:13:ale_bagienna_ta_istota",
          kind: "pathOption",
          name: "Ale bagienna ta istota!",
          page: 130,
          text: "otrzymujesz 1 bonus poziomu 8 ścieżki, który nie został wybrany. Zwiększa Życie i Energię Żywiołaka Moczarów o +6, a jego zasięg ruchów o +1/+1/+3.",
          classPathId: "classPath:druid:mieszkaniec_moczarow",
          level: 13,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:mieszkaniec_moczarow:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 130,
        text: "",
        classPathId: "classPath:druid:mieszkaniec_moczarow",
        level: 17,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:mieszkaniec_moczarow:17:mulista_esencja",
          kind: "pathOption",
          name: "Mulista Esencja",
          page: 130,
          text: "twój Żywiołak Moczarów ma możliwość raz na godzinę (jako akcję pewną o czasie rzucania 0,5 tury) wywołać na obszarze (5) w zasięgu do 10 j. wybuch energii moczarów. Wrogie istoty otrzymują 1d6+2 natychmiastowych obrażeń [[prawdziwych|keyword:prawdziwe]] [Natura], a sojusznicy zostają uzdrowieni za taką samą wartość.\n\nNa obszarze zdolności wytwarza się wilgotny, mulisty teren, który sprawia, że każda istota, która na niego wchodzi lub zaczyna na nim turę otrzymuje [[spowolnienie|keyword:spowolnienie_x_y]] (2,1), ale regeneruje też dodatkowo +1 Energii na początku każdej tury [efekt spowolnienia nie obejmuje Żywiołaka ani samego Druida]. Teren utrzymuje się 10 minut.",
          classPathId: "classPath:druid:mieszkaniec_moczarow",
          level: 17,
        },
        {
          id: "pathOption:druid:mieszkaniec_moczarow:17:drapieznik_posrod_mokradel",
          kind: "pathOption",
          name: "Drapieżnik pośród mokradeł",
          page: 130,
          text: "po użyciu jednego ze swoich totemów do przemiany, zyskujesz 20% (lub +10%) szansy na blok do początku swojej najbliższej tury. W twojej najbliższej turze, twoje akcje ofensywne zadają +1 obrażeń.",
          classPathId: "classPath:druid:mieszkaniec_moczarow",
          level: 17,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:mieszkaniec_moczarow:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 130,
        text: "",
        classPathId: "classPath:druid:mieszkaniec_moczarow",
        level: 22,
      },
      options: [
        {
          id: "pathOption:druid:mieszkaniec_moczarow:22:zywotnosc_moczarow",
          kind: "pathOption",
          name: "Żywotność Moczarów",
          page: 130,
          text: "zwiększa dwie wybrane cechy o +3. Raz na godzinę możesz (jako darmowa akcja pewna o zasięgu dotyk) przywrócić +4d6 brakujących punktów Życia i zapewnić na początku 4 kolejnych tur celu regenerację po 1d6 dodatkowych punktów Życia.",
          fields: {
            "Czas rzucania": "darmowe",
            Zasięg: "dotyk",
            Szansa: "pewne",
            Odnowienie: "raz na godzinę",
          },
          classPathId: "classPath:druid:mieszkaniec_moczarow",
          level: 22,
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
  ],
  talentTiers: [],
};

export default data;
