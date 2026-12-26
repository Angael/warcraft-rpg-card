import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:mag:technomag",
    kind: "classPath",
    name: "Technomag",
    page: 168,
    images: [
      {
        src: "/wiki/images/classPath/mag_technomag.avif",
        page: 168,
        width: 606,
        height: 369,
      },
      {
        src: "/wiki/images/classPath/mag_technomag_02.avif",
        page: 168,
        width: 602,
        height: 415,
      },
      {
        src: "/wiki/images/classPath/mag_technomag_03.avif",
        page: 168,
        width: 605,
        height: 451,
      },
    ],
    text: "",
    classId: "class:mag",
  },
  levels: [
    {
      level: {
        id: "pathLevel:mag:technomag:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 168,
        text: "",
        classPathId: "classPath:mag:technomag",
        level: 1,
      },
      options: [
        {
          id: "pathOption:mag:technomag:1:majsterkowicz",
          kind: "pathOption",
          name: "Majsterkowicz",
          page: 168,
          text: "zyskujesz dostęp do Księgi Inżynierii Ogólnej i Rozbiórki majstra. Otrzymujesz za darmo zdolność „Zawodowy Inżynier”, „Złom” oraz 2 PU do wydania na zdolności z tych Ksiąg.",
          classPathId: "classPath:mag:technomag",
          level: 1,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:inzynieria_ogolna:zawodowy_inzynier",
            },
            {
              kind: "ability",
              abilityId: "ability:inzynieria_ogolna:zlom",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:inzynieria_ogolna",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:rozbiorka",
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: [
                "abilitySchool:inzynieria_ogolna",
                "abilitySchool:rozbiorka",
              ],
            },
          ],
        },
        {
          id: "pathOption:mag:technomag:1:wynalazca",
          kind: "pathOption",
          name: "Wynalazca",
          page: 168,
          text: "zyskujesz dostęp do projektów z Suplementu Magicznych Wynalazków. Wytworzenie każdego wynalazku zajmuje 6 godzin oraz kosztuje 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]]. Zaczynasz grę z 1 wybranym wynalazkiem [z wynalazków tych może korzystać tylko Technomag].",
          classPathId: "classPath:mag:technomag",
          level: 1,
        },
        {
          id: "pathOption:mag:technomag:1:podreczny_warsztat",
          kind: "pathOption",
          name: "Podręczny warsztat",
          page: 168,
          text: "zwiększa maksymalne Obciążenie o 2 j. Otrzymujesz 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]] oraz „Majsterkowanie (1 i 2)”.",
          classPathId: "classPath:mag:technomag",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:majsterkowanie",
              rank: 2,
            },
            {
              kind: "resourceMax",
              resource: "preparationPoints",
              amount: 1,
            },
            { kind: "derivedStat", stat: "maxLoad", amount: 2 },
          ],
        },
        {
          id: "pathOption:mag:technomag:1:opt_4",
          kind: "pathOption",
          name: "+2 AGY, +2 INT",
          page: 168,
          text: "+2 AGY, +2 INT",
          classPathId: "classPath:mag:technomag",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "AGY",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "INT",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:technomag:11",
        kind: "pathLevel",
        name: "Poziom 11",
        page: 168,
        text: "",
        classPathId: "classPath:mag:technomag",
        level: 11,
      },
      options: [
        {
          id: "pathOption:mag:technomag:11:mana_bomby",
          kind: "pathOption",
          name: "Mana-bomby",
          page: 168,
          text: "twoje materiały wybuchowe zyskują następujące efekty (w zależności od wybranego talentu na poziomie 10-tym):\n- „Specjalizacja w Magii Ognia”: cele zostają objęte zdolnością „Podpalenie” [bez kosztów, przeliczniki z INT Technomaga]. Otrzymujesz zdolność „Niszczycielskie Eksplozje”.\n- „Specjalizacja w Magii Mrozu”: cele zostają Spowolnione (2,1). Za każdy cel, który otrzymał obrażenia, generujesz ładunek „Lodowych Sopli”.\n- „Specjalizacja w Magii Tajemnej”: obrażenia wybuchów stają się natychmiastowe, a obszar wybuchu (lub rozstawionego Pola Minowego) zwiększa się do (X+1). Jeśli co najmniej 5 istot otrzymało obrażenia, regenerujesz 1d4+1 Energii.",
          classPathId: "classPath:mag:technomag",
          level: 11,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:rozbiorka:niszczycielskie_eksplozje",
              when: {
                has: "talent:mag:10:specjalizacja_w_magii_ognia",
              },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:technomag:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 168,
        text: "",
        classPathId: "classPath:mag:technomag",
        level: 4,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:technomag:4:wzmocniony_lancuch",
          kind: "pathOption",
          name: "Wzmocniony łańcuch",
          page: 168,
          text: "zwiększa obrażenia „Ostrza Łańcuchowego” o 1+1/10 Poziomu Technomaga. Może być używane jako broń dwuręczna, zadająca 1d10+5, o koszcie Energii zwiększonym do 3.",
          classPathId: "classPath:mag:technomag",
          level: 4,
        },
        {
          id: "pathOption:mag:technomag:4:wzmocniona_lufa",
          kind: "pathOption",
          name: "Wzmocniona lufa",
          page: 168,
          text: "zasięg strzału „Strzelbą Ognia” zwiększa się o +1/15 INT. Zadanie obrażeń krytycznych tą bronią, obejmuje dodatkowo cel zdolnością „Podpalenie” maga [bez kosztów, przeliczniki z INT Technomaga].",
          classPathId: "classPath:mag:technomag",
          level: 4,
        },
        {
          id: "pathOption:mag:technomag:4:wzmocnione_rekawice",
          kind: "pathOption",
          name: "Wzmocnione rękawice",
          page: 168,
          text: "usuwa karę do umiejętności podstawowych Mechanicznej Ręki. Użytkownik może wydać 1 Energii, by obrażenia nią zadawane w tej turze wynosiły 1d6+1/20 STR (użytkownika) +1/15 INT (Technomaga).",
          classPathId: "classPath:mag:technomag",
          level: 4,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:technomag:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 168,
        text: "",
        classPathId: "classPath:mag:technomag",
        level: 16,
      },
      options: [
        {
          id: "pathOption:mag:technomag:16:cyber_zaplecze",
          kind: "pathOption",
          name: "Cyber-zaplecze",
          page: 168,
          text: "otrzymujesz zdolność „Mech-Plecak”. Waga „Mech-Plecaka” jest niwelowana, jeśli nosisz jeden z Magicznych Wynalazków („Mech Plecak” staje się ich modyfikacją). Zniszczenie „Mech Plecaka” nie niszczy Magicznego Wynalazku.",
          classPathId: "classPath:mag:technomag",
          level: 16,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:fortyfikacja:projekt_mech_plecak",
            },
          ],
        },
        {
          id: "pathOption:mag:technomag:16:opt_4",
          kind: "pathOption",
          name: "+2 PU do wydania na zdolności z Księgi Technologii lub Inżynierii Ogólnej",
          page: 168,
          text: "",
          classPathId: "classPath:mag:technomag",
          level: 16,
          grants: [
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: [
                "abilitySchool:ksiega_technologii",
                "abilitySchool:inzynieria_ogolna",
              ],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:technomag:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 168,
        text: "",
        classPathId: "classPath:mag:technomag",
        level: 7,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:technomag:7:magiczne_pradnice",
          kind: "pathOption",
          name: "Magiczne prądnice",
          page: 168,
          text: "po wydaniu 10 Energii w trakcie walki, możesz raz użyć „Mechanizm: Stacja z Uzbrojeniem” lub „Podkręcenie Stacji” jako akcję darmową bez kosztu Energii.",
          classPathId: "classPath:mag:technomag",
          level: 7,
        },
        {
          id: "pathOption:mag:technomag:7:przegrzanie",
          kind: "pathOption",
          name: "Przegrzanie",
          page: 168,
          text: "po wydaniu 10 Energii w trakcie walki, w następnej turze zostajesz Wyciszony, zadawane przez ciebie obrażenia wzrastają o +3, oraz kolejna akcja „Ruch” będzie darmowa.",
          classPathId: "classPath:mag:technomag",
          level: 7,
        },
        {
          id: "pathOption:mag:technomag:7:chmura_dymu",
          kind: "pathOption",
          name: "Chmura dymu",
          page: 168,
          text: "po wydaniu 10 Energii w trakcie walki, możesz otoczyć się dymem, by wejść w „Ukrycie” [niemagiczne, choć możesz zniknąć nawet na otwartej przestrzeni].",
          classPathId: "classPath:mag:technomag",
          level: 7,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:technomag:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 168,
        text: "",
        classPathId: "classPath:mag:technomag",
        level: 21,
      },
      options: [
        {
          id: "pathOption:mag:technomag:21:cudo_techniki",
          kind: "pathOption",
          name: "Cudo Techniki",
          page: 168,
          text: "możesz skonstruować Mecha, do którego jesteś w stanie wsiadać. Koszt to 15 żelaza, części o wartości 10 złota, 3 Kryształy Magiczne oraz 3 [[Punkty Przygotowania|keyword:punkty_przygotowania]]. Konstrukcja Mecha zajmuje 24h (można podzielić na max. 3 razy).",
          summons: [{ text: "Mecha", creatures: ["creature:mech_sterowany"] }],
          classPathId: "classPath:mag:technomag",
          level: 21,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
