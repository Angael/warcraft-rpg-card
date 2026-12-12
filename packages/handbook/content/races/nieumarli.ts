import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:nieumarli",
    kind: "race",
    name: "Nieumarli",
    page: 33,
    images: [
      {
        src: "/wiki/images/origin/nieumarli_porzuceni_mieszkancy_lordaeronu.avif",
        page: 33,
        width: 553,
        height: 644,
      },
    ],
    text: "### Klątwa Nieumarłych\n\nWiększość Nieumarłych jest pozbawionymi rozumu, pustymi skorupami powołanymi do życia przez mroczną magię, straszliwe czyny lub wciąż żywe emocje. Część umarłych zachowała jednak swoją wolę i wspomnienia.",
    fields: {
      "Cechy rasowe": "+2 SPT, +2 PER, -2 CHA",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "SPT",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "PER",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "CHA",
        amount: -2,
      },
      {
        kind: "ability",
        abilityId: "ability:nieumarli:wola_nieumarlego",
      },
      {
        kind: "ability",
        abilityId: "ability:nieumarli:przegnily_umysl",
      },
    ],
  },
  abilities: [
    {
      id: "ability:nieumarli:wola_nieumarlego",
      kind: "ability",
      name: "Wola Nieumarłego",
      page: 33,
      text: "kiedy Nieumarły używa Punktu Przeznaczenia, przywraca sobie (1+1/5 poziomu) d4 brakujących punktów [[Życia|keyword:zycie]]. Jeśli postać wykonuje przerzut wyniku testu na „Koncentrację” i nie zda, wynik liczy się jako jeden stopień sukcesu.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Nieudany przerzut testu Koncentracji liczy się jako 1 stopień sukcesu.",
          },
        ],
        triggers: [
          {
            on: "manual",
            label: "Użyty Punkt Przeznaczenia",
            gain: [
              { pool: { resource: "health" }, amount: "(1+1/5 poziomu)d4" },
            ],
          },
        ],
      },
    },
    {
      id: "ability:nieumarli:przegnily_umysl",
      kind: "ability",
      name: "Przegniły Umysł",
      page: 33,
      text: "podnosi wartość Progu Obłędu o 25.",
      combat: {},
      grants: [{ kind: "derivedStat", stat: "insanityThreshold", amount: 25 }],
    },
  ],
  origins: [
    {
      origin: {
        id: "origin:nieumarli:porzuceni_umarle_elfy",
        kind: "origin",
        name: "Porzuceni: Umarłe Elfy",
        page: 33,
        images: [
          {
            src: "/wiki/images/origin/nieumarli_porzuceni_umarle_elfy.avif",
            page: 33,
            width: 607,
            height: 468,
          },
        ],
        text: "Kiedy Król Lisz zaatakował Quel’Thalas, wiele Wysokich Elfów straciło życie. Obecnie, razem z nieumarłymi ludźmi z Lordaeronu, stanowią „Porzuconych”.\n\n- Istota jest Nieumarła. Otrzymuje „Wyczucie Aury (1)”",
        fields: {
          Języki: "wspólny, thalassian, gutterspeak",
          Przynależność: "Horda",
          "Cechy rasowe": "+3 PER",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "PER",
            amount: 3,
          },
          {
            kind: "skillRank",
            skillId: "skill:wyczucie_aury",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:nieumarli_porzuceni_umarle_elfy:krzyk_banshee",
          },
        ],
      },
      abilities: [
        {
          id: "ability:nieumarli_porzuceni_umarle_elfy:krzyk_banshee",
          kind: "ability",
          name: "Krzyk Banshee",
          page: 33,
          text: "wydajesz przeraźliwy krzyk. Wszyscy wrogowie w promieniu 10 j. otrzymają 1d4 [[prawdziwych|keyword:prawdziwe]] obrażeń, a ich szansa na sukces kolejnej akcji spadnie o 15. Można wykonać raz na godzinę, jako darmową, pewną akcję.",
          combat: {},
          fields: {
            Typ: "Inne",
            "Czas rzucania": "darmowe",
            Szansa: "pewne",
            Odnowienie: "raz na godzinę",
          },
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
    {
      origin: {
        id: "origin:nieumarli:san_layn",
        kind: "origin",
        name: "San’layn",
        page: 33,
        images: [
          {
            src: "/wiki/images/origin/nieumarli_san_layn.avif",
            page: 33,
            width: 583,
            height: 452,
          },
        ],
        text: "Krwawe Elfy, które wyruszyły na wojnę przeciwko Pladze na Northrend zostały pokonane. Król Lisz przeprowadzał na ciałach poległych mroczne eksperymenty. Udało mu się dzięki nim stworzyć idealnych żołnierzy.\n\n- Istota jest Nieumarła i czerpie korzyści, z wyjątkiem. konieczności żywienia się krwią, by podtrzymać swoją siłę.",
        fields: {
          Języki: "wspólny, thalassian",
          Przynależność: "Neutralne lub Horda",
          "Cechy rasowe": "+3 AGY",
          Otrzymuje: "„Wyczucie Aury (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "AGY",
            amount: 3,
          },
          {
            kind: "skillRank",
            skillId: "skill:wyczucie_aury",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:nieumarli_san_layn:nieczysta_regeneracja",
          },
        ],
      },
      abilities: [
        {
          id: "ability:nieumarli_san_layn:nieczysta_regeneracja",
          kind: "ability",
          name: "Nieczysta Regeneracja",
          page: 33,
          text: "kiedy wartość [[Życia|keyword:zycie]] istoty spadnie poniżej 1/3 maksymalnej wartości, na początku czterech kolejnych tur przywróci sobie 1d4 punktów Życia. Może się aktywować raz na godzinę.",
          combat: {
            triggers: [
              {
                on: "damageTaken",
                when: [
                  { kind: "healthBelowPercent", percent: 33.333333333333336 },
                  {
                    kind: "judged",
                    note: "Życie właśnie spadło poniżej 1/3 maksymalnej wartości, raz na godzinę.",
                  },
                ],
                startsEffect: true,
              },
            ],
            effect: {
              kind: "buff",
              duration: { turns: 4 },
              noManualExit: true,
              bonuses: [],
              triggers: [
                {
                  on: "turnStart",
                  gain: [{ pool: { resource: "health" }, amount: "1d4" }],
                },
              ],
            },
          },
        },
      ],
    },
    {
      origin: {
        id: "origin:nieumarli:porzuceni_mieszkancy_lordaeronu",
        kind: "origin",
        name: "Porzuceni: Mieszkańcy Lordaeronu",
        page: 33,
        images: [
          {
            src: "/wiki/images/origin/nieumarli_porzuceni_mieszkancy_lordaeronu.avif",
            page: 33,
            width: 553,
            height: 644,
          },
        ],
        text: "Porzuceni to grupa Nieumarłych, który uwolnili swoją wolę spod wpływu Króla Lisza podczas momentu jego słabości. Większość Porzuconych to zamordowani mieszkańcy ludzkiego Królestwa Lordearon, lecz w ich szeregach znajdują się również Nieumarli przedstawiciele innych ras. W celu ochrony przed agresją Przymierza, Porzuceni zdecydowali się dołączyć do Hordy. Większość Porzuconych porzuca swoje dawne życie i szuka nowego celu. Większość odrzuca dawne wierzenia i oddaje cześć Mrocznej Pani.\n\n- Istota jest Nieumarła. Zyskuje: „Zbieranie Informacji (1)”",
        fields: {
          Języki: "wspólny, ludzki, gutterspeak",
          Przynależność: "Horda",
          "Cechy rasowe": "+3 STA",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "STA",
            amount: 3,
          },
          {
            kind: "skillRank",
            skillId: "skill:zbieranie_informacji",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId:
              "ability:nieumarli_porzuceni_mieszkancy_lordaeronu:determinacja",
          },
        ],
      },
      abilities: [
        {
          id: "ability:nieumarli_porzuceni_mieszkancy_lordaeronu:determinacja",
          kind: "ability",
          name: "Determinacja",
          page: 33,
          text: "jeżeli postać nie zda testu, otrzymuje ładunek „Determinacji” [maksymalnie 7 ładunków]. Postać może zużyć (jako darmową akcję) wszystkie zebrane przez siebie ładunki, gdy ma nie zdać wybranego testu, by obniżyć wyrzucony wynik o 2 x liczba ładunków. Obniżenie wartości rzutu nie może wywołać krytycznego sukcesu.",
          combat: {
            counters: [
              {
                id: "determinacja",
                name: "Determinacja",
                max: 7,
              },
            ],
            triggers: [
              {
                on: "fail",
                gain: [
                  {
                    pool: {
                      counter: "determinacja",
                    },
                    amount: 1,
                  },
                ],
              },
            ],
            pending: [
              {
                need: "counter",
                note: "Wydaj wszystkie ładunki jako darmową akcję, aby obniżyć wynik wybranego nieudanego testu o 2 za ładunek, bez uzyskania sukcesu krytycznego.",
              },
            ],
          },
        },
      ],
    },
  ],
};

export default data;
