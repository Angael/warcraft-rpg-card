import type { LeftoversFile } from "../src/content.ts";

const data: LeftoversFile = {
  entries: [
    {
      id: "talentTier:krwowego_kultysty:5",
      kind: "talentTier",
      name: "Poziom 5",
      page: 419,
      text: "",
      level: 5,
      classId: "class:krwowego_kultysty",
    },
    {
      id: "talent:krwowego_kultysty:5:talizman_krwi",
      kind: "talent",
      name: "Talizman Krwi",
      page: 419,
      parentId: "talentTier:krwowego_kultysty:5",
      text: "jeśli trzymasz w drugiej dłoni przedmiot magiczny do tego przeznaczony (nie broń), otrzymujesz +1 obrażeń [[ataków podstawowych|keyword:atak_podstawowy]] oraz +3 do szansy powodzenia akcji reakcji oraz zasięg twoich ruchów wzrasta o +1/+1/+2.",
      classId: "class:krwowego_kultysty",
      level: 5,
      activation: "pasywna",
    },
    {
      id: "talent:krwowego_kultysty:5:pole_krwi",
      kind: "talent",
      name: "Pole Krwi",
      page: 419,
      parentId: "talentTier:krwowego_kultysty:5",
      text: "na obszarze (5) pojawia się tafla krwi o głębokości około 30 cm. Tafla utrzymuje się 3 tury. Wszystkie istoty na tym obszarze zostają spętane. Jeśli [[spętanie|keyword:spetanie]] zostanie przerwane przed swoim normalnym czasem, istoty otrzymają [[obrażenia w czasie|keyword:obrazenia_w_czasie_x]], zadające 1 obrażeń [[prawdziwych|keyword:prawdziwe]] na początku 2 ich kolejnych tur. Ogromne cele nie zostają spętane, a zamiast tego otrzymują [[spowolnienie|keyword:spowolnienie_x_y]] (3,1).",
      classId: "class:krwowego_kultysty",
      level: 5,
      activation: "aktywna",
      fields: {
        Typ: "obszarowe, spętanie, prawdziwe",
        "Czas rzucania": "0,5 tury",
        Koszt: "4 Energii",
        Zasięg: "8+1/20 CHA",
        Szansa: "UM+10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        range: {
          base: 8,
          scale: {
            characteristic: "CHA",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "talentTier:krwowego_kultysty:10",
      kind: "talentTier",
      name: "Poziom 10",
      page: 419,
      text: "",
      level: 10,
      classId: "class:krwowego_kultysty",
    },
    {
      id: "talent:krwowego_kultysty:10:wybraniec_krwawych_bostw",
      kind: "talent",
      name: "Wybraniec Krwawych Bóstw",
      page: 419,
      parentId: "talentTier:krwowego_kultysty:10",
      text: "pozwala na [[wykupienie zdolności|rule:wydawanie_punktow_umiejetnosci:zdolnosci]] Kręgu III z Księgi Krwi. Zwiększa szansę na sukces wszystkich zdolności z tejże Księgi o 5.",
      classId: "class:krwowego_kultysty",
      level: 10,
      activation: "pasywna",
      grants: [
        {
          kind: "schoolCircle",
          schoolId: "abilitySchool:ksiega_krwi",
          circle: 3,
        },
        {
          kind: "schoolChance",
          schoolId: "abilitySchool:ksiega_krwi",
          amount: 5,
        },
      ],
    },
    {
      id: "talentTier:krwowego_kultysty:15",
      kind: "talentTier",
      name: "Poziom 15",
      page: 419,
      text: "",
      level: 15,
      classId: "class:krwowego_kultysty",
    },
    {
      id: "talent:krwowego_kultysty:15:lepka_krew",
      kind: "talent",
      name: "Lepka Krew",
      page: 419,
      parentId: "talentTier:krwowego_kultysty:15",
      text: "[[Pocisk Krwi|ability:ksiega_krwi:pocisk_krwi]], [[Nova Krwi|ability:ksiega_krwi:nova_krwi]], [[Krwawy Strumień|ability:ksiega_krwi:krwawy_strumien]] i [[Słowo Krwi: Karmazynowa Zaraza|ability:ksiega_krwi:slowo_krwi_karmazynowa_zaraza]] [[spowalniają|keyword:spowolnienie_x_y]] [1,1] od teraz swoje cele w przypadku zadania obrażeń. Dodatkowo zdolność „Słowo Krwi: Karmazynowa Osłona” w momencie zniszczenia wyzwala [[rozbłysk|keyword:rozblysk]], który spowalnia wszystkich dookoła [2,1].",
      classId: "class:krwowego_kultysty",
      level: 15,
      activation: "pasywna",
    },
    {
      id: "talent:krwowego_kultysty:15:krwawy_szal",
      kind: "talent",
      name: "Krwawy Szał",
      page: 419,
      parentId: "talentTier:krwowego_kultysty:15",
      text: "możesz wyzwolić w sobie lub sojuszniku pierwotny szał. Zadajesz celowi 5 punktów [[prawdziwych|keyword:prawdziwe]] obrażeń, a otrzyma on w zamian dodatkowo 0,5 tury w swojej kolejnej turze, a szansa na sukces wszystkich akcji ofensywnych będzie zwiększona o 10. Można użyć 3 razy na dzień jako darmowej akcji. Nie można objąć tym efektem pojedynczego sojusznika więcej niż raz dziennie.",
      classId: "class:krwowego_kultysty",
      level: 15,
      activation: "aktywna",
      fields: {
        "Czas rzucania": "darmowe",
        Odnowienie: "3 razy na dzień",
      },
      mechanicsCurated: {
        cost: [],
      },
      mechanics: {
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "talentTier:krwowego_kultysty:20",
      kind: "talentTier",
      name: "Poziom 20",
      page: 419,
      text: "",
      level: 20,
      classId: "class:krwowego_kultysty",
    },
    {
      id: "talent:krwowego_kultysty:20:krwawa_globulka",
      kind: "talent",
      name: "Krwawa Globulka",
      page: 419,
      parentId: "talentTier:krwowego_kultysty:20",
      text: "kiedy zranisz wroga „Pociskiem Krwi”, wytwarzasz na polu przed nim [względem siebie] Krwawą Globulkę. Kiedy sprzymierzeniem wejdzie na pole Globulki [wystarczy przebiegnięcie przez nie], przywróci sobie 2 punkty Życia. Na 1 polu może skumulować się maksymalnie 3 Krwawe Globulki – kolejne ładunki będą automatycznie niszczone Kiedy przeciwnik wejdzie na pole zajmowane przez Globulki, otrzyma [[spowolnienie|keyword:spowolnienie_x_y]] [ilość Globulek na polu, 1], a Globulki zostaną zniszczone.",
      classId: "class:krwowego_kultysty",
      level: 20,
      activation: "pasywna",
    },
    {
      id: "talent:krwowego_kultysty:20:krwawy_wiatr",
      kind: "talent",
      name: "Krwawy Wiatr",
      page: 419,
      parentId: "talentTier:krwowego_kultysty:20",
      text: "zdolność „Nova Krwi” może spowodować odepchnięcie trafionych wrogów na maksymalnie 1,5 j. Odepchnięcie to może powodować ataki okazji ze strony twoich sojuszników. Dodatkowo zmniejsza koszt Życia tej zdolności o 1.",
      classId: "class:krwowego_kultysty",
      level: 20,
      activation: "pasywna",
      grants: [
        {
          kind: "modifyAbility",
          abilityId: "ability:ksiega_krwi:nova_krwi",
          ops: [
            {
              op: "addCost",
              resource: "health",
              amount: -1,
            },
          ],
        },
      ],
    },
    {
      id: "talentTier:krwowego_kultysty:25",
      kind: "talentTier",
      name: "Poziom 25",
      page: 419,
      text: "",
      level: 25,
      classId: "class:krwowego_kultysty",
    },
    {
      id: "talent:krwowego_kultysty:25:kradziez_krwi",
      kind: "talent",
      name: "Kradzież Krwi",
      page: 419,
      parentId: "talentTier:krwowego_kultysty:25",
      text: "zdolność „Pocisk Krwi” przywraca dodatkowo 2 punkty Życia, o ile trafi w cel, a ten go nie uniknie czy nie zniweczy inną reakcją.",
      classId: "class:krwowego_kultysty",
      level: 25,
      activation: "pasywna",
    },
  ],
  reasons: {
    "talentTier:krwowego_kultysty:5":
      "talentTier with no clear class or path owner",
    "talent:krwowego_kultysty:5:talizman_krwi":
      "talent under unplaced talentTier",
    "talent:krwowego_kultysty:5:pole_krwi": "talent under unplaced talentTier",
    "talentTier:krwowego_kultysty:10":
      "talentTier with no clear class or path owner",
    "talent:krwowego_kultysty:10:wybraniec_krwawych_bostw":
      "talent under unplaced talentTier",
    "talentTier:krwowego_kultysty:15":
      "talentTier with no clear class or path owner",
    "talent:krwowego_kultysty:15:lepka_krew":
      "talent under unplaced talentTier",
    "talent:krwowego_kultysty:15:krwawy_szal":
      "talent under unplaced talentTier",
    "talentTier:krwowego_kultysty:20":
      "talentTier with no clear class or path owner",
    "talent:krwowego_kultysty:20:krwawa_globulka":
      "talent under unplaced talentTier",
    "talent:krwowego_kultysty:20:krwawy_wiatr":
      "talent under unplaced talentTier",
    "talentTier:krwowego_kultysty:25":
      "talentTier with no clear class or path owner",
    "talent:krwowego_kultysty:25:kradziez_krwi":
      "talent under unplaced talentTier",
  },
};

export default data;
