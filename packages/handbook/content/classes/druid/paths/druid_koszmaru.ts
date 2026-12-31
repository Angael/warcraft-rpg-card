import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:druid:druid_koszmaru",
    kind: "classPath",
    name: "Druid Koszmaru",
    page: 132,
    images: [
      {
        src: "/wiki/images/classPath/druid_druid_koszmaru.avif",
        page: 132,
        width: 540,
        height: 434,
      },
      {
        src: "/wiki/images/classPath/druid_druid_koszmaru_02.avif",
        page: 132,
        width: 578,
        height: 388,
      },
    ],
    text: "",
    classId: "class:druid",
  },
  levels: [
    {
      level: {
        id: "pathLevel:druid:druid_koszmaru:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 132,
        text: "",
        classPathId: "classPath:druid:druid_koszmaru",
        level: 1,
      },
      options: [
        {
          id: "pathOption:druid:druid_koszmaru:1:posel_koszmaru",
          kind: "pathOption",
          name: "Poseł Koszmaru",
          page: 132,
          text: "wszystkie obrażenia jakie zadajesz są zwiększone o 1/33 Szaleństwa. Na poziomach 10 i 20 wybierasz efekt Ewolucji z tabeli.",
          classPathId: "classPath:druid:druid_koszmaru",
          level: 1,
          refs: ["table:tabela_ewolucji"],
        },
        {
          id: "pathOption:druid:druid_koszmaru:1:koszmarne_odbicie",
          kind: "pathOption",
          name: "Koszmarne Odbicie",
          page: 132,
          text: "możesz wykonać nadliczbową akcję reakcji. Skorzystanie z tego efektu generuje jednak Druidowi 1d6 punktów Szaleństwa. Można użyć maksymalnie raz na turę.",
          classPathId: "classPath:druid:druid_koszmaru",
          level: 1,
          mechanics: {
            cooldown: {
              every: 1,
              unit: "turn",
            },
          },
        },
        {
          id: "pathOption:druid:druid_koszmaru:1:wykrzywienie_natury",
          kind: "pathOption",
          name: "Wykrzywienie Natury",
          page: 132,
          text: "jeśli postać posiada przynajmniej 50 punktów Szaleństwa, może skażać otaczającą naturę.\n\nW miejscach, gdzie używasz wiele magii, rośliny zaczynają chorować, przybierać nienaturalne kształty, a zwierzęta szaleją – wszystkie istoty nie będące sojusznikami Druida zyskują na takim obszarze karę -10 do UM, jak również wartość ich uzdrowień maleje o 1. Czas wymagany do skażenia zależy od obszaru i jest określany przez Mistrza Gry, jednak najczęściej jest bliski 1 godziny.",
          classPathId: "classPath:druid:druid_koszmaru",
          level: 1,
        },
        {
          id: "pathOption:druid:druid_koszmaru:1:3_sta_1_odpornosci_na_magie",
          kind: "pathOption",
          name: "+3 STA, +1 Odporności na Magię",
          page: 132,
          text: "+3 STA, +1 [[Odporności na Magię|keyword:odpornosc_na_magie]]",
          classPathId: "classPath:druid:druid_koszmaru",
          level: 1,
          grants: [
            { kind: "derivedStat", stat: "resistance", amount: 1 },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 3,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:druid_koszmaru:6",
        kind: "pathLevel",
        name: "Poziom 6",
        page: 132,
        text: "",
        classPathId: "classPath:druid:druid_koszmaru",
        level: 6,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:druid_koszmaru:6:mroczna_strona_cyklu",
          kind: "pathOption",
          name: "Mroczna Strona Cyklu",
          page: 132,
          text: "daje Druidowi dostęp do zdolności 1. i 2. Kręgu z księgi Cieni Kapłana. Możesz za darmo wykupić 2 zdolności pierwszego Kręgu z tej księgi. Na poziomie 15-tym zyskujesz dostęp do kręgu trzeciego tej księgi.",
          classPathId: "classPath:druid:druid_koszmaru",
          level: 6,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:cien",
              maxCircle: 2,
            },
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:cien",
              circle: 3,
              when: {
                level: 15,
              },
            },
          ],
        },
        {
          id: "pathOption:druid:druid_koszmaru:6:druga_strona",
          kind: "pathOption",
          name: "Druga Strona",
          page: 132,
          text: "daje Druidowi możliwość wykupywania zdolności zawartych w Zakazanej Księdze Nekromancji. Otrzymujesz zdolność „Kolekcjoner Dusz” z tejże księgi.",
          classPathId: "classPath:druid:druid_koszmaru",
          level: 6,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:zakazana_ksiega_nekromancji:kolekcjoner_dusz",
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:druid_koszmaru:11",
        kind: "pathLevel",
        name: "Poziom 11",
        page: 132,
        text: "",
        classPathId: "classPath:druid:druid_koszmaru",
        level: 11,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:druid_koszmaru:11:tarcza_zgnilizny",
          kind: "pathOption",
          name: "Tarcza Zgnilizny",
          grants: [
            { kind: "derivedStat", stat: "blockChance", amount: 15, more: 15 },
          ],
          page: 132,
          text: "otacza Cię rój plugawego robactwa. Zyskujesz 15% szansy na blok wszystkich przychodzących obrażeń. Można zablokować [z sukcesem] 3 akcje na godzinę.",
          classPathId: "classPath:druid:druid_koszmaru",
          level: 11,
        },
        {
          id: "pathOption:druid:druid_koszmaru:11:korzenie_koszmarow",
          kind: "pathOption",
          name: "Korzenie Koszmarów",
          page: 132,
          text: "za każdym razem, kiedy ograniczasz kontrolę wroga, twoja kolejna zdolność będzie mogła zadać obrażenia krytyczne. Zwiększa szansę na trafienie krytyczne o 3%.",
          classPathId: "classPath:druid:druid_koszmaru",
          level: 11,
          grants: [{ kind: "derivedStat", stat: "criticalChance", amount: 3 }],
        },
        {
          id: "pathOption:druid:druid_koszmaru:11:kosa_spaczonego_snu",
          kind: "pathOption",
          name: "Kosa Spaczonego Snu",
          page: 132,
          text: "kiedy wykonasz rzut na szansę ataku podst. o wartości 11, 22, 33, 44, 55, 66, 77, 88 lub 99, trafienie liczy się jako krytyczne – jeśli atak normalnie mieściłby się w zakresie traf. kryt., wtedy akcja zadaje 200% obrażeń [zamiast 150%]. Atak w zakresie 99% nie liczy się jako pewna porażka ani nie generuje efektów pecha.",
          classPathId: "classPath:druid:druid_koszmaru",
          level: 11,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:druid_koszmaru:15",
        kind: "pathLevel",
        name: "Poziom 15",
        page: 132,
        text: "",
        classPathId: "classPath:druid:druid_koszmaru",
        level: 15,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:druid_koszmaru:15:cialo_koszmarow",
          kind: "pathOption",
          name: "Ciało Koszmarów",
          page: 132,
          text: "ciało Druida może stać się amalgamatem posiadanych form, co pozwala mu korzystać z części ich bonusów w bazowej formie. Możesz korzystać z 1 bonusu na raz [wymaga posiadania danej formy jako wykupionej].\n- Forma Niedźwiedzia: +4 Życia, +1 Pancerza\n- Forma Kota: obrażenia ataków podstawowych rosną o +1/20 AGY, +5 szansy na „Unik”\n- Forma Morsa: +6 Życia, +2/+3/+5 do ruchu w wodzie, -1/-2/-3 do ruchu na lądzie\n- Forma Wrony: zwiększa UM o 5, a obrażenia zdolności o 1. Zwiększa zasięg skoków (w dal o 3, a wzwyż o 2).\n- Forma Jelenia: +1/+2/+3 do ruchów (na lądzie), zwiększa obrażenia szarży o 1d4\n\nAktywacja „Ciała Koszmarów” jest akcją darmową o koszcie 1 Punku Przygotowania i trwa do godziny. Użycie zwierzęcej formy przerywa bonus (poza wejściem w formę odpowiadającą bonusowi – wtedy po wyjściu z niej, bonus pozostaje).\n\nPodczas gdy bonus jest aktywny, postać zyskuje +10 do testów na „Zastraszanie & Przesłuchiwanie”. Zapewnia postaci +1 [[Punkt Przygotowania|keyword:punkty_przygotowania]].",
          fields: {
            "Czas rzucania": "darmowe",
            Koszt: "1 Punkt Przygotowania",
          },
          classPathId: "classPath:druid:druid_koszmaru",
          level: 15,
          grants: [
            {
              kind: "resourceMax",
              resource: "preparationPoints",
              amount: 1,
            },
            {
              kind: "skillChance",
              skillId: "skill:zastraszanie_przesluchiwanie",
              amount: 10,
              when: {
                active: "pathOption:druid:druid_koszmaru:15:cialo_koszmarow",
              },
            },
          ],
          mechanics: {
            cost: [
              {
                resource: "preparation",
                amount: 1,
              },
            ],
            castTime: {
              free: true,
            },
          },
        },
        {
          id: "pathOption:druid:druid_koszmaru:15:oszalaly_drzewiec",
          kind: "pathOption",
          name: "Oszalały Drzewiec",
          page: 132,
          text: "otrzymujesz talent „Drzewiec”. Jeśli dodatkowo wybierasz ten talent, twoje Drzewce zostają wzmocnione: ich czas przywołania rośnie o 2 tury; zasięg szarży rośnie o 2, a jej obrażenia o 1d4; a trafienia w zakresie 01-10 wywołują [[Spętanie|keyword:spetanie]] celu przy zadaniu obrażeń.",
          classPathId: "classPath:druid:druid_koszmaru",
          level: 15,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:druid_koszmaru:18",
        kind: "pathLevel",
        name: "Poziom 18",
        page: 132,
        text: "",
        classPathId: "classPath:druid:druid_koszmaru",
        level: 18,
      },
      options: [
        {
          id: "pathOption:druid:druid_koszmaru:18:oko_koszmaru",
          kind: "pathOption",
          name: "Oko Koszmaru",
          grants: [
            {
              kind: "resourceMax",
              resource: "energy",
              amount: 0,
              per: { of: "madness", every: 25 },
            },
          ],
          page: 132,
          text: "jeśli posiadasz ponad 90 punktów Szaleństwa, możesz wywołać u wszystkich istot w promieniu 10+1/20 SPT test na [[Strach|keyword:strach_x]] (10). Można użyć 2 razy na dzień, jako darmowej akcji. Dodatkowo twoja Energia rośnie o 1/25 Szaleństwa.",
          fields: {
            "Czas rzucania": "darmowe",
            Odnowienie: "2 razy na dzień",
          },
          classPathId: "classPath:druid:druid_koszmaru",
          level: 18,
          mechanics: {
            castTime: {
              free: true,
            },
          },
        },
        {
          id: "pathOption:druid:druid_koszmaru:18:skraj_poczytalnosci",
          kind: "pathOption",
          name: "Skraj Poczytalności",
          page: 132,
          text: "kiedy poziom Szaleństwa osiągnie Próg Obłędu, nie zyskujesz już efektu „Obłęd”. Twoje Szaleństwo nie może zwiększyć się powyżej tego poziomu. Zamiast tego, za każdym razem, kiedy masz otrzymać punkty Szaleństwa, wykonujesz Trudny Test na Szaleństwo. Jeśli go zdasz, otrzymasz 1 punkt [[prawdziwych|keyword:prawdziwe]] obrażeń za każdy nadliczbowy punkt Szaleństwa. Jeśli nie zdasz natomiast tego testu, szansa na sukces wszystkich akcji do końca dnia spada o 5 [kumuluje się].",
          classPathId: "classPath:druid:druid_koszmaru",
          level: 18,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
