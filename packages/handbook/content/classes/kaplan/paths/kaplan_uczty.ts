import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:kaplan:kaplan_uczty",
    kind: "classPath",
    name: "Kapłan Uczty",
    page: 116,
    images: [
      {
        src: "/wiki/images/classPath/kaplan_kaplan_uczty.avif",
        page: 116,
        width: 612,
        height: 771,
      },
      {
        src: "/wiki/images/classPath/kaplan_kaplan_uczty_02.avif",
        page: 116,
        width: 568,
        height: 646,
      },
    ],
    text: "",
    classId: "class:kaplan",
  },
  levels: [
    {
      level: {
        id: "pathLevel:kaplan:kaplan_uczty:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 116,
        text: "",
        classPathId: "classPath:kaplan:kaplan_uczty",
        level: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:kaplan_uczty:1:uczta",
          kind: "pathOption",
          name: "Uczta",
          page: 116,
          text: "zyskujesz dostęp do Księgi Kucharskiej. Otrzymuje zdolność „Podstawy Kuchni” i 2 przepisy 1-wszego kręgu z tejże księgi.",
          classPathId: "classPath:kaplan:kaplan_uczty",
          level: 1,
          refs: ["table:przepisy_kucharskie"],
          grants: [
            {
              kind: "ability",
              abilityId: "ability:ksiega_kucharska:podstawy_kuchni",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_kucharska",
            },
          ],
        },
        {
          id: "pathOption:kaplan:kaplan_uczty:1:blogoslawiony_posilek",
          kind: "pathOption",
          name: "Błogosławiony posiłek",
          page: 116,
          text: "podczas wspólnego posiłku, możesz wydać 1 Punkt Przygotowania, by zapewnić wszystkim obecnym przy posiłku „Błogosławieństwo Uczty” do końca dnia. Zapewnia ono potrojenie naturalnej regeneracji Życia i Kondycji, jak również zapewnia 1d4+1/5 poziomu Życia, [[Osłony|keyword:oslona]] i Kondycji w 4 turze walki.",
          classPathId: "classPath:kaplan:kaplan_uczty",
          level: 1,
        },
        {
          id: "pathOption:kaplan:kaplan_uczty:1:3_sta_2_spt",
          kind: "pathOption",
          name: "+3 STA, +2 SPT",
          page: 116,
          text: "+3 STA, +2 SPT",
          classPathId: "classPath:kaplan:kaplan_uczty",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "STA",
              amount: 3,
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
        id: "pathLevel:kaplan:kaplan_uczty:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 116,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:kaplan:kaplan_uczty",
        level: 3,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:kaplan_uczty:3:pelny_brzuch",
          kind: "pathOption",
          name: "Pełny Brzuch",
          page: 116,
          text: "uleczenie celu objętego efektem twoich przepisów jest zwiększone o 1.",
          classPathId: "classPath:kaplan:kaplan_uczty",
          level: 3,
        },
        {
          id: "pathOption:kaplan:kaplan_uczty:3:cieniste_owoce_morza",
          kind: "pathOption",
          name: "Cieniste Owoce Morza",
          page: 116,
          text: "wydłuża czas działania Spowolnienia „Macek Pustki” o 1 turę i zwiększa obrażenia tej zdolności o 1.",
          classPathId: "classPath:kaplan:kaplan_uczty",
          level: 3,
        },
        {
          id: "pathOption:kaplan:kaplan_uczty:3:nasycenie",
          kind: "pathOption",
          name: "Nasycenie",
          page: 116,
          text: "pierwsze objęcie sojusznika [[Osłoną|keyword:oslona]] w turze generuje mu 1 Energii/Gniewu.",
          classPathId: "classPath:kaplan:kaplan_uczty",
          level: 3,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:kaplan_uczty:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 116,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:kaplan:kaplan_uczty",
        level: 7,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:kaplan_uczty:7:spokoj",
          kind: "pathOption",
          name: "Spokój",
          page: 116,
          text: "pierwsze „Święte Słowo: Ukojenie” staje się darmową reakcją. Jeśli cel tej zdolności jest objęty efektem twoich przepisów, przywraca mu również 1d4 Życia i Energii.",
          classPathId: "classPath:kaplan:kaplan_uczty",
          level: 7,
        },
        {
          id: "pathOption:kaplan:kaplan_uczty:7:dieta_oczyszczajaca",
          kind: "pathOption",
          name: "Dieta Oczyszczająca",
          page: 116,
          text: "sojusznik objęty efektem twoich przepisów może raz na godzinę jako darmowa akcja zdjąć z siebie 1 negatywny efekt.",
          classPathId: "classPath:kaplan:kaplan_uczty",
          level: 7,
        },
        {
          id: "pathOption:kaplan:kaplan_uczty:7:modly_najedzonych",
          kind: "pathOption",
          name: "Modły Najedzonych",
          page: 116,
          text: "pierwsze w ciągu dnia użycie „Desperackiej Modlitwy” na sojuszniku objętym efektem twoich przepisów nie zużywa Punktu Przygotowania.",
          classPathId: "classPath:kaplan:kaplan_uczty",
          level: 7,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:kaplan_uczty:10",
        kind: "pathLevel",
        name: "Poziom 10",
        page: 116,
        text: "",
        classPathId: "classPath:kaplan:kaplan_uczty",
        level: 10,
      },
      options: [
        {
          id: "pathOption:kaplan:kaplan_uczty:10:swiete_slowo_przejedzenie",
          kind: "pathOption",
          name: "Święte Słowo: Przejedzenie",
          page: 116,
          text: "[„Zawierzenie Światłu”] – przywraca 2d6+1/10 STA Życia. Zapewnia dodatkowe 1d4 Życia jeśli cel nie jest głodny, oraz kolejne 1d4 jeśli jest objęty efektem z twoich przepisów. Nadmiar leczenia zmienia się w [[Osłonę|keyword:oslona]], trwającą 2 tury. Można użyć raz na godzinę.",
          classPathId: "classPath:kaplan:kaplan_uczty",
          level: 10,
          fields: {
            Typ: "natychmiastowe",
            Koszt: "5 Energii",
            "Czas rzucania": "darmowe",
            Zasięg: "12 j.",
            Szansa: "UM",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 5,
              },
            ],
            range: {
              base: 12,
            },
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
          id: "pathOption:kaplan:kaplan_uczty:10:slowo_mocy_dokladka",
          kind: "pathOption",
          name: "Słowo Mocy: Dokładka",
          page: 116,
          text: "[„Służba Dyscyplinarna”] – zwiększasz obecne [[Osłony|keyword:oslona]] sojuszników w zasięgu o 1d8+1/10 STA. Jeśli sojusznik w zasięgu nie posiada aktywnej Osłony, zyskuje Osłonę o połowie tej wartości. Można użyć raz na godzinę.",
          classPathId: "classPath:kaplan:kaplan_uczty",
          level: 10,
          fields: {
            Typ: "natychmiastowe, obszarowe (6)",
            Koszt: "5 Energii",
            "Czas rzucania": "darmowe",
            Zasięg: "12 j.",
            Szansa: "UM",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 5,
              },
            ],
            range: {
              base: 12,
            },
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
          id: "pathOption:kaplan:kaplan_uczty:10:slowo_cienia_glod",
          kind: "pathOption",
          name: "Słowo Cienia: Głód",
          page: 116,
          text: "[„Objęcia Cieni”] – wrogowie na obszarze muszą zdać test na „Wytrzymałość”. Jeśli go nie zdadzą, otrzymują karę -10 do wszystkich akcji. Jeśli cele były głodne, rzut na „Wytrzymałość” wykonują dwukrotnie i wybierają gorszy wynik.\n\nEfekt utrzymuje się do momentu zjedzenia jakiegokolwiek pokarmu. Nie działa na cele nie mogące odczuwać głodu.",
          classPathId: "classPath:kaplan:kaplan_uczty",
          level: 10,
          fields: {
            Typ: "natychmiastowe, obszarowe (2)",
            Koszt: "5 Energii",
            "Czas rzucania": "darmowe",
            Zasięg: "12 j.",
            Szansa: "UM",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 5,
              },
            ],
            range: {
              base: 12,
            },
            castTime: {
              free: true,
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:kaplan_uczty:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 116,
        text: "",
        classPathId: "classPath:kaplan:kaplan_uczty",
        level: 16,
      },
      options: [
        {
          id: "pathOption:kaplan:kaplan_uczty:16:swieta_uczta",
          kind: "pathOption",
          name: "Święta Uczta",
          page: 116,
          text: "„Błogosławieństwo Uczty” zapewnia przy swojej aktywacji dodatkowy bonus z tabeli. Wybór święta uzależniony jest od bliskości jego daty w kalendarzu.",
          classPathId: "classPath:kaplan:kaplan_uczty",
          level: 16,
          refs: ["table:tabela_swiatecznych_uczt"],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:kaplan_uczty:20",
        kind: "pathLevel",
        name: "Poziom 20",
        page: 116,
        text: "",
        classPathId: "classPath:kaplan:kaplan_uczty",
        level: 20,
      },
      options: [
        {
          id: "pathOption:kaplan:kaplan_uczty:20:faworyt_faworkow",
          kind: "pathOption",
          name: "Faworyt Faworków",
          page: 116,
          text: "po rytualnym uzyskaniu „Błogosławieństwa Uczty”, efekty przepisu jaki spożyłeś stają się Aurą, obejmującą wszystkich sojuszników w zasięgu 20 j. oraz efekty twoich przepisów potrajają się.",
          classPathId: "classPath:kaplan:kaplan_uczty",
          level: 20,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
