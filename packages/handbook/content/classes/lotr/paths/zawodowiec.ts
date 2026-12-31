import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:lotr:zawodowiec",
    kind: "classPath",
    name: "Zawodowiec",
    page: 90,
    images: [
      {
        src: "/wiki/images/classPath/lotr_zawodowiec.avif",
        page: 90,
        width: 491,
        height: 540,
      },
      {
        src: "/wiki/images/classPath/lotr_zawodowiec_02.avif",
        page: 90,
        width: 517,
        height: 572,
      },
      {
        src: "/wiki/images/classPath/lotr_zawodowiec_03.avif",
        page: 90,
        width: 561,
        height: 456,
      },
    ],
    text: "",
    classId: "class:lotr",
  },
  levels: [
    {
      level: {
        id: "pathLevel:lotr:zawodowiec:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 90,
        text: "",
        classPathId: "classPath:lotr:zawodowiec",
        level: 1,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lotr:zawodowiec:1:wszechstronny",
          kind: "pathOption",
          name: "Wszechstronny",
          page: 90,
          text: "otrzymujesz +5 WS, +5 BS. Twoje Umiejętności Magiczne rosną o 5.",
          classPathId: "classPath:lotr:zawodowiec",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "WS",
              amount: 5,
            },
            {
              kind: "characteristic",
              stat: "BS",
              amount: 5,
            },
            { kind: "derivedStat", stat: "magicSkills", amount: 5 },
          ],
        },
        {
          id: "pathOption:lotr:zawodowiec:1:rewolwerowiec",
          kind: "pathOption",
          name: "Rewolwerowiec",
          page: 90,
          text: "łotr może używać 2 zasięgowych broni jednoręcznych. Przy strzale podstawowym jedną z nich może wyprowadzić również [[strzał|keyword:strzal]] drugą z broni (akcja darmowa). Darmowy strzał ma szansę na sukces zmniejszoną o 10, ale nie może zostać uniknięty ani zablokowany przy użyciu „bloku”. Może się aktywować raz na turę.\n\nTwoje zdolności typu „Wzmocnienie ataku” mogą zamiast tego wzmacniać twój najbliższy strzał.",
          classPathId: "classPath:lotr:zawodowiec",
          level: 1,
        },
        {
          id: "pathOption:lotr:zawodowiec:1:sila_strzalu",
          kind: "pathOption",
          name: "Siła strzału",
          grants: [
            {
              kind: "derivedStat",
              stat: "criticalChance",
              amount: 2,
              when: { situation: "twoHandedShot" },
            },
          ],
          page: 90,
          text: "jeśli korzystasz z dwuręcznej broni dystansowej, szansa na [[trafienie krytyczne|keyword:trafienie_krytyczne]] twoich strzałów rośnie o 2. Trafienia krytyczne twoich strzałów powodują przesunięcie celu [średniego lub mniejszego] o 1d4 jednostek w tył. Twoje zdolności typu „Wzmocnienie ataku” mogą wzmocnić zamiast tego twój najbliższy [[strzał|keyword:strzal]].",
          classPathId: "classPath:lotr:zawodowiec",
          level: 1,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:zawodowiec:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 90,
        text: "",
        classPathId: "classPath:lotr:zawodowiec",
        level: 12,
        choose: 3,
      },
      options: [
        {
          id: "pathOption:lotr:zawodowiec:12:3_zycia",
          kind: "pathOption",
          name: "+3 Życia",
          page: 90,
          text: "",
          classPathId: "classPath:lotr:zawodowiec",
          level: 12,
          grants: [
            {
              kind: "resourceMax",
              resource: "health",
              amount: 3,
            },
          ],
        },
        {
          id: "pathOption:lotr:zawodowiec:12:2_energii",
          kind: "pathOption",
          name: "+2 Energii",
          page: 90,
          text: "",
          classPathId: "classPath:lotr:zawodowiec",
          level: 12,
          grants: [
            {
              kind: "resourceMax",
              resource: "energy",
              amount: 2,
            },
          ],
        },
        {
          id: "pathOption:lotr:zawodowiec:12:3_do_wybranej_cechy",
          kind: "pathOption",
          name: "+3 do wybranej Cechy",
          page: 90,
          text: "",
          classPathId: "classPath:lotr:zawodowiec",
          level: 12,
          grants: [
            {
              kind: "characteristicChoice",
              id: "a",
              amount: 3,
            },
          ],
        },
        {
          id: "pathOption:lotr:zawodowiec:12:5_do_umiejetnosci_magicznych",
          kind: "pathOption",
          name: "+5 do Umiejętności Magicznych",
          grants: [{ kind: "derivedStat", stat: "magicSkills", amount: 5 }],
          page: 90,
          text: "",
          classPathId: "classPath:lotr:zawodowiec",
          level: 12,
        },
        {
          id: "pathOption:lotr:zawodowiec:12:1_pu",
          kind: "pathOption",
          name: "+1 PU",
          page: 90,
          text: "",
          classPathId: "classPath:lotr:zawodowiec",
          level: 12,
          grants: [
            {
              kind: "points",
              pool: "generalPu",
              amount: 1,
            },
          ],
        },
        {
          id: "pathOption:lotr:zawodowiec:12:1_punkt_przygotowania",
          kind: "pathOption",
          name: "+1 Punkt Przygotowania",
          page: 90,
          text: "",
          classPathId: "classPath:lotr:zawodowiec",
          level: 12,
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
        id: "pathLevel:lotr:zawodowiec:14",
        kind: "pathLevel",
        name: "Poziom 14",
        page: 90,
        text: "",
        classPathId: "classPath:lotr:zawodowiec",
        level: 14,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lotr:zawodowiec:14:uderzenie_smierci",
          kind: "pathOption",
          name: "Uderzenie Śmierci",
          page: 90,
          text: "możesz zużyć 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]], by zwiększyć obrażanie zadane przez atak lub [[strzał podstawowy|keyword:strzal_podstawowy]] o 1d6 [przed rzutem na obrażenia]. Można użyć maksymalnie raz na turę, jako darmowa akcja typu „Inne”.",
          fields: {
            Typ: "Inne",
            "Czas rzucania": "darmowe",
            Koszt: "1 Punkt Przygotowania",
            Odnowienie: "raz na turę",
          },
          classPathId: "classPath:lotr:zawodowiec",
          level: 14,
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
          id: "pathOption:lotr:zawodowiec:14:nie_tak_latwo",
          kind: "pathOption",
          name: "Nie tak łatwo!",
          page: 90,
          text: "możesz użyć 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]], by móc wykonać dodatkową akcję [[reakcji|keyword:reakcja]] w turze. Szansa na sukces tej akcji jest większa o 15. Można użyć jako darmowej reakcji, raz na turę.",
          fields: {
            Typ: "reakcja",
            "Czas rzucania": "darmowe",
            Koszt: "1 Punkt Przygotowania",
            Odnowienie: "raz na turę",
          },
          classPathId: "classPath:lotr:zawodowiec",
          level: 14,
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
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:zawodowiec:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 90,
        text: "",
        classPathId: "classPath:lotr:zawodowiec",
        level: 4,
      },
      options: [
        {
          id: "pathOption:lotr:zawodowiec:4:perfekcyjna_metoda",
          kind: "pathOption",
          name: "Perfekcyjna Metoda",
          page: 90,
          text: "jeśli wróg zniweczył twoje [[trafienie krytyczne|keyword:trafienie_krytyczne]] [blokiem, paradą czy unikiem], możesz wykonać 1 darmowy atak lub [[strzał podstawowy|keyword:strzal_podstawowy]] w ten cel. Można użyć raz na turę.",
          classPathId: "classPath:lotr:zawodowiec",
          level: 4,
          mechanics: {
            cooldown: {
              every: 1,
              unit: "turn",
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:zawodowiec:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 90,
        text: "",
        classPathId: "classPath:lotr:zawodowiec",
        level: 9,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lotr:zawodowiec:9:amunicja_cieni",
          kind: "pathOption",
          name: "Amunicja Cieni",
          page: 90,
          text: "po użyciu zdolności, twój kolejny [[strzał podstawowy|keyword:strzal_podstawowy]] może zadać magiczne obrażenia [[przebijające|keyword:przebijajace]] [Cień] i nie zużyć amunicji. Efekt można aktywować 5 razy na godzinę [broń dwuręczna] lub 8 razy [broń jednoręczna].",
          classPathId: "classPath:lotr:zawodowiec",
          level: 9,
        },
        {
          id: "pathOption:lotr:zawodowiec:9:kosa_miedzy_zebra",
          kind: "pathOption",
          name: "Kosa między żebra",
          page: 90,
          text: "kiedy wykonujesz pierwszy [[atak podstawowy|keyword:atak_podstawowy]] po wyjściu z [[Ukrycia|skill:ukrycie]], rzucasz (na sukces) kostką 3 razy i wybierasz wynik.",
          classPathId: "classPath:lotr:zawodowiec",
          level: 9,
        },
        {
          id: "pathOption:lotr:zawodowiec:9:zniwiarz",
          kind: "pathOption",
          name: "Żniwiarz",
          page: 90,
          text: "kiedy wychodzisz z [[Ukrycia|skill:ukrycie]], możesz wywołać u wszystkich wrogich celów w zasięgu 7j. które nie są świadome twojej obecności, test na [[Strach|keyword:strach_x]] (-10). Efekt może wystąpić maksymalnie raz na 10 minut.",
          classPathId: "classPath:lotr:zawodowiec",
          level: 9,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:zawodowiec:18",
        kind: "pathLevel",
        name: "Poziom 18",
        page: 90,
        text: "",
        classPathId: "classPath:lotr:zawodowiec",
        level: 18,
      },
      options: [
        {
          id: "pathOption:lotr:zawodowiec:18:kontrakt",
          kind: "pathOption",
          name: "Kontrakt",
          page: 90,
          text: "na początku walki możesz wybrać swój cel (jako akcja darmowa). Kiedy cel ten straci przytomność lub zginie, regenerujesz 50% swojej Maksymalnej [[Energii|keyword:energia]]. Można użyć maksymalnie 3 razy na dzień. Możesz wybrać maksymalnie 1 cel na walkę.",
          fields: {
            "Czas rzucania": "darmowe",
            Odnowienie: "3 razy na dzień",
          },
          classPathId: "classPath:lotr:zawodowiec",
          level: 18,
          mechanics: {
            castTime: {
              free: true,
            },
          },
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
