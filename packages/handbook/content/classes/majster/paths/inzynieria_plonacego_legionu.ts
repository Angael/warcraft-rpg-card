import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:majster:inzynieria_plonacego_legionu",
    kind: "classPath",
    name: "Inżynieria Płonącego Legionu",
    page: 178,
    images: [
      {
        src: "/wiki/images/classPath/majster_inzynieria_plonacego_legionu.avif",
        page: 178,
        width: 568,
        height: 456,
      },
      {
        src: "/wiki/images/classPath/majster_inzynieria_plonacego_legionu_02.avif",
        page: 178,
        width: 613,
        height: 354,
      },
      {
        src: "/wiki/images/classPath/majster_inzynieria_plonacego_legionu_03.avif",
        page: 178,
        width: 598,
        height: 440,
      },
    ],
    text: "",
    classId: "class:majster",
  },
  levels: [
    {
      level: {
        id: "pathLevel:majster:inzynieria_plonacego_legionu:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 178,
        text: "",
        classPathId: "classPath:majster:inzynieria_plonacego_legionu",
        level: 1,
      },
      options: [
        {
          id: "pathOption:majster:inzynieria_plonacego_legionu:1:demoniczna_technologia",
          kind: "pathOption",
          name: "Demoniczna Technologia",
          page: 178,
          text: "zyskujesz dostęp do zdolności I Kręgu ksiąg Czarnoksiężnika i jego wybranego II kręgu. Otrzymujesz 2 PU na zdolności z tych ksiąg.",
          classPathId: "classPath:majster:inzynieria_plonacego_legionu",
          level: 1,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:zniszczenie",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:cierpienie",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:demonologia",
              maxCircle: 1,
            },
            {
              kind: "choice",
              id: "krag_ii",
              options: [
                {
                  id: "zniszczenie",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:zniszczenie",
                      maxCircle: 2,
                    },
                  ],
                },
                {
                  id: "cierpienie",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:cierpienie",
                      maxCircle: 2,
                    },
                  ],
                },
                {
                  id: "demonologia",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:demonologia",
                      maxCircle: 2,
                    },
                  ],
                },
              ],
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: [
                "abilitySchool:zniszczenie",
                "abilitySchool:cierpienie",
                "abilitySchool:demonologia",
              ],
            },
          ],
        },
        {
          id: "pathOption:majster:inzynieria_plonacego_legionu:1:spaczone_silniki",
          kind: "pathOption",
          name: "Spaczone Silniki",
          page: 178,
          text: "wszystkie „Mechanizmy: Stacje” wytworzone przez majstra zasilane są niestabilną magią Fel. Przy ich zniszczeniu, wybuchają, zadając 1d8+1/20 INT natychmiastowych [[przebijających|keyword:przebijajace]] obrażeń w rozbłysku.",
          classPathId: "classPath:majster:inzynieria_plonacego_legionu",
          level: 1,
        },
        {
          id: "pathOption:majster:inzynieria_plonacego_legionu:1:technologia_z_kosmosu",
          kind: "pathOption",
          name: "Technologia z kosmosu",
          page: 178,
          text: "otrzymujesz zdolność „Utworzenie Kryształów Komunikacji” z księgi Magii Uniwersalnej maga. Kryształy pokazują hologramy rozmówców oraz możliwa jest rozmowa w czasie rzeczywistym. Otrzymujesz „Sztuka Magiczna (1)” i +3 INT.",
          classPathId: "classPath:majster:inzynieria_plonacego_legionu",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:sztuka_magiczna",
              rank: 1,
            },
            {
              kind: "characteristic",
              stat: "INT",
              amount: 3,
            },
            {
              kind: "ability",
              abilityId:
                "ability:magia_uniwersalna:utworzenie_krysztalow_komunikacji",
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:inzynieria_plonacego_legionu:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 178,
        text: "",
        classPathId: "classPath:majster:inzynieria_plonacego_legionu",
        level: 4,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:majster:inzynieria_plonacego_legionu:4:bomby_spaczenia",
          kind: "pathOption",
          name: "Bomby spaczenia",
          page: 178,
          text: "materiały wybuchowe postaci zadają obrażenia [[przebijające|keyword:przebijajace]] [Fel] oraz te które nią nie były, na potrzeby synergii, liczą się jako zdolność [pozostając typem akcji „Strzał”].",
          classPathId: "classPath:majster:inzynieria_plonacego_legionu",
          level: 4,
        },
        {
          id: "pathOption:majster:inzynieria_plonacego_legionu:4:mechaniczne_protezy",
          kind: "pathOption",
          name: "Mechaniczne protezy",
          page: 178,
          text: "otrzymujesz „Projekt: Mechaniczna Ręka”. Przy jej budowie, możesz dopłacić 1 Złomu by liczyła się jako broń jednoręczna do walki w zwarciu o obrażeniach równych 1d8+1/20 INT i wybrać jeden z poniższych efektów:\n- Piła – zadanie obrażeń krytycznych powoduje redukcję Pancerza celu o 2 do końca twojej kolejnej tury [nie kumuluje się]. Nie jesteś w stanie trzymać przedmiotów tą ręką.\n- Chwytak – niweluje karę do umiejętności podstawowych, oraz zapewnia bonus +1/5 INT do „Kuglarstwa” i „Rękodzielnictwa”\n- Wiertło – twoje ataki zadają połowę obrażeń istocie za celem. Nie jesteś w stanie trzymać przedmiotów tą ręką.",
          classPathId: "classPath:majster:inzynieria_plonacego_legionu",
          level: 4,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:inzynieria_plonacego_legionu:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 178,
        text: "",
        classPathId: "classPath:majster:inzynieria_plonacego_legionu",
        level: 9,
      },
      options: [
        {
          id: "pathOption:majster:inzynieria_plonacego_legionu:9:demoniczny_rozwoj",
          kind: "pathOption",
          name: "Demoniczny Rozwój",
          page: 178,
          text: "otrzymujesz dostęp do zdolności II Kręgu pozostałych ksiąg Czarnoksiężnika. Możesz wykupić jedną zdolność z jednej z tych ksiąg za darmo.",
          classPathId: "classPath:majster:inzynieria_plonacego_legionu",
          level: 9,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:zniszczenie",
              maxCircle: 2,
              when: {
                notPick: {
                  key: "pathOption:majster:inzynieria_plonacego_legionu:1:demoniczna_technologia/krag_ii",
                  option: "zniszczenie",
                },
              },
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:cierpienie",
              maxCircle: 2,
              when: {
                notPick: {
                  key: "pathOption:majster:inzynieria_plonacego_legionu:1:demoniczna_technologia/krag_ii",
                  option: "cierpienie",
                },
              },
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:demonologia",
              maxCircle: 2,
              when: {
                notPick: {
                  key: "pathOption:majster:inzynieria_plonacego_legionu:1:demoniczna_technologia/krag_ii",
                  option: "demonologia",
                },
              },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:inzynieria_plonacego_legionu:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 178,
        text: "",
        classPathId: "classPath:majster:inzynieria_plonacego_legionu",
        level: 13,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:majster:inzynieria_plonacego_legionu:13:imp_lant_stacji",
          kind: "pathOption",
          name: "Imp-lant stacji",
          page: 178,
          text: "twoje „Mechanizmy: Stacje” pilotowane są przez Żałosnego Impa, który może próbować wykonać swój strzał podstawowy podczas rzutu na aktywację Mechanizmu, lub dać bonus +10 do tejże aktywacji.",
          classPathId: "classPath:majster:inzynieria_plonacego_legionu",
          level: 13,
        },
        {
          id: "pathOption:majster:inzynieria_plonacego_legionu:13:pomagier",
          kind: "pathOption",
          name: "Pomagier",
          page: 178,
          text: "otrzymujesz zdolność „[[Przywołanie|keyword:przywolanie]] Pomniejszego Demona”, z której możesz dodatkowo przyzwać Mo’Arga Inżyniera. Możesz przyzwać Impa Złomiarza. Mo’Arg skraca czas wykonywania twoich projektów o 25%, a Imp Złomiarz zapewnia dodatkowe 1 Złomu każdego dnia.",
          summons: [
            {
              text: "Mo’Arga Inżyniera",
              creatures: ["creature:mo_arg_inzynier"],
            },
            { text: "Impa Złomiarza", creatures: ["creature:imp_zlomiarz"] },
          ],
          classPathId: "classPath:majster:inzynieria_plonacego_legionu",
          level: 13,
          fields: {
            "Czas rzucania": "0,5 tury",
            Koszt: "3 Energii",
            Typ: "przywołanie",
          },
          grants: [
            {
              kind: "ability",
              abilityId: "ability:demonologia:przywolanie_pomniejszego_demona",
            },
          ],
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 3,
              },
            ],
            castTime: {
              turns: 0.5,
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:inzynieria_plonacego_legionu:18",
        kind: "pathLevel",
        name: "Poziom 18",
        page: 178,
        text: "",
        classPathId: "classPath:majster:inzynieria_plonacego_legionu",
        level: 18,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:majster:inzynieria_plonacego_legionu:18:portale_kosmiczne",
          kind: "pathOption",
          name: "Portale kosmiczne",
          page: 178,
          text: "otrzymujesz dostęp do III kręgu księgi Zniszczenia Czarnoksiężnika oraz zdolność „Mroczny Portal” [nawet jeśli nie spełniasz wymagań].\n\nMożesz zbudować portal, używając 4 Złomu i 2 godzin czasu – wówczas nie zatrzymuje bazowej regeneracji Energii i zostaje w miejscu postawienia bez limitu [przejście z drugiej strony dalej wstrzymuje bazową regenerację Energii i znika]. Portal ma 100 Życia i 3 Pancerza.",
          classPathId: "classPath:majster:inzynieria_plonacego_legionu",
          level: 18,
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:zniszczenie",
              circle: 3,
            },
          ],
        },
        {
          id: "pathOption:majster:inzynieria_plonacego_legionu:18:dzialo_spaczenia",
          kind: "pathOption",
          name: "Działo Spaczenia",
          page: 178,
          text: "otrzymujesz talent „Mechanizm: Stacja Automatycznego Ostrzału”. Stacja ta zadaje obrażenia magiczne [Fel] na obszarze 2x2 j. Nie otrzymujesz kolejnego talentu na poziomie 20-tym.",
          classPathId: "classPath:majster:inzynieria_plonacego_legionu",
          level: 18,
          grants: [
            {
              kind: "talentLoss",
              levels: [20],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:inzynieria_plonacego_legionu:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 178,
        text: "",
        classPathId: "classPath:majster:inzynieria_plonacego_legionu",
        level: 22,
      },
      options: [
        {
          id: "pathOption:majster:inzynieria_plonacego_legionu:22:technologiczny_szczyt_legionu",
          kind: "pathOption",
          name: "Technologiczny Szczyt Legionu",
          grants: [
            {
              kind: "resourceMax",
              resource: "energy",
              amount: -10,
              when: {
                active:
                  "pathOption:majster:inzynieria_plonacego_legionu:22:technologiczny_szczyt_legionu",
              },
            },
          ],
          page: 178,
          text: "możesz skonstruować jedną z najstraszniejszych maszyn destrukcji Płonącego Legionu – Grabieżcę Spaczenia. Koszt to 20 żelaza, części o wartości 15 złota oraz Serce Magii. Konstrukcja zajmuje sumarycznie 48h. Dopóki Grabieżca jest aktywny, zmniejsza maksymalną Energię Majstra o 10.",
          summons: [
            {
              text: "Grabieżcę Spaczenia",
              creatures: ["creature:grabiezca_spaczenia"],
            },
          ],
          classPathId: "classPath:majster:inzynieria_plonacego_legionu",
          level: 22,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
