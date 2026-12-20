import type { ClassFile } from "../../src/content.ts";

const data: ClassFile = {
  class: {
    id: "class:lotr",
    kind: "class",
    name: "Łotr",
    page: 52,
    images: [
      {
        src: "/wiki/images/class/lotr.avif",
        page: 52,
        width: 571,
        height: 464,
      },
    ],
    emblem: {
      src: "/wiki/images/classEmblem/lotr.avif",
      page: 282,
      width: 250,
      height: 224,
    },
    text: "Ekwipunek początkowy:\n- 2x sztylet lub miecz dwuręczny lub sztylet + kusza jednoręczna + 30 bełtów\n- 1x Wytrych\n- 1x Lina (20 metrów)\n- prowiant na 4 dni\n\nZdolności:\n- brak\n\nUmiejętności podstawowe: [[Przeszukiwanie|skill:przeszukiwanie]] (1), [[Otwieranie Zamków|skill:otwieranie_zamkow]] (1), [[Kuglarstwo|skill:kuglarstwo]] (1), +5 PU na wybrane umiejętności podstawowe\n\nUmiejętności bitewne: [[Ukrycie|skill:ukrycie]] (1), [[Spostrzegawczość|skill:spostrzegawczosc]] (1), [[Unik|skill:unik]] (1), [[Parada|skill:parada]] (1)\n\nUmiejętności zaawansowane: [[Mistrzostwo Broni Białej|skill:mistrzostwo_broni_bialej]] (1) lub [[Mistrzostwo Broni Strzeleckiej|skill:mistrzostwo_broni_strzeleckiej]] (1) lub [[Sztuka Magiczna|skill:sztuka_magiczna]] (1)",
    fields: {
      "Dostępny typ pancerza": "tkanina, skóra",
      Cechy: "+2 AGY, +2 PER, +2 SPT",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "AGY",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "PER",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "SPT",
        amount: 2,
      },
      {
        kind: "skillRank",
        skillId: "skill:przeszukiwanie",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:otwieranie_zamkow",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:kuglarstwo",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:ukrycie",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:spostrzegawczosc",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:unik",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:parada",
        rank: 1,
      },
      {
        kind: "choice",
        id: "advanced_skill",
        options: [
          {
            id: "mistrzostwo_broni_bialej",
            grants: [
              {
                kind: "skillRank",
                skillId: "skill:mistrzostwo_broni_bialej",
                rank: 1,
              },
            ],
          },
          {
            id: "mistrzostwo_broni_strzeleckiej",
            grants: [
              {
                kind: "skillRank",
                skillId: "skill:mistrzostwo_broni_strzeleckiej",
                rank: 1,
              },
            ],
          },
          {
            id: "sztuka_magiczna",
            grants: [
              {
                kind: "skillRank",
                skillId: "skill:sztuka_magiczna",
                rank: 1,
              },
            ],
          },
        ],
      },
      {
        kind: "points",
        pool: "freeBasicPu",
        amount: 5,
      },
    ],
  },
  talentTiers: [
    {
      tier: {
        id: "talentTier:lotr:5",
        kind: "talentTier",
        name: "Poziom 5",
        page: 291,
        text: "",
        classId: "class:lotr",
        level: 5,
      },
      talents: [
        {
          id: "talent:lotr:5:treningi_sprawnosciowe",
          kind: "talent",
          name: "Treningi sprawnościowe",
          page: 291,
          text: "zwiększa maksymalne Życie o 2, a maksymalną Kondycję o 1. Umiejętności „Atletyka” i „Akrobatyka” rośnie na poziom wyżej (może osiągnąć poziom 3 lub wyższy, mimo ograniczenia minimalnego poziomu).",
          combat: {},
          classId: "class:lotr",
          level: 5,
          activation: "pasywna",
          grants: [
            {
              kind: "skillRankIncrease",
              skillId: "skill:atletyka",
              levels: 1,
            },
            {
              kind: "skillRankIncrease",
              skillId: "skill:akrobatyka",
              levels: 1,
            },
            {
              kind: "resourceMax",
              resource: "health",
              amount: 2,
            },
            {
              kind: "resourceMax",
              resource: "stamina",
              amount: 1,
            },
          ],
        },
        {
          id: "talent:lotr:5:czesty_konsument",
          kind: "talent",
          name: "Częsty Konsument",
          page: 291,
          text: "",
          classId: "class:lotr",
          level: 5,
          activation: "zadanie",
          quest: {
            task: "Wypij 10 Mikstur wytworzonych na drodze Alchemii.",
            reward:
              "Wypicie Mikstury przywraca Ci o 50% więcej Życia i Energii.",
          },
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Wypicie Mikstury przywraca ci o 50% więcej Życia i Energii.",
                when: [{ kind: "judged", note: "Ukończono zadanie." }],
              },
            ],
          },
        },
        {
          id: "talent:lotr:5:dziedzictwo_zlodzieja",
          kind: "talent",
          name: "Dziedzictwo Złodzieja",
          page: 291,
          text: "zwiększa szansę na „Spostrzegawczość” o 5. Otrzymujesz 4 PU do wydania na umiejętności podstawowe, których cechą bazową jest (lub może być) Zręczność, Percepcja lub Żywotność.",
          combat: {
            pending: [
              {
                need: "passive",
                note: "4 PU na umiejętności podstawowe ogranicza się do umiejętności opartych na AGY, PER lub STA.",
              },
            ],
          },
          classId: "class:lotr",
          level: 5,
          activation: "pasywna",
          grants: [
            {
              kind: "skillChance",
              skillId: "skill:spostrzegawczosc",
              amount: 5,
            },
            {
              kind: "points",
              pool: "freeBasicPu",
              amount: 4,
            },
          ],
        },
        {
          id: "talent:lotr:5:patroszacy_strzal",
          kind: "talent",
          name: "Patroszący Strzał",
          page: 291,
          text: "szybki strzał, który zadaje dotkliwe obrażenia fizyczne (nie wpływa na niego odporność na magię). Dzieli limit 2 użyć na turę ze zdolnością „Wypatroszenie”.",
          combat: {
            pending: [
              {
                need: "counter",
                note: "Patroszący Strzał i Wypatroszenie mają wspólny limit 2 użyć na turę.",
              },
            ],
          },
          classId: "class:lotr",
          level: 5,
          activation: "aktywna",
          fields: {
            Typ: "strzał",
            Obrażenia: "1d8+1/20 AGY [fizyczne]",
            Koszt: "4 Energii",
            "Czas rzucania": "darmowe",
            Szansa: "BS + MBS",
            Zasięg: "zasięg strzału podstawowego",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 4,
              },
            ],
            castTime: {
              free: true,
            },
          },
        },
      ],
    },
    {
      tier: {
        id: "talentTier:lotr:10",
        kind: "talentTier",
        name: "Poziom 10",
        page: 291,
        text: "",
        classId: "class:lotr",
        level: 10,
      },
      talents: [
        {
          id: "talent:lotr:10:cichy_ale_zabojczy",
          kind: "talent",
          name: "Cichy, ale zabójczy",
          page: 291,
          text: "umożliwia wykupienie zdolności Kręgu 3 typu „Zabójstwo”. Daje + 5 bonusu szansy na sukces umiejętności typu „Zabójstwo”.",
          combat: {},
          classId: "class:lotr",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:zabojstwo",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:zabojstwo",
              amount: 5,
            },
          ],
        },
        {
          id: "talent:lotr:10:zabojca_cieni",
          kind: "talent",
          name: "Zabójca Cieni",
          page: 291,
          text: "umożliwia wykupienie zdolności Kręgu 3 typu „Mistrzostwo Cieni”. Daje + 5 bonusu szansy na sukces umiejętności typu „Mistrzostwo Cieni”.",
          combat: {},
          classId: "class:lotr",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:mistrzostwo_cieni",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:mistrzostwo_cieni",
              amount: 5,
            },
          ],
        },
        {
          id: "talent:lotr:10:najwiekszy_szermierz_na_calym_azeroth",
          kind: "talent",
          name: "Największy Szermierz na całym Azeroth",
          page: 291,
          text: "umożliwia wykupienie zdolności Kręgu 3 typu „Walka”. Daje + 5 bonusu szansy na sukces umiejętności typu „Walka”.",
          combat: {},
          classId: "class:lotr",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:walka",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:walka",
              amount: 5,
            },
          ],
        },
      ],
    },
    {
      tier: {
        id: "talentTier:lotr:15",
        kind: "talentTier",
        name: "Poziom 15",
        page: 291,
        text: "",
        classId: "class:lotr",
        level: 15,
      },
      talents: [
        {
          id: "talent:lotr:15:mistrz_zasadzki",
          kind: "talent",
          name: "Mistrz zasadzki",
          page: 291,
          text: "na początku każdej walki automatycznie wchodzisz w Ukrycie magiczne. Zwiększa szansę na sukces akcji Ukrycie o 5.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Zaczynasz każdą walkę w Ukryciu magicznym.",
              },
            ],
          },
          classId: "class:lotr",
          level: 15,
          activation: "pasywna",
          grants: [
            {
              kind: "skillChance",
              skillId: "skill:ukrycie",
              amount: 5,
            },
          ],
        },
        {
          id: "talent:lotr:15:szybka_trutka",
          kind: "talent",
          name: "Szybka Trutka",
          page: 291,
          text: "możesz użyć zatrucia broni zapewnianego przez „Trucizny na Bronie” jako akcji darmowej. Efektu tego możesz użyć nie częściej niż 3 razy na minutę. Zyskujesz dodatkowo 1 Punkt Przygotowania.",
          combat: {
            pending: [
              {
                need: "conditionalBonus",
                note: "Zatrucie broni z Trucizn na Bronie może być akcją darmową do 3 razy na minutę.",
              },
            ],
          },
          classId: "class:lotr",
          level: 15,
          activation: "pasywna",
          grants: [
            {
              kind: "resourceMax",
              resource: "preparationPoints",
              amount: 1,
            },
          ],
        },
        {
          id: "talent:lotr:15:popychadlo",
          kind: "talent",
          name: "Popychadło",
          page: 291,
          text: "jeśli atak podstawowy wzmocniony pchnięciem trafi wroga [dużego lub mniejszego], odrzuca go o 1d3 jednostki w tył. Może wywołać to u Ciebie i twoich sojuszników atak okazji. Jeśli wróg trafi w inną istotę lub przeszkodę, otrzyma dodatkowo d4 [[prawdziwych|keyword:prawdziwe]] obrażeń.",
          combat: {},
          classId: "class:lotr",
          level: 15,
          activation: "aktywna",
          mechanicsCurated: {
            cost: [],
          },
        },
        {
          id: "talent:lotr:15:grupowe_ukrycie",
          kind: "talent",
          name: "Grupowe Ukrycie",
          page: 291,
          text: "Ukrycie Łotra może zadziałać też na wszystkich jego sojuszników w zasięgu 3 jednostek. Grupę łatwiej jest wykryć za każdego dodatkowego członka [o 5].",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Ukrycie obejmuje sojuszników do 3 j.; wykrycie jest łatwiejsze o 5 za każdego dodatkowego członka.",
              },
            ],
          },
          classId: "class:lotr",
          level: 15,
          activation: "pasywna",
        },
      ],
    },
    {
      tier: {
        id: "talentTier:lotr:20",
        kind: "talentTier",
        name: "Poziom 20",
        page: 291,
        text: "",
        classId: "class:lotr",
        level: 20,
      },
      talents: [
        {
          id: "talent:lotr:20:nadbieg",
          kind: "talent",
          name: "Nadbieg",
          page: 291,
          text: "daje dodatkowe 0,5 tury w tej turze. Można użyć jako darmowej akcji, raz na turę.",
          combat: {
            pending: [
              { need: "custom", note: "Daje dodatkowe 0,5 tury w tej turze." },
            ],
          },
          classId: "class:lotr",
          level: 20,
          activation: "aktywna",
          fields: {
            Szansa: "pewne",
            Koszt: "4 punkty Kondycji",
            "Czas rzucania": "darmowe",
            Odnowienie: "raz na turę",
          },
          mechanics: {
            cost: [
              {
                resource: "stamina",
                amount: 4,
              },
            ],
            castTime: {
              free: true,
            },
            cooldown: {
              every: 1,
              unit: "turn",
            },
          },
        },
        {
          id: "talent:lotr:20:przewaga",
          kind: "talent",
          name: "Przewaga",
          page: 291,
          text: "zwiększa zasięg akcji „Szarża” o 1. W czasie wykonywania Szarży można rzucić we wroga zdolność „Gwiazdy Cieni”, jednak z modyfikatorem szansy na sukces -10.",
          combat: {
            passive: [
              {
                kind: "chance",
                scope: {
                  kind: "ability",
                  abilityId: "ability:mistrzostwo_cieni:gwiazdy_cieni",
                },
                amount: -10,
                when: [
                  {
                    kind: "judged",
                    note: "Rzucasz Gwiazdy Cieni w czasie Szarży.",
                  },
                ],
              },
              {
                kind: "reminder",
                note: "W czasie Szarży możesz rzucić Gwiazdy Cieni.",
              },
            ],
            pending: [{ need: "passive", note: "Zasięg Szarży rośnie o 1." }],
          },
          classId: "class:lotr",
          level: 20,
          activation: "pasywna",
        },
        {
          id: "talent:lotr:20:pewny_krok_i_reka_na_spluwie",
          kind: "talent",
          name: "Pewny krok i ręka na spluwie",
          page: 291,
          text: "jeśli w przeciągu tury wykonałeś przynajmniej 1 akcję „Ruch”, na jej koniec możesz wyprowadzić pojedynczy strzał podstawowy we wroga w zasięgu.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Jeśli wykonałeś Ruch, na koniec tej tury możesz strzelić raz do wroga w zasięgu.",
              },
            ],
          },
          classId: "class:lotr",
          level: 20,
          activation: "pasywna",
        },
      ],
    },
    {
      tier: {
        id: "talentTier:lotr:25",
        kind: "talentTier",
        name: "Poziom 25",
        page: 291,
        text: "",
        classId: "class:lotr",
        level: 25,
      },
      talents: [
        {
          id: "talent:lotr:25:skupienie_cieni",
          kind: "talent",
          name: "Skupienie Cieni",
          page: 291,
          text: "wejście w „Ukrycie” zmniejsza koszt następnego użycia dowolnej Zdolności o połowę. Zniknięcie staje się akcją darmową, ale jego koszt rośnie do 4 Energii.",
          combat: {
            pending: [
              {
                need: "conditionalBonus",
                note: "Wejście w Ukrycie obniża koszt następnej zdolności o połowę.",
              },
            ],
          },
          grants: [
            {
              kind: "modifyAbility",
              abilityId: "ability:mistrzostwo_cieni:znikniecie",
              ops: [
                { op: "setCastTime", castTime: { free: true } },
                { op: "setCost", resource: "energy", amount: 4 },
              ],
            },
          ],
          classId: "class:lotr",
          level: 25,
          activation: "pasywna",
        },
        {
          id: "talent:lotr:25:brudne_sztuczki",
          kind: "talent",
          name: "Brudne Sztuczki",
          page: 291,
          text: 'usuwa koszt Energii „Garoty” i „Ciosu poniżej pasa". Od teraz te zdolności zadają obrażenia [[prawdziwe|keyword:prawdziwe]].',
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Garota i Cios poniżej pasa zadają obrażenia prawdziwe.",
              },
            ],
          },
          classId: "class:lotr",
          level: 25,
          activation: "pasywna",
          grants: [
            {
              kind: "modifyAbility",
              abilityId: "ability:zabojstwo:garota",
              ops: [
                {
                  op: "setCost",
                  resource: "energy",
                  amount: 0,
                },
              ],
              note: "Od teraz te zdolności zadają obrażenia prawdziwe.",
            },
            {
              kind: "modifyAbility",
              abilityId: "ability:zabojstwo:cios_ponizej_pasa",
              ops: [
                {
                  op: "setCost",
                  resource: "energy",
                  amount: 0,
                },
              ],
              note: "Od teraz te zdolności zadają obrażenia prawdziwe.",
            },
          ],
        },
        {
          id: "talent:lotr:25:mistrz_uderzenia",
          kind: "talent",
          name: "Mistrz Uderzenia",
          page: 291,
          text: "kiedy wyprowadzasz akcje ofensywne przeciwko celowi, który nie wykonał jeszcze żadnych akcji w tej turze, szansa na trafienie krytyczne tych akcji jest większa o 7%.",
          combat: {
            passive: [
              {
                kind: "critRange",
                scope: { kind: "all" },
                amount: 7,
                when: [
                  {
                    kind: "judged",
                    note: "Akcja ofensywna przeciw celowi, który nie wykonał jeszcze żadnej akcji w tej turze.",
                  },
                ],
              },
            ],
          },
          classId: "class:lotr",
          level: 25,
          activation: "pasywna",
        },
        {
          id: "talent:lotr:25:komfort_przede_wszystkim",
          kind: "talent",
          name: "Komfort przede wszystkim",
          page: 291,
          text: "jeśli w promieniu 8 jednostek nie znajduje się żaden przeciwnik, na koniec tury otrzymujesz dodatkowy ładunek na rzecz zdolności „Kombinacja” lub „Zabójcza Kombinacja”. Ładunki nie generują się, jeżeli w ciągu ostatnich 6 tur nie zadałeś żadnych obrażeń. Ładunki zanikają w tempie 1 na minutę poza walką.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Na koniec tury dodaj 1 ładunek Kombinacji lub Zabójczej Kombinacji, jeśli w promieniu 8 j. nie ma przeciwnika, a ty zadałeś obrażenia w ostatnich 6 turach. Poza walką ubywa 1 ładunek na minutę.",
              },
            ],
          },
          classId: "class:lotr",
          level: 25,
          activation: "pasywna",
        },
      ],
    },
  ],
};

export default data;
