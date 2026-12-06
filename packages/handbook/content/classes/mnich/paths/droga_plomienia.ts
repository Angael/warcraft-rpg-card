import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:mnich:droga_plomienia",
    kind: "classPath",
    name: "Droga Płomienia",
    page: 126,
    images: [
      {
        src: "/wiki/images/classPath/mnich_droga_plomienia.avif",
        page: 126,
        width: 600,
        height: 511,
      },
      {
        src: "/wiki/images/classPath/mnich_droga_plomienia_02.avif",
        page: 126,
        width: 605,
        height: 503,
      },
    ],
    text: "",
    classId: "class:mnich",
  },
  levels: [
    {
      level: {
        id: "pathLevel:mnich:droga_plomienia:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 126,
        text: "",
        classPathId: "classPath:mnich:droga_plomienia",
        level: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_plomienia:1:pokaz_ognia",
          kind: "pathOption",
          name: "Pokaz Ognia",
          page: 126,
          text: "otrzymujesz dostęp do I kręgu Księgi Ognia Maga i zdolność „Kula Ognia” z tej księgi. Wszystkie przeliczniki zmieniają się na SPT, ale zdolności z tej księgi kosztują dodatkowo po 0,1 litra gorzałki za każde 1 Energii zdolności.",
          classPathId: "classPath:mnich:droga_plomienia",
          level: 1,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_ognia",
              maxCircle: 1,
            },
          ],
        },
        {
          id: "pathOption:mnich:droga_plomienia:1:plonaca_dusza",
          kind: "pathOption",
          name: "Płonąca dusza",
          page: 126,
          text: "wszystkie obrażenia typu „Ogień” zwiększone są o 1.",
          classPathId: "classPath:mnich:droga_plomienia",
          level: 1,
        },
        {
          id: "pathOption:mnich:droga_plomienia:1:opt_3",
          kind: "pathOption",
          name: "+3 WS lub +3 SPT",
          page: 126,
          text: "+3 WS lub +3 SPT",
          classPathId: "classPath:mnich:droga_plomienia",
          level: 1,
          grants: [
            {
              kind: "choice",
              id: "characteristic",
              options: [
                {
                  id: "ws",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "WS",
                      amount: 3,
                    },
                  ],
                },
                {
                  id: "spt",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "SPT",
                      amount: 3,
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_plomienia:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 126,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:mnich:droga_plomienia",
        level: 17,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_plomienia:17:opt_1",
          kind: "pathOption",
          name: "Wybierz 1 z poniższych:",
          page: 126,
          text: "Wybierz 1 z poniższych:",
          classPathId: "classPath:mnich:droga_plomienia",
          level: 17,
        },
        {
          id: "pathOption:mnich:droga_plomienia:17:ogien_zwalczaj_ogniem",
          kind: "pathOption",
          name: "Ogień zwalczaj ogniem",
          page: 126,
          text: "otrzymujesz zdolność „Ognista Tarcza” maga. Jeśli Ognisty Pocisk miałby być wystrzelony w przeciwnika w zwarciu, możesz użyć zamiast tego darmowego „Ognistego Ciosu” [jeśli się odnawia, zamiast tego możesz skrócić czas odnowienia o 1 turę] lub „Ognistego Oddechu” wobec niego, bez kosztów.",
          classPathId: "classPath:mnich:droga_plomienia",
          level: 17,
        },
        {
          id: "pathOption:mnich:droga_plomienia:17:plonace_statuetki",
          kind: "pathOption",
          name: "Płonące statuetki",
          page: 126,
          text: "„Statuetki” przywołane przez zdolności Mnicha zadają wrogom w swoim zasięgu na koniec tury 1d4 obrażeń natychmiastowych [[przebijających|keyword:przebijajace]] [Ogień]. Zadanie obrażeń wręcz statuetce i aktywacja jej efektu wywołuje ponowne zadanie tych obrażeń.",
          classPathId: "classPath:mnich:droga_plomienia",
          level: 17,
        },
        {
          id: "pathOption:mnich:droga_plomienia:17:wewnetrzny_zar",
          kind: "pathOption",
          name: "Wewnętrzny Żar",
          page: 126,
          text: "oczyszczasz do 2 negatywnych efektów jakimi jesteś objęty. Za każdy oczyszczony efekt, odzyskujesz 1 Energii, 1 Kondycji i zwiększasz kolejne zadawane obrażenia od Ognia o 1. Można użyć raz na 4 tury, jako darmowej akcji. Dodatkowo, stajesz się odporny na negatywne efekty zimnego klimatu. Postać jest zawsze ciepła w dotyku i stanowi delikatne źródło światła [do 5 j. w całkowitej ciemności, otrzymuje wówczas karę -5 na „Ukrycie”]",
          fields: {
            "Czas rzucania": "darmowe",
            Odnowienie: "raz na 4 tury",
          },
          classPathId: "classPath:mnich:droga_plomienia",
          level: 17,
          mechanics: {
            castTime: {
              free: true,
            },
            cooldown: {
              every: 4,
              unit: "turn",
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_plomienia:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 126,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:mnich:droga_plomienia",
        level: 3,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_plomienia:3:opt_1",
          kind: "pathOption",
          name: "Wybierz 1 z poniższych:",
          page: 126,
          text: "Wybierz 1 z poniższych:",
          classPathId: "classPath:mnich:droga_plomienia",
          level: 3,
        },
        {
          id: "pathOption:mnich:droga_plomienia:3:rozgrzewka",
          kind: "pathOption",
          name: "Rozgrzewka",
          page: 126,
          text: "jeśli wykonałeś w 2 ostatnich turach akcję typu „Ruch”, na koniec tury regenerujesz 1 Kondycji i Energii. Efekt może aktywować się 1+1/20 AGY razy na godzinę.",
          classPathId: "classPath:mnich:droga_plomienia",
          level: 3,
        },
        {
          id: "pathOption:mnich:droga_plomienia:3:rozgrzewajacy_alkohol",
          kind: "pathOption",
          name: "Rozgrzewający alkohol",
          page: 126,
          text: "jeśli w 2 ostatnich turach wykonywałeś zdolności „Szybki Łyk” lub „Antałek”, na koniec tury przywracasz sobie 1d4+2 Życia.",
          classPathId: "classPath:mnich:droga_plomienia",
          level: 3,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_plomienia:6",
        kind: "pathLevel",
        name: "Poziom 6",
        page: 126,
        text: "",
        classPathId: "classPath:mnich:droga_plomienia",
        level: 6,
      },
      options: [
        {
          id: "pathOption:mnich:droga_plomienia:6:prawdziwy_ogien",
          kind: "pathOption",
          name: "Prawdziwy ogień",
          page: 126,
          text: "zdolności „Ognista Pięść”, „Pocisk Fali” i „Kopnięcie Wschodzącego Słońca” na potrzeby synergii liczą się jako zadające obrażenia typu „Ogień” [ich typ obrażeń pozostaje taki sam].",
          classPathId: "classPath:mnich:droga_plomienia",
          level: 6,
        },
        {
          id: "pathOption:mnich:droga_plomienia:6:opt_2",
          kind: "pathOption",
          name: "+1 do wszystkich cech",
          page: 126,
          text: "+1 do wszystkich cech",
          classPathId: "classPath:mnich:droga_plomienia",
          level: 6,
          grants: [
            {
              kind: "characteristic",
              stat: "WS",
              amount: 1,
            },
            {
              kind: "characteristic",
              stat: "BS",
              amount: 1,
            },
            {
              kind: "characteristic",
              stat: "STR",
              amount: 1,
            },
            {
              kind: "characteristic",
              stat: "AGY",
              amount: 1,
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 1,
            },
            {
              kind: "characteristic",
              stat: "INT",
              amount: 1,
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 1,
            },
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 1,
            },
            {
              kind: "characteristic",
              stat: "PER",
              amount: 1,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_plomienia:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 126,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:mnich:droga_plomienia",
        level: 21,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_plomienia:21:bekniecie_smoka",
          kind: "pathOption",
          name: "Beknięcie Smoka",
          page: 126,
          text: "możesz zionąć wielkim płomieniem, raniąc wszystkie cele w linii. Obrażenia i zasięg tej zdolności zwiększają się o 1 za każdy 1 litr gorzałki wykorzystany na zdolności w tej walce. Każde użycie „Antałka” i „Szybkiego Łyku” zmniejsza koszt użycia o 1 Energii.",
          classPathId: "classPath:mnich:droga_plomienia",
          level: 21,
          fields: {
            Typ: "pocisk, przeszycie",
            Obrażenia: "1d12+1/10 STA [Ogień]",
            "Czas rzucania": "1 tura",
            Koszt: "8 Energii, 0,2 litra gorzałki",
            Zasięg: "6 j.",
          },
          mechanics: {
            range: {
              base: 6,
            },
            castTime: {
              turns: 1,
            },
          },
        },
        {
          id: "pathOption:mnich:droga_plomienia:21:furia_ognistych_kopniec",
          kind: "pathOption",
          name: "Furia Ognistych Kopnięć",
          page: 126,
          text: "zwiększa zasięg odskoku z „Kopnięcia Wschodzącego Słońca” do 5j. Po wykonaniu zdolności możesz odskoczyć w dowolną stronę i odległość [nie tylko na maksymalną], oraz jeśli wylądujesz na innej istocie, możesz powtórzyć tę zdolność jako akcję darmową, o standardowym koszcie Energii. Darmowe użycia „Kopnięcia Wschodzącego Słońca” z efektu „Nauk Klasztornych” mogą się kumulować.",
          classPathId: "classPath:mnich:droga_plomienia",
          level: 21,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_plomienia:10",
        kind: "pathLevel",
        name: "Poziom 10",
        page: 126,
        text: "Otrzymujesz 1 z poniższych [w zależności od wybranego talentu specjalizacji poziomu 10-tego].",
        classPathId: "classPath:mnich:droga_plomienia",
        level: 10,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_plomienia:10:rozpalenie_wiatr_jak_podloga",
          kind: "pathOption",
          name: "Rozpalenie [„Wiatr jak podłoga”]",
          page: 126,
          text: "po zadaniu obrażeń krytycznych, zwiększasz kolejne obrażenia typu „Ogień” o 1d4 i skraca czas rzucania kolejnej zdolności z Księgi Ognia maga o czasie rzucania 1 tury o 0,5 tury. Efekt nie kumuluje się.",
          classPathId: "classPath:mnich:droga_plomienia",
          level: 10,
        },
        {
          id: "pathOption:mnich:droga_plomienia:10:plomien_zycia_medycyna_poludnia",
          kind: "pathOption",
          name: "Płomień Życia [„Medycyna Południa”]",
          page: 126,
          text: "po zadaniu obrażeń typu „Ogień”, twoja kolejna zdolność lecząca przywróci 1 Życia więcej i kosztować będzie 1 Energii mniej. Efekt kumuluje się do 2 razy.",
          classPathId: "classPath:mnich:droga_plomienia",
          level: 10,
        },
        {
          id: "pathOption:mnich:droga_plomienia:10:latwopalny_alkohol_zawodowy_alkoholik",
          kind: "pathOption",
          name: "Łatwopalny alkohol [„Zawodowy Alkoholik”]",
          page: 126,
          text: "istoty spowolnione gorzałką otrzymują 150% obrażeń od Ognia [nie kumuluje się z podwojeniem obrażeń „Ognistego Oddechu]. Zdolność „Oplucie Gorzałką” może liczyć się jako akcja typu „Inne” [można więc użyć innego typu zdolności obok niej w turze].",
          classPathId: "classPath:mnich:droga_plomienia",
          level: 10,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
