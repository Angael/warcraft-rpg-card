import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:kaplan:kaplan_dzikich_bogow",
    kind: "classPath",
    name: "Kapłan Dzikich Bogów",
    page: 104,
    images: [
      {
        src: "/wiki/images/classPath/kaplan_kaplan_dzikich_bogow.avif",
        page: 104,
        width: 502,
        height: 508,
      },
      {
        src: "/wiki/images/classPath/kaplan_kaplan_dzikich_bogow_02.avif",
        page: 104,
        width: 538,
        height: 657,
      },
      {
        src: "/wiki/images/classPath/kaplan_kaplan_dzikich_bogow_03.avif",
        page: 104,
        width: 554,
        height: 734,
      },
    ],
    text: "",
    classId: "class:kaplan",
  },
  levels: [
    {
      level: {
        id: "pathLevel:kaplan:kaplan_dzikich_bogow:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 104,
        text: "",
        classPathId: "classPath:kaplan:kaplan_dzikich_bogow",
        level: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:kaplan_dzikich_bogow:1:opieka_bogow",
          kind: "pathOption",
          name: "Opieka Bogów",
          page: 104,
          text: "nad losem Kapłana czuwają liczni Bogowie. Kapłan otrzymuje 3 Punkty Opieki [PO]. Użycie ich jest darmową akcją. Zużyte PO regenerują się na początku każdego dnia. Punkty można zużyć na poniższe czynności:\n- Przerzut (wybranego rzutu)– koszt 2 PO;\n- Zadanie obrażeń większych o 1d6 (decyzja przed rzutem na obrażenia) – 1 PO;\n- Regeneracja (sobie; będąc przytomnym) 1d4 punktów Życia i Energii – 1 PO;\n- Powstanie (będąc nieprzytomnym) na 1d4+2 punktach Życia – 2 PO.",
          fields: {
            "Czas rzucania": "darmowe",
          },
          classPathId: "classPath:kaplan:kaplan_dzikich_bogow",
          level: 1,
          mechanics: {
            castTime: {
              free: true,
            },
          },
        },
        {
          id: "pathOption:kaplan:kaplan_dzikich_bogow:1:wyslannik_dzikich_bogow",
          kind: "pathOption",
          name: "Wysłannik Dzikich Bogów",
          page: 104,
          text: "Kapłan zyskuje dostęp do 1-wszego Kręgu zdolności Druida. Otrzymujesz za darmo wybrane 2 jego zdolności.",
          classPathId: "classPath:kaplan:kaplan_dzikich_bogow",
          level: 1,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:rownowaga",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:dzikosc",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:odnowienie",
              maxCircle: 1,
            },
          ],
        },
        {
          id: "pathOption:kaplan:kaplan_dzikich_bogow:1:opt_3",
          kind: "pathOption",
          name: "+3 SPT, +3 CHA",
          page: 104,
          text: "+3 SPT, +3 CHA",
          classPathId: "classPath:kaplan:kaplan_dzikich_bogow",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 3,
            },
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 3,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:kaplan_dzikich_bogow:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 104,
        text: "",
        classPathId: "classPath:kaplan:kaplan_dzikich_bogow",
        level: 4,
      },
      options: [
        {
          id: "pathOption:kaplan:kaplan_dzikich_bogow:4:transfer_sil",
          kind: "pathOption",
          name: "Transfer Sił",
          page: 104,
          text: "jako akcję darmową możesz zamienić 1 Punkt Przygotowania na 1 brakujący Punkt Opieki. Musisz być przytomny, by wykonać tą akcję. Można użyć raz na turę.",
          fields: {
            "Czas rzucania": "darmowe",
            Koszt: "1 Punkt Przygotowania",
          },
          classPathId: "classPath:kaplan:kaplan_dzikich_bogow",
          level: 4,
          mechanics: {
            cost: [
              {
                resource: "preparation",
                amount: 1,
              },
            ],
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
          id: "pathOption:kaplan:kaplan_dzikich_bogow:4:opt_2",
          kind: "pathOption",
          name: "+1 Punkt Przygotowania, +2 STA, +2 SPT",
          page: 104,
          text: "+1 Punkt Przygotowania, +2 STA, +2 SPT",
          classPathId: "classPath:kaplan:kaplan_dzikich_bogow",
          level: 4,
          grants: [
            {
              kind: "resourceMax",
              resource: "preparationPoints",
              amount: 1,
            },
            {
              kind: "characteristic",
              stat: "STA",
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
        id: "pathLevel:kaplan:kaplan_dzikich_bogow:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 104,
        text: "",
        classPathId: "classPath:kaplan:kaplan_dzikich_bogow",
        level: 8,
        choose: 2,
      },
      options: [
        {
          id: "pathOption:kaplan:kaplan_dzikich_bogow:8:sciezka_bostw_nieba",
          kind: "pathOption",
          name: "Ścieżka Bóstw Nieba",
          page: 104,
          text: "Kapłan zyskuje dostęp do 1. i 2. Kręgu zdolności Księgi Powietrza Szamana. Otrzymujesz za darmo 2 jego zdolności z jej 1. Kręgu. Zwiększa Ducha (SPT) o 3.",
          classPathId: "classPath:kaplan:kaplan_dzikich_bogow",
          level: 8,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 3,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:powietrze",
              maxCircle: 2,
            },
          ],
        },
        {
          id: "pathOption:kaplan:kaplan_dzikich_bogow:8:sciezka_plomiennych_bostw",
          kind: "pathOption",
          name: "Ścieżka Płomiennych Bóstw",
          page: 104,
          text: "Kapłan zyskuje dostęp do 1. i 2. Kręgu zdolności Księgi Ognia Maga. Otrzymujesz za darmo 2 jego zdolności z jej 1. Kręgu. Zwiększa Inteligencję (INT) o 4.",
          classPathId: "classPath:kaplan:kaplan_dzikich_bogow",
          level: 8,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 4,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_ognia",
              maxCircle: 2,
            },
          ],
        },
        {
          id: "pathOption:kaplan:kaplan_dzikich_bogow:8:sciezka_dzikich_ostepow",
          kind: "pathOption",
          name: "Ścieżka Dzikich Ostępów",
          page: 104,
          text: "Kapłan zyskuje dostęp do zdolności 2-giego Kręgu z Ksiąg Druida. Otrzymujesz 2 PU do wydania w obrębie Ksiąg Druida. Zwiększa Żywotność (STA) o 3.",
          classPathId: "classPath:kaplan:kaplan_dzikich_bogow",
          level: 8,
          grants: [
            {
              kind: "characteristic",
              stat: "STA",
              amount: 3,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:rownowaga",
              maxCircle: 2,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:dzikosc",
              maxCircle: 2,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:odnowienie",
              maxCircle: 2,
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: [
                "abilitySchool:rownowaga",
                "abilitySchool:dzikosc",
                "abilitySchool:odnowienie",
              ],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:kaplan_dzikich_bogow:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 104,
        text: "",
        classPathId: "classPath:kaplan:kaplan_dzikich_bogow",
        level: 13,
      },
      options: [
        {
          id: "pathOption:kaplan:kaplan_dzikich_bogow:13:gniew_bogow",
          kind: "pathOption",
          name: "Gniew Bogów",
          page: 104,
          text: "wszystkie obrażenia zadawane przez zdolności z ksiąg innych niż Kapłana rosną o 1/20 CHA. Zwiększa maksymalną wartość Punktów Opieki do 5.",
          classPathId: "classPath:kaplan:kaplan_dzikich_bogow",
          level: 13,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:kaplan_dzikich_bogow:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 104,
        text: "",
        classPathId: "classPath:kaplan:kaplan_dzikich_bogow",
        level: 17,
      },
      options: [
        {
          id: "pathOption:kaplan:kaplan_dzikich_bogow:17:wysoki_kaplan",
          kind: "pathOption",
          name: "Wysoki Kapłan",
          page: 104,
          text: "zwiększa ilość Punktów Przygotowania o +1/20 SPT. Zyskujesz 4 PU do wydania na umiejętności podstawowe.",
          classPathId: "classPath:kaplan:kaplan_dzikich_bogow",
          level: 17,
          grants: [
            {
              kind: "resourceMax",
              resource: "preparationPoints",
              amount: 0,
              per: { of: "SPT", every: 20 },
            },
            { kind: "points", pool: "freeBasicPu", amount: 4 },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:kaplan_dzikich_bogow:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 104,
        text: "",
        classPathId: "classPath:kaplan:kaplan_dzikich_bogow",
        level: 21,
      },
      options: [
        {
          id: "pathOption:kaplan:kaplan_dzikich_bogow:21:boski_opiekun",
          kind: "pathOption",
          name: "Boski Opiekun",
          page: 104,
          text: "otrzymujesz wiernego sługę bóstwa jako swojego opiekuna – wybierz typ Towarzysza (tabelka).\n\nOtrzyma on Pancerz, jak również bonus do obrażeń ataku/strzału podstawowego o wartości 1/20 SPT. Jeśli Towarzysz umrze, będziesz mógł go ponownie przyzwać po zakończeniu walki (przygotowanie zaklęcia zajmuje 10 minut i wymaga zużycia 1 Punktu Przygotowania, lecz jest to akcja pewna).",
          summons: [
            {
              text: "wiernego sługę bóstwa",
              creatures: [
                "creature:ofensywny_przywolany",
                "creature:defensyny_przywolany",
                "creature:przebiegly_przywolany",
              ],
            },
          ],
          classPathId: "classPath:kaplan:kaplan_dzikich_bogow",
          level: 21,
        },
        {
          id: "pathOption:kaplan:kaplan_dzikich_bogow:21:opt_2",
          kind: "pathOption",
          name: "+3 CHA, +2 STA",
          page: 104,
          text: "+3 CHA, +2 STA",
          classPathId: "classPath:kaplan:kaplan_dzikich_bogow",
          level: 21,
          grants: [
            {
              kind: "characteristic",
              stat: "CHA",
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
  ],
  talentTiers: [],
};

export default data;
