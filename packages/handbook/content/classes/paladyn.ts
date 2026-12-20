import type { ClassFile } from "../../src/content.ts";

const data: ClassFile = {
  class: {
    id: "class:paladyn",
    kind: "class",
    name: "Paladyn",
    page: 51,
    images: [
      {
        src: "/wiki/images/class/paladyn.avif",
        page: 51,
        width: 604,
        height: 496,
      },
    ],
    emblem: {
      src: "/wiki/images/classEmblem/paladyn.avif",
      page: 261,
      width: 250,
      height: 250,
    },
    text: "Ekwipunek początkowy:\n- miecz dwuręczny lub maczuga jednoręczna + tarcza (15% blok)\n- kolczuga [lekki pancerz, tułów]\n- 5x Bandaż\n- prowiant na 4 dni\n\nZdolności:\n- „Święte Światło” (aktywna) lub „Cios Krzyżowca” (aktywna)\n\nUmiejętności podstawowe: [[Przekonywanie & Dyplomacja|skill:przekonywanie_dyplomacja]] (1), [[Jeździectwo|skill:jezdziectwo]] (1), [[Pierwsza Pomoc & Medycyna|skill:pierwsza_pomoc_medycyna]] (1), +3 PU na wybrane umiejętności podstawowe\n\nUmiejętności bitewne: [[Wytrzymałość|skill:wytrzymalosc]] (1), [[Wyczucie Aury|skill:wyczucie_aury]] (1), [[Parada|skill:parada]] (1)\n\nUmiejętności zaawansowane: [[Mistrzostwo Broni Białej|skill:mistrzostwo_broni_bialej]] (1), [[Sztuka Magiczna|skill:sztuka_magiczna]] (1)",
    fields: {
      "Dostępny typ pancerza": "tkanina, skóra, lekki i płytowy",
      Cechy: "+2 WS, +2 SPT, +2 STA lub +2 CHA",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "WS",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "SPT",
        amount: 2,
      },
      {
        kind: "choice",
        id: "characteristic",
        options: [
          {
            id: "sta",
            grants: [
              {
                kind: "characteristic",
                stat: "STA",
                amount: 2,
              },
            ],
          },
          {
            id: "cha",
            grants: [
              {
                kind: "characteristic",
                stat: "CHA",
                amount: 2,
              },
            ],
          },
        ],
      },
      {
        kind: "skillRank",
        skillId: "skill:przekonywanie_dyplomacja",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:jezdziectwo",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:pierwsza_pomoc_medycyna",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:wytrzymalosc",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:wyczucie_aury",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:parada",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:mistrzostwo_broni_bialej",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:sztuka_magiczna",
        rank: 1,
      },
      {
        kind: "choice",
        id: "starter_ability",
        options: [
          {
            id: "swiete_swiatlo",
            grants: [
              {
                kind: "ability",
                abilityId: "ability:swiatlo:swiete_swiatlo",
              },
            ],
          },
          {
            id: "cios_krzyzowca",
            grants: [
              {
                kind: "ability",
                abilityId: "ability:pomsta:cios_krzyzowca",
              },
            ],
          },
        ],
      },
      {
        kind: "points",
        pool: "freeBasicPu",
        amount: 3,
      },
    ],
  },
  talentTiers: [
    {
      tier: {
        id: "talentTier:paladyn:10",
        kind: "talentTier",
        name: "Poziom 10",
        page: 271,
        classId: "class:paladyn",
        level: 10,
        text: "",
      },
      talents: [
        {
          id: "talent:paladyn:10:cel_zycia_ochrona",
          kind: "talent",
          name: "Cel Życia: Ochrona",
          page: 271,
          classId: "class:paladyn",
          level: 10,
          activation: "pasywna",
          text: "pozwala na wykupienie zdolności Kręgu III typu Ochrony. Zwiększa szansę na sukces wszystkich zdolności typu Ochrony o 5.",
          combat: {},
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:ochrona",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:ochrona",
              amount: 5,
            },
          ],
        },
        {
          id: "talent:paladyn:10:cel_zycia_pomsta",
          kind: "talent",
          name: "Cel Życia: Pomsta",
          page: 271,
          classId: "class:paladyn",
          level: 10,
          activation: "pasywna",
          text: "pozwala na wykupienie zdolności Kręgu III typu Pomsty. Zwiększa szansę na sukces wszystkich zdolności typu Pomsty o 5.",
          combat: {},
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:pomsta",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:pomsta",
              amount: 5,
            },
          ],
        },
        {
          id: "talent:paladyn:10:cel_zycia_swiatlo",
          kind: "talent",
          name: "Cel Życia: Światło",
          page: 271,
          classId: "class:paladyn",
          level: 10,
          activation: "pasywna",
          text: "pozwala na wykupienie zdolności Kręgu III typu Światła. Zwiększa szansę na sukces wszystkich zdolności typu Światła o 5.",
          combat: {},
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:swiatlo",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:swiatlo",
              amount: 5,
            },
          ],
        },
      ],
    },
    {
      tier: {
        id: "talentTier:paladyn:15",
        kind: "talentTier",
        name: "Poziom 15",
        page: 271,
        classId: "class:paladyn",
        level: 15,
        text: "",
      },
      talents: [
        {
          id: "talent:paladyn:15:aura_oddania",
          kind: "talent",
          name: "Aura Oddania",
          page: 271,
          classId: "class:paladyn",
          level: 15,
          activation: "pasywna",
          text: "wszyscy sojusznicy Paladyna w promieniu 2,5 jednostek od niego otrzymują +1 Pancerza.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Sojusznicy w promieniu 2,5 j. otrzymują +1 Pancerza.",
              },
            ],
          },
        },
        {
          id: "talent:paladyn:15:aura_pokrzepienia",
          kind: "talent",
          name: "Aura Pokrzepienia",
          page: 271,
          classId: "class:paladyn",
          level: 15,
          activation: "pasywna",
          text: "zwiększa maksymalną wartość Życia Paladyna o 2. Kiedy sojusznik Paladyna w promieniu do 10 j. [nie sam Paladyn] odzyskuje Punkty Życia, odzyskuje ich o 1 więcej.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Sojusznik w zasięgu 10 j. odzyskuje o 1 Życia więcej; premia nie obejmuje Paladyna.",
              },
            ],
          },
          grants: [
            {
              kind: "resourceMax",
              resource: "health",
              amount: 2,
            },
          ],
        },
        {
          id: "talent:paladyn:15:aura_poswiecenia",
          kind: "talent",
          name: "Aura Poświęcenia",
          page: 271,
          classId: "class:paladyn",
          level: 15,
          activation: "aktywna",
          fields: {
            Zasięg: "10 j.",
            Odnowienie: "raz na godzinę",
          },
          text: "kiedy któryś członek drużyny w promieniu do 10 jednostek ma otrzymać obrażenia większe, niż jego aktualna wartość życia, zamiast tego może otrzymać je Paladyn (po redukcji przez pancerz) [można użyć raz na godzinę].",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Możesz przejąć obrażenia po redukcji przez Pancerz, jeśli przekroczyłyby aktualne Życie członka drużyny w promieniu 10 j., raz na godzinę.",
              },
            ],
          },
          mechanicsCurated: {
            cost: [],
          },
          mechanics: {
            range: {
              base: 10,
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
      tier: {
        id: "talentTier:paladyn:20",
        kind: "talentTier",
        name: "Poziom 20",
        page: 271,
        classId: "class:paladyn",
        level: 20,
        text: "",
      },
      talents: [
        {
          id: "talent:paladyn:20:ciezar_swiatlosci",
          kind: "talent",
          name: "Ciężar Światłości",
          page: 271,
          classId: "class:paladyn",
          level: 20,
          activation: "pasywna",
          text: "Cios Krzyżowca, Młot Osądu i Konsekracja powodują [[spowolnienie|keyword:spowolnienie_x_y]] (2,1) i zadają 2 punkty obrażeń więcej (1 w przypadku korzystania z 2 broni jednoręcznych).",
          combat: {
            passive: [
              {
                kind: "damage",
                scope: {
                  kind: "ability",
                  abilityId: "ability:pomsta:cios_krzyzowca",
                },
                amount: 2,
              },
              {
                kind: "damage",
                scope: {
                  kind: "ability",
                  abilityId: "ability:pomsta:cios_krzyzowca",
                },
                amount: -1,
                when: [{ kind: "weapon", weapon: "dualWield" }],
              },
              {
                kind: "damage",
                scope: {
                  kind: "ability",
                  abilityId: "ability:pomsta:mlot_osadu",
                },
                amount: 2,
              },
              {
                kind: "damage",
                scope: {
                  kind: "ability",
                  abilityId: "ability:pomsta:mlot_osadu",
                },
                amount: -1,
                when: [{ kind: "weapon", weapon: "dualWield" }],
              },
              {
                kind: "damage",
                scope: {
                  kind: "ability",
                  abilityId: "ability:ochrona:konsekracja",
                },
                amount: 2,
              },
              {
                kind: "damage",
                scope: {
                  kind: "ability",
                  abilityId: "ability:ochrona:konsekracja",
                },
                amount: -1,
                when: [{ kind: "weapon", weapon: "dualWield" }],
              },
              {
                kind: "reminder",
                note: "Cios Krzyżowca, Młot Osądu i Konsekracja nakładają spowolnienie (2,1).",
              },
            ],
          },
        },
        {
          id: "talent:paladyn:20:pieta",
          kind: "talent",
          name: "Pieta",
          page: 271,
          classId: "class:paladyn",
          level: 20,
          activation: "pasywna",
          text: "uzdrowienie nieprzytomnego celu przywraca mu o 4 punkty Życia więcej. Dodatkowo, uzdrowienie nieprzytomnego sojusznika lub wskrzeszenie celu sprawia, że staje się on niewrażliwy na obrażenia do końca kolejnej tury Paladyna – efekt niewrażliwości aktywuje się nie częściej niż raz na godzinę.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Nieprzytomny cel odzyskuje dodatkowe 4 Życia. Wskrzeszony cel lub uleczony nieprzytomny sojusznik jest niewrażliwy na obrażenia do końca twojej kolejnej tury, najwyżej raz na godzinę.",
              },
            ],
          },
        },
        {
          id: "talent:paladyn:20:przytlaczajaca_moc_sprawiedliwosci",
          kind: "talent",
          name: "Przytłaczająca Moc Sprawiedliwości",
          page: 271,
          classId: "class:paladyn",
          level: 20,
          activation: "pasywna",
          text: "jeśli „Pięść Sprawiedliwości” trafi cel, zmniejszy pancerz i odporność na magię celu o 2 na 2 tury oraz zada 2d4+2 obrażeń [[prawdziwych|keyword:prawdziwe]] [Moc Święta].",
          combat: {
            passive: [
              {
                kind: "damage",
                scope: {
                  kind: "ability",
                  abilityId: "ability:pomsta:piesc_sprawiedliwosci",
                },
                amount: "2d4+2",
              },
              {
                kind: "reminder",
                note: "Trafienie Pięścią Sprawiedliwości zadaje te obrażenia jako prawdziwe i obniża Pancerz oraz Odporność na Magię celu o 2 na 2 tury.",
              },
            ],
          },
        },
        {
          id: "talent:paladyn:20:straznik_krolow",
          kind: "talent",
          name: "Strażnik Królów",
          page: 271,
          classId: "class:paladyn",
          level: 20,
          activation: "aktywna",
          text: "kiedy wartość Życia Paladyna znajduje się poniżej 1/3 wartości maksymalnej, może on jako darmową akcję lub reakcję przywołać do swojej pomocy szlachetnego Strażnika Królów. Duch Światłości zstępuje na pole bitwy, zajmując wybraną wolną przestrzeń w zasięgu do 6 j. od Paladyna.\n\nSwoją turę wykonuje on po turach Paladyna, pierwszą z nich po jego najbliższej turze (jeśli Strażnik Królów został przywołany w trakcie tury Paladyna, będzie on mógł wykonać swoją turę dopiero po zakończeniu kolejnej tury Paladyna). Strażnik Królów utrzymuje się przez 1+1/20 SPT tur (Paladyna, do końca ostatniej tury). Może on zostać przywołany maksymalnie 1 raz na dzień.",
          combat: {
            ways: [
              { id: "akcja", label: "Darmowa akcja" },
              { id: "reakcja", label: "Reakcja" },
            ],
            passive: [
              {
                kind: "reminder",
                note: "Poniżej 1/3 maksymalnego Życia możesz przywołać Strażnika do 6 j. na 1+1/20 SPT tur.",
              },
              {
                kind: "reminder",
                note: "Wariant reakcji zużywa akcję reakcji.",
              },
            ],
          },
          mechanicsCurated: {
            cost: [],
            castTime: {
              free: true,
            },
            cooldown: {
              every: 1,
              unit: "day",
            },
          },
        },
      ],
    },
    {
      tier: {
        id: "talentTier:paladyn:25",
        kind: "talentTier",
        name: "Poziom 25",
        page: 271,
        classId: "class:paladyn",
        level: 25,
        text: "",
      },
      talents: [
        {
          id: "talent:paladyn:25:fala_swiatlosci",
          kind: "talent",
          name: "Fala Światłości",
          page: 271,
          classId: "class:paladyn",
          level: 25,
          activation: "pasywna",
          text: "trafienia krytyczne twoich zdolności leczących powodują, że poza głównym celem zaklęcia, uleczony zostanie również wybrany sojusznik w odległości do 5 j. od pierwotnego celu. Dodatkowo szansa na trafienie krytyczne rośnie o 2%.",
          combat: {
            passive: [
              { kind: "critRange", scope: { kind: "all" }, amount: 2 },
              {
                kind: "reminder",
                note: "Krytyczne leczenie obejmuje dodatkowego sojusznika do 5 j. od pierwotnego celu.",
              },
            ],
          },
        },
        {
          id: "talent:paladyn:25:laska_niebios",
          kind: "talent",
          name: "Łaska Niebios",
          page: 271,
          classId: "class:paladyn",
          level: 25,
          activation: "pasywna",
          text: "Święta Ochrona obejmuje teraz swoim działaniem wszystkich sojuszników w zasięgu 5 j., ale sprawia, że można jej użyć tylko raz na dzień, a jej koszt Energii rośnie o 4.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Święta Ochrona obejmuje również wszystkich sojuszników do 5 j.",
              },
              {
                kind: "abilityNote",
                abilityIds: ["ability:swiatlo:swieta_ochrona"],
                note: "można użyć tylko raz na dzień",
              },
            ],
          },
          grants: [
            {
              kind: "modifyAbility",
              abilityId: "ability:swiatlo:swieta_ochrona",
              ops: [{ op: "addCost", resource: "energy", amount: 4 }],
            },
          ],
        },
        {
          id: "talent:paladyn:25:swiatlo_gniewu",
          kind: "talent",
          name: "Światło Gniewu",
          page: 271,
          classId: "class:paladyn",
          level: 25,
          activation: "aktywna",
          fields: {
            "Czas rzucania": "darmowe",
            Zasięg: "10 j.",
          },
          text: "obrażenia zadane przez Ciebie w tej turze leczą wszystkich sojuszników w zasięgu do 10 j. (wartość przed redukcją przez pancerz). Jest to darmowa akcja. Można użyć raz na dzień.",
          combat: {
            effect: {
              kind: "buff",
              duration: { turns: 1 },
              noManualExit: true,
              bonuses: [
                {
                  kind: "reminder",
                  note: "Obrażenia zadane w turze użycia leczą sojuszników w zasięgu 10 j. za wartość przed redukcją przez Pancerz.",
                },
              ],
            },
          },
          mechanicsCurated: {
            cost: [],
          },
          mechanics: {
            range: {
              base: 10,
            },
            castTime: {
              free: true,
            },
            cooldown: {
              every: 1,
              unit: "day",
            },
          },
        },
        {
          id: "talent:paladyn:25:inspirujace_modly",
          kind: "talent",
          name: "Inspirujące Modły",
          page: 271,
          classId: "class:paladyn",
          level: 25,
          activation: "aktywna",
          text: "zwiększasz obrażenia sojuszników w promieniu 7 j. Pierwsza akcja ofensywna, jaką dany sojusznik zada obrażenia (wykonano rzut na obrażenia) w swojej najbliższej turze, zwiększy te obrażenia zwiększone o +5 [W przypadku zdolności „grad”, obrażenia dodawane są tylko przy pierwszej instancji. W przypadku zdolności obejmujących więcej niż 1 cel, wartość bonusu wynosi +3]. Można użyć raz na godzinę.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Sojusznik do 7 j. zadaje w najbliższej turze +5 obrażeń przy pierwszej akcji, która zrani, albo +3 przy wielu celach. W Gradzie bonus obejmuje pierwszą instancję.",
              },
            ],
          },
          fields: {
            Typ: "[[wzmocnienie|keyword:wzmocnienie]]",
            "Czas rzucania": "1 tura",
            Koszt: "1 Punkt Przygotowania",
            Szansa: "pewne",
          },
          mechanics: {
            cost: [
              {
                resource: "preparation",
                amount: 1,
              },
            ],
            castTime: {
              turns: 1,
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
      tier: {
        id: "talentTier:paladyn:5",
        kind: "talentTier",
        name: "Poziom 5",
        page: 271,
        classId: "class:paladyn",
        level: 5,
        text: "",
      },
      talents: [
        {
          id: "talent:paladyn:5:boski_obronca",
          kind: "talent",
          name: "Boski Obrońca",
          page: 271,
          classId: "class:paladyn",
          level: 5,
          activation: "pasywna",
          text: "gdy jeden z twoich towarzyszy traci przytomność lub umiera, zyskujesz do końca walki bonus +1 do Pancerza i +5 do sukcesu wszystkich akcji. Bonus nie kumuluje się.",
          combat: {
            passive: [
              {
                kind: "stat",
                grant: { kind: "armor", amount: 1 },
                when: [
                  { kind: "inFight" },
                  {
                    kind: "judged",
                    note: "Towarzysz stracił przytomność lub umarł w tej walce; nie kumuluje się.",
                  },
                ],
              },
              {
                kind: "chance",
                scope: { kind: "all" },
                amount: 5,
                when: [
                  { kind: "inFight" },
                  {
                    kind: "judged",
                    note: "Towarzysz stracił przytomność lub umarł w tej walce; nie kumuluje się.",
                  },
                ],
              },
            ],
          },
        },
        {
          id: "talent:paladyn:5:kawalerzysta",
          kind: "talent",
          name: "Kawalerzysta",
          page: 271,
          classId: "class:paladyn",
          level: 5,
          activation: "pasywna",
          text: "„Wierzchowiec Krzyżowca” staje się darmową akcją, a jego podstawowy koszt jest obniżony o 2. Śmierć wierzchowca nie uniemożliwia już ponownego użycia tej zdolności na okres do kolejnego wschodu, a jedynie na okres kolejnej godziny.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Po śmierci wierzchowca możesz ponownie użyć Wierzchowca Krzyżowca po godzinie, a nie dopiero po kolejnym wschodzie.",
              },
            ],
          },
          grants: [
            {
              kind: "modifyAbility",
              abilityId: "ability:pomsta:wierzchowiec_krzyzowca",
              ops: [{ op: "addCost", resource: "energy", amount: -2 }],
            },
            {
              kind: "modifyAbility",
              abilityId: "ability:pomsta:wierzchowiec_krzyzowca",
              ops: [
                {
                  op: "setCastTime",
                  castTime: {
                    free: true,
                  },
                },
              ],
              note: "jego podstawowy koszt jest obniżony o 2",
            },
          ],
        },
        {
          id: "talent:paladyn:5:oslepiajace_swiatlo",
          kind: "talent",
          name: "Oślepiające Światło",
          page: 271,
          classId: "class:paladyn",
          level: 5,
          activation: "aktywna",
          text: "oślepiasz wszystkie cele na obszarze (5). Wykonują one darmowy test na [[Koncentrację|skill:koncentracja]]. Jeśli zawiodą, na okres kolejnej tury, ich szansa na sukces wszystkich akcji jest zmniejszona o 20.",
          combat: {},
          fields: {
            Szansa: "UM+10",
            "Czas rzucania": "0,5 tury.",
            Koszt: "2 Energii",
            Zasięg: "6+1/15 PER",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 2,
              },
            ],
            range: {
              base: 6,
              scale: {
                characteristic: "PER",
                add: 1,
                per: 15,
              },
            },
            castTime: {
              turns: 0.5,
            },
          },
        },
        {
          id: "talent:paladyn:5:uderzenie_sprawiedliwosci",
          kind: "talent",
          name: "Uderzenie Sprawiedliwości",
          page: 271,
          classId: "class:paladyn",
          level: 5,
          activation: "pasywna",
          text: "Zmniejsza koszt „Pięści Sprawiedliwości” o 50%. Zmniejsza czas odnowienia „Pięści Sprawiedliwości” do 4 tur (zamiast 5 tur).",
          combat: {
            passive: [
              {
                kind: "abilityNote",
                abilityIds: ["ability:pomsta:piesc_sprawiedliwosci"],
                note: "koszt spada o 50%",
              },
            ],
          },
          grants: [
            {
              kind: "modifyAbility",
              abilityId: "ability:pomsta:piesc_sprawiedliwosci",
              ops: [
                {
                  op: "setCooldown",
                  cooldown: {
                    every: 4,
                    unit: "turn",
                  },
                },
              ],
              note: "Zmniejsza koszt „Pięści Sprawiedliwości” o 50%.",
            },
          ],
        },
      ],
    },
  ],
};

export default data;
