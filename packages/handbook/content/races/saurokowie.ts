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
      text: 'zyskujesz zasób „Brutalności”, której możesz posiadać od 0 do 7. Zaczynasz walkę z 3 ładunkami „Brutalności". Jeśli zadałeś wrogowi obrażenia w swojej turze, na jej koniec otrzymujesz 1 ładunek, natomiast jeśli nie zadałeś obrażeń, tracisz 1 ładunek.\n\n### Postać posiada modyfikatory zależne od posiadanej\n\nBrutalności: 0-1: -5% szansy na sukces akcji ofensywnych. -4% na trafienie krytyczne; 2-5: +3% na trafienie krytyczne, 6-7: +5% szansy na sukces akcji ofensywnych. +4% na trafienie krytyczne.',
    },
    {
      id: "ability:saurokowie:zasadzka",
      kind: "ability",
      name: "Zasadzka",
      page: 43,
      text: "pierwsza akcja ofensywna wykonana z Ukrycia lub w turze zaskoczenia zadaje obrażenia zwiększone o 3. [1 dla zdolności obszarowych i ‘grad’].",
    },
  ],
  origins: [],
};

export default data;
