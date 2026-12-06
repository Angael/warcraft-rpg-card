import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:mnich:droga_ostrza",
    kind: "classPath",
    name: "Droga Ostrza",
    page: 118,
    images: [
      {
        src: "/wiki/images/classPath/mnich_droga_ostrza.avif",
        page: 118,
        width: 599,
        height: 663,
      },
      {
        src: "/wiki/images/classPath/mnich_droga_ostrza_02.avif",
        page: 118,
        width: 520,
        height: 442,
      },
      {
        src: "/wiki/images/classPath/mnich_droga_ostrza_03.avif",
        page: 118,
        width: 552,
        height: 449,
      },
    ],
    text: "",
    classId: "class:mnich",
  },
  levels: [
    {
      level: {
        id: "pathLevel:mnich:droga_ostrza:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 118,
        text: "",
        classPathId: "classPath:mnich:droga_ostrza",
        level: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_ostrza:1:szybkosc_ostrza",
          kind: "pathOption",
          name: "Szybkość Ostrza",
          page: 118,
          text: "jeśli korzystasz jedynie z mieczy, toporów lub broni drzewcowych, zasięg twoich ruchów wzrasta o +1/+1/+2.",
          classPathId: "classPath:mnich:droga_ostrza",
          level: 1,
        },
        {
          id: "pathOption:mnich:droga_ostrza:1:mistrzostwo_oreza",
          kind: "pathOption",
          name: "Mistrzostwo Oręża",
          page: 118,
          text: "otrzymujesz zdolność „Gniew” z Księgi Furii, nie tracisz jednak dostępu do Energii. Maksymalna wartość Gniewu, jaką możesz zebrać to 6. Otrzymujesz dostęp do zdolności z 1. i 2. Kręgu księgi Oręża Wojownika.",
          classPathId: "classPath:mnich:droga_ostrza",
          level: 1,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:furia:gniew",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:orez",
              maxCircle: 2,
            },
          ],
        },
        {
          id: "pathOption:mnich:droga_ostrza:1:opt_3",
          kind: "pathOption",
          name: "+4 WS, +4 STR",
          page: 118,
          text: "+4 WS, +4 STR",
          classPathId: "classPath:mnich:droga_ostrza",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "WS",
              amount: 4,
            },
            {
              kind: "characteristic",
              stat: "STR",
              amount: 4,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_ostrza:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 118,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:mnich:droga_ostrza",
        level: 4,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_ostrza:4:opt_1",
          kind: "pathOption",
          name: "Wybierz 1 z poniższych:",
          page: 118,
          text: "Wybierz 1 z poniższych:",
          classPathId: "classPath:mnich:droga_ostrza",
          level: 4,
        },
        {
          id: "pathOption:mnich:droga_ostrza:4:wywazone_ostrze",
          kind: "pathOption",
          name: "Wyważone Ostrze",
          page: 118,
          text: "jeśli korzystasz z dwuręcznej broni drzewcowej, miecza lub topora, nadal możesz używasz zdolności, które wymagają posiadania przynajmniej 1 wolnej ręki. Obrażenia ataków podstawowych twojej broni dwuręcznej do walki w zwarciu wzrastają do 1d12+1/10 STR.",
          classPathId: "classPath:mnich:droga_ostrza",
          level: 4,
        },
        {
          id: "pathOption:mnich:droga_ostrza:4:dwa_ostrza",
          kind: "pathOption",
          name: "Dwa ostrza",
          page: 118,
          text: "możesz korzystać z dwóch broni jednoręcznych. Kiedy wykonujesz akcję „atak podstawowy” bronią jednoręczną, w jego ramach możesz wykonać dwa ataki [zamiast jednego] skierowane w ten sam cel. W przypadku „Szarży”, oba ataki zyskują zapewniany przez nią bonus do obrażeń. Dodatkowy atak może być wykonany 2 razy w ciągu jednej tury.",
          classPathId: "classPath:mnich:droga_ostrza",
          level: 4,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_ostrza:15",
        kind: "pathLevel",
        name: "Poziom 15",
        page: 118,
        text: "",
        classPathId: "classPath:mnich:droga_ostrza",
        level: 15,
      },
      options: [
        {
          id: "pathOption:mnich:droga_ostrza:15:lustrzane_odbicia",
          kind: "pathOption",
          name: "Lustrzane Odbicia",
          page: 118,
          text: "Przemieszczasz się o 2j. (nie generuje ataków okazji) tworząc w nowej lokacji 3 Lustrzane Odbicia swojej postaci, w promieniu 2j. od siebie. Powidoki są dla wrogów niemożliwe do odróżnienia i poruszają się w tym samym czasie co mnich, sojusznicy są jednak w stanie rozpoznać właściwą wersję. Odbicia zawsze pozostają w zasięgu 2j. od ciebie, odwzorowując akcje i obierając te same cele ataków. Wróg jest w stanie wykryć, która wersja jest [[prawdziwa|keyword:prawdziwe]], o ile ma „Wyczucie Aury (3)” i zda test z modyfikatorem -10 (automatyczny). Odbicia utrzymują się przez okres 3 tur (począwszy od tury kolejnej). Można użyć raz na 5 tur.",
          classPathId: "classPath:mnich:droga_ostrza",
          level: 15,
          fields: {
            Typ: "translokacja",
            "Czas rzucania": "1 tura",
            Koszt: "5 Energii",
            Szansa: "91%",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 5,
              },
            ],
            castTime: {
              turns: 1,
            },
            cooldown: {
              every: 5,
              unit: "turn",
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_ostrza:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 118,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:mnich:droga_ostrza",
        level: 22,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_ostrza:22:opt_1",
          kind: "pathOption",
          name: "Wybierz 1 z poniższych:",
          page: 118,
          text: "Wybierz 1 z poniższych:",
          classPathId: "classPath:mnich:droga_ostrza",
          level: 22,
        },
        {
          id: "pathOption:mnich:droga_ostrza:22:powidok",
          kind: "pathOption",
          name: "Powidok",
          page: 118,
          text: "po wykonaniu akcji „Szarża” zyskujesz do początku kolejnej tury dodatkową akcję reakcji i bonus +5 na sukces wszystkich akcji reakcji. Dodatkowo po wykonaniu „Szarży” możesz wytworzyć jedno (1) Lustrzane Odbicie [patrz wyżej].",
          classPathId: "classPath:mnich:droga_ostrza",
          level: 22,
        },
        {
          id: "pathOption:mnich:droga_ostrza:22:przedluzenie_istnienia",
          kind: "pathOption",
          name: "Przedłużenie istnienia",
          page: 118,
          text: "łączysz swoją duszę ze swoją bronią. Stanowi ona teraz przedłużenie twojej istoty. Kiedy trafisz krytycznie swoim atakiem podstawowym, możesz [za koszt 2 punktu Energii] wysłać w ten cel Falę Energii Duchowej. Fala ta zadaje 1d6+1/15 SPT obrażeń [[przebijających|keyword:przebijajace]] celowi i wszystkim wrogom w linii za nim [zasięg do 10 j.]. Można wysłać maksymalnie 1 Falę na turę.",
          classPathId: "classPath:mnich:droga_ostrza",
          level: 22,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_ostrza:11",
        kind: "pathLevel",
        name: "Poziom 11",
        page: 118,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:mnich:droga_ostrza",
        level: 11,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_ostrza:11:opt_1",
          kind: "pathOption",
          name: "Wybierz 1 z poniższych:",
          page: 118,
          text: "Wybierz 1 z poniższych:",
          classPathId: "classPath:mnich:droga_ostrza",
          level: 11,
        },
        {
          id: "pathOption:mnich:droga_ostrza:11:gola_doskonalosc",
          kind: "pathOption",
          name: "Goła Doskonałość",
          page: 118,
          text: "jeśli nie nosisz elementu ekwipunku na tułowiu, otrzymujesz +1 Pancerza oraz 2+1/5 Poziomu do wszystkich Cech. Kiedy zadajesz wrogowi obrażenia krytyczne, możesz przywrócić sojusznikowi w promieniu do 4j. od Ciebie 1d4 punktów Energii [maks. 1x na turę].",
          classPathId: "classPath:mnich:droga_ostrza",
          level: 11,
        },
        {
          id: "pathOption:mnich:droga_ostrza:11:szkolenie_w_pancerzach_lekkich",
          kind: "pathOption",
          name: "Szkolenie w pancerzach lekkich",
          page: 118,
          text: "daje Ci możliwość korzystania z pancerzy lekkich. Zwiększa Siłę (STR) i Zręczność (AGY) o 2.",
          classPathId: "classPath:mnich:droga_ostrza",
          level: 11,
          grants: [
            {
              kind: "characteristic",
              stat: "STR",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "AGY",
              amount: 2,
            },
          ],
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
