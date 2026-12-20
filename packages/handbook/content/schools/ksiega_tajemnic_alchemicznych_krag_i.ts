import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
    kind: "abilitySchool",
    name: "Księga Tajemnic Alchemicznych — Krąg I",
    page: 421,
    images: [
      {
        src: "/wiki/images/abilitySchool/ksiega_tajemnic_alchemicznych_krag_i.avif",
        page: 420,
        width: 490,
        height: 344,
      },
    ],
    text: "KRĄG I",
  },
  abilities: [
    {
      id: "ability:ksiega_tajemnic_alchemicznych:herbalizm",
      kind: "ability",
      name: "Herbalizm",
      page: 421,
      text: "Umożliwia poszukiwanie dzikich roślin potrzebnych do tworzenia mikstur. Poszukiwanie trwa godzinę oraz zużywa 1 punkt przygotowania. Na końcu poszukiwania należy wykonać rzut na pomyślność poszukiwań, który zdeterminuje rodzaj oraz ilość znalezionych roślin.\n\nRodzaj roślin, jakie jest szansa zdobyć w trakcie poszukiwania, determinuje się poprzez porównanie wyniku rzutu na pomyślność poszukiwań z pospolitością każdej z roślin – wynik mniejszy lub równy pospolitości danej rośliny oznacza, że jest możliwość jej znalezienia. Można znaleźć tylko 1 rodzaj rośliny na każdym poszukiwaniu. O rodzaju poszukiwanej rośliny można zdecydować po wykonaniu rzutu na pomyślność poszukiwań. Spis roślin znajduje się na końcu tej księgi, za Kręgiem III.\n\nIlość znalezionych roślin determinowana jest przez ilość stopni sukcesu otrzymanych poprzez policzenie stopni sukcesu rzutu na pomyślność poszukiwań, używając pospolitości poszukiwanej rośliny jako progu. Za każdy stopień sukcesu znajdujesz 1 roślinę tego gatunku. Dodatkowe rzuty wymagane na zerwanie rośliny wykonywane są za każdą sztukę rośliny (np. 3 rzuty na „Atletykę” za zerwanie Dzikich Żelaznokwiatów z 3 stopniami sukcesu)\n\nPrzykład: Alchemik Grog wyruszył uzupełnić swoje zapasy lisiego kwiatu. Grog spędził godzinę w lesie poszukując tej rośliny, po czym wykonał rzut na pomyślność poszukiwań którego wynikiem było 37. Z wynikiem 37, Grog nie był w stanie znaleźć żadnego lisiego kwiatu ponieważ rzut był wyższy od pospolitości rośliny – 25.\n\nGrog zdecydował się, na zerwanie rośliny o większej pospolitości – zioła pokoju. Grog policzył, że wynik 37 zapewnia mu 3 stopnie sukcesu względem progu pospolitości zioła pokoju (60) i wrócił do domu z 3 kwiatami tego gatunku. Powinniśmy wyobrażać sobie Groga szczęśliwym – lepsze ziele w garści, niż kwiat na polu.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Godzina poszukiwań zużywa 1 Punkt Przygotowania.",
          },
        ],
      },
      activation: "pasywna",
      refs: [
        "ingredient:korzen_ziemny",
        "ingredient:ziolo_pokoju",
        "ingredient:korzen_zyciodajny",
        "ingredient:dusichwast",
        "ingredient:rog_wrzosca",
        "ingredient:sine_ziele",
        "ingredient:krolewski_mago_kwiat",
        "ingredient:dziki_zelazno_kwiat",
        "ingredient:platki_marzen",
        "ingredient:felwzrost",
        "ingredient:krew_krolow",
        "ingredient:sloneczna_trawa",
        "ingredient:lisi_kwiat",
        "ingredient:zloty_kolec",
        "ingredient:czarny_lotos",
        "ingredient:czubek_lodowy",
        "ingredient:ognik_kwiecisty",
        "ingredient:fioletowy_lotos",
        "ingredient:duchowy_grzyb",
        "table:przepisy_podstawowe",
      ],
    },
    {
      id: "ability:ksiega_tajemnic_alchemicznych:doswiadczenie_polowe",
      kind: "ability",
      name: "Doświadczenie Polowe",
      page: 421,
      text: "Liczne wyprawy po składniki alchemiczne pozwalają na łatwiejszą identyfikację potrzebnych roślin. Alchemik zagłębia się w tajniki zielarstwa poprzez serię zadań pozwalających na bardziej skuteczne poszukiwania, w zależności od ilości Punktów Przygotowania poświęconych na szukanie roślin.",
      activation: "zadanie",
      puCost: 0,
      requirements: ["umiejętność podstawowa: „Sztuka Przetrwania (2)”"],
      combat: {},
      requirementRules: [
        [
          {
            kind: "skill",
            skillId: "skill:sztuka_przetrwania",
            rank: 2,
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_tajemnic_alchemicznych:zielarz_adept",
      kind: "ability",
      name: "Zielarz: Adept",
      page: 421,
      text: "",
      activation: "zadanie",
      quest: {
        task: "Zużyj 10 Punktów Przygotowania w ramach „Herbalizmu”.",
        reward:
          "Jesteś w stanie znaleźć rośliny o pospolitości o 5 niższej niż twój wynik testu na pomyślność Poszukiwań z „Herbalizmu”, +3 PER",
      },
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Przy Herbalizmie możesz znaleźć rośliny o pospolitości o 5 niższej od wyniku Poszukiwań.",
          },
        ],
      },
      refs: ["ability:ksiega_tajemnic_alchemicznych:herbalizm"],
      alchemyPerkId: "alchemy:perk:herbalism_commonness_minus_5",
      grants: [
        {
          kind: "characteristic",
          stat: "PER",
          amount: 3,
        },
      ],
    },
    {
      id: "ability:ksiega_tajemnic_alchemicznych:zielarz_ekspert",
      kind: "ability",
      name: "Zielarz: Ekspert",
      page: 421,
      text: "",
      activation: "zadanie",
      quest: {
        task: "Zużyj 20 Punktów Przygotowania w ramach „Herbalizmu”.",
        reward:
          "Jesteś w stanie znaleźć rośliny o pospolitości o 10 niższej niż twój wynik testu na pomyślność Poszukiwań z „Herbalizmu”, +1 kondycji",
      },
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Przy Herbalizmie możesz znaleźć rośliny o pospolitości o 10 niższej od wyniku Poszukiwań.",
          },
        ],
      },
      refs: ["ability:ksiega_tajemnic_alchemicznych:herbalizm"],
      alchemyPerkId: "alchemy:perk:herbalism_commonness_minus_10",
      grants: [
        {
          kind: "resourceMax",
          resource: "stamina",
          amount: 1,
        },
      ],
    },
    {
      id: "ability:ksiega_tajemnic_alchemicznych:zielarz_mistrz",
      kind: "ability",
      name: "Zielarz Mistrz",
      page: 421,
      text: "",
      activation: "zadanie",
      quest: {
        task: "Zużyj 40 Punktów Przygotowania w ramach „Herbalizmu”.",
        reward:
          "Ilekroć udaje Ci się znaleźć jakąkolwiek ilość roślin danego gatunku, znajdujesz jeszcze jedna taką roślinę. (Nie dotyczy Czarnego Lotosu)",
      },
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Znajdujesz dodatkowo 1 roślinę tego samego gatunku, z wyjątkiem Czarnego Lotosu.",
          },
        ],
      },
      refs: ["ability:ksiega_tajemnic_alchemicznych:herbalizm"],
      alchemyPerkId: "alchemy:perk:extra_plant_except_black_lotus",
    },
    {
      id: "ability:ksiega_tajemnic_alchemicznych:zielarz_legenda",
      kind: "ability",
      name: "Zielarz Legenda",
      page: 421,
      text: "",
      activation: "zadanie",
      requirements: ["Poziom 15"],
      minLevel: 15,
      quest: {
        task: "Zużyj 80 Punktów Przygotowania w ramach „Herbalizmu”.",
        reward:
          "Kiedy wykonujesz rzut na pomyślność Poszukiwań z „Herbalizmu” wykonujesz 2 rzuty i wybierasz lepszy wynik, +3 PER",
      },
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Przy Poszukiwaniach z Herbalizmu rzuć 2 razy i wybierz lepszy wynik.",
          },
        ],
      },
      refs: ["ability:ksiega_tajemnic_alchemicznych:herbalizm"],
      alchemyPerkId: "alchemy:perk:herbalism_advantage",
      grants: [
        {
          kind: "characteristic",
          stat: "PER",
          amount: 3,
        },
      ],
      requirementRules: [
        [
          {
            kind: "level",
            min: 15,
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_tajemnic_alchemicznych:specyficzne_wywary",
      kind: "ability",
      name: "Specyficzne Wywary",
      page: 421,
      text: "Umożliwia tworzenie mikstur z tabeli mikstur specyficznych. Są to mikstury które nie wymagają większej wprawy alchemicznej, za to niemal zawsze tworzone są z rzadkich lub trudno dostępnych roślin.",
      activation: "pasywna",
      puCost: 0,
      requirements: ["Poziom 5"],
      combat: {},
      minLevel: 5,
      refs: [
        "recipe:mikstura_prawdziwego_spokoju",
        "recipe:mikstura_wewnetrznej_spojnosci",
        "recipe:mikstura_plonacej_bramy_t",
        "recipe:mikstura_niewidzialnosci",
        "recipe:mikstura_pustynnego_zaru_t",
        "recipe:mikstura_zlodowacenia_t",
        "recipe:mikstura_wewnetrznego_ciepla",
        "recipe:chlodnik",
        "recipe:mniejsza_mikstura_leczaca",
        "recipe:mniejsza_mikstura_energii",
        "recipe:mikstura_banki_wodnej",
        "recipe:mikstura_mgly_t",
        "recipe:mikstura_stalowego_zoladka",
        "recipe:mikstura_fotosyntezy",
        "recipe:mikstura_lewitacji",
        "recipe:mikstura_eksplozji_t",
        "recipe:mikstura_lepkiego_smaru_t",
        "recipe:mikstura_sliskiego_smaru_t",
        "recipe:srodek_usypiajacy",
        "recipe:prosta_trucizna",
        "recipe:srodek_przeczyszczajacy",
        "recipe:mikstura_magicznego_oczyszczenia_t",
        "recipe:butelka_magicznego_pylu_t",
        "recipe:mikstura_leczaca",
        "recipe:mikstura_energii",
        "recipe:mikstura_silnych_rak",
        "recipe:mikstura_szybkich_nog",
        "recipe:mikstura_wyostrzenia_wzroku",
        "recipe:butelka_feromonow_t",
        "recipe:piorun_w_kolbie_t",
        "recipe:niestabilna_mikstura_t",
        "recipe:mikstura_zmiany_aparycji",
        "recipe:mikstura_zmiany_rozmiaru",
        "recipe:butelka_skrystalizowanej_magii_t",
        "recipe:wieksza_mikstura_leczenia",
        "recipe:wieksza_mikstura_energii",
        "recipe:mikstura_kwasu_spaczenia_t",
        "recipe:mikstura_promienia_t",
        "recipe:mikstura_brutalnej_sily",
        "recipe:mikstura_ekstremalnej_gibkosci",
        "recipe:mikstura_sokolego_oka",
        "recipe:silna_trucizna",
      ],
      requirementRules: [
        [
          {
            kind: "level",
            min: 5,
          },
        ],
      ],
    },
  ],
};

export default data;
