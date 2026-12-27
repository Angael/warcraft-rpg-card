import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:lowca:wybraniec_dzikich_ostepow",
    kind: "classPath",
    name: "Wybraniec Dzikich Ostępów",
    page: 80,
    images: [
      {
        src: "/wiki/images/classPath/lowca_wybraniec_dzikich_ostepow.avif",
        page: 80,
        width: 604,
        height: 487,
      },
      {
        src: "/wiki/images/classPath/lowca_wybraniec_dzikich_ostepow_02.avif",
        page: 80,
        width: 506,
        height: 509,
      },
    ],
    text: "",
    classId: "class:lowca",
  },
  levels: [
    {
      level: {
        id: "pathLevel:lowca:wybraniec_dzikich_ostepow:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 80,
        text: "",
        classPathId: "classPath:lowca:wybraniec_dzikich_ostepow",
        level: 1,
      },
      options: [
        {
          id: "pathOption:lowca:wybraniec_dzikich_ostepow:1:dar_niebios",
          kind: "pathOption",
          name: "Dar Niebios",
          page: 80,
          text: "otrzymujesz dostęp do 1. Kręgu Ksiąg Równowagi i Odnowienia Druida oraz zdolności 2. Kręgu jednej z powyższych ksiąg. Możesz za darmo otrzymać 2 zdolności Kręgu 1. z tych ksiąg.",
          classPathId: "classPath:lowca:wybraniec_dzikich_ostepow",
          level: 1,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:rownowaga",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:odnowienie",
              maxCircle: 1,
            },
            {
              kind: "choice",
              id: "krag_ii",
              options: [
                {
                  id: "rownowaga",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:rownowaga",
                      maxCircle: 2,
                    },
                  ],
                },
                {
                  id: "odnowienie",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:odnowienie",
                      maxCircle: 2,
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "pathOption:lowca:wybraniec_dzikich_ostepow:1:opt_2",
          kind: "pathOption",
          name: "Otrzymujesz umiejętności „Koncentacja (1)”, jak również „Żegluga & Nawigacja (1 i 2)”.",
          page: 80,
          text: "Otrzymujesz umiejętności „Koncentacja (1)”, jak również „Żegluga & Nawigacja (1 i 2)”.",
          classPathId: "classPath:lowca:wybraniec_dzikich_ostepow",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:koncentracja",
              rank: 1,
            },
            {
              kind: "skillRank",
              skillId: "skill:zegluga_nawigacja",
              rank: 2,
            },
          ],
        },
        {
          id: "pathOption:lowca:wybraniec_dzikich_ostepow:1:opt_3",
          kind: "pathOption",
          name: "+2 SPT, +2 WS lub +2 BS",
          page: 80,
          text: "+2 SPT, +2 WS lub +2 BS",
          classPathId: "classPath:lowca:wybraniec_dzikich_ostepow",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 2,
            },
            {
              kind: "choice",
              id: "characteristic",
              options: [
                {
                  id: "ws",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "WS",
                      amount: 2,
                    },
                  ],
                },
                {
                  id: "bs",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "BS",
                      amount: 2,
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
        id: "pathLevel:lowca:wybraniec_dzikich_ostepow:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 80,
        text: "",
        classPathId: "classPath:lowca:wybraniec_dzikich_ostepow",
        level: 3,
      },
      options: [
        {
          id: "pathOption:lowca:wybraniec_dzikich_ostepow:3:gwiazda_przewodnia",
          kind: "pathOption",
          name: "Gwiazda Przewodnia",
          page: 80,
          text: "zwiększa współczynnik doświadczenia o 6+1/10 SPT %. Przy awansie na poziomy: 6, 11, 16 i 21 otrzymujesz dodatkowo +1 Punkt Umiejętności i +1 SPT.",
          classPathId: "classPath:lowca:wybraniec_dzikich_ostepow",
          level: 3,
          grants: [
            {
              kind: "points",
              pool: "generalPu",
              amount: 1,
              when: {
                level: 6,
              },
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 1,
              when: {
                level: 6,
              },
            },
            {
              kind: "points",
              pool: "generalPu",
              amount: 1,
              when: {
                level: 11,
              },
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 1,
              when: {
                level: 11,
              },
            },
            {
              kind: "points",
              pool: "generalPu",
              amount: 1,
              when: {
                level: 16,
              },
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 1,
              when: {
                level: 16,
              },
            },
            {
              kind: "points",
              pool: "generalPu",
              amount: 1,
              when: {
                level: 21,
              },
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 1,
              when: {
                level: 21,
              },
            },
          ],
        },
        {
          id: "pathOption:lowca:wybraniec_dzikich_ostepow:3:opt_2",
          kind: "pathOption",
          name: "+3 SPT, +1 Punkt Przeznaczenia",
          page: 80,
          text: "+3 SPT, +1 [[Punkt Przeznaczenia|keyword:punkty_przeznaczenia]]",
          classPathId: "classPath:lowca:wybraniec_dzikich_ostepow",
          level: 3,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 3,
            },
            {
              kind: "destinyPoints",
              amount: 1,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:wybraniec_dzikich_ostepow:6",
        kind: "pathLevel",
        name: "Poziom 6",
        page: 80,
        text: "",
        classPathId: "classPath:lowca:wybraniec_dzikich_ostepow",
        level: 6,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lowca:wybraniec_dzikich_ostepow:6:znaki_na_niebie",
          kind: "pathOption",
          name: "Znaki na Niebie",
          page: 80,
          text: "Twoja maksymalna [[Energia|keyword:energia]] rośnie o 4, a szansa na sukces zdolności o 10.",
          classPathId: "classPath:lowca:wybraniec_dzikich_ostepow",
          level: 6,
          grants: [
            {
              kind: "resourceMax",
              resource: "energy",
              amount: 4,
            },
            {
              kind: "abilityChance",
              amount: 10,
            },
          ],
        },
        {
          id: "pathOption:lowca:wybraniec_dzikich_ostepow:6:blogoslawienstwo_bogini",
          kind: "pathOption",
          name: "Błogosławieństwo Bogini",
          page: 80,
          text: "za każdy element [[pancerza|keyword:pancerz]] typu „tkanina” na wyposażeniu otrzymujesz +1 STA i +1 SPT. Jeśli wszystkie elementy twojego pancerza są typu „tkanina”, twoje ataki i [[strzały podstawowe|keyword:strzal_podstawowy]] zadają dodatkowo +1/15 SPT obrażeń, a na początku każdej tury regenerujesz dodatkowy 1 [[punkt Energii|keyword:energia]].",
          classPathId: "classPath:lowca:wybraniec_dzikich_ostepow",
          level: 6,
          grants: [
            {
              kind: "derivedStat",
              stat: "meleeDamage",
              amount: 0,
              when: { gear: "allCloth" },
              per: { of: "SPT", every: 15 },
            },
            {
              kind: "derivedStat",
              stat: "shotDamage",
              amount: 0,
              when: { gear: "allCloth" },
              per: { of: "SPT", every: 15 },
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 0,
              per: { of: "clothPieces", every: 1 },
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 0,
              per: { of: "clothPieces", every: 1 },
            },
          ],
        },
        {
          id: "pathOption:lowca:wybraniec_dzikich_ostepow:6:obronca_natury",
          kind: "pathOption",
          name: "Obrońca Natury",
          page: 80,
          text: "zwiększa maksymalne [[Życie|keyword:zycie]] Towarzysza o 4+1/15 SPT, jak również zapewnia mu bonus +1 [[Odporności na Magię|keyword:odpornosc_na_magie]]. Na poziomie 16-tym bonus do Odporności na Magię wzrasta do +2 (zamiast +1).",
          classPathId: "classPath:lowca:wybraniec_dzikich_ostepow",
          level: 6,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:wybraniec_dzikich_ostepow:11",
        kind: "pathLevel",
        name: "Poziom 11",
        page: 80,
        text: "",
        classPathId: "classPath:lowca:wybraniec_dzikich_ostepow",
        level: 11,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lowca:wybraniec_dzikich_ostepow:11:ksiezycowe_ostrze",
          kind: "pathOption",
          name: "Księżycowe Ostrze",
          page: 80,
          text: "co 3 skutecze akcje typu atak [wykonano rzut na obrażenia], możesz użyć „Księżycowego Ognia” jako darmowej akcji.",
          classPathId: "classPath:lowca:wybraniec_dzikich_ostepow",
          level: 11,
        },
        {
          id: "pathOption:lowca:wybraniec_dzikich_ostepow:11:ksiezycowe_strzaly",
          kind: "pathOption",
          name: "Księżycowe Strzały",
          page: 80,
          text: "[[trafienie krytyczne|keyword:trafienie_krytyczne]] [[strzału podstawowego|keyword:strzal_podstawowy]] daje możliwość rzucenia na cel „Księżycowego Ognia” jako darmowej akcji.",
          classPathId: "classPath:lowca:wybraniec_dzikich_ostepow",
          level: 11,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:wybraniec_dzikich_ostepow:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 80,
        text: "",
        classPathId: "classPath:lowca:wybraniec_dzikich_ostepow",
        level: 16,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lowca:wybraniec_dzikich_ostepow:16:duch_zwiadowca",
          kind: "pathOption",
          name: "Duch-Zwiadowca",
          page: 80,
          text: "możesz przywołać Duchowego Zwiadowcę. Zdolność może być użyta nie częściej niż raz na godzinę. Jest to akcja typu [[przywołanie|keyword:przywolanie]], o czasie rzucania 1 minuty, szansie pewnej. Duch utrzymuje się przez okres 10+1/2 SPT minut.",
          summons: [
            {
              text: "Duchowego Zwiadowcę",
              creatures: ["creature:duchowy_zwiadowca"],
            },
          ],
          classPathId: "classPath:lowca:wybraniec_dzikich_ostepow",
          level: 16,
        },
        {
          id: "pathOption:lowca:wybraniec_dzikich_ostepow:16:walacy_sie_niebosklon",
          kind: "pathOption",
          name: "Walący się Nieboskłon",
          page: 80,
          text: "postać zyskuje zdolność „Spadające Gwiazdy” (jeśli ją posiada, refunduje 2 PU).\n\nZdolność zyskuje słowo kluczowe „efekt powtórny (2)” [zamiast „ efekt powtóny (1)”], a jej obrażenia rosną o +1/20 PER. Jeśli twój Zwierzęcy Towarzysz znajduje się w obszarze „Spadających Gwiazd”, zyskuje bonus +1 do zadawanych obrażeń i regeneruje na koniec swojej tury 3+1/10 SPT punktów [[Życia|keyword:zycie]].",
          classPathId: "classPath:lowca:wybraniec_dzikich_ostepow",
          level: 16,
          grants: [
            {
              kind: "abilityOrPoints",
              abilityId: "ability:rownowaga:spadajace_gwiazdy",
              pool: "generalPu",
              amount: 2,
            },
          ],
        },
        {
          id: "pathOption:lowca:wybraniec_dzikich_ostepow:16:skapane_w_swietle_gwiazd_ostepy",
          kind: "pathOption",
          name: "Skąpane w świetle gwiazd ostępy",
          page: 80,
          text: "postać zyskuje zdolność „Dar Dzikich Ostępów” (jeśli ją posiada, refunduje 2 PU).\n\nEfekt zdolności wzmacnia również obrażenia od strzałów podstwowych, a czas działania na celu jest zwiększony do 3 tur [zamioast 2 tury]. Jeśli zdolność ta zostanie użyta na twojego Zwierzęcego Towrzysza, wartość bonusu do obrażeń wzrasta dodatkowo o +1/20 SPT, a wartość osłony o +1d6.",
          classPathId: "classPath:lowca:wybraniec_dzikich_ostepow",
          level: 16,
          grants: [
            {
              kind: "abilityOrPoints",
              abilityId: "ability:odnowienie:dar_dzikich_ostepow",
              pool: "generalPu",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:wybraniec_dzikich_ostepow:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 80,
        text: "",
        classPathId: "classPath:lowca:wybraniec_dzikich_ostepow",
        level: 21,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lowca:wybraniec_dzikich_ostepow:21:potega_konstelacji",
          kind: "pathOption",
          name: "Potęga Konstelacji",
          page: 80,
          text: "szansa na trafienie krytyczne rośnie o 3 %. Twoje skuteczne ataki i [[strzały podstawowe|keyword:strzal_podstawowy]] [wykonano rzut na obrażenia] zapewniają Ci 1 ładunek Konstelacji. Możesz mieć maksymalnie 1+1/20 SPT ładunków.\n\nKiedy wykonasz rzut na sukces zdolności w zakresie [[trafienia krytycznego|keyword:trafienie_krytyczne]], tracisz 1 ładunek, a zdolność ta zada obrażenia krytyczne. Jeśli była to zdolność lecząca, przywróci zamiast tego +1d4 punktów [[Życia|keyword:zycie]]. Ładunki utrzymują się do końca walki.",
          classPathId: "classPath:lowca:wybraniec_dzikich_ostepow",
          level: 21,
          grants: [{ kind: "derivedStat", stat: "criticalChance", amount: 3 }],
        },
        {
          id: "pathOption:lowca:wybraniec_dzikich_ostepow:21:hold_natury",
          kind: "pathOption",
          name: "Hołd Natury",
          page: 80,
          text: "możesz wykupywać zdolności 3 Kręgu z jednej z ksiąg Druida [uzależnionej od wyboru danego Kręgu 2 przy „Darze Niebios”]. Otrzymujesz 4 PU.",
          classPathId: "classPath:lowca:wybraniec_dzikich_ostepow",
          level: 21,
          grants: [
            {
              kind: "points",
              pool: "generalPu",
              amount: 4,
            },
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:rownowaga",
              circle: 3,
              when: {
                pick: {
                  key: "pathOption:lowca:wybraniec_dzikich_ostepow:1:dar_niebios/krag_ii",
                  option: "rownowaga",
                },
              },
            },
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:odnowienie",
              circle: 3,
              when: {
                pick: {
                  key: "pathOption:lowca:wybraniec_dzikich_ostepow:1:dar_niebios/krag_ii",
                  option: "odnowienie",
                },
              },
            },
          ],
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
