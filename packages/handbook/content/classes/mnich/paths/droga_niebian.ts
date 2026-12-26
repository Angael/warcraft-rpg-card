import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:mnich:droga_niebian",
    kind: "classPath",
    name: "Droga Niebian",
    page: 121,
    images: [
      {
        src: "/wiki/images/classPath/mnich_droga_niebian.avif",
        page: 121,
        width: 608,
        height: 462,
      },
      {
        src: "/wiki/images/classPath/mnich_droga_niebian_02.avif",
        page: 121,
        width: 471,
        height: 448,
      },
    ],
    text: "",
    classId: "class:mnich",
  },
  levels: [
    {
      level: {
        id: "pathLevel:mnich:droga_niebian:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 121,
        text: "",
        classPathId: "classPath:mnich:droga_niebian",
        level: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_niebian:1:niebianskie_style",
          kind: "pathOption",
          name: "Niebiańskie Style",
          page: 121,
          text: "Mnich uczy się naśladować swoim stylem walki i kontrolą Chi boskich Opiekunów Pandarii. Poświęcając 0,5 tury, może wejść w jeden z poniższych stanów.\n- Styl Węża – co druga akcja, która zadaje obrażenia przynajmniej 1 wrogowi, regeneruje 1 punkt Energii dwóm wybranym istotom w zasięgu do 6 j. (może objąć Mnicha).\n- Styl Żurawia – za każdym razem, kiedy twoja zdolność przywraca punkty Życia sojusznikowi (lecz nie samemu Mnichowi), Mnich regeneruje 1d4 punkt Życia sobie lub wybranemu sojusznikowi w zasięgu do 6 j., który nie został uzdrowiony przez tą zdolność.\n- Styl Tygrysa – zwiększa obrażenia od ataków podstawowych i zdolności typu „Uderzenie” o +1, jak również zapewnia bonus +3 do Uniku i Parady.\n- Styl Wołu – zapewnia +1 Pancerza, jak również +10 do „Wytrzymałości” i „Koncentracji”.",
          classPathId: "classPath:mnich:droga_niebian",
          level: 1,
        },
        {
          id: "pathOption:mnich:droga_niebian:1:opt_2",
          kind: "pathOption",
          name: "Otrzymujesz umiejętność Mistycyzm (1).",
          page: 121,
          text: "Otrzymujesz umiejętność Mistycyzm (1).",
          classPathId: "classPath:mnich:droga_niebian",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:mistycyzm",
              rank: 1,
            },
          ],
        },
        {
          id: "pathOption:mnich:droga_niebian:1:opt_3",
          kind: "pathOption",
          name: "+1 AGY, +1 STA, +1 INT, +1 SPT,",
          page: 121,
          text: "+1 AGY, +1 STA, +1 INT, +1 SPT,",
          classPathId: "classPath:mnich:droga_niebian",
          level: 1,
          grants: [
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
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_niebian:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 121,
        text: "",
        classPathId: "classPath:mnich:droga_niebian",
        level: 4,
      },
      options: [
        {
          id: "pathOption:mnich:droga_niebian:4:plynne_przejscia",
          kind: "pathOption",
          name: "Płynne Przejścia",
          page: 121,
          text: "możesz zmienić/wejść w jeden ze stanów jako akcję darmową, jednak za koszt 2 punktów Kondycji. Można użyć raz na turę.",
          classPathId: "classPath:mnich:droga_niebian",
          level: 4,
          mechanics: {
            cooldown: {
              every: 1,
              unit: "turn",
            },
          },
        },
        {
          id: "pathOption:mnich:droga_niebian:4:opt_2",
          kind: "pathOption",
          name: "+2 Kondycji, +2 do wybranej Cechy",
          page: 121,
          text: "+2 Kondycji, +2 do wybranej Cechy",
          classPathId: "classPath:mnich:droga_niebian",
          level: 4,
          grants: [
            {
              kind: "resourceMax",
              resource: "stamina",
              amount: 2,
            },
            {
              kind: "characteristicChoice",
              id: "a",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_niebian:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 121,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:mnich:droga_niebian",
        level: 9,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_niebian:9:pielgrzym_czterech_swiatyn",
          kind: "pathOption",
          name: "Pielgrzym Czterech Świątyń",
          page: 121,
          text: "zyskujesz +3 PU do wydania na umiejętności podstawowe. Za każdy posiadany poziom umiejętności „Mistycyzm”, otrzymujesz +1 maksymalnej Energii. Za każdy poziom umiejętności „Wiedza o Świecie” posiadany przez postać, otrzymuje ona +1 Kondycji.",
          classPathId: "classPath:mnich:droga_niebian",
          level: 9,
          grants: [
            { kind: "points", pool: "freeBasicPu", amount: 3 },
            {
              kind: "resourceMax",
              resource: "energy",
              amount: 0,
              per: { of: "skill:mistycyzm", every: 1 },
            },
            {
              kind: "resourceMax",
              resource: "stamina",
              amount: 0,
              per: { of: "skill:wiedza_o_swiecie", every: 1 },
            },
          ],
        },
        {
          id: "pathOption:mnich:droga_niebian:9:dar_wszystkich_niebian",
          kind: "pathOption",
          name: "Dar Wszystkich Niebian",
          page: 121,
          text: "otrzymujesz wszystkie pozostałe talenty 5-tego poziomu Mnicha.",
          classPathId: "classPath:mnich:droga_niebian",
          level: 9,
        },
        {
          id: "pathOption:mnich:droga_niebian:9:wojownik_zlotego_lotosu",
          kind: "pathOption",
          name: "Wojownik Złotego Lotosu",
          page: 121,
          text: "zapewnia dostęp do zdolności pierwszego Kręgu z ksiąg Paladyna. Zapewnia +2 PU do wydania na zdolności aktywne z tych ksiąg. Zwiększa Charyzmę (CHA) postaci o +1 za każdą wykupioną zdolność z ksiąg Paladyna (maksymalnie do +10).",
          classPathId: "classPath:mnich:droga_niebian",
          level: 9,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:swiatlo",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ochrona",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:pomsta",
              maxCircle: 1,
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: [
                "abilitySchool:swiatlo",
                "abilitySchool:ochrona",
                "abilitySchool:pomsta",
              ],
              activeOnly: true,
            },
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 0,
              per: {
                of: "boughtAbilities",
                every: 1,
                max: 10,
                abilities: {
                  schoolIds: [
                    "abilitySchool:swiatlo",
                    "abilitySchool:ochrona",
                    "abilitySchool:pomsta",
                  ],
                },
              },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_niebian:14",
        kind: "pathLevel",
        name: "Poziom 14",
        page: 121,
        text: "",
        classPathId: "classPath:mnich:droga_niebian",
        level: 14,
      },
      options: [
        {
          id: "pathOption:mnich:droga_niebian:14:dotyk_niebios",
          kind: "pathOption",
          name: "Dotyk Niebios",
          page: 121,
          text: "pierwszy atak podstawowy wyprowadzony przez Mnicha po wejściu w jeden ze stanów (w tej lub kolejnej turze) wywoła dodatkowy efekt, zależny od stanu:\n- Oddech Węża – niezależnie czy atak został zniweczony czy nie, po jego ukończeniu Mnich zadaje celowi dodatkowo 1d4 punkty obrażeń [[prawdziwych|keyword:prawdziwe]] i przywraca sobie tyle samo Energii. Efekt liczy się jako zdolność natychmiastowa.\n- Skrzydło Żurawia – niezależnie czy atak został zniweczony czy nie, po jego ukończeniu Mnich wyzwala falę światła, która na rozbłysku wokół Mnicha zadaje 1d6+1 obrażeń [[przebijających|keyword:przebijajace]] wrogom i przywraca tyle samo punktów Życia sojusznikom. Efekt liczy się jako zdolność natychmiastowa.\n- Pazur Tygrysa – atak podstawowy wzmocniony tym efektem ma +10% szansy na trafienie krytyczne. Jeśli zada obrażenia, Mnich może wykonać następną akcję „Ruch” w tej turze jako akcję darmową.\n- Wola Wołu – niezależnie czy atak został zniweczony czy nie, po jego ukończeniu Mnich zostaje objęty efektem wzmocnienia, który utrzymuje się maksymalnie do końca kolejnej tury Mnicha – jeśli w jego czasie Mnich otrzyma obrażenia, efekt zniknie i przywróci mu 1d8+2 punktów Życia.",
          classPathId: "classPath:mnich:droga_niebian",
          level: 14,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_niebian:19",
        kind: "pathLevel",
        name: "Poziom 19",
        page: 121,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:mnich:droga_niebian",
        level: 19,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_niebian:19:cykl_niebios",
          kind: "pathOption",
          name: "Cykl Niebios",
          page: 121,
          text: "kiedy wykonujesz atak wzmocniony „Dotykiem Niebios”, kolejny atak wzmocniony „Dotykiem Niebios” (maksymalnie w ciągu minuty) ma podwojone wartości liczbowe tego efektu (np. bonus do traf. kryt. rośnie do +20%, a fala ze „Skrzydła Żurawia” ma wartość 2d6+2).\n\nKolejne efekty stanowią trzykrotność, a następnie czterokrotność wartości bazowych. Powtórzenie jakiegokolwiek ze stanów resetuje efekt tej zdolności.",
          classPathId: "classPath:mnich:droga_niebian",
          level: 19,
        },
        {
          id: "pathOption:mnich:droga_niebian:19:mistrzostwo_wszystkich_sciezek",
          kind: "pathOption",
          name: "Mistrzostwo wszystkich ścieżek",
          page: 121,
          text: "jeśli Mnich rozwinął przynajmniej dwukrotnie wartości każdej z tych Cech: AGY, STA, INT SPT, zyskuje dostęp do wszystkich talentów 10-tego poziomu Mnicha i +4 PU do wydania na zdolności aktywne.",
          classPathId: "classPath:mnich:droga_niebian",
          level: 19,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
