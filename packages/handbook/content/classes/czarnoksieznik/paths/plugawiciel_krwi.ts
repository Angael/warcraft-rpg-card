import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:czarnoksieznik:plugawiciel_krwi",
    kind: "classPath",
    name: "Plugawiciel Krwi",
    page: 159,
    images: [
      {
        src: "/wiki/images/classPath/czarnoksieznik_plugawiciel_krwi.avif",
        page: 159,
        width: 493,
        height: 545,
      },
      {
        src: "/wiki/images/classPath/czarnoksieznik_plugawiciel_krwi_02.avif",
        page: 159,
        width: 499,
        height: 428,
      },
    ],
    text: "",
    classId: "class:czarnoksieznik",
  },
  levels: [
    {
      level: {
        id: "pathLevel:czarnoksieznik:plugawiciel_krwi:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 159,
        text: "",
        classPathId: "classPath:czarnoksieznik:plugawiciel_krwi",
        level: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:plugawiciel_krwi:1:oblakana_magia_krwi",
          kind: "pathOption",
          name: "Obłąkana Magia Krwi",
          page: 159,
          text: "zyskujesz dostęp do zdolności z mistycznej Księgi Krwi. Przeliczniki z SPT z księgi zamienione są na INT.",
          classPathId: "classPath:czarnoksieznik:plugawiciel_krwi",
          level: 1,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_krwi",
            },
            {
              kind: "modifySchool",
              schoolId: "abilitySchool:ksiega_krwi",
              note: "Przeliczniki z SPT z księgi zamienione są na INT.",
            },
          ],
        },
        {
          id: "pathOption:czarnoksieznik:plugawiciel_krwi:1:zasilenie_zyciem",
          kind: "pathOption",
          name: "Zasilenie Życiem",
          page: 159,
          text: "za każdym razem gdy zadajesz obrażenia własne lub płacisz Życiem za zdolność, zyskujesz ładunek Zasilenia. Możesz posiadać maksymalnie 10 ładunków. Utrzymują się przez godzinę. Możesz użyć ładunków [akcja darmowa] by wywołać jeden z poniższych efektów:\n- Zwiększasz swój zasięg ruchów o +1/+2/+3 do końca swojej tury – koszt: 2 ładunki\n- Kolejna istota przywołana przez Ciebie zyskuje +(3+1/5 poziomu) Życia – koszt: 3 ładunki\n- Twoja kolejna zdolność przywróci ci 50% zadanych obrażeń – koszt: 5 ładunków\n- Zadajesz wszystkim istotom w zasięgu 6j. 1d10 obrażeń [[prawdziwych|keyword:prawdziwe]] – koszt: 7 ładunków\n- Do początku kolejnej tury, wszystkie rzuty kością wykonujesz 2 razy i wybierasz lepszy wynik – koszt: 10 ładunków",
          classPathId: "classPath:czarnoksieznik:plugawiciel_krwi",
          level: 1,
        },
        {
          id: "pathOption:czarnoksieznik:plugawiciel_krwi:1:opt_3",
          kind: "pathOption",
          name: "-4 SPT, -2 STA, +10 Szaleństwa",
          page: 159,
          text: "-4 SPT, -2 STA, +10 [[Szaleństwa|keyword:szalenstwo]]",
          classPathId: "classPath:czarnoksieznik:plugawiciel_krwi",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: -4,
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: -2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:plugawiciel_krwi:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 159,
        text: "",
        classPathId: "classPath:czarnoksieznik:plugawiciel_krwi",
        level: 3,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:plugawiciel_krwi:3:wyssanie_krwi",
          kind: "pathOption",
          name: "Wyssanie Krwi",
          page: 159,
          text: "„Wyssanie Życia” przywraca teraz 100% zadanych obrażeń. Alternatywnie, zamiast leczyć się, możesz objąć cel efektem obrażeń w czasie „Słowa Krwi: Karmazynowa Zaraza”.",
          classPathId: "classPath:czarnoksieznik:plugawiciel_krwi",
          level: 3,
        },
        {
          id: "pathOption:czarnoksieznik:plugawiciel_krwi:3:demony_z_krwi",
          kind: "pathOption",
          name: "Demony z krwi",
          page: 159,
          text: "po zadaniu obrażeń w czasie, w zasięgu 3j. od celu możesz przywołać Żałosnego Impa. Efekt może wystąpić (1+1/33 [[Szaleństwa|keyword:szalenstwo]]) razy na turę.",
          summons: [
            { text: "Żałosnego Impa", creatures: ["creature:zalosny_imp"] },
          ],
          classPathId: "classPath:czarnoksieznik:plugawiciel_krwi",
          level: 3,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:plugawiciel_krwi:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 159,
        text: "",
        classPathId: "classPath:czarnoksieznik:plugawiciel_krwi",
        level: 9,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:plugawiciel_krwi:9:rozbryzg",
          kind: "pathOption",
          name: "Rozbryzg",
          page: 159,
          text: "gdy unieprzytomnisz wroga [istotę organiczną], którego zraniłeś w walce zdolnością z Księgi Krwi, możesz spowodować wybuch jego tkanek, zadając mu 2d4+1/5 INT obrażeń [[prawdziwych|keyword:prawdziwe]], oraz połowę obrażeń na obszarze rozbłysku wokół celu. Rozbryzg można aktywować raz na turę, maksymalnie 1/10 [[Szaleństwa|keyword:szalenstwo]] razy na dobę.",
          classPathId: "classPath:czarnoksieznik:plugawiciel_krwi",
          level: 9,
        },
        {
          id: "pathOption:czarnoksieznik:plugawiciel_krwi:9:skaziciel",
          kind: "pathOption",
          name: "Skaziciel",
          page: 159,
          text: "zadanie obrażeń atakiem podstawowym istocie objętą negatywnym efektem wywołanym przez Ciebie, zadaje dodatkowe +1/20 SPT obrażeń, oraz ma szansę na trafienie krytyczne zwiększoną o 2% za każdy negatywny efekt, którym jest objęta.\n\nZyskujesz dostęp do pancerzy skórzanych, a efekt „Oręża Rytualnego Prałata” obejmuje również gdy nosisz pancerze skórzane.",
          classPathId: "classPath:czarnoksieznik:plugawiciel_krwi",
          level: 9,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:plugawiciel_krwi:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 159,
        text: "",
        classPathId: "classPath:czarnoksieznik:plugawiciel_krwi",
        level: 12,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:plugawiciel_krwi:12:kula_krwi",
          kind: "pathOption",
          name: "Kula Krwi",
          page: 159,
          text: "masz możliwość przeprowadzenia rytuału, który wyssie z istoty krew i zmagazynuje ją w postaci kuli, lewitującej w odległości do 2 j. od postaci i podążającej za jej wolą. Cel musi mieć rozmiar średni lub duży i być żywy [nie Nieumarły, Konstrukt, Demon lub byt Pustki]. Przeprowadzenie rytuału zajmuje 10 minut i ma pewny sukces.\n\nKula znika, kiedy stracisz przytomność, uśniesz lub po upływie 24 godzin. Kula ma 7+poziom postaci punktów Życia. Istota objęta rytuałem otrzymuje obrażenia [[prawdziwe|keyword:prawdziwe]] o wartości Życia Kuli. Możesz kontrolować jedynie 1 kulę na raz. Kula nie może zostać uleczona.\n\nJako akcję [Inną] zajmującą 0,5 tury o pewnym sukcesie, możesz wyssać z Kuli 1d8+1/20 SPT Życia i zadać tyle samo obrażeń natychmiastowych, [[przebijających|keyword:przebijajace]] istocie w zasięgu 10 j. od postaci. Kula znika po wyczerpaniu zapasów zmagazynowanej krwi.",
          classPathId: "classPath:czarnoksieznik:plugawiciel_krwi",
          level: 12,
        },
        {
          id: "pathOption:czarnoksieznik:plugawiciel_krwi:12:demoniczna_krew",
          kind: "pathOption",
          name: "Demoniczna Krew",
          page: 159,
          text: "możesz przeprowadzić rytuał pozbawiający chętnego, lub unieruchomionego demona jego przesyconej mocą Fel krwi. Zasady jej wykorzystania są spisane w tabeli.",
          classPathId: "classPath:czarnoksieznik:plugawiciel_krwi",
          level: 12,
          refs: ["table:tabela_demonicznej_krwi"],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:plugawiciel_krwi:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 159,
        text: "",
        classPathId: "classPath:czarnoksieznik:plugawiciel_krwi",
        level: 17,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:plugawiciel_krwi:17:wypalenie_krwi",
          kind: "pathOption",
          name: "Wypalenie krwi",
          page: 159,
          text: "zadanie w jednej turze obrażeń atakiem podstawowym lub zdolnością z Księgi Krwi, a następnie z Księgi Zniszczenia, powoduje dodatkowe 1/20 INT [[prawdziwych|keyword:prawdziwe]] obrażeń.",
          classPathId: "classPath:czarnoksieznik:plugawiciel_krwi",
          level: 17,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:plugawiciel_krwi:23",
        kind: "pathLevel",
        name: "Poziom 23",
        page: 159,
        text: "",
        classPathId: "classPath:czarnoksieznik:plugawiciel_krwi",
        level: 23,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:plugawiciel_krwi:23:fel_w_zylach",
          kind: "pathOption",
          name: "Fel w żyłach",
          grants: [
            {
              kind: "derivedStat",
              stat: "criticalChance",
              amount: 10,
              when: {
                active:
                  "pathOption:czarnoksieznik:plugawiciel_krwi:23:fel_w_zylach",
              },
            },
            {
              kind: "derivedStat",
              stat: "meleeDamage",
              amount: 2,
              when: {
                active:
                  "pathOption:czarnoksieznik:plugawiciel_krwi:23:fel_w_zylach",
              },
            },
            {
              kind: "derivedStat",
              stat: "shotDamage",
              amount: 2,
              when: {
                active:
                  "pathOption:czarnoksieznik:plugawiciel_krwi:23:fel_w_zylach",
              },
            },
            {
              kind: "modifySchool",
              books: "all",
              ops: [{ op: "addValue", value: "damage", formula: "2" }],
              when: {
                active:
                  "pathOption:czarnoksieznik:plugawiciel_krwi:23:fel_w_zylach",
              },
            },
          ],
          page: 159,
          text: "zmieniasz całą swoją krew w żyłach w płonący Fel.\n\nPrzez 1/20 INT tur, wszystkie zadawane oraz otrzymywane przez Ciebie obrażenia wzrastają o 2 i otrzymujesz +10% do szansy na trafienie krytyczne. Na koniec tury twoja gorejąca krew zadaje tobie oraz istotom w zasięgu 4 j. od Ciebie 1d6+1/10 INT obrażeń, Można użyć jako darmowej akcji, raz na dobę.",
          fields: {
            "Czas rzucania": "darmowe",
            Odnowienie: "raz na dobę",
          },
          classPathId: "classPath:czarnoksieznik:plugawiciel_krwi",
          level: 23,
          mechanics: {
            castTime: {
              free: true,
            },
          },
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
