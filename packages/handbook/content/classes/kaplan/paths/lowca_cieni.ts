import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:kaplan:lowca_cieni",
    kind: "classPath",
    name: "Łowca Cieni",
    page: 107,
    images: [
      {
        src: "/wiki/images/classPath/kaplan_lowca_cieni.avif",
        page: 107,
        width: 555,
        height: 602,
      },
      {
        src: "/wiki/images/classPath/kaplan_lowca_cieni_02.avif",
        page: 107,
        width: 574,
        height: 864,
      },
    ],
    text: "",
    classId: "class:kaplan",
  },
  levels: [
    {
      level: {
        id: "pathLevel:kaplan:lowca_cieni:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 107,
        text: "",
        classPathId: "classPath:kaplan:lowca_cieni",
        level: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:lowca_cieni:1:lowca_duchow",
          kind: "pathOption",
          name: "Łowca Duchów",
          page: 107,
          text: "zyskujesz dostęp do zdolności z księgi Strzelectwa łowcy. Tracisz jednak dostęp do zdolności z księgi Światła. Na poziomie 10-tym możesz wybrać talent „Strzelec Wyborowy” z drzewka talentów Łowcy.",
          classPathId: "classPath:kaplan:lowca_cieni",
          level: 1,
          grants: [
            {
              kind: "talentOption",
              level: 10,
              talentIds: ["talent:lowca:10:strzelec_wyborowy"],
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:strzelectwo",
            },
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:swiatlo_kaplana",
            },
          ],
        },
        {
          id: "pathOption:kaplan:lowca_cieni:1:ze_uroki",
          kind: "pathOption",
          name: "Złe Uroki",
          page: 107,
          text: "otrzymujesz dostęp do Księgi Cierpienia Czarnoksiężnika. Wszystkie przeliczniki z Inteligencji [INT] zostają zamienione na przeliczniki z Ducha [SPT]. Otrzymujesz 3 PU do wydania na zdolności aktywne z tej księgi.",
          classPathId: "classPath:kaplan:lowca_cieni",
          level: 1,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:cierpienie",
            },
            {
              kind: "abilityPoints",
              amount: 3,
              schoolIds: ["abilitySchool:cierpienie"],
              activeOnly: true,
            },
            {
              kind: "modifySchool",
              schoolId: "abilitySchool:cierpienie",
              note: "Wszystkie przeliczniki z Inteligencji [INT] zostają zamienione na przeliczniki z Ducha [SPT].",
            },
          ],
        },
        {
          id: "pathOption:kaplan:lowca_cieni:1:ochronne_mojo",
          kind: "pathOption",
          name: "Ochronne Mojo",
          page: 107,
          text: "zyskujesz dostęp do pancerzy skórzanych. Zwiększa Żywotność (STA) o 4.",
          classPathId: "classPath:kaplan:lowca_cieni",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "STA",
              amount: 4,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:lowca_cieni:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 107,
        text: "",
        classPathId: "classPath:kaplan:lowca_cieni",
        level: 4,
      },
      options: [
        {
          id: "pathOption:kaplan:lowca_cieni:4:strzaly_urokow",
          kind: "pathOption",
          name: "Strzały Uroków",
          page: 107,
          text: "możesz wytworzyć wzmocnione magicznie strzały. Wybierasz jedną znaną Ci zdolność 1-wszego Kręgu o czasie rzucania 0,5 tury, która jest typu pocisk lub natychmiastowe, a za koszt 1 Punkt Przygotowania może ona zostać zaklęta w wybrany kawałek amunicji.\n\nKiedy wystrzeliwujesz strzał podstawowy [po sukcesie rzutu na trafienie, ale przed reakcjami celu], możesz zdecydować by użyć Strzały Uroków. Kiedy strzał trafi w cel [musi wystąpić rzut na obrażenia, nie ma znaczenia jednak czy życie celu spadnie], zostanie celem tej zdolności [jej sukces jest pewny, bez kosztu Energii].\n\nMożesz posiadać 4+1/5 poziomu wzmocnionych strzał na raz.",
          classPathId: "classPath:kaplan:lowca_cieni",
          level: 4,
        },
        {
          id: "pathOption:kaplan:lowca_cieni:4:opt_2",
          kind: "pathOption",
          name: "+3 PER",
          page: 107,
          text: "+3 PER",
          classPathId: "classPath:kaplan:lowca_cieni",
          level: 4,
          grants: [
            {
              kind: "characteristic",
              stat: "PER",
              amount: 3,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:lowca_cieni:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 107,
        text: "",
        classPathId: "classPath:kaplan:lowca_cieni",
        level: 7,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:lowca_cieni:7:oponcza_cieni",
          kind: "pathOption",
          name: "Opończa Cieni",
          page: 107,
          text: "[[Ukrycie|skill:ukrycie]] zapewniane przez zdolność „Zanikanie” utrzymuje się przez 10 minut. Jeśli posiadasz „Ukrycie (3)”, otrzymujesz bonus +10 do szansy na pozostanie w Ukryciu po strzale z łuku, a strzały wykonane z Ukrycia mają +2% szansy na trafienie krytyczne.",
          classPathId: "classPath:kaplan:lowca_cieni",
          level: 7,
        },
        {
          id: "pathOption:kaplan:lowca_cieni:7:mojo_szybkosci",
          kind: "pathOption",
          name: "Mojo Szybkości",
          page: 107,
          text: "zwiększa Szybkość Łowcy Cieni o 1/10 SPT. W turze zaskoczenia, Łowca Cieni zyskuje dodatkowe 0,5 tury.",
          classPathId: "classPath:kaplan:lowca_cieni",
          level: 7,
          grants: [{ kind: "speed", amount: 0, per: { of: "SPT", every: 10 } }],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:lowca_cieni:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 107,
        text: "",
        classPathId: "classPath:kaplan:lowca_cieni",
        level: 13,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:lowca_cieni:13:mojo_znachorow",
          kind: "pathOption",
          name: "Mojo Znachorów",
          page: 107,
          text: "zyskujesz dostęp do zdolności 1-wszego Kręgu z Ksiąg Powietrza, Ognia, Ziemi i Wody Szamana. Zyskujesz pulę 2 PU do wykorzystania na zdolności z tych Ksiąg.\n\nMożesz wzmocnić swoje strzały zdolnościami z tych ksiąg nawet, jeśli zajmują one 1 turę czasu rzucania, jednak możesz posiadać jedynie 2 strzały wzmocnione tymi zdolnościami. Zyskujesz również zdolność „Zły Urok” z Księgi Harmonii Szamana.",
          classPathId: "classPath:kaplan:lowca_cieni",
          level: 13,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:harmonia_zywiolow:zly_urok",
            },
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
              amount: 2,
              schoolIds: [
                "abilitySchool:powietrze",
                "abilitySchool:ogien",
                "abilitySchool:ziemia",
                "abilitySchool:woda",
              ],
            },
          ],
        },
        {
          id: "pathOption:kaplan:lowca_cieni:13:mojo_mysliwych",
          kind: "pathOption",
          name: "Mojo Myśliwych",
          page: 107,
          text: "zyskujesz pulę 3 PU do wykorzystania na umiejętności podstawowe. Akcja Celowanie zwiększa również szansę na sukces kolejnej akcji reakcji o 5. Dodatkowo, możesz raz na turę użyć akcji Celowanie jako akcji darmowej, jednak za koszt 1 punktu Kondycji",
          classPathId: "classPath:kaplan:lowca_cieni",
          level: 13,
          grants: [{ kind: "points", pool: "freeBasicPu", amount: 3 }],
        },
        {
          id: "pathOption:kaplan:lowca_cieni:13:mojo_bestii",
          kind: "pathOption",
          name: "Mojo Bestii",
          page: 107,
          text: "zyskujesz dostęp do zdolności 1-wszego i 2-giego z Księgi Dzikości Druida. Przeliczniki ze Zręczności [AGY] dla tych zdolności są zamienione na przeliczniki z Ducha [SPT]. Zyskujesz 3 PU do wydania na zdolności z tej Księgi.",
          classPathId: "classPath:kaplan:lowca_cieni",
          level: 13,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:dzikosc",
              maxCircle: 2,
            },
            {
              kind: "abilityPoints",
              amount: 3,
              schoolIds: ["abilitySchool:dzikosc"],
            },
            {
              kind: "modifySchool",
              schoolId: "abilitySchool:dzikosc",
              note: "Przeliczniki ze Zręczności [AGY] dla tych zdolności są zamienione na przeliczniki z Ducha [SPT].",
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:lowca_cieni:19",
        kind: "pathLevel",
        name: "Poziom 19",
        page: 107,
        text: "",
        classPathId: "classPath:kaplan:lowca_cieni",
        level: 19,
      },
      options: [
        {
          id: "pathOption:kaplan:lowca_cieni:19:strzaly_wiekszych_urokow",
          kind: "pathOption",
          name: "Strzały Większych Uroków",
          page: 107,
          text: "od teraz możesz wzmacniać swoje strzały znanymi Ci zdolnościami z Kręgu 2-giego i 3-ciego [natychmiastowe lub pocisk].\n\nMożesz posiadać przy sobie do 2 strzał wzmocnionych takimi zdolnościami [wliczają się również do całkowitego limitu 5 Wzmocnionych Strzał]. Wytworzenie strzały z zaklęciem Kręgu 2-giego lub 3-ciego wymaga użycia 2 Punktów Przygotowania.",
          classPathId: "classPath:kaplan:lowca_cieni",
          level: 19,
        },
        {
          id: "pathOption:kaplan:lowca_cieni:19:opt_2",
          kind: "pathOption",
          name: "+2 Punkty Przygotowania",
          page: 107,
          text: "+2 Punkty Przygotowania",
          classPathId: "classPath:kaplan:lowca_cieni",
          level: 19,
          grants: [
            {
              kind: "resourceMax",
              resource: "preparationPoints",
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
