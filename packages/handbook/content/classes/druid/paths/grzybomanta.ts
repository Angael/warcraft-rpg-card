import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:druid:grzybomanta",
    kind: "classPath",
    name: "Grzybomanta",
    page: 131,
    images: [
      {
        src: "/wiki/images/classPath/druid_grzybomanta.avif",
        page: 131,
        width: 598,
        height: 686,
      },
      {
        src: "/wiki/images/classPath/druid_grzybomanta_02.avif",
        page: 131,
        width: 550,
        height: 663,
      },
    ],
    text: "",
    classId: "class:druid",
  },
  levels: [
    {
      level: {
        id: "pathLevel:druid:grzybomanta:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 131,
        text: "",
        classPathId: "classPath:druid:grzybomanta",
        level: 1,
      },
      options: [
        {
          id: "pathOption:druid:grzybomanta:1:grzybomancja",
          kind: "pathOption",
          name: "Grzybomancja",
          page: 131,
          text: "Druid zyskuje dostęp do Wielkiej Księgi Grzybów, traci jednak dostęp do Księgi Równowagi. Otrzymuje 2 PU do wydania na zawartość tej księgi.",
          classPathId: "classPath:druid:grzybomanta",
          level: 1,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:wielka_ksiega_grzybow",
            },
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:rownowaga",
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: ["abilitySchool:wielka_ksiega_grzybow"],
            },
          ],
        },
        {
          id: "pathOption:druid:grzybomanta:1:grzyby_zawsze_gotowe",
          kind: "pathOption",
          name: "Grzyby zawsze gotowe",
          page: 131,
          text: "zwiększa pulę [[Punktów Przygotowania|keyword:punkty_przygotowania]] o 1+1/5 poziomu.",
          classPathId: "classPath:druid:grzybomanta",
          level: 1,
          grants: [
            {
              kind: "resourceMax",
              resource: "preparationPoints",
              amount: 1,
              per: { of: "level", every: 5 },
            },
          ],
        },
        {
          id: "pathOption:druid:grzybomanta:1:3_sta_2_spt",
          kind: "pathOption",
          name: "+3 STA, +2 SPT",
          page: 131,
          text: "+3 STA, +2 SPT",
          classPathId: "classPath:druid:grzybomanta",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "STA",
              amount: 3,
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:grzybomanta:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 131,
        text: "",
        classPathId: "classPath:druid:grzybomanta",
        level: 4,
      },
      options: [
        {
          id: "pathOption:druid:grzybomanta:4:magiczne_spory",
          kind: "pathOption",
          name: "Magiczne Spory",
          page: 131,
          text: "kiedy Grzybomanta używa swojej magii, może wytworzyć przepełnione mocą zarodniki. Po użyciu zdolności, może wybrać by zużyć dodatkowo 1 Energii, by zapewnić istocie w zasięgu do 4+1/10 SPT j. +5% szansy na sukces jej następnej zdolności (nie pewnej), jak również [[Osłonę|keyword:oslona]] o wartości 1d4 punktów Życia (wartość osłony rośnie o dodatkowe 1d4 na poziomach 11-tym i 18-tym).\n\nEfekt utrzymuje się 2 tury celu. Efektu można użyć na sobie. Nie kumuluje się.",
          classPathId: "classPath:druid:grzybomanta",
          level: 4,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:grzybomanta:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 131,
        text: "",
        classPathId: "classPath:druid:grzybomanta",
        level: 8,
        choose: 2,
      },
      options: [
        {
          id: "pathOption:druid:grzybomanta:8:fluorescencyjne_spory",
          kind: "pathOption",
          name: "Fluorescencyjne Spory",
          page: 131,
          text: "„Magiczne Spory” pobłyskują magiczną energią. Kiedy obejmujesz cel tym efektem możesz wybrać, by istota otrzymała karę -20 na Ukrycie, a w zamian zyskała Ochronę (5) do końca działania efektu.",
          classPathId: "classPath:druid:grzybomanta",
          level: 8,
        },
        {
          id: "pathOption:druid:grzybomanta:8:grzyby_otwieraja_zmysly",
          kind: "pathOption",
          name: "Grzyby otwierają zmysły",
          page: 131,
          text: "zjedzenie jednego z twoich Grzybów zapewnia istocie bonus +10 do Spostrzegawczości i +2% do szansy na trafienie krytyczne na okres 1 minuty.",
          classPathId: "classPath:druid:grzybomanta",
          level: 8,
        },
        {
          id: "pathOption:druid:grzybomanta:8:zapasy_zarodnikow",
          kind: "pathOption",
          name: "Zapasy zarodników",
          page: 131,
          text: "jako akcję darmową możesz objąć do 1/10 SPT sojuszników w zasięgu efektem „Magicznych Spor”, jednak bez kosztu Energii. Akcja ta jest pewna, a jej koszt wynosi 3 Kondycji.",
          fields: {
            "Czas rzucania": "darmowe",
            Koszt: "3 Kondycji",
            Szansa: "pewne",
          },
          classPathId: "classPath:druid:grzybomanta",
          level: 8,
          mechanics: {
            cost: [
              {
                resource: "stamina",
                amount: 3,
              },
            ],
            castTime: {
              free: true,
            },
          },
        },
        {
          id: "pathOption:druid:grzybomanta:8:agresywne_grzyby",
          kind: "pathOption",
          name: "Agresywne Grzyby",
          page: 131,
          text: "możesz wybrać, by to twój wróg stał się celem „Magicznych Spor”.\n\nW tym wariancie efekt zada obrażenia [[przebijające|keyword:przebijajace]] równe wartości [[osłony|keyword:oslona]], a bonus do szansy na sukces zdolności zamienia się w karę na sukces pierwszej akcji ofensywnej o wartości -15. Tego efektu można użyć maksymalnie raz na cel na godzinę, a jego koszt Energii jest zwiększony do 2 punktów.",
          fields: {
            Koszt: "2 Energii",
            Odnowienie: "raz na godzinę na cel",
          },
          classPathId: "classPath:druid:grzybomanta",
          level: 8,
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 2,
              },
            ],
          },
        },
        {
          id: "pathOption:druid:grzybomanta:8:szybki_rozklad",
          kind: "pathOption",
          name: "Szybki Rozklad",
          page: 131,
          text: "Zwiększa Szybkość Druida o +3. Użycie „Magicznych Spor” zwiększa Inicjatywę Druida do końca obecnej walki o +1. Efekt kumuluje się do maksymalnie 10 razy.",
          classPathId: "classPath:druid:grzybomanta",
          level: 8,
          grants: [{ kind: "speed", amount: 3 }],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:grzybomanta:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 131,
        text: "",
        classPathId: "classPath:druid:grzybomanta",
        level: 12,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:grzybomanta:12:zywienie_grzyba",
          kind: "pathOption",
          name: "Żywienie Grzyba",
          page: 131,
          text: "jeśli Druid zużył w ciągu swojej tury co najmniej 7 punktów Energii, może na jej koniec wybrać by zwiększyć wartość obrażeń ze swoich akcji ofensywnych, jakie wykona w swojej następnej turze o +2.",
          classPathId: "classPath:druid:grzybomanta",
          level: 12,
        },
        {
          id: "pathOption:druid:grzybomanta:12:grzybicza_opatrznosc",
          kind: "pathOption",
          name: "Grzybicza Opatrzność",
          page: 131,
          text: "kiedy poziom Energii Druida jest poniżej 50% wartości maksymalnej, może on użyć „Grzybiczego Losu” jako akcji darmowej (maksymalnie raz na turę).",
          classPathId: "classPath:druid:grzybomanta",
          level: 12,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:grzybomanta:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 131,
        text: "",
        classPathId: "classPath:druid:grzybomanta",
        level: 16,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:grzybomanta:16:nakarmienie_grzybni",
          kind: "pathOption",
          name: "Nakarmienie Grzybni",
          page: 131,
          text: "po zużyciu w ciągu pojedynczej tury co najmniej 7 Punktów Energii, Druid może na jej koniec użyć pojedynczego „Grzybiczego Promienia” jako akcji darmowej.",
          classPathId: "classPath:druid:grzybomanta",
          level: 16,
        },
        {
          id: "pathOption:druid:grzybomanta:16:grzybicze_przywolania",
          kind: "pathOption",
          name: "Grzybicze Przywołania",
          page: 131,
          text: "kiedy Druid ma przyzwać istoty, może wydać 1 punkt Energii, by zapewnić im zwiększenie Maksymalnego Życia o +1+1/20 SPT (Druida), jak również wzrost szansy na sukces akcji ofensywnych o +5, a obrażeń o +1.",
          classPathId: "classPath:druid:grzybomanta",
          level: 16,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:grzybomanta:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 131,
        text: "",
        classPathId: "classPath:druid:grzybomanta",
        level: 21,
      },
      options: [
        {
          id: "pathOption:druid:grzybomanta:21:arcygrzybnia",
          kind: "pathOption",
          name: "Arcygrzybnia",
          page: 131,
          text: "zwiększa STA postaci o +4 i jego [[Odporność na Magię|keyword:odpornosc_na_magie]] o +2. Jeśli wartość Życia postaci jest równa lub mniejsza 0 przez dwie tury pod rząd, Grzyby porastają postać i ustawiają jej aktualne Życie na 5+1/5 SPT . Jeśli postać była martwa podczas aktywacji efektu, wraca do życia. Efekt może aktywować się raz na dzień.",
          classPathId: "classPath:druid:grzybomanta",
          level: 21,
          grants: [
            { kind: "derivedStat", stat: "resistance", amount: 2 },
            { kind: "characteristic", stat: "STA", amount: 4 },
          ],
        },
      ],
    },
  ],
  talentTiers: [
    {
      tier: {
        id: "talentTier:druid:grzybomanta:5",
        kind: "talentTier",
        name: "Poziom 5",
        page: 453,
        text: "",
        classId: "class:druid",
        level: 5,
      },
      talents: [
        {
          id: "talent:druid:grzybomanta:5:obslizgly_jak_maslak",
          kind: "talent",
          name: "Obślizgły jak maślak",
          page: 453,
          text: "jeśli otrzymujesz obrażenia [nie w czasie], istoty wokół ciebie zostają spowolnione [1,1]. Efekt ten nie kumuluje się. Jeśli postać ma już tożsamy efekt z innego źródła, zamiast tego wartość spowolnienia nakładanego przez ten efekt rośnie o +1/+0, a istota nim objęta otrzymuje karę -10 do sukcesu akcji „Unik”.",
          classId: "class:druid",
          level: 5,
          activation: "pasywna",
        },
        {
          id: "talent:druid:grzybomanta:5:szlachetny_jak_borowik",
          kind: "talent",
          name: "Szlachetny jak borowik",
          page: 453,
          text: "zwiększa Odwagę Grzybomanty o +10. Postać otrzymuje +4 PU do wydania na umiejętności podstawowe, których bazową Cechą jest/może być Charyzma.",
          classId: "class:druid",
          level: 5,
          activation: "pasywna",
          grants: [
            {
              kind: "points",
              pool: "freeBasicPu",
              amount: 4,
            },
            { kind: "derivedStat", stat: "courage", amount: 10 },
          ],
        },
      ],
    },
    {
      tier: {
        id: "talentTier:druid:grzybomanta:10",
        kind: "talentTier",
        name: "Poziom 10",
        page: 453,
        text: "",
        classId: "class:druid",
        level: 10,
      },
      talents: [
        {
          id: "talent:druid:grzybomanta:10:medrzec_grzybni",
          kind: "talent",
          name: "Mędrzec Grzybni",
          page: 453,
          text: "pozwala na wykupienie zdolności III Kręgu z Księgi Grzybomanty. Zwiększa szansę na sukces wszystkich zdolności z tej księgi o 5.",
          classId: "class:druid",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:wielka_ksiega_grzybow",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:wielka_ksiega_grzybow",
              amount: 5,
            },
          ],
        },
      ],
    },
    {
      tier: {
        id: "talentTier:druid:grzybomanta:15",
        kind: "talentTier",
        name: "Poziom 15",
        page: 453,
        text: "",
        classId: "class:druid",
        level: 15,
      },
      talents: [
        {
          id: "talent:druid:grzybomanta:15:prawdziwy_jak_prawdziwek",
          kind: "talent",
          name: "Prawdziwy jak prawdziwek",
          page: 453,
          text: "zdolność „Grzybowa Nova” zadaje od teraz obrażenia prawdziwe. Istota, która ma wykonać rzut na „Wytrzymałość” wobec tej zdolności, otrzymuje karę -10 do tego testu. Można wybrać, by zdolność obejmowała jedynie wybrane cele na obszarze rozbłysku.",
          classId: "class:druid",
          level: 15,
          activation: "pasywna",
        },
      ],
    },
    {
      tier: {
        id: "talentTier:druid:grzybomanta:20",
        kind: "talentTier",
        name: "Poziom 20",
        page: 453,
        text: "",
        classId: "class:druid",
        level: 20,
      },
      talents: [
        {
          id: "talent:druid:grzybomanta:20:trujacy_jak_muchomor",
          kind: "talent",
          name: "Trujący jak Muchomor",
          page: 453,
          text: "Efekt pasywny: ataki podstawowe i zdolności typu „Uderzenie”, które zadają obrażenia Grzybomancie [wykonano rzut na obrażenia], nakładają na istotę je wyprowadzającą klątwę, która zadaje na koniec jej 2 najbliższych tur 1 punkt obrażeń [[prawdziwych|keyword:prawdziwe]].\n\nEfekt aktywny: postać może zebrać esencję swojej trucizny i wzmocnić najbliższą zdolność typu pocisk, jaką uda mu się z sukcesem rzucić w tej lub następnej turze [nie obszarowa, nie grad]. Zdolność ta zada dodatkowo 2d4 punkty obrażeń prawdziwych natychmiastowo w momencie trafienia, jak również na koniec dwóch najbliższych tur celu.\n\nCel może próbować wykonać (za koszt swojej reakcji) test na „Wytrzymałość”, by skrócić czas działania efektu o 1 turę. Oczyszczenie efektu skraca czas działania efektu o 1 turę.",
          classId: "class:druid",
          level: 20,
          activation: "pasywna/aktywna",
          fields: {
            Typ: "wzmocnienie",
            "Czas rzucania": "darmowe",
            Koszt: "brak",
            Szansa: "pewne",
            Odnowienie: "raz na minutę",
          },
          mechanics: {
            cost: [],
            castTime: {
              free: true,
            },
            cooldown: {
              every: 1,
              unit: "minute",
            },
          },
        },
      ],
    },
  ],
};

export default data;
