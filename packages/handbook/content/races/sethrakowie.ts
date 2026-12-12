import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:sethrakowie",
    kind: "race",
    name: "Sethrakowie",
    page: 35,
    images: [
      {
        src: "/wiki/images/race/sethrakowie.avif",
        page: 35,
        width: 580,
        height: 610,
      },
    ],
    text: "### Dzieci Sethraliss\n\nSethrakowie są dziećmi Sethraliss, Wężowej Bogini Błyskawic. Zamieszkują krainę Vol’dun, która mieści się obecnie na wyspie Zandalar. Przez niezliczone tysiąclecia, Sethrakowie żyli w harmonii z Trollami Zandalari, które czciły ich matkę jako Loa.\n\n### Mythrax i Inwazja Aqirów\n\nArmie Sethraków stanęły u boku Zandalaru w starciu przeciwko Aqirom w wielkiej wojnie tysiąclecia temu. Podczas tej wojny, ku Vol’dun przybył straszliwy Mythrax. Nikt nie był w stanie zatrzymać jego zła i potęgi. Ostatecznie Sethraliss poświęciła się, wywołując wybuch, który zabić miał najeźdźcę. Mythrax przeżył, lecz padł nieprzytomny. Niezdolni do zadania ostatecznego ciosu, Sethrakowie uwięzili monstrum głęboko pod powierzchnią.\n\n### Pustkowia Voldun\n\nVoldun było niegdyś pięknym lasem – krainą pełną życia, dobrobytu. Po śmierci Sethraliss z przyczyn, których nikt nie może być pewny, klimat zaczął się zmieniać. Obecnie jest to gorące pustkowie, na którym przetrwanie stanowi dla nieprzystosowanych wielką sztukę. Trolle opuściły te ziemie, zamieszkując jedynie wybrzeża. Sethrakowie pozostali, zaczynając budować swoje własne Imperium.",
    fields: {
      Rozmiar: "średni [1,7-2,3 m]",
      Języki: "wspólny, zandali",
      Przynależność: "Neutralne",
      "Cechy rasowe": "+2 PER, +3 SPT",
      Otrzymuje: "„Unik (1)”",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "PER",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "SPT",
        amount: 3,
      },
      {
        kind: "skillRank",
        skillId: "skill:unik",
        rank: 1,
      },
      {
        kind: "ability",
        abilityId: "ability:sethrakowie:dzieci_loa_blyskawic",
      },
      {
        kind: "ability",
        abilityId: "ability:sethrakowie:toksyna",
      },
    ],
  },
  abilities: [
    {
      id: "ability:sethrakowie:dzieci_loa_blyskawic",
      kind: "ability",
      name: "Dzieci Loa Błyskawic",
      page: 35,
      text: "jeśli w przeciągu tury zużyłeś 3 punkty Energii / Gniewu lub więcej, zyskujesz na jej koniec 1 ładunek „Napięcia”. Kiedy zbierzesz 3 ładunki, możesz je zużyć, by wywołać u istot na obszarze (4) test na Ogłuszenie (0). Jest to akcja darmowa „Inne” o zasięgu rzucania równym 4+1/15 SPT+1/20 STA. Ładunki nie są przenoszone między walkami.",
      combat: {
        counters: [
          { id: "napiecie", name: "Napięcie", max: 3, resetOn: "fightEnd" },
        ],
        triggers: [
          {
            on: "turnEnd",
            when: [
              { kind: "inFight" },
              {
                kind: "spentThisTurn",
                resources: ["energy", "rage"],
                atLeast: 3,
              },
            ],
            gain: [{ pool: { counter: "napiecie" }, amount: 1 }],
          },
        ],
        pending: [
          {
            need: "counter",
            note: "Użycie zużywa 3 ładunki Napięcia (koszt w licznikach, nie w zasobach)",
          },
        ],
        textOnly: "Test na Ogłuszenie (0) u istot na obszarze (4)",
      },
      fields: {
        Typ: "Inne",
        "Czas rzucania": "darmowe",
        Koszt: "3 ładunki „Napięcia”",
        Zasięg: "4+1/15 SPT+1/20 STA",
      },
      mechanics: {
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:sethrakowie:toksyna",
      kind: "ability",
      name: "Toksyna",
      page: 35,
      text: "trafienia krytyczne zatruwają wroga. Będzie on otrzymywał na początku swojej tury 1 punkt [[prawdziwych|keyword:prawdziwe]] obrażeń przez okres 4 tur. Kolejne trafienia krytyczne odświeżają ten efekt.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Trafienie krytyczne zatruwa wroga na 4 tury: na początku swojej tury otrzymuje 1 punkt prawdziwych obrażeń. Kolejny krytyk odświeża efekt.",
          },
        ],
      },
    },
  ],
  origins: [],
};

export default data;
