import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:kaplan:prorok",
    kind: "classPath",
    name: "Prorok",
    page: 108,
    images: [
      {
        src: "/wiki/images/classPath/kaplan_prorok.avif",
        page: 108,
        width: 588,
        height: 490,
      },
      {
        src: "/wiki/images/classPath/kaplan_prorok_02.avif",
        page: 108,
        width: 555,
        height: 732,
      },
    ],
    text: "",
    classId: "class:kaplan",
  },
  levels: [
    {
      level: {
        id: "pathLevel:kaplan:prorok:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 108,
        text: "",
        classPathId: "classPath:kaplan:prorok",
        level: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:prorok:1:jasnowidzenie",
          kind: "pathOption",
          name: "Jasnowidzenie",
          page: 108,
          text: "na początku sesji wykonujesz 3 rzuty d100. Rzuty te mogą odpowiadać akcjom z przyszłości.\n\nGdy istota którą widzisz wykonuje test, którego jesteś świadomy, możesz podmienić wynik rzutu z jedną z wyrzuconych przez Ciebie kości. Możesz zamienić rzuty swoje, sojusznika lub wroga.\n\nPodmiana następuje po ujawnieniu efektu rzutu [np. trafienie, trafienie kryt., niepowodzenie itp.]. Rzut sprzed zamiany uważany jest za alternatywną przyszłość, która się nie wydarzyła. Zamiany można użyć 1 raz na turę (obecnej istoty)",
          fields: {
            Odnowienie: "raz na turę",
          },
          classPathId: "classPath:kaplan:prorok",
          level: 1,
          mechanics: {
            cooldown: {
              every: 1,
              unit: "turn",
            },
          },
        },
        {
          id: "pathOption:kaplan:prorok:1:swiadek_przeznaczenia",
          kind: "pathOption",
          name: "Świadek Przeznaczenia",
          page: 108,
          text: "kiedy osiągniesz 40 SPT, zyskujesz 1 dodatkowy Punkt Przeznaczenia.",
          classPathId: "classPath:kaplan:prorok",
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
          id: "pathOption:kaplan:prorok:1:medrzec",
          kind: "pathOption",
          name: "Mędrzec",
          page: 108,
          text: "twoja Inteligencja rośnie o 5+1/5 SPT.",
          classPathId: "classPath:kaplan:prorok",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 5,
              per: { of: "SPT", every: 5 },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:prorok:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 108,
        text: "",
        classPathId: "classPath:kaplan:prorok",
        level: 4,
      },
      options: [
        {
          id: "pathOption:kaplan:prorok:4:zamyslenie_proroka",
          kind: "pathOption",
          name: "Zamyślenie Proroka",
          page: 108,
          text: "możesz pogrążyć się w zadumie, by zapytać siły wyższe o odpowiedź na jasno określone przez siebie pytanie. Pytanie nie powinno tyczyć się wyników określonych akcji, a informacji statycznych [lokacja, tożsamość itp.]. Odpowiedź najczęściej pojawi się w formie wizji, nie zawsze łatwej do interpretacji. Nie musi ona zawierać dokładnej odpowiedzi na zadane pytanie.\n\nPrzeprowadzenie rytuału zajmuje 30 minut. Możesz przeprowadzić 1 rytuał dziennie.",
          classPathId: "classPath:kaplan:prorok",
          level: 4,
        },
        {
          id: "pathOption:kaplan:prorok:4:opt_2",
          kind: "pathOption",
          name: "+4 SPT",
          page: 108,
          text: "+4 SPT",
          classPathId: "classPath:kaplan:prorok",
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
        id: "pathLevel:kaplan:prorok:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 108,
        text: "",
        classPathId: "classPath:kaplan:prorok",
        level: 9,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:prorok:9:prorok_swiatlosci",
          kind: "pathOption",
          name: "Prorok Światłości",
          page: 108,
          text: "użycie Jasnowidzenia umożliwia Prorokowi rzucenie „Szybkiego Uzdrowienia” jako akcji darmowej z bazowym kosztem energii. Jeśli wartość użyta przy podmianie mieście się w zakresie trafienia krytycznego Proroka, może zamiast tego użyć „Uzdrowienia”. Efekt może się aktywować raz na turę.",
          classPathId: "classPath:kaplan:prorok",
          level: 9,
        },
        {
          id: "pathOption:kaplan:prorok:9:prorok_pustki",
          kind: "pathOption",
          name: "Prorok Pustki",
          page: 108,
          text: "użycie Jasnowidzenia umożliwia Prorokowi rzucenie „Uderzenia Umysłu” jako akcji darmowej z bazowym kosztem energii. Jeśli wartość użyta przy podmianie mieści się w zakresie trafienia krytycznego Proroka, może zamiast tego użyć „Pocisku Pustki”. Efekt może się aktywować raz na turę.",
          classPathId: "classPath:kaplan:prorok",
          level: 9,
        },
        {
          id: "pathOption:kaplan:prorok:9:prorok_bogow",
          kind: "pathOption",
          name: "Prorok Bogów",
          page: 108,
          text: "jeśli nie posiadasz już reakcji, możesz zapłacić 2 punkty Energii, by móc wykonać kolejną reakcję. Twoja szansa na sukces tej reakcji jest większa o 3+1/10 SPT. Efektu tego można użyć nie więcej niż raz na turę.",
          fields: {
            Koszt: "2 Energii",
            Odnowienie: "raz na turę",
          },
          classPathId: "classPath:kaplan:prorok",
          level: 9,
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
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:prorok:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 108,
        text: "",
        classPathId: "classPath:kaplan:prorok",
        level: 13,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:prorok:13:skupienie_na_wizji",
          kind: "pathOption",
          name: "Skupienie na Wizji",
          page: 108,
          text: "akcja „Skupienie” zajmuje teraz jedynie 0,5 tury. Dodatkowo zapewnia ona zwiększenie wartości obrażeń, leczenia lub [[osłony|keyword:oslona]] będących efektem najbliższej rzuconej z sukcesem zdolności Proroka (w tej lub kolejnej turze) o 1d4.",
          classPathId: "classPath:kaplan:prorok",
          level: 13,
        },
        {
          id: "pathOption:kaplan:prorok:13:prorocze_sny",
          kind: "pathOption",
          name: "Prorocze sny",
          page: 108,
          text: "na początku sesji wykonujesz dodatkowy rzut na Jasnowidzenie. Użycie Jasnowidzenia regeneruje Ci 2 punkty Energii.",
          classPathId: "classPath:kaplan:prorok",
          level: 13,
        },
        {
          id: "pathOption:kaplan:prorok:13:sprawdzajace_sie_wizje",
          kind: "pathOption",
          name: "Sprawdzające się wizje",
          page: 108,
          text: "szansa na sukces kolejnej akcji celu Jasnowidzenia rośnie o 20 (sojusznik) lub spada o 20 (wróg).",
          classPathId: "classPath:kaplan:prorok",
          level: 13,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:prorok:19",
        kind: "pathLevel",
        name: "Poziom 19",
        page: 108,
        text: "",
        classPathId: "classPath:kaplan:prorok",
        level: 19,
        choose: 2,
      },
      options: [
        {
          id: "pathOption:kaplan:prorok:19:ten_ktory_zmienia_terazniejszosc",
          kind: "pathOption",
          name: "Ten, który zmienia teraźniejszość",
          page: 108,
          text: "ilekroć używasz Punktu Przeznaczenia, by przerzucić szansę na sukces jednej z akcji, rzut odbywa się 2 razy i wybierany jest korzystniejszy wynik.",
          classPathId: "classPath:kaplan:prorok",
          level: 19,
        },
        {
          id: "pathOption:kaplan:prorok:19:ten_ktory_odmienia_kolej_rzeczy",
          kind: "pathOption",
          name: "Ten, który odmienia kolej rzeczy",
          page: 108,
          text: "możesz użyć swojego Punktu Przeznaczenia, by móc przerzucić rzut sojuszniczego celu [nie musi być chętny]. Jest to darmowa reakcja, którą możesz użyć raz na turę. Dodatkowo, zyskujesz 1 dodatkowy Punkt Przeznaczenia.",
          fields: {
            Typ: "reakcja",
            "Czas rzucania": "darmowe",
            Koszt: "1 Punkt Przeznaczenia",
            Odnowienie: "raz na turę",
          },
          classPathId: "classPath:kaplan:prorok",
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
          id: "pathOption:kaplan:prorok:19:ten_ktory_lamie_przeznaczenie",
          kind: "pathOption",
          name: "Ten, który łamie przeznaczenie",
          page: 108,
          text: "raz na dzień, możesz zużyć 2 Punkty Przeznaczenia, by użyć akcji „Trybu Heroicznego” bez niszczenia swojego Punktu Przeznaczenia.",
          fields: {
            Koszt: "2 Punkty Przeznaczenia",
            Odnowienie: "raz na dzień",
          },
          classPathId: "classPath:kaplan:prorok",
          level: 19,
          mechanics: {
            cooldown: {
              every: 1,
              unit: "day",
            },
          },
        },
        {
          id: "pathOption:kaplan:prorok:19:ten_ktory_widzi_przyszlosci",
          kind: "pathOption",
          name: "Ten, który widzi przyszłości",
          page: 108,
          text: "na początku sesji wykonujesz 1 dodatkowy rzut na „Jasnowidzenie”.",
          classPathId: "classPath:kaplan:prorok",
          level: 19,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
