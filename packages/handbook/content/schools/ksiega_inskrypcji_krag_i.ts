import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:ksiega_inskrypcji_krag_i",
    kind: "abilitySchool",
    name: "Księga Inskrypcji — Krąg I",
    page: 429,
    images: [
      {
        src: "/wiki/images/abilitySchool/ksiega_inskrypcji_krag_i.avif",
        page: 429,
        width: 489,
        height: 486,
      },
    ],
    text: 'KSIĘGA INSKRYPCJI PRAWA INSKRYPCJI\n\n- Sporządzenie zwoju wymaga 0,5 h wolnego czasu, w warunkach pozwalających na swobodne pisanie.\n\n- Aby zapisać zaklęcie, skryba musi je znać i być w stanie go użyć. Do zapisania zaklęcia innej osoby, potrzebna jest ich bliska kooperacja przez całą długość pisania.\n\n- Zapisać można każde zaklęcie typu pocisk, natychmiastowe lub wzmocnienie.\n\n- Zwoje po użyciu zostają doszczętnie zniszczone, chyba że wyspecyfikowano inaczej.\n\n- Aby zapisać jakikolwiek zwój, trzeba posiadać podstawowe materiały takie jak atrament, pióro i pergamin lub inny materiał do pisania (standardowe koszty dostępne w Suplemencie Przedmiotów).\n\n- Użycie zwoju liczy się jako "Użycie przedmiotu" (akcja typu „Inne”).\n\nKRĄG I',
  },
  abilities: [
    {
      id: "ability:ksiega_inskrypcji:odczarowanie",
      kind: "ability",
      name: "Odczarowanie",
      page: 429,
      text: "Umożliwia niszczenie przedmiotów przenikniętych Energią magiczną. W wyniku odczarowania powstaje: z Przedmiotu magicznego – 1d3 Magicznego Pyłu; z Artefaktu – 1d3 Magicznych Kryształów; z Relikwii – 1 Serce Magii, 1d3 Magicznych Kryształów. Odczarowanie 1 przedmiotu zajmuje pół godziny.",
      combat: {},
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:ksiega_inskrypcji:zwoj_zapisania_pomniejszego_zaklecia",
      kind: "ability",
      name: "Zwój zapisania pomniejszego zaklęcia",
      page: 429,
      text: 'Umożliwia zapisanie na zwoju zdolności Kręgu 1 (typu Wzmocnienie, Pocisk, Natychmiastowe, Translokacja). Z jego użyciem, każdy może użyć zdolności za połowę jej kosztu Energii. Sukces zdolności determinuje się za pomocą Umiejętności Magicznych osoby używającej zwoju. Rzucenie zaklęcia ze zwoju zajmuje ilość tur równą czasowi rzucania zaklęcia oraz liczy się jako typ akcji "użycie przedmiotu".',
      combat: {
        pending: [
          {
            need: "scaledCost",
            note: "Zwój Kręgu I kosztuje połowę Energii zapisanego zaklęcia; dziedziczy jego czas rzucania.",
          },
        ],
      },
      activation: "aktywna",
      puCost: 1,
      fields: {
        Składniki: "Arkusz, 1 pył magiczny",
      },
      mechanicsCurated: {
        cost: [],
      },
    },
    {
      id: "ability:ksiega_inskrypcji:zwoj_zakletej_energii_magicznej",
      kind: "ability",
      name: "Zwój zaklętej energii magicznej",
      page: 429,
      text: "Użycie zwoju wyzwala energię magiczną. Osoba używająca zwoju zaczyna regenerować dodatkowo 2 energii na turę, przez 3 kolejne tury. Użycie zwoju jest akcją pewną zajmującą 0,5 tury. Jedna osoba może być objęta efektem maksymalnie 1 raz na godzinę.",
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 4 },
          bonuses: [
            { kind: "renewal", resource: "energy", amount: 2 },
            {
              kind: "reminder",
              note: "Jedna osoba może skorzystać ze zwoju najwyżej raz na godzinę.",
            },
          ],
          noManualExit: true,
        },
      },
      activation: "aktywna",
      puCost: 1,
      fields: {
        Składniki: "Arkusz, 1 pył magiczny",
      },
      mechanicsCurated: {
        cost: [],
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ksiega_inskrypcji:zwoj_magicznego_swiatla",
      kind: "ability",
      name: "Zwój magicznego światła",
      page: 429,
      text: "Użycie zwoju sprawia, że zaczyna on świecić światłem jaśniejszym od pochodni na 2 godziny. Arkusz można użyć do 4 razy przed wyczerpaniem jego Energii. Użycie zwoju jest akcją pewną zajmującą 0,5 tury.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Zwój świeci przez 2 godziny. Jeden arkusz wystarcza na 4 użycia.",
          },
        ],
      },
      activation: "aktywna",
      puCost: 1,
      fields: {
        Składniki: "Arkusz, 1 pył magiczny",
      },
      mechanicsCurated: {
        cost: [],
        castTime: {
          turns: 0.5,
        },
      },
    },
  ],
};

export default data;
