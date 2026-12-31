import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:mag:magiczne_ostrze",
    kind: "classPath",
    name: "Magiczne Ostrze",
    page: 166,
    images: [
      {
        src: "/wiki/images/classPath/mag_magiczne_ostrze.avif",
        page: 166,
        width: 557,
        height: 666,
      },
      {
        src: "/wiki/images/classPath/mag_magiczne_ostrze_02.avif",
        page: 166,
        width: 575,
        height: 688,
      },
    ],
    text: "",
    classId: "class:mag",
  },
  levels: [
    {
      level: {
        id: "pathLevel:mag:magiczne_ostrze:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 166,
        text: "",
        classPathId: "classPath:mag:magiczne_ostrze",
        level: 1,
      },
      options: [
        {
          id: "pathOption:mag:magiczne_ostrze:1:szermierz",
          kind: "pathOption",
          name: "Szermierz",
          page: 166,
          text: "otrzymujesz dostęp do księgi Walki Łotra. Zyskujesz zdolność „Szybki atak” z tejże księgi. Zyskujesz również zdolność „Nieczyste Zagrywki”, jednak nie możesz jej używać by powtarzać w turze akcji typu „zdolność”.\n\nNa poziomie 10-tym możesz wybrać talent „Największy Szermierz na całym Azeroth”, zamiast jednego z talentów z drzewka Maga. Jeśli go wybierzesz, możesz wykupić również zdolność „Zabójcza Kombinacja” z księgi Mistrzostwa Cienia łotra.",
          classPathId: "classPath:mag:magiczne_ostrze",
          level: 1,
          grants: [
            {
              kind: "talentOption",
              level: 10,
              talentIds: [
                "talent:lotr:10:najwiekszy_szermierz_na_calym_azeroth",
              ],
            },
            {
              kind: "ability",
              abilityId: "ability:walka:szybki_atak",
            },
            {
              kind: "ability",
              abilityId: "ability:walka:nieczyste_zagrywki",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:walka",
            },
          ],
        },
        {
          id: "pathOption:mag:magiczne_ostrze:1:jednorecznosc",
          kind: "pathOption",
          name: "Jednoręczność",
          grants: [
            {
              kind: "derivedStat",
              stat: "reactions",
              amount: 1,
              when: { situation: "freeHand" },
            },
          ],
          page: 166,
          text: "jeśli nie używasz w drugiej dłoni żadnego przedmiotu w czasie walki, zyskujesz dodatkową akcję reakcji na turę, jednak szansa na jej sukces jest obniżona o 15.",
          classPathId: "classPath:mag:magiczne_ostrze",
          level: 1,
        },
        {
          id: "pathOption:mag:magiczne_ostrze:1:opt_3",
          kind: "pathOption",
          name: "+2 WS, +2 AGY, +2 INT",
          page: 166,
          text: "",
          classPathId: "classPath:mag:magiczne_ostrze",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "WS",
              amount: 2,
            },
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
        id: "pathLevel:mag:magiczne_ostrze:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 166,
        text: "",
        classPathId: "classPath:mag:magiczne_ostrze",
        level: 3,
      },
      options: [
        {
          id: "pathOption:mag:magiczne_ostrze:3:glify_magiczne",
          kind: "pathOption",
          name: "Glify Magiczne",
          page: 166,
          text: "kiedy możesz wykonać darmowy atak podstawowy zapewniany przez „Szybki atak”, zamiast tego możesz użyć Glifu.",
          classPathId: "classPath:mag:magiczne_ostrze",
          level: 3,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:magiczne_ostrze:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 166,
        text: "",
        classPathId: "classPath:mag:magiczne_ostrze",
        level: 7,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:magiczne_ostrze:7:pancerze_lekkie",
          kind: "pathOption",
          name: "Pancerze Lekkie",
          page: 166,
          text: "dodaje klasę pancerza: lekkie. Zmniejsza maksymalną Energię o 4.",
          classPathId: "classPath:mag:magiczne_ostrze",
          level: 7,
          grants: [
            {
              kind: "resourceMax",
              resource: "energy",
              amount: -4,
            },
          ],
        },
        {
          id: "pathOption:mag:magiczne_ostrze:7:reakcja_tajemna",
          kind: "pathOption",
          name: "Reakcja tajemna",
          page: 166,
          text: "zyskujesz kolejną akcję reakcji, jednak szansa na jej sukces jest zmniejszona o 25.",
          classPathId: "classPath:mag:magiczne_ostrze",
          level: 7,
        },
        {
          id: "pathOption:mag:magiczne_ostrze:7:tajemna_mobilnosc",
          kind: "pathOption",
          name: "Tajemna Mobilność",
          page: 166,
          text: "zdolność „Błysk” może być użyta raz na turę jako akcja darmowa, jednak jej koszt przy takim zastosowaniu jest zwiększony o 2 Energii. Jeśli „Błysk” staje się akcją darmową z innego źródła, koszt Energii tej zdolności jest zniesiony.",
          classPathId: "classPath:mag:magiczne_ostrze",
          level: 7,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:magiczne_ostrze:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 166,
        text: "",
        classPathId: "classPath:mag:magiczne_ostrze",
        level: 12,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:magiczne_ostrze:12:gotowe_znaki",
          kind: "pathOption",
          name: "Gotowe znaki",
          page: 166,
          text: "możesz zużyć 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]], by jako darmową akcję móc użyć jednego ze swoich Glifów [można użyć raz na 4 tury]. Zyskujesz również 1 Punkt Przygotowania.",
          fields: {
            "Czas rzucania": "darmowe",
            Koszt: "1 Punkt Przygotowania",
            Odnowienie: "raz na 4 tury",
          },
          classPathId: "classPath:mag:magiczne_ostrze",
          level: 12,
          grants: [
            {
              kind: "resourceMax",
              resource: "preparationPoints",
              amount: 1,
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
            cooldown: {
              every: 4,
              unit: "turn",
            },
          },
        },
        {
          id: "pathOption:mag:magiczne_ostrze:12:lancuch_znakow_magicznych",
          kind: "pathOption",
          name: "Łańcuch Znaków Magicznych",
          page: 166,
          text: "użycie Glifu regeneruje Magowi 3 punkty Energii.",
          classPathId: "classPath:mag:magiczne_ostrze",
          level: 12,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:magiczne_ostrze:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 166,
        text: "",
        classPathId: "classPath:mag:magiczne_ostrze",
        level: 16,
      },
      options: [
        {
          id: "pathOption:mag:magiczne_ostrze:16:skumulowana_moc",
          kind: "pathOption",
          name: "Skumulowana Moc",
          page: 166,
          text: "użycie zdolności lub Glifu zwiększa obrażenia od kolejnego wyprowadzonego ataku podstawowego o 1d4. Jeśli atak ten zada obrażenia, zyskujesz +2 Odporności na Magię do początku kolejnej tury.",
          classPathId: "classPath:mag:magiczne_ostrze",
          level: 16,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:magiczne_ostrze:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 166,
        text: "",
        classPathId: "classPath:mag:magiczne_ostrze",
        level: 22,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:magiczne_ostrze:22:wachlarz_mieczy",
          kind: "pathOption",
          name: "Wachlarz Mieczy",
          page: 166,
          text: "za 0,5 tury [akcja typu „Inne”] masz możliwość [[przywołania|keyword:przywolanie]] 6 mieczy z czystej magii, które tworzą wachlarz za twoimi plecami. Koszt tej akcji to 6 Energii. Miecze dają Ci 24% szansy na „blok”.\n\nRaz na turę, jako akcję darmową, możesz chwycić jedno z ostrzy w swoją wolną rękę i wykonać nią atak podstawowy. Obrażenia tego ataku to 1d8+ 1/20 INT + 1/20 AGY. Niezależnie czy atak zadał obrażenia czy nie, miecz znika po jego wyprowadzeniu, a szansa na „blok” tej zdolności zmniejsza się o 4%. Skuteczny „blok” również powoduje utratę 1 miecza i spadek szansy na blok o 4%.\n\nWszystkie miecze znikają po upływie 10 tur. Można użyć raz na dzień.",
          fields: {
            Typ: "Inne",
            "Czas rzucania": "0,5 tury",
            Koszt: "6 Energii",
            Odnowienie: "raz na dzień",
          },
          classPathId: "classPath:mag:magiczne_ostrze",
          level: 22,
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 6,
              },
            ],
            castTime: {
              turns: 0.5,
            },
            cooldown: {
              every: 1,
              unit: "day",
            },
          },
        },
        {
          id: "pathOption:mag:magiczne_ostrze:22:mur_ostrzy",
          kind: "pathOption",
          name: "Mur Ostrzy",
          page: 166,
          text: "wytwarzasz mur wirujących ostrzy na wybranej pozycji. Mur obejmuje 3x1 j., a jego środek musi znajdować się w czasie rzucania w zasięgu 6+1/20 INT.\n\nPowstający mur odrzuca cele na swoim obszarze o 1d4 j. do tyłu względem Maga i zadaje im 2d8+1/10 INT obrażeń natychmiastowych. W każdą istotę, która przechodzi przez pola zajęte przez mur, wyprowadzone zostaje uderzenie o pewnym sukcesie, a którego obrażenia to 2d6+1/15 INT. Istoty, które otrzymały te obrażenia, zostają spowolnione (3,1).\n\nJest to zdolność o czasie rzucania 1 tury i szansie pewnej, koszcie Energii równym 6. Można użyć raz na 4 tury. Mur utrzymuje się przez 3 tury.",
          fields: {
            "Czas rzucania": "1 tura",
            Koszt: "6 Energii",
            Zasięg: "6+1/20 INT",
            Szansa: "pewne",
          },
          classPathId: "classPath:mag:magiczne_ostrze",
          level: 22,
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 6,
              },
            ],
            range: {
              base: 6,
              scale: {
                characteristic: "INT",
                add: 1,
                per: 20,
              },
            },
            castTime: {
              turns: 1,
            },
            cooldown: {
              every: 4,
              unit: "turn",
            },
          },
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
