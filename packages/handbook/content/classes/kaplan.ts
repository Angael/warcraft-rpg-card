import type { ClassFile } from "../../src/content.ts";

const data: ClassFile = {
  class: {
    id: "class:kaplan",
    kind: "class",
    name: "Kapłan",
    page: 53,
    images: [
      {
        src: "/wiki/images/class/kaplan.avif",
        page: 53,
        width: 612,
        height: 459,
      },
    ],
    emblem: {
      src: "/wiki/images/classEmblem/kaplan.avif",
      page: 292,
      width: 400,
      height: 333,
    },
    text: "Ekwipunek początkowy:\n- Kostur\n- Święty wisiorek [naszyjnik] (+3 losowa cecha, 0,25 j.)\n- 4x Pochodnia\n- prowiant na 4 dni\n\nZdolności:\n- „Uzdrowienie” (aktywna) lub „Uderzenie Umysłu” (aktywna)\n- „Słowo Mocy: Tarcza” (aktywna)\n\nUmiejętności podstawowe: [[Przekonywanie & Dyplomacja|skill:przekonywanie_dyplomacja]] (1), [[Mistycyzm|skill:mistycyzm]] (1), [[Pierwsza Pomoc & Medycyna|skill:pierwsza_pomoc_medycyna]] (1), +3 PU na wybrane umiejętności podstawowe\n\nUmiejętności bitewne:\n\n[[Wyczucie Aury|skill:wyczucie_aury]] (1), [[Koncentracja|skill:koncentracja]] (1)\n\nUmiejętności zaawansowane:\n\n[[Sztuka Magiczna|skill:sztuka_magiczna]] (1 i 2)",
    fields: {
      "Dostępny typ pancerza": "tkanina",
      Cechy: "+4 SPT, +2 CHA",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "SPT",
        amount: 4,
      },
      {
        kind: "characteristic",
        stat: "CHA",
        amount: 2,
      },
      {
        kind: "skillRank",
        skillId: "skill:przekonywanie_dyplomacja",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:mistycyzm",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:pierwsza_pomoc_medycyna",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:wyczucie_aury",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:koncentracja",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:sztuka_magiczna",
        rank: 2,
      },
      {
        kind: "choice",
        id: "starter_ability",
        options: [
          {
            id: "uzdrowienie",
            grants: [
              {
                kind: "ability",
                abilityId: "ability:swiatlo_kaplana:uzdrowienie",
              },
            ],
          },
          {
            id: "uderzenie_umyslu",
            grants: [
              {
                kind: "ability",
                abilityId: "ability:cien:uderzenie_umyslu",
              },
            ],
          },
        ],
      },
      {
        kind: "ability",
        abilityId: "ability:dyscyplina:slowo_mocy_tarcza",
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
        id: "talentTier:kaplan:10_2",
        kind: "talentTier",
        name: "Poziom 10",
        page: 304,
        text: "",
        classId: "class:kaplan",
        level: 10,
      },
      talents: [
        {
          id: "talent:kaplan:10:objecia_cieni",
          kind: "talent",
          name: "Objęcia Cieni",
          page: 304,
          text: "„Objęcia Cieni” (pasywna) – pozwala na wykupienie zdolności kręgu 3 typu „Cień”. Zdolności tego typu mają +5 szansy na sukces.",
          combat: {},
          classId: "class:kaplan",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:cien",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:cien",
              amount: 5,
            },
          ],
        },
        {
          id: "talent:kaplan:10:sluzba_dyscyplinarna",
          kind: "talent",
          name: "Służba dyscyplinarna",
          page: 304,
          text: "„Służba dyscyplinarna” (pasywna) – pozwala na wykupienie zdolności kręgu 3 typu „Dyscyplina”. Zdolności tego typu mają +5 szansy na sukces.",
          combat: {},
          classId: "class:kaplan",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:dyscyplina",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:dyscyplina",
              amount: 5,
            },
          ],
        },
        {
          id: "talent:kaplan:10:zawierzenie_swiatlu",
          kind: "talent",
          name: "Zawierzenie Światłu",
          page: 304,
          text: "„Zawierzenie Światłu” (pasywna) – pozwala na wykupienie zdolności kręgu 3 typu „Światło”. Zdolności typu „Światło” mają +5 szansy na sukces.",
          combat: {},
          classId: "class:kaplan",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:swiatlo_kaplana",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:swiatlo_kaplana",
              amount: 5,
            },
          ],
        },
      ],
    },
    {
      tier: {
        id: "talentTier:kaplan:15_2",
        kind: "talentTier",
        name: "Poziom 15",
        page: 304,
        text: "",
        classId: "class:kaplan",
        level: 15,
      },
      talents: [
        {
          id: "talent:kaplan:15:ogien_krzyzowy",
          kind: "talent",
          name: "Ogień Krzyżowy",
          page: 304,
          text: "„Ogień Krzyżowy” (pasywna) – jeśli „Krzyż Płomieni” zada obrażenia przynajmniej 3 wrogom, aktywuje się on ponownie na tej samej lokacji. Efekt może wystąpić raz na turę. Zwiększa obrażenia „Krzyża Płomieni” o +1.",
          combat: {
            passive: [
              {
                kind: "damage",
                scope: {
                  kind: "ability",
                  abilityId: "ability:dyscyplina:krzyz_plomieni",
                },
                amount: 1,
              },
              {
                kind: "reminder",
                note: "Jeśli Krzyż Płomieni zrani co najmniej 3 wrogów, powtórz go w tym samym miejscu, raz na turę.",
              },
            ],
          },
          classId: "class:kaplan",
          level: 15,
          activation: "pasywna",
        },
        {
          id: "talent:kaplan:15:pospiech_ku_dobremu",
          kind: "talent",
          name: "Pośpiech ku dobremu",
          page: 304,
          text: "„Pośpiech ku dobremu” (pasywna) – zwiększa Szybkość Kapłana o 3. Po wykonaniu akcji „Bieg” lub „Szarża” możesz wykonać jako akcję darmową zdolność leczącą o czasie rzucania do 0,5 tury, o ile cel ma połowę Maksymalnych punktów Życia lub mniej.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Po Biegu lub Szarży możesz jako akcję darmową rzucić zaklęcie leczące o czasie do 0,5 tury na cel z najwyżej połową Życia.",
              },
            ],
          },
          classId: "class:kaplan",
          level: 15,
          activation: "pasywna",
          grants: [
            {
              kind: "speed",
              amount: 3,
            },
          ],
        },
        {
          id: "talent:kaplan:15:strefa_komfortu",
          kind: "talent",
          name: "Strefa komfortu",
          page: 304,
          text: "„Strefa komfortu” (pasywna) – jeśli w promieniu 7 jednostek nie ma żadnego widocznego wroga, na początku tury otrzymujesz 2 punkty [[Osłony|keyword:oslona]]. Kumuluje się do maksymalnie 6 punktów.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Na początku tury otrzymujesz 2 Osłony, maksymalnie 6, jeśli w promieniu 7 j. nie ma widocznego wroga.",
              },
            ],
          },
          classId: "class:kaplan",
          level: 15,
          activation: "pasywna",
        },
        {
          id: "talent:kaplan:15:zmyslona_kradziez",
          kind: "talent",
          name: "Zmyślona kradzież",
          page: 304,
          text: "„Zmyślona kradzież” (pasywna) – można użyć „Kradzieży Myśli” w celu zmiany pamięci celu. Nie jest to zdolność bitewna, gdyż wymaga to dokładności i pełnej koncentracji. Cel musi być przytomny, ale unieruchomiony. Cel nie będzie pamiętał faktu użycia na nim „Kradzieży Myśli”. Zwiększa Szaleństwo celu o 1d4.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Poza walką możesz zmienić pamięć przytomnego, unieruchomionego celu Kradzieżą Myśli; cel nie pamięta użycia i zyskuje 1d4 Szaleństwa.",
              },
            ],
          },
          classId: "class:kaplan",
          level: 15,
          activation: "pasywna",
        },
      ],
    },
    {
      tier: {
        id: "talentTier:kaplan:20_2",
        kind: "talentTier",
        name: "Poziom 20",
        page: 304,
        text: "",
        classId: "class:kaplan",
        level: 20,
      },
      talents: [
        {
          id: "talent:kaplan:20:bariera_skupienia",
          kind: "talent",
          name: "Bariera Skupienia",
          page: 304,
          text: "„Bariera Skupienia” (aktywna) – możesz użyć tej akcji, aby zablokować nadchodzący cios swoją mocą. Można blokować ataki, strzały i zdolności (poza natychmiastowymi)",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Barierą zablokujesz ataki, strzały i zdolności inne niż natychmiastowe; Osłona wynosi 1d12+1/10 SPT.",
              },
            ],
          },
          classId: "class:kaplan",
          level: 20,
          activation: "aktywna",
          fields: {
            Typ: "[[reakcja|keyword:reakcja_2]], [[osłona|keyword:oslona]]",
            Osłona: "1d12+1/10 SPT.",
            Koszt: "4 Energii.",
            Szansa: "UM-20",
          },
          mechanicsCurated: {
            castTime: {
              free: true,
            },
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 4,
              },
            ],
          },
        },
        {
          id: "talent:kaplan:20:bez_ograniczen",
          kind: "talent",
          name: "Bez ograniczeń",
          page: 304,
          text: "„Bez ograniczeń” (pasywna) – jeżeli w ciągu 2 tur użyjesz zarówno zdolności typu „Światło” i typu „Cień”, w trzeciej turze możesz rzucić zdolność typu „Dyscyplina” jako akcję darmową. Darmowa akcja może się aktywować maksymalnie raz na 3 tury.",
          combat: {
            pending: [
              {
                need: "conditionalBonus",
                note: "Po użyciu Światła i Cienia w ciągu 2 tur, w trzeciej turze jedna Dyscyplina jest darmową akcją. Najwyżej raz na 3 tury.",
              },
            ],
          },
          classId: "class:kaplan",
          level: 20,
          activation: "pasywna",
        },
        {
          id: "talent:kaplan:20:grom_z_jasnego_nieba",
          kind: "talent",
          name: "Grom z jasnego nieba",
          page: 304,
          text: "",
          classId: "class:kaplan",
          level: 20,
          activation: "zadanie",
          quest: {
            task: "Zadaj 20 punktów obrażeń pojedynczym użyciem zdolności „Porażenie”.",
            reward:
              "„Porażenie” zadaje teraz obrażenia [[prawdziwe|keyword:prawdziwe]]. Zmniejsza czas rzucania „Porażenia” do 0,5 tury.",
          },
          combat: {
            passive: [
              {
                kind: "castTime",
                scope: {
                  kind: "ability",
                  abilityId: "ability:swiatlo_kaplana:porazenie",
                },
                castTime: { turns: 0.5 },
                when: [{ kind: "judged", note: "Ukończono zadanie." }],
              },
              {
                kind: "reminder",
                note: "Porażenie zadaje obrażenia prawdziwe.",
                when: [{ kind: "judged", note: "Ukończono zadanie." }],
              },
            ],
          },
        },
        {
          id: "talent:kaplan:20:synergia_swiatla_i_mocy",
          kind: "talent",
          name: "Synergia Światła i Mocy",
          page: 304,
          text: "„Synergia Światła i Mocy” (pasywna) – nadmiar leczenia jakie wyprowadzasz zostaje przekształcony w [[osłonę|keyword:oslona]], która utrzymuje się przez 2 tury (licząc od kolejnej tury celu, do końca ostatniej tury). Trafienia krytyczne mogą teraz zwiększać skuteczność twoich zaklęć leczących.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Nadmiar leczenia zmienia się w Osłonę celu na 2 jego tury, od kolejnej.",
              },
              {
                kind: "reminder",
                note: "Trafienia krytyczne mogą zwiększać skuteczność twoich zaklęć leczących.",
              },
            ],
          },
          classId: "class:kaplan",
          level: 20,
          activation: "pasywna",
        },
      ],
    },
    {
      tier: {
        id: "talentTier:kaplan:25_2",
        kind: "talentTier",
        name: "Poziom 25",
        page: 304,
        text: "",
        classId: "class:kaplan",
        level: 25,
      },
      talents: [
        {
          id: "talent:kaplan:25:apostol_konca",
          kind: "talent",
          name: "Apostoł Końca",
          page: 304,
          text: "„Apostoł Końca” (pasywna) – jeśli walka trwa dłużej niż 5 tur, zyskujesz dodatkowe 0,5 tury w turze.",
          combat: {
            pending: [
              {
                need: "conditionalBonus",
                note: "W walce trwającej dłużej niż 5 tur zyskujesz dodatkowe 0,5 tury w turze.",
              },
            ],
          },
          classId: "class:kaplan",
          level: 25,
          activation: "pasywna",
        },
        {
          id: "talent:kaplan:25:chron_mnie_swiatlosci",
          kind: "talent",
          name: "Chroń mnie, Światłości!",
          page: 304,
          text: "„Chroń mnie, Światłości!” (pasywna) – kiedy któryś z sojuszników traci przytomność, zyskujesz dodatkowe 0,5 tury w swojej następnej turze (efekt może aktywować się nie częściej, niż raz na sojusznika na godzinę). Dodatkowo, twoje następne zaklęcie leczące (jeśli jest skierowane w kierunku tego nieprzytomnego celu), kosztuje o 1 Energii mniej, jak również automatycznie przywróci maksymalną możliwą wartość uzdrowienia.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Utrata przytomności sojusznika daje ci +0,5 tury w następnej turze (raz na sojusznika na godzinę); następne leczenie tego celu kosztuje o 1 Energii mniej i leczy za maksymalną wartość.",
              },
            ],
          },
          classId: "class:kaplan",
          level: 25,
          activation: "pasywna",
        },
        {
          id: "talent:kaplan:25:skraj_szalenstwa",
          kind: "talent",
          name: "Skraj Szaleństwa",
          page: 304,
          text: "„Skraj Szaleństwa” (pasywna) – kiedy twoja Energia spadnie poniżej 25% wartości Maksymalnej, twoje zdolności ofensywne mogą zadawać obrażenia krytyczne. Szansa na trafienie krytyczne wobec tych zdolności liczy się jako 33%.",
          combat: {
            pending: [
              {
                need: "conditionalBonus",
                note: "Poniżej 25% maksymalnej Energii zdolności ofensywne mogą trafiać krytycznie z szansą 33%.",
              },
            ],
          },
          classId: "class:kaplan",
          level: 25,
          activation: "pasywna",
        },
        {
          id: "talent:kaplan:25:wielki_wybuch",
          kind: "talent",
          name: "Wielki Wybuch",
          page: 304,
          text: "„Wielki Wybuch” (aktywna) – posyła na obszar zarówno Energie Mroku, jak i Światła, które w kontakcie tworzą eksplozję. Można użyć raz na 1+1/10 SPT razy dziennie. Liczy się jako zdolność zarówno z Ksiąg Światła, Dyscypliny, jak i Cienia.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Wielki Wybuch należy do Ksiąg Światła, Dyscypliny i Cienia.",
              },
            ],
            pending: [
              {
                need: "usesPerDay",
                note: "Możesz użyć 1+1/10 SPT razy dziennie.",
              },
            ],
          },
          classId: "class:kaplan",
          level: 25,
          activation: "aktywna",
          fields: {
            Typ: "[[natychmiastowe|keyword:natychmiastowe]], obszarowe(5), [[spowolnienie|keyword:spowolnienie_x_y]] (1,2)",
            Obrażenia: "1d12+1/10 SPT",
            "Czas rzucania": "1 tura",
            Szansa: "pewne",
            Koszt: "4 Energii",
            Odnowienie: "1+1/10 SPT razy dziennie",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 4,
              },
            ],
            castTime: {
              turns: 1,
            },
          },
        },
      ],
    },
    {
      tier: {
        id: "talentTier:kaplan:5_2",
        kind: "talentTier",
        name: "Poziom 5",
        page: 304,
        text: "",
        classId: "class:kaplan",
        level: 5,
      },
      talents: [
        {
          id: "talent:kaplan:5:energia_z_pustki",
          kind: "talent",
          name: "Energia z pustki",
          page: 304,
          text: "„Energia z pustki” (pasywna) – możesz używać zdolności bez kosztu Energii. Zamiast tego generujesz ilość punktów Szaleństwa o wartości kosztu Energii zdolności.",
          combat: {
            pending: [
              {
                need: "waysOfUse",
                note: "Zamiast płacić Energią za zdolność, możesz dodać Szaleństwo równe temu kosztowi.",
              },
            ],
          },
          classId: "class:kaplan",
          level: 5,
          activation: "pasywna",
        },
        {
          id: "talent:kaplan:5:swiety_pospiech",
          kind: "talent",
          name: "Święty pośpiech",
          page: 304,
          text: "„Święty pośpiech” (pasywna) – cel objęty działaniem „Słowa Mocy: Tarcza” lub „Słowa Mocy: Bariera” otrzymuje bonus do ruchów +1/+2/+3 (na czas działania [[osłony|keyword:oslona]]).",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Słowo Mocy: Tarcza i Słowo Mocy: Bariera dają celowi +1/+2/+3 do ruchów na czas Osłony.",
              },
            ],
          },
          classId: "class:kaplan",
          level: 5,
          activation: "pasywna",
        },
        {
          id: "talent:kaplan:5:ukoronowanie_wiary",
          kind: "talent",
          name: "Ukoronowanie wiary",
          page: 304,
          text: "„Ukoronowanie wiary” (pasywna)– Zwiększa Życie, Energię, Maksymalne Obciążenie, Kondycję i Szybkość o 1.",
          combat: {},
          classId: "class:kaplan",
          level: 5,
          activation: "pasywna",
          grants: [
            {
              kind: "resourceMax",
              resource: "health",
              amount: 1,
            },
            {
              kind: "resourceMax",
              resource: "energy",
              amount: 1,
            },
            {
              kind: "resourceMax",
              resource: "stamina",
              amount: 1,
            },
            {
              kind: "speed",
              amount: 1,
            },
            { kind: "derivedStat", stat: "carryCapacity", amount: 1 },
          ],
        },
        {
          id: "talent:kaplan:5:wiara_moja_tarcza",
          kind: "talent",
          name: "Wiara moją tarczą!",
          page: 304,
          text: "„Wiara moją tarczą!” (pasywna) – wartość Pancerza spada o 0,5, ale zwiększa Odporność na Magię o 2.",
          combat: {
            pending: [
              {
                need: "passive",
                note: "Pancerz spada o 0,5 (ułamek, poza grantami Pancerza).",
              },
            ],
          },
          classId: "class:kaplan",
          level: 5,
          activation: "pasywna",
          grants: [{ kind: "derivedStat", stat: "magicResistance", amount: 2 }],
        },
      ],
    },
  ],
};

export default data;
