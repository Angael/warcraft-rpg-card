import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:eteryczni",
    kind: "race",
    name: "Eteryczni",
    page: 49,
    images: [
      {
        src: "/wiki/images/race/eteryczni.avif",
        page: 49,
        width: 557,
        height: 457,
      },
    ],
    text: "### Zgubieni przez Pustkę\n\nTajemniczy, inteligentni Eteryczni są rzadko występującymi na Azeroth zbiegami ze swojej rodzimej planety K’aresh, która została zniszczona przez Władcę Pustki – Dimensiusa Pochłaniającego. Otworzył on niezliczone portale wokół planety, rozdzierając ją magią tajemną i pustką. Śmiertelnicy z K’aresh postawili barierę, która ochroniła ich przed śmiercią, jednak obdarła ich z ciała. Energia która przepełniła ich ciało, stała się ich siłą, zwiększając ich możliwości magiczne i inteligencję, niemal pozwalając na pokonanie Władcy. Owinęli się magicznymi więzami, umożliwiając życie jako istoty z energii. Z biegiem lat zmuszeni zostali do opuszczenia swojej planety, stając się krążącymi po galaktykach nomadami. Wykorzystając swoją zaawansowaną technologię i znajomość magii z dalekich zakątków kosmosu, stali się doskonałymi handlarzami.\n\n### Większością Eterycznych Rządzą Książęta Nexusa z\n\nKonsorcjum – galaktycznej gildii kupieckiej. Eteryczny mają bardzo luźną moralność - dołączą się do dowolnej frakcji, o ile sprzyja to interesom ich gildii lub ich samym.",
    fields: {
      Rozmiar: "średni [1,9-2,8 m]",
      Języki: "wspólny",
      Przynależność: "Neutralne",
      "Cechy rasowe": "+3 CHA, +2 INT, +2 SPT, -2 STA",
      Otrzymuje: "„Targowanie (1 i 2)” oraz „Mistycyzm (1)",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "CHA",
        amount: 3,
      },
      {
        kind: "characteristic",
        stat: "INT",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "SPT",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "STA",
        amount: -2,
      },
      {
        kind: "skillRank",
        skillId: "skill:targowanie",
        rank: 2,
      },
      {
        kind: "skillRank",
        skillId: "skill:mistycyzm",
        rank: 1,
      },
      {
        kind: "ability",
        abilityId: "ability:eteryczni:cialo_z_energii",
      },
      {
        kind: "ability",
        abilityId: "ability:eteryczni:technomancja",
      },
      {
        kind: "ability",
        abilityId: "ability:eteryczni:miedzygwiezdni_handlarze",
      },
    ],
  },
  abilities: [
    {
      id: "ability:eteryczni:cialo_z_energii",
      kind: "ability",
      name: "Ciało z Energii",
      page: 49,
      text: "Eteryczni nie mają ciała; składają się z czystej magii i bandaży trzymających ich kształt w ryzach. Zyskują następujące cechy: o Początkowe [[Życie|keyword:zycie]] Eterycznego zmniejsza się o 10. Otrzymuje za to dodatkowe Życie o wartości 1/3 SPT. Jeśli nie posiadasz zasobu Energii (np. z powodu zdolności), co piąty poziom otrzymujesz +2 SPT [poziomy: 5, 10, 15, 20, 25]. o Nie możesz stać się Nieumarłym. Nie musisz oddychać ani spać. Musisz spożywać posiłki i pić. o Możesz dostosowywać kształt i rozmiar swojego ciała (+- 40 cm).",
      combat: {
        pending: [
          {
            need: "passive",
            note: "Dodatkowe Życie równe 1/3 SPT; bez Energii +2 SPT na poziomach 5, 10, 15, 20 i 25.",
          },
        ],
      },
      grants: [
        {
          kind: "resourceMax",
          resource: "health",
          amount: -10,
        },
      ],
    },
    {
      id: "ability:eteryczni:technomancja",
      kind: "ability",
      name: "Technomancja",
      page: 49,
      text: "otrzymujesz oba bonusy poziomu 16 ze ścieżki „Zaklinacza Bojowego”. Jeśli zyskasz te bonusy na późniejszym etapie gry (ze ścieżki), zamiast tego otrzymasz +3 do dwóch wybranych cech i 1 PU.",
      combat: {},
      grants: [
        {
          kind: "characteristicChoice",
          id: "a",
          amount: 3,
          when: {
            level: 16,
            has: "pathOption:mag:zaklinacz_bojowy:16:transmogryfikacja",
          },
        },
        {
          kind: "characteristicChoice",
          id: "b",
          amount: 3,
          when: {
            level: 16,
            has: "pathOption:mag:zaklinacz_bojowy:16:transmogryfikacja",
          },
        },
        {
          kind: "points",
          pool: "generalPu",
          amount: 1,
          when: {
            level: 16,
            has: "pathOption:mag:zaklinacz_bojowy:16:transmogryfikacja",
          },
        },
      ],
    },
    {
      id: "ability:eteryczni:miedzygwiezdni_handlarze",
      kind: "ability",
      name: "Międzygwiezdni Handlarze",
      page: 49,
      text: "możesz zidentyfikować jeden magiczny przedmiot w zasięgu 15 j. w 1 turę (maksymalnie poziomu Artefakt). Efektu można użyć 2 razy na dzień.",
      combat: {
        pending: [
          {
            need: "usesPerDay",
            note: "Maksymalnie 2 identyfikacje na dzień.",
          },
        ],
      },
      fields: {
        "Czas rzucania": "1 tura",
        Zasięg: "15 j.",
        Odnowienie: "2 razy na dzień",
      },
      mechanics: {
        range: {
          base: 15,
        },
        castTime: {
          turns: 1,
        },
      },
    },
  ],
  origins: [],
};

export default data;
