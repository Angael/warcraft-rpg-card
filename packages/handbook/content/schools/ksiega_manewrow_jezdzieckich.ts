import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:ksiega_manewrow_jezdzieckich",
    kind: "abilitySchool",
    name: "Księga Manewrów Jeździeckich",
    page: 479,
    text: "- Zasady ujeżdżania oraz tabele z cechami i statystykami wierzchowców znajdują się w [[Suplemencie wierzchowców|rule:suplement_wierzchowcow]].",
    circleNotes: {
      "3": "Dostęp do zdolności z tej księgi nie wymaga wyboru talentu na poziomie 10-tym, a zamiast tego są one dostępne po osiągnięciu poziomu 10-tego.",
    },
    pageEnd: 480,
    images: [
      {
        src: "/wiki/images/abilitySchool/ksiega_manewrow_jezdzieckich.avif",
        page: 479,
        width: 422,
        height: 422,
      },
    ],
  },
  abilities: [
    {
      id: "ability:ksiega_manewrow_jezdzieckich:jezdziecka_koordynacja",
      kind: "ability",
      name: "Jeździecka koordynacja",
      page: 479,
      text: "Jeździec dopasowuje swoje ruchy tak, aby mniej męczyć wierzchowca w trakcie ruchu. Maksymalna Kondycja dosiadanego wierzchowca zwiększa się o 1/10 AGY jeźdźca.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Maksymalna Kondycja dosiadanego wierzchowca +1/10 AGY jeźdźca.",
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:ksiega_manewrow_jezdzieckich:klus",
      kind: "ability",
      name: "Kłus",
      page: 479,
      text: "Jeździec poświęca całą turę na [[wydawanie poleceń wierzchowcowi|rule:wydawanie_polecen_wierzchowcowi]] (zamiast połowy), aby zwiększyć zasięg jego ruchów o +1/+1/+3.",
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 1 },
          bonuses: [
            { kind: "reminder", note: "Wierzchowiec: zasięg ruchów +1/+1/+3." },
          ],
        },
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "inne",
        "Czas rzucania": "1 tura",
        Szansa: "Pewne",
      },
      mechanicsCurated: {
        cost: [],
      },
      mechanics: {
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_manewrow_jezdzieckich:skok_przez_gnoma",
      kind: "ability",
      name: "Skok przez gnoma",
      page: 479,
      text: "Wierzchowiec w trakcie swojej akcji biegu, może przeskoczyć nad istotą mniejszą od siebie, z którą nie sąsiaduje w momencie rozpoczynania ruchu. Nie generuje przy tym ataków okazji. Jeździec w trakcie skoku musi wykonać test na „Jeździectwo”+10. Niepowodzenie spowoduje [[upadek jeźdźca|rule:spadanie_z_wierzchowca]] (nie wierzchowca) w miejscu skoku, oraz pozwoli wrogowi wyprowadzić ataki okazji. Skok można wykonać maksymalnie 1 raz na turę.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Raz na turę podczas Biegu wierzchowca test Jeździectwa +10. Porażka oznacza upadek jeźdźca i umożliwia ataki okazji.",
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
      fields: {
        Szansa: "„Jeździectwo”+10",
        Odnowienie: "raz na turę",
      },
      mechanics: {
        cooldown: {
          every: 1,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:ksiega_manewrow_jezdzieckich:swoboda_w_siodle",
      kind: "ability",
      name: "Swoboda w siodle",
      page: 479,
      text: "Zmniejsza [[karę|rule:jezdziec_celem_akcji_ofensywnej]] na wykonywanie „Uników” na koniu o 10.",
      combat: {
        passive: [
          {
            kind: "chance",
            scope: { kind: "reaction", skillIds: ["skill:unik"] },
            amount: 10,
            when: [
              { kind: "judged", note: "Unik na koniu (zmniejsza karę o 10)." },
            ],
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:ksiega_manewrow_jezdzieckich:zaufanie",
      kind: "ability",
      name: "Zaufanie",
      page: 479,
      text: "Kiedy dosiadasz wierzchowca, jego szansa na „Odwagę” wzrasta o 15.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Wierzchowiec: +15 do „Odwagi”.",
            when: [{ kind: "judged", note: "Dosiadając wierzchowca." }],
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:ksiega_manewrow_jezdzieckich:cwal",
      kind: "ability",
      name: "Cwał",
      page: 480,
      text: "Zdolność „Galop” może kumulować się do 3 razy. Jeździec może wybrać, aby nie przyspieszać ponad zwykły galop. Bieg wierzchowca zużywa dodatkowy punkt kondycji za każdy poziom kumulacji powyżej 1.",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
      requirements: ["zdolność „Galop”"],
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Galop kumuluje się do 3 razy (można nie przyspieszać ponad zwykły); Bieg wierzchowca kosztuje +1 Kondycji za każdy poziom kumulacji powyżej 1.",
          },
        ],
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:ksiega_manewrow_jezdzieckich:galop"],
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_manewrow_jezdzieckich:galop",
      kind: "ability",
      name: "Galop",
      page: 480,
      text: "Na końcu każdej tury w której wierzchowiec jest objęty zdolnością „Kłus”, zasięg jego ruchów zwiększa się o dodatkowe +1/+1/+2 a szansa na trafienie jego lub jeźdźca spada o 7. Efekt kończy się na początku tury, jeżeli jeździec nie użyje ponownie „Kłusu” (bonus nie kumuluje się).",
      circle: 2,
      activation: "pasywna",
      requirements: ["„Kłus”"],
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Na końcu tury z Kłusem: ruchy wierzchowca dodatkowo +1/+1/+2, szansa na trafienie wierzchowca lub jeźdźca −7. Kończy się na początku tury bez ponownego Kłusu.",
            when: [
              {
                kind: "effectActive",
                entryId: "ability:ksiega_manewrow_jezdzieckich:klus",
              },
            ],
          },
        ],
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:ksiega_manewrow_jezdzieckich:klus"],
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_manewrow_jezdzieckich:jezdziecki_unik",
      kind: "ability",
      name: "Jeździecki unik",
      page: 480,
      text: "Kiedy jeździec jest celem akcji ofensywnej której da się uniknąć, może zdecydować by dosiadany wierzchowiec wykonał swoją reakcje. W przypadku powodzenia, razem przemieszczają się na sąsiednie pole a jeździec korzysta z efektów udanego uniku.",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
      requirements: ["zdolność „Swoboda w siodle”"],
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Gdy jesteś celem akcji, której da się uniknąć, reakcję może wykonać wierzchowiec; przy sukcesie oboje przesuwacie się na sąsiednie pole, a Ty masz efekty udanego uniku.",
            when: [{ kind: "judged", note: "Dosiadając wierzchowca." }],
          },
        ],
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:ksiega_manewrow_jezdzieckich:swoboda_w_siodle"],
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_manewrow_jezdzieckich:pelne_oddanie",
      kind: "ability",
      name: "Pełne oddanie",
      page: 480,
      text: "Zwiększa bonus do odwagi zapewniany przez „Wierność” o dodatkowe 5. [[Panikujący|rule:panika]] wierzchowiec nie zrzuca już jeźdźca. Wciąż można dobrowolnie [[zeskoczyć|rule:wchodzenie_i_schodzenie_z_wierzchowca]] z normalną karą.",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
      requirements: ["zdolność „Wierność”"],
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Wierność daje dodatkowe +5 do „Odwagi”; panikujący wierzchowiec nie zrzuca jeźdźca.",
            when: [{ kind: "judged", note: "Dosiadając wierzchowca." }],
          },
        ],
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:ksiega_manewrow_jezdzieckich:wiernosc"],
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_manewrow_jezdzieckich:wiernosc",
      kind: "ability",
      name: "Wierność",
      page: 480,
      text: "Zwiększa bonus do „Odwagi” zapewniany przez zdolność „Zaufanie” o dodatkowe 10. Całość bonusu otrzymuje również jeździec.",
      circle: 2,
      activation: "pasywna",
      requirements: ["zdolność „Zaufanie”"],
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "„Odwaga” wierzchowca +10 ponad Zaufanie; jeździec też dostaje cały bonus.",
            when: [{ kind: "judged", note: "Dosiadając wierzchowca." }],
          },
        ],
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:ksiega_manewrow_jezdzieckich:zaufanie"],
          },
        ],
      ],
    },
  ],
};

export default data;
