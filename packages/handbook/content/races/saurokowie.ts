import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:saurokowie",
    kind: "race",
    name: "Saurokowie",
    page: 43,
    images: [
      {
        src: "/wiki/images/race/saurokowie.avif",
        page: 43,
        width: 601,
        height: 792,
      },
    ],
    text: "### Stworzeni do Walki\n\nLud jaszczuroludzi zwanych Saurokami, według legend Pandarii, powstał w wyniku eksperymentów Mogu, którzy stworzyć chcieli rasę sług urodzonych do walki za ich imperium. W ten sposób stworzyli sobie krwiożerczych wrogów – z czasem, rebelianci Sauroków atakowali Mogu, żyjąc ze wszystkiego co zrabują. Obecnie prowadzą podobny, łupieżczy styl życia. Kierowani swoimi morderczymi instynktami i nienasyconym głodem atakują wszystkie ludy Pandarii, zorganizowani w kryjące się po gęstwinach bandy. Ich pierwotny głód mięsa i walki nie pozwala im zorganizować się w złożone społeczeństwo, ale pojedyncze grupy potrafią zorganizować ataki poza Pandarię – najsłynniejsza, poprowadzona przez Vordrakę Koszmar Głębokich Mórz, obrała za cel Wędrującą Wyspę pandarenów.",
    fields: {
      Rozmiar: "średni [1,6-2,1 m]",
      Języki: "wspólny, mogu",
      Przynależność: "Neutralne",
      "Cechy rasowe": "+4 STA, +3 STR, -2 CHA",
      Otrzymuje: "„Ukrycie (1)”.",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "STA",
        amount: 4,
      },
      {
        kind: "characteristic",
        stat: "STR",
        amount: 3,
      },
      {
        kind: "characteristic",
        stat: "CHA",
        amount: -2,
      },
      {
        kind: "skillRank",
        skillId: "skill:ukrycie",
        rank: 1,
      },
      {
        kind: "ability",
        abilityId: "ability:saurokowie:lud_brutali",
      },
      {
        kind: "ability",
        abilityId: "ability:saurokowie:zasadzka",
      },
    ],
  },
  abilities: [
    {
      id: "ability:saurokowie:lud_brutali",
      kind: "ability",
      name: "Lud Brutali",
      page: 43,
      text: 'zyskujesz zasób „Brutalności”, której możesz posiadać od 0 do 7. Zaczynasz walkę z 3 ładunkami „Brutalności". Jeśli zadałeś wrogowi obrażenia w swojej turze, na jej koniec otrzymujesz 1 ładunek, natomiast jeśli nie zadałeś obrażeń, tracisz 1 ładunek.\n\nPostać posiada modyfikatory zależne od posiadanej Brutalności: 0-1: -5% szansy na sukces akcji ofensywnych. -4% na trafienie krytyczne; 2-5: +3% na trafienie krytyczne, 6-7: +5% szansy na sukces akcji ofensywnych. +4% na trafienie krytyczne.',
      combat: {
        counters: [
          { id: "brutalnosc", name: "Brutalność", max: 7, fightStart: 3 },
        ],
        passive: [
          { kind: "critRange", scope: { kind: "all" }, amount: -4 },
          {
            kind: "critRange",
            scope: { kind: "all" },
            amount: 7,
            when: [
              {
                kind: "poolAtLeast",
                pool: { counter: "brutalnosc" },
                amount: 2,
              },
            ],
          },
          {
            kind: "critRange",
            scope: { kind: "all" },
            amount: 1,
            when: [
              {
                kind: "poolAtLeast",
                pool: { counter: "brutalnosc" },
                amount: 6,
              },
            ],
          },
        ],
        pending: [
          {
            need: "conditionalBonus",
            note: "Szansa na sukces akcji ofensywnych: -5% przy 0–1 Brutalności, +5% przy 6–7.",
          },
        ],
        triggers: [
          {
            on: "turnEnd",
            when: [
              {
                kind: "judged",
                note: "Jeśli w swojej turze zadałeś obrażenia wrogowi, zyskaj 1 Brutalności.",
              },
            ],
            gain: [{ pool: { counter: "brutalnosc" }, amount: 1 }],
          },
          {
            on: "turnEnd",
            when: [
              {
                kind: "judged",
                note: "Jeśli w swojej turze nie zadałeś obrażeń, strać 1 Brutalności.",
              },
            ],
            gain: [{ pool: { counter: "brutalnosc" }, amount: -1 }],
          },
        ],
      },
    },
    {
      id: "ability:saurokowie:zasadzka",
      kind: "ability",
      name: "Zasadzka",
      page: 43,
      text: "pierwsza akcja ofensywna wykonana z Ukrycia lub w turze zaskoczenia zadaje obrażenia zwiększone o 3. [1 dla zdolności obszarowych i ‘grad’].",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Do pierwszej akcji ofensywnej z Ukrycia lub w turze zaskoczenia dodaj +3 obrażeń (+1 dla akcji obszarowych i typu „grad”).",
          },
        ],
      },
    },
  ],
  origins: [],
};

export default data;
