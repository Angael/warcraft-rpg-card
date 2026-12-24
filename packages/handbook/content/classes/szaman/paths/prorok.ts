import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:szaman:prorok",
    kind: "classPath",
    name: "Prorok",
    page: 138,
    images: [
      {
        src: "/wiki/images/classPath/szaman_prorok.avif",
        page: 138,
        width: 594,
        height: 390,
      },
      {
        src: "/wiki/images/classPath/szaman_prorok_02.avif",
        page: 138,
        width: 530,
        height: 381,
      },
      {
        src: "/wiki/images/classPath/szaman_prorok_03.avif",
        page: 138,
        width: 586,
        height: 755,
      },
    ],
    text: "",
    classId: "class:szaman",
  },
  levels: [
    {
      level: {
        id: "pathLevel:szaman:prorok:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 138,
        text: "",
        classPathId: "classPath:szaman:prorok",
        level: 1,
      },
      options: [
        {
          id: "pathOption:szaman:prorok:1:jasnowidzenie",
          kind: "pathOption",
          name: "Jasnowidzenie",
          page: 138,
          text: "na początku sesji wykonujesz 3 rzuty d100. Rzuty te mogą odpowiadać akcjom z przyszłości. Gdy istota którą widzisz wykonuje test, którego jesteś świadomy, możesz podmienić wynik rzutu z jedną z wyrzuconych przez Ciebie kości.\n\nMożesz zamienić rzuty swoje, sojusznika lub wroga. Podmiana następuje po ujawnieniu efektu rzutu [np. trafienie, trafienie kryt., niepowodzenie itp.]. Rzut sprzed zamiany uważany jest za alternatywną przyszłość, która się nie wydarzyła. Zamiany można użyć 1 raz na turę (obecnej istoty)",
          fields: {
            Odnowienie: "raz na turę",
          },
          classPathId: "classPath:szaman:prorok",
          level: 1,
          mechanics: {
            cooldown: {
              every: 1,
              unit: "turn",
            },
          },
        },
        {
          id: "pathOption:szaman:prorok:1:swiadek_przeznaczenia",
          kind: "pathOption",
          name: "Świadek Przeznaczenia",
          page: 138,
          text: "kiedy osiągniesz 40 SPT, zyskujesz 1 dodatkowy [[Punkt Przeznaczenia|keyword:punkty_przeznaczenia]].",
          classPathId: "classPath:szaman:prorok",
          level: 1,
          grants: [
            {
              kind: "destinyPoints",
              amount: 0,
              per: { of: "SPT", every: 40, max: 1 },
            },
          ],
        },
        {
          id: "pathOption:szaman:prorok:1:zaufany",
          kind: "pathOption",
          name: "Zaufany",
          page: 138,
          text: "twoja Charyzma rośnie o 5+1/5 SPT.",
          classPathId: "classPath:szaman:prorok",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 5,
              per: { of: "SPT", every: 5 },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:prorok:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 138,
        text: "",
        classPathId: "classPath:szaman:prorok",
        level: 13,
        choose: 2,
      },
      options: [
        {
          id: "pathOption:szaman:prorok:13:przewidywanie_ruchow",
          kind: "pathOption",
          name: "Przewidywanie ruchów",
          page: 138,
          text: "jeśli nie posiadasz już reakcji, możesz zapłacić 2 punkty Energii, by móc wykonać kolejną reakcję. Twoja szansa na sukces tej reakcji jest większa o 3+1/10 SPT. Efektu tego można użyć nie więcej niż raz na turę.",
          fields: {
            Koszt: "2 Energii",
            Odnowienie: "raz na turę",
          },
          classPathId: "classPath:szaman:prorok",
          level: 13,
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 2,
              },
            ],
            cooldown: {
              every: 1,
              unit: "turn",
            },
          },
        },
        {
          id: "pathOption:szaman:prorok:13:skupienie_na_wizji",
          kind: "pathOption",
          name: "Skupienie na Wizji",
          page: 138,
          text: "akcja „Skupienie” zajmuje teraz jedynie 0,5 tury. Dodatkowo zapewnia ona +4% szansy na trafienie krytyczne na 3 kolejne ataki podstawowe [lub zdolności, jeśli mogą one skorzystać z trafień krytycznych].",
          classPathId: "classPath:szaman:prorok",
          level: 13,
        },
        {
          id: "pathOption:szaman:prorok:13:wykorzystanie_zmian",
          kind: "pathOption",
          name: "Wykorzystanie zmian",
          page: 138,
          text: "użycie Jasnowidzenia umożliwia Prorokowi wyprowadzić 1 darmowy atak podstawowy lub użyć darmowego „Pocisku Błyskawic” ze standardowym kosztem energii. Efekt może się aktywować raz na turę.",
          classPathId: "classPath:szaman:prorok",
          level: 13,
        },
        {
          id: "pathOption:szaman:prorok:13:wstrzasajace_unizenie",
          kind: "pathOption",
          name: "Wstrząsające Uniżenie",
          page: 138,
          text: "kiedy użyjesz zdolności „Wstrząs” [talent poziomu 5-tego], zyskujesz dodatkowe 0,5 tury w swojej kolejnej turze.",
          classPathId: "classPath:szaman:prorok",
          level: 13,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:prorok:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 138,
        text: "",
        classPathId: "classPath:szaman:prorok",
        level: 4,
      },
      options: [
        {
          id: "pathOption:szaman:prorok:4:pytanie_do_duchow",
          kind: "pathOption",
          name: "Pytanie do Duchów",
          page: 138,
          text: "możesz pogrążyć się w rytuale, by zapytać siły wyższe o odpowiedź na jasno określone przez siebie pytanie. Pytanie nie powinno tyczyć się wyników określonych akcji, a informacji statycznych [lokacja, tożsamość itp.]. Odpowiedź najczęściej pojawi się w formie wizji, nie zawsze łatwej do interpretacji. Duchy nie są wszechwiedzące, są tajemnice ukryte nawet przed nimi.\n\nPrzeprowadzenie rytuału zajmuje 30 minut. Możesz przeprowadzić 1 rytuał dziennie.",
          classPathId: "classPath:szaman:prorok",
          level: 4,
        },
        {
          id: "pathOption:szaman:prorok:4:4_spt",
          kind: "pathOption",
          name: "+4 SPT",
          page: 138,
          text: "+4 SPT",
          classPathId: "classPath:szaman:prorok",
          level: 4,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 4,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:prorok:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 138,
        text: "",
        classPathId: "classPath:szaman:prorok",
        level: 9,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:szaman:prorok:9:prorocze_sny",
          kind: "pathOption",
          name: "Prorocze sny",
          page: 138,
          text: "na początku sesji wykonujesz dodatkowy rzut na Jasnowidzenie. Użycie Jasnowidzenia regeneruje Ci 2 punkty Energii.",
          classPathId: "classPath:szaman:prorok",
          level: 9,
        },
        {
          id: "pathOption:szaman:prorok:9:sprawdzajace_sie_wizje",
          kind: "pathOption",
          name: "Sprawdzające się wizje",
          page: 138,
          text: "szansa na sukces kolejnej akcji celu Jasnowidzenia rośnie o 20 (sojusznik) lub spada o 20 (wróg).",
          classPathId: "classPath:szaman:prorok",
          level: 9,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:prorok:19",
        kind: "pathLevel",
        name: "Poziom 19",
        page: 138,
        text: "",
        classPathId: "classPath:szaman:prorok",
        level: 19,
        choose: 2,
      },
      options: [
        {
          id: "pathOption:szaman:prorok:19:ten_ktory_zmienia_terazniejszosc",
          kind: "pathOption",
          name: "Ten, który zmienia teraźniejszość",
          page: 138,
          text: "ilekroć używasz [[Punktu Przeznaczenia|keyword:punkty_przeznaczenia]], by przerzucić szansę na sukces jednej z akcji, rzut odbywa się 2 razy i wybierany jest korzystniejszy wynik.",
          classPathId: "classPath:szaman:prorok",
          level: 19,
        },
        {
          id: "pathOption:szaman:prorok:19:ten_ktory_odmienia_kolej_rzeczy",
          kind: "pathOption",
          name: "Ten, który odmienia kolej rzeczy",
          page: 138,
          text: "możesz użyć swojego [[Punktu Przeznaczenia|keyword:punkty_przeznaczenia]], by móc przerzucić rzut sojuszniczego celu [nie musi być chętny]. Jest to darmowa reakcja, którą możesz użyć raz na turę. Dodatkowo, zyskujesz 1 dodatkowy Punkt Przeznaczenia.",
          fields: {
            Typ: "reakcja",
            "Czas rzucania": "darmowe",
            Koszt: "1 Punkt Przeznaczenia",
            Odnowienie: "raz na turę",
          },
          classPathId: "classPath:szaman:prorok",
          level: 19,
          grants: [
            {
              kind: "destinyPoints",
              amount: 1,
            },
          ],
          mechanics: {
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
          id: "pathOption:szaman:prorok:19:ten_ktory_lamie_przeznaczenie",
          kind: "pathOption",
          name: "Ten, który łamie przeznaczenie",
          page: 138,
          text: "raz na dzień, możesz zużyć 2 [[Punkty Przeznaczenia|keyword:punkty_przeznaczenia]], by użyć akcji „Trybu Heroicznego” bez niszczenia swojego Punktu Przeznaczenia.",
          fields: {
            Koszt: "2 Punkty Przeznaczenia",
            Odnowienie: "raz na dzień",
          },
          classPathId: "classPath:szaman:prorok",
          level: 19,
          mechanics: {
            cooldown: {
              every: 1,
              unit: "day",
            },
          },
        },
        {
          id: "pathOption:szaman:prorok:19:ten_ktory_widzi_przyszlosci",
          kind: "pathOption",
          name: "Ten, który widzi przyszłości",
          page: 138,
          text: "na początku sesji wykonujesz 1 dodatkowy rzut na „Jasnowidzenie”.",
          classPathId: "classPath:szaman:prorok",
          level: 19,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
