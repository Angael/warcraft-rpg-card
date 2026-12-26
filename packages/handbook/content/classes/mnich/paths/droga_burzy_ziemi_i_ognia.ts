import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:mnich:droga_burzy_ziemi_i_ognia",
    kind: "classPath",
    name: "Droga Burzy, Ziemi i Ognia",
    page: 125,
    images: [
      {
        src: "/wiki/images/classPath/mnich_droga_burzy_ziemi_i_ognia.avif",
        page: 125,
        width: 604,
        height: 520,
      },
      {
        src: "/wiki/images/classPath/mnich_droga_burzy_ziemi_i_ognia_02.avif",
        page: 125,
        width: 604,
        height: 375,
      },
    ],
    text: "",
    classId: "class:mnich",
  },
  levels: [
    {
      level: {
        id: "pathLevel:mnich:droga_burzy_ziemi_i_ognia:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 125,
        text: "",
        classPathId: "classPath:mnich:droga_burzy_ziemi_i_ognia",
        level: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_burzy_ziemi_i_ognia:1:sila_zywiolow",
          kind: "pathOption",
          name: "Siła Żywiołów",
          page: 125,
          text: "otrzymujesz dostęp do ksiąg Powietrza, Ziemi i Ognia Szamana. Otrzymujesz po 2 PU (sumarycznie 6) do wydania na zdolności z każdej z tych Ksiąg.",
          classPathId: "classPath:mnich:droga_burzy_ziemi_i_ognia",
          level: 1,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:powietrze",
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: ["abilitySchool:powietrze"],
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ziemia",
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: ["abilitySchool:ziemia"],
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ogien",
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: ["abilitySchool:ogien"],
            },
          ],
        },
        {
          id: "pathOption:mnich:droga_burzy_ziemi_i_ognia:1:burza_ziemia_i_ogien",
          kind: "pathOption",
          name: "Burza, Ziemia i Ogień",
          page: 125,
          text: "możesz podzielić się na 3 części – esencję Burzy, Ziemi i Ognia, które będą liczyć się jako osobne istoty, według spisanych zasad. Podczas użycia zdolności, wybierz jedną z esencji, która będzię główną.\n\nEsencje poboczne są twoimi kopiami poza posiadaniem: 10 Życia, 4 Energii i brakiem Pancerza. Życie i Energia esencji wzrastają z poziomem.\n\nObrażenia, leczenie i [[osłony|keyword:oslona]] wszystkich Esencji są zmniejszone o połowę. Rozdzielenie trwa maksymalnie 10 tur. Esencja główna może wchłonąć esencje poboczne [0,5 tury, pewne] i się scalić.",
          classPathId: "classPath:mnich:droga_burzy_ziemi_i_ognia",
          level: 1,
          fields: {
            Typ: "przywołanie",
            "Czas rzucania": "1 tura",
            Koszt: "3 Energii",
            Szansa: "pewne",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 3,
              },
            ],
            castTime: {
              turns: 1,
            },
          },
        },
        {
          id: "pathOption:mnich:droga_burzy_ziemi_i_ognia:1:opt_3",
          kind: "pathOption",
          name: "+2 do 3 wybranych cech",
          page: 125,
          text: "+2 do 3 wybranych cech",
          classPathId: "classPath:mnich:droga_burzy_ziemi_i_ognia",
          level: 1,
          grants: [
            {
              kind: "characteristicChoice",
              id: "a",
              amount: 2,
            },
            {
              kind: "characteristicChoice",
              id: "b",
              amount: 2,
            },
            {
              kind: "characteristicChoice",
              id: "c",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_burzy_ziemi_i_ognia:5",
        kind: "pathLevel",
        name: "Poziom 5",
        page: 125,
        text: "",
        classPathId: "classPath:mnich:droga_burzy_ziemi_i_ognia",
        level: 5,
      },
      options: [
        {
          id: "pathOption:mnich:droga_burzy_ziemi_i_ognia:5:wstrzasy",
          kind: "pathOption",
          name: "Wstrząsy",
          page: 125,
          text: "otrzymujesz następujące talenty 5-tego poziomu szamana: Wstrząs Lawy, Ziemi lub Burzy. Dzielą one czas odnowienia. Esencje mogą korzystać tylko ze wstrząsów swojego żywiołu [ich czas odnowienia jest odrębny].",
          classPathId: "classPath:mnich:droga_burzy_ziemi_i_ognia",
          level: 5,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_burzy_ziemi_i_ognia:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 125,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:mnich:droga_burzy_ziemi_i_ognia",
        level: 9,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_burzy_ziemi_i_ognia:9:twardy_jak_skala",
          kind: "pathOption",
          name: "Twardy jak skała",
          page: 125,
          text: "esencja Ziemi zyskuje +1 Pancerza. Jeśli jest to poboczna esencja, bonus podwaja się. Na poziomie 17-tym, esencja Ziemi objęta jest zdolnością „Dar Deepholm”.",
          classPathId: "classPath:mnich:droga_burzy_ziemi_i_ognia",
          level: 9,
        },
        {
          id: "pathOption:mnich:droga_burzy_ziemi_i_ognia:9:nagly_jak_piorun",
          kind: "pathOption",
          name: "Nagły jak piorun",
          page: 125,
          text: "esencja Burzy posiada bonus +1+1/+2 do zasięgu ruchów. Jeśli jest to poboczna esencja, bonusy podwajają się. Na poziomie 17-tym, esencja Burzy objęta jest zdolnością „Dar Czterech Wiatrów” – dodatkowy atak z tej zdolności jest atakiem bez broni, aktywowanym bez wymagania.",
          classPathId: "classPath:mnich:droga_burzy_ziemi_i_ognia",
          level: 9,
        },
        {
          id: "pathOption:mnich:droga_burzy_ziemi_i_ognia:9:potezny_jak_ogien",
          kind: "pathOption",
          name: "Potężny jak ogień",
          page: 125,
          text: "esencja Ognia zadaje obrażenia od Ognia zwiększone o 1. Jeśli jest to poboczna esencja, obrażenia od zdolności zadają 100% wartości [a nie połowę]. Na poziomie 17-tym, esencja Ognia objęta jest zdolnością „Dar Sulfurona”.",
          classPathId: "classPath:mnich:droga_burzy_ziemi_i_ognia",
          level: 9,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_burzy_ziemi_i_ognia:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 125,
        text: "Wybierz 1 poniższych:",
        classPathId: "classPath:mnich:droga_burzy_ziemi_i_ognia",
        level: 13,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_burzy_ziemi_i_ognia:13:rozsadek_medrca",
          kind: "pathOption",
          name: "Rozsądek mędrca",
          page: 125,
          text: "zyskujesz +10 INT. Po użyciu zdolności w turze, na jej koniec regenerujesz 1 Energii wybranemu sojusznikowi w zasięgu 5 j.",
          classPathId: "classPath:mnich:droga_burzy_ziemi_i_ognia",
          level: 13,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 10,
            },
          ],
        },
        {
          id: "pathOption:mnich:droga_burzy_ziemi_i_ognia:13:przesyl_zycia",
          kind: "pathOption",
          name: "Przesył Życia",
          page: 125,
          text: "Esencje Poboczne otrzymują +5 Życia. Leczenie Mnicha przywraca 1 Życia sojusznikowi w zasięgu 5 j.",
          classPathId: "classPath:mnich:droga_burzy_ziemi_i_ognia",
          level: 13,
        },
        {
          id: "pathOption:mnich:droga_burzy_ziemi_i_ognia:13:przyplyw_esencji",
          kind: "pathOption",
          name: "Przypływ esencji",
          page: 125,
          text: "Scalenie esencji staje się akcją darmową. Wchłonięcie esencji pobocznych regeneruje za każdą 1d6+2 Życia.",
          classPathId: "classPath:mnich:droga_burzy_ziemi_i_ognia",
          level: 13,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_burzy_ziemi_i_ognia:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 125,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:mnich:droga_burzy_ziemi_i_ognia",
        level: 17,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_burzy_ziemi_i_ognia:17:jadeitowy_piorun",
          kind: "pathOption",
          name: "Jadeitowy Piorun",
          page: 125,
          text: "otrzymujesz zdolność „Błyskawica” z księgi Powietrza szamana. Zmniejsza jej koszt o 1 Energii [o 2 dla Esencji Burzy]. Użycie „Błyskawicy” w cel w zwarciu, powoduje jego odrzucenie w wybranym kierunku o 1d4 jednostki.",
          classPathId: "classPath:mnich:droga_burzy_ziemi_i_ognia",
          level: 17,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:powietrze:blyskawica",
            },
            {
              kind: "modifyAbility",
              abilityId: "ability:powietrze:blyskawica",
              ops: [{ op: "addCost", resource: "energy", amount: -1 }],
            },
          ],
        },
        {
          id: "pathOption:mnich:droga_burzy_ziemi_i_ognia:17:oddech_czystego_ognia",
          kind: "pathOption",
          name: "Oddech Czystego Ognia",
          page: 125,
          text: "„Ognisty Oddech” liczy się również jako zdolność z księgi Ognia szamana. Za każdy wydany 1 litr alkoholu w walce, obszar zdolności (stożek) wydłuża się o 1 j",
          classPathId: "classPath:mnich:droga_burzy_ziemi_i_ognia",
          level: 17,
        },
        {
          id: "pathOption:mnich:droga_burzy_ziemi_i_ognia:17:jednosc_z_ziemia",
          kind: "pathOption",
          name: "Jedność z ziemią",
          page: 125,
          text: "otrzymanie [[Osłony|keyword:oslona]] powoduje poniższe efekty, w zależności od środowiska w jakim się znajdujesz (lub jakie jest najbliższe):\n- Las/teren trawiasty – jeśli Osłona utrzyma się do kolejnego początku twojej tury, przywracasz 1d4 Życia.\n- Góry – Osłona zwiększa się o 1d4.\n- Woda – jeśli Osłona utrzyma się do kolejnego początku twojej tury, przywracasz 1d4 Energii.\n\nPowyższe efekty są podwojone na Esencji Ziemi.",
          classPathId: "classPath:mnich:droga_burzy_ziemi_i_ognia",
          level: 17,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_burzy_ziemi_i_ognia:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 125,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:mnich:droga_burzy_ziemi_i_ognia",
        level: 22,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_burzy_ziemi_i_ognia:22:mistrzostwie_zgranie",
          kind: "pathOption",
          name: "Mistrzostwie zgranie",
          page: 125,
          text: "esencje poboczne mogą korzystać ze zdolności z ksiąg Mnicha. Otrzymujesz zdolność „Połączenie Duszy”, mogąc wybrać Ogień, Błyskawicę lub Ziemię [jeśli już posiadałeś tę zdolność i/lub inną wybraną moc, zamieniona jest na te 3 moce połączone]. Po rozdzieleniu, każda z esencji posiada odpowiadającą jej moc.",
          classPathId: "classPath:mnich:droga_burzy_ziemi_i_ognia",
          level: 22,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:chodzacy_po_wietrze:polaczenie_duszy",
            },
          ],
        },
        {
          id: "pathOption:mnich:droga_burzy_ziemi_i_ognia:22:ostateczna_fala_zywiolow",
          kind: "pathOption",
          name: "Ostateczna Fala Żywiołów",
          page: 125,
          text: "otrzymujesz zdolność „Pocisk Żywiołów”. Dostępne dla nierozdzielonej postaci efekty pocisku, to dowolne Efekty Łączone Ognia, Ziemi i Powietrza. Po rozdzieleniu, esencje mogą użyć jedynie pojedyncze efekty odpowiadającego żywiołu, jednak nie dzielą one czasu odnowienia z połączonymi efektami.",
          classPathId: "classPath:mnich:droga_burzy_ziemi_i_ognia",
          level: 22,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:harmonia_zywiolow:pocisk_zywiolow",
            },
          ],
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
