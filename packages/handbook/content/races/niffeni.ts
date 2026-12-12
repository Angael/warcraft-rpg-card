import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:niffeni",
    kind: "race",
    name: "Niffeni",
    page: 50,
    images: [
      {
        src: "/wiki/images/race/niffeni.avif",
        page: 50,
        width: 609,
        height: 511,
      },
    ],
    text: "### Mieszkańcy Podziemi\n\nNiffeni to rasa spotykana niemal wyłącznie w sieciach podziemnych jaskiń głęboko pod powierzchnią Azeroth. Jako istoty podziemne mają one skrajnie słaby zmysł wzroku – rekompensują to jednak doskonałym węchem i możliwością wykrywania drgań twardych powierzchni. Ich wielkie szpony nie są szczególnie użyteczne jako broń w walce, jednak pozwalają na doskonałe kopanie – zarówno przez podłoża ziemiste, jak i litą skałę.\n\nNiffeni nie mają wielkiej miłości do złota czy innych surowców uważanych na powierzchni za szlachetne – ich skarbami są za to substancje o wyjątkowo silnych zapachach, które nazywają Smrodkami.",
    fields: {
      Rozmiar: "mały [0,85-1,2 m]",
      Języki: "wspólny",
      Przynależność: "Neutralne",
      "Cechy rasowe": "+3 PER, +2 STR, +2 STA, -2 AGY",
      Otrzymuje: "„Sztuka przetrwania (1)”.",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "PER",
        amount: 3,
      },
      {
        kind: "characteristic",
        stat: "STR",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "STA",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "AGY",
        amount: -2,
      },
      {
        kind: "skillRank",
        skillId: "skill:sztuka_przetrwania",
        rank: 1,
      },
      {
        kind: "ability",
        abilityId: "ability:niffeni:slepe_jak_krety",
      },
      {
        kind: "ability",
        abilityId: "ability:niffeni:tworca_tuneli",
      },
      {
        kind: "ability",
        abilityId: "ability:niffeni:rzut_smrodkiem",
      },
    ],
  },
  abilities: [
    {
      id: "ability:niffeni:slepe_jak_krety",
      kind: "ability",
      name: "Ślepe jak krety",
      page: 50,
      text: "istota otrzymuje karę -15 do wszystkich testów opartych wyłacznie na zmyśle wzroku. Istota staje się odporna na wszystkie efekty oślepienia (np. „Oślepiające Światło” Paladyna czy „Święte Słowo: Blask” Kapłana).",
      combat: {
        passive: [
          {
            kind: "chance",
            scope: {
              kind: "all",
            },
            amount: -15,
            when: [
              {
                kind: "judged",
                note: "Test opiera się wyłącznie na wzroku.",
              },
            ],
          },
          {
            kind: "reminder",
            note: "Jesteś odporny na efekty oślepienia.",
          },
        ],
      },
    },
    {
      id: "ability:niffeni:tworca_tuneli",
      kind: "ability",
      name: "Twórca tuneli",
      page: 50,
      text: "istota jest w stanie wykonywać stabilne tunele przy pomocy silnych łap. Czas wykonania tunelu zależy od kilku czynników (według tabeli).",
      combat: {},
    },
    {
      id: "ability:niffeni:rzut_smrodkiem",
      kind: "ability",
      name: "Rzut smrodkiem",
      page: 50,
      text: "istota może wykonać w cel rzut posiadanym w ekwipunku wyjątkowo śmierdzącym obiektem  – akcja może się liczyć jako akcja „strzał” lub „inne”. Trafiony staje się wyjątkowo śmierdzący, otrzymując na 2+1/20 poziomu (Niffena) tury karę do sukcesu akcji o wartości -10+1/5 poziomu (Niffena). Efekt nie może być oczyszczony. Dodatkowo, ślad zapachu utrzymuje się na celu, zapewniając Niffenowi bonus +20 do testów na „Sztukę Przetrwania” i „Spostrzegawczość” w celu tropienia i wykrycia celu na okres 1 dnia (lub krócej, jeśli cel się umyje – ocenia Mistrz Gry).",
      combat: {
        ways: [
          {
            id: "strzal",
            label: "Strzał",
            mechanics: {
              castTime: {
                turns: 0.5,
              },
              range: {
                base: 6,
                scale: {
                  characteristic: "STR",
                  add: 1,
                  per: 20,
                },
              },
            },
          },
          {
            id: "inne",
            label: "Inne",
            mechanics: {
              castTime: {
                turns: 0.5,
              },
              range: {
                base: 6,
                scale: {
                  characteristic: "STR",
                  add: 1,
                  per: 20,
                },
              },
            },
          },
        ],
        passive: [
          {
            kind: "stat",
            grant: {
              kind: "skillChance",
              skillId: "skill:sztuka_przetrwania",
              amount: 20,
            },
            when: [
              {
                kind: "judged",
                note: "Tropienie lub wykrywanie trafionego celu przez 1 dzień lub do umycia się, według Mistrza Gry.",
              },
            ],
          },
          {
            kind: "stat",
            grant: {
              kind: "skillChance",
              skillId: "skill:spostrzegawczosc",
              amount: 20,
            },
            when: [
              {
                kind: "judged",
                note: "Tropienie lub wykrywanie trafionego celu przez 1 dzień lub do umycia się, według Mistrza Gry.",
              },
            ],
          },
        ],
      },
      fields: {
        Typ: "strzał",
        "Czas rzucania": "0,5 tury, zasięg: 6+1/20 STR",
        Szansa: "60+poziom",
      },
    },
  ],
  origins: [],
};

export default data;
