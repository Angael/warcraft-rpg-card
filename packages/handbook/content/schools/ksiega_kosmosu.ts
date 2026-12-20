import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:ksiega_kosmosu",
    kind: "abilitySchool",
    name: "Księga Kosmosu",
    page: 441,
    text: "",
    pageEnd: 442,
    images: [
      {
        src: "/wiki/images/abilitySchool/ksiega_kosmosu.avif",
        page: 441,
        width: 679,
        height: 476,
      },
    ],
    circleNotes: {
      "3": "Dostęp do zdolności z tej księgi nie wymaga wyboru talentu na poziomie 10-tym, a zamiast tego są one dostępne po osiągnięciu poziomu 20-tego.",
    },
  },
  abilities: [
    {
      id: "ability:ksiega_kosmosu:wywyzszenie_konstelara",
      kind: "ability",
      name: "Wywyższenie Konstelara",
      page: 441,
      text: "Twoje ciało staje się złożone jedynie z Mocy Tajemnej. Od tej pory nie masz wartości Punktów Życia; za każdym razem, kiedy otrzymujesz obrażenia, zmniejszają one twoją wartość Punktów Energii. Zyskujesz nowy wzór na Energię, który równy jest: 1/5 STA + 1/5 SPT + (poziom x (SPT + STA)) / 20 + 10 (mały) lub 12 (średni) lub 14 (duży).\n\nWszystkie zdolności i efekty, które przywracają punkty Życia, zamiast tego przywracają Ci Energię, jednak jedynie 50% wartości (jeśli efekt przywróciłby Ci 12 Życia, przywróci zamiast tego 6 Energii, minimum 1). Nie musisz (i nie możesz) jeść, pić, spać ani oddychać.\n\nIlekroć umrzesz na Planie Rzeczywistym, twoja esencja wraca do Wymiaru Porządku, skąd może zostać przywołana (1 Punkt Przygotowania, 30 minut czasu) przez Przyjazną Ci postać z Sztuką Magiczną na poziomie 3 (możesz odmówić przywołania).\n\nMasz możliwość iluzorycznego zachowania swojej pierwotnej formy organicznej – wejście lub wyjście z formy organicznej zajmuje 0,5 tury. Będąc w formie organicznej, szanse wszystkich akcji oraz reakcji są zmniejszone o 10. Iluzję wyczuć mogą jedynie istoty posiadające „Wyczucie Aury (3)”, zdając specjalny rzut przeciwstawny przeciw Ukryciu + 20 postaci konstelara.",
      combat: {
        pending: [
          {
            need: "passive",
            note: "Energia zastępuje Życie: 1/5 STA + 1/5 SPT + (poziom x (SPT + STA)) / 20 + 10/12/14 według rozmiaru. Obrażenia zużywają Energię, leczenie przywraca 50% wartości (min. 1).",
          },
          {
            need: "transformation",
            note: "Wejście w iluzoryczną formę organiczną z pasywnej zdolności zajmuje 0,5 tury.",
          },
        ],
        passive: [
          {
            kind: "reminder",
            note: "Konstelar nie je, nie pije, nie śpi i nie oddycha; po śmierci na Planie Rzeczywistym może dobrowolnie wrócić przez przywołanie.",
          },
        ],
        effect: {
          kind: "form",
          exitCastTime: { turns: 0.5 },
          bonuses: [
            { kind: "chance", scope: { kind: "all" }, amount: -10 },
            {
              kind: "reminder",
              note: "Przeciw Wyczuciu Aury (3) test Ukrycia +20.",
            },
          ],
        },
      },
      activation: "pasywna",
      circle: 1,
    },
    {
      id: "ability:ksiega_kosmosu:podroze_przez_wielka_ciemnosc_miedzy_swiatami",
      kind: "ability",
      name: "Podróże przez Wielką Ciemność między Światami",
      page: 441,
      text: "Twoja „Teleportacja” i „Portal” mogą prowadzić do dowolnego znanego Ci miejsca w Stworzeniu. Niezależnie od dystansu, koszt użycia „Portalu” i wymagany przez niego test na „Koncentrację” lub „Wytrzymałość” odpowiadają Stopniowi 1. tej zdolności. Jeśli chcesz objąć tymi zdolnościami inną planetę lub inny wymiar, czas rzucania tych zdolności wydłuża się o minutę.",
      activation: "pasywna",
      circle: 1,
      requirements: ["INT >/= 60"],
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Teleportacja i Portal prowadzą do dowolnego znanego miejsca w Stworzeniu; Portal stosuje test jak dla Stopnia 1.",
          },
          {
            kind: "abilityNote",
            abilityIds: [
              "ability:ksiega_mocy_tajemnych:portal",
              "ability:ksiega_mocy_tajemnych:teleportacja",
            ],
            note: "Portal zawsze kosztuje jak Stopień 1; rzucone na inną planetę lub wymiar trwają o 1 minutę dłużej",
          },
        ],
      },
      puCost: 0,
      requirementRules: [
        [
          {
            kind: "stat",
            stats: ["INT"],
            min: 60,
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_kosmosu:ucielesnienie_magii_tajemnej",
      kind: "ability",
      name: "Ucieleśnienie Magii Tajemnej",
      page: 441,
      text: "Zmniejsza koszt Energii wszystkich zdolności (z twojej pierwotnej klasy) o 1. Zwiększa o +1 wartość obrażeń ze zdolności zadających obrażenia od Mocy Tajemnej. Zyskujesz nowy zasób – Kosmiczną Moc (KM), który to zasób jest wykorzystywany do używania niektórych potężnych zdolności z Księgi Kosmosu. Ilość Kosmicznej Mocy równa jest 1/5 INT. Na początku każdego dnia, regenerujesz 1d4+1 punktów KM.",
      combat: {
        counters: [{ id: "kosmiczna_moc", name: "Kosmiczna Moc" }],
        pending: [
          {
            need: "scopedBonus",
            note: "−1 Energii dla zdolności z pierwotnej klasy; +1 obrażeń zdolności zadających obrażenia od Mocy Tajemnej.",
          },
          {
            need: "counter",
            note: "Maksymalna Kosmiczna Moc = 1/5 INT; na początku dnia odzysk 1d4+1 KM.",
          },
        ],
      },
      activation: "pasywna",
      circle: 2,
    },
    {
      id: "ability:ksiega_kosmosu:plaszcz_mglawicy",
      kind: "ability",
      name: "Płaszcz Mgławicy",
      page: 442,
      text: "Otaczasz się niebiańską opoką, która zapewnia Ci 15% szansy na blok lub zwiększa twoją obecną szansę na blok o +7%.",
      combat: {
        effect: { kind: "buff", duration: { minutes: 60 }, bonuses: [] },
        pending: [
          {
            need: "buff",
            note: "Przez 1 godzinę: 15% bazowej szansy na Blok albo +7%, jeśli masz już szansę na Blok.",
          },
        ],
        counterCost: [
          {
            counter: "kosmiczna_moc",
            amount: 2,
            entryId: "ability:ksiega_kosmosu:ucielesnienie_magii_tajemnej",
          },
        ],
      },
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "natychmiastowe, wzmocnienie",
        "Czas rzucania": "1 tura",
        "Czas działania": "1 godzina",
        Koszt: "2 KM, 4 Energii",
        Szansa: "pewne",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
      },
      mechanics: {
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_kosmosu:kolapsar",
      kind: "ability",
      name: "Kolapsar",
      page: 442,
      text: "Wzmacniasz twój następny „Tajemny Wybuch” lub „Księżycowy Ogień” mocą zapadającej się gwiazdy. Zada on obrażenia przebijające, które dodatkowo będą wzmocnione o +2d4 obrażeń.",
      activation: "aktywna",
      circle: 3,
      puCost: 1,
      requirements: [
        "(mag): zdolność „Tajemny Wybuch, (druid): zdolność „Księżycowy Ogień”",
      ],
      combat: {
        effect: {
          kind: "buff",
          bonuses: [
            {
              kind: "damage",
              scope: {
                kind: "ability",
                abilityId: "ability:ksiega_mocy_tajemnych:tajemny_wybuch",
              },
              amount: "2d4",
            },
            {
              kind: "damage",
              scope: {
                kind: "ability",
                abilityId: "ability:rownowaga:ksiezycowy_ogien",
              },
              amount: "2d4",
            },
            {
              kind: "reminder",
              note: "Wzmocnione zaklęcie zadaje obrażenia przebijające.",
            },
          ],
          triggers: [
            {
              on: "use",
              scope: {
                kind: "ability",
                abilityId: "ability:ksiega_mocy_tajemnych:tajemny_wybuch",
              },
              endsEffect: true,
            },
            {
              on: "use",
              scope: {
                kind: "ability",
                abilityId: "ability:rownowaga:ksiezycowy_ogien",
              },
              endsEffect: true,
            },
          ],
        },
        counterCost: [
          {
            counter: "kosmiczna_moc",
            amount: 1,
            entryId: "ability:ksiega_kosmosu:ucielesnienie_magii_tajemnej",
          },
        ],
      },
      fields: {
        Typ: "wzmocnienie, przebijające",
        Obrażenia: "+2d4 [Magia Tajemna]",
        "Czas rzucania": "darmowa",
        Koszt: "1 KM",
        Szansa: "pewne",
      },
      mechanicsCurated: {
        cost: [],
      },
      mechanics: {
        castTime: {
          free: true,
        },
      },
      requirementRules: [null],
    },
    {
      id: "ability:ksiega_kosmosu:manipulacja_energia_prozni",
      kind: "ability",
      name: "Manipulacja Energią Próżni",
      page: 442,
      text: "Wytwarzasz obszar zmienionej energii próżni, w którego centrum znajdujesz się (w momencie wytworzenia, obszar nie przesuwa się jednak wraz z ruchami Konstelara). Granice obszaru stanowią niestabilne fluktuacje Magii Tajemnej – każda istota, która pragnie wejść lub opuścić strefę, musi zdać test na Wytrzymałość – jeśli nie zda otrzymuje 3d6+1/20 INT natychmiastowych obrażeń [[przebijających|keyword:przebijajace]], jeśli zaś zda otrzymuje połowę tych obrażeń.\n\nSam obszar wewnątrz, może być przez Ciebie zmodyfikowany – przy rzuceniu, wybierz 2 z poniższych efektów, by objąć nimi wnętrze obszaru:\n- wszystkie istoty zaczynające swoją turę na obszarze strefy, regenerują dodatkowo 1 punkt Energii\n- wszystkie istoty zaczynające swoją turę na obszarze strefy, tracą 1 punkt Energii (nie dotyczy Konstelara)\n- wszystkie istoty zaczynające swoją turę na obszarze strefy, zyskują spowolnienie (1,1) (nie dotyczy Konstelara)\n- na początku każdej kolejki inicjatywy na obszarze strefy dochodzi do wybuchu energii tajemnej. Każda obecna istota musi wykonać test na „Koncentrację” - jeśli nie zda, otrzymuje 2d4 natychmiastowych obrażeń [[prawdziwych|keyword:prawdziwe]], jeśli zda otrzymuje połowę tej wartości (nie dotyczy Konstelara)\n- zmniejsza szansę na sukces wszystkich akcji i reakcji (z wyjątkiem reakcji darmowych, jak np. „blok”) istot przebywających na obszarze o -15 (nie dotyczy Konstelara)\n\nJeśli Konstelar opuści obszar zdolności przed jej zakończeniem, zdolność przestaje działać.",
      combat: {
        effect: {
          kind: "buff",
          duration: { minutes: 1 },
          bonuses: [
            {
              kind: "reminder",
              note: "Wybierz 2 efekty obszaru. Jeśli wybierzesz odnowę, każda istota rozpoczynająca turę w strefie odzyskuje dodatkowo 1 Energii. Opuszczenie obszaru przez Konstelara kończy efekt.",
            },
          ],
        },
        counterCost: [
          {
            counter: "kosmiczna_moc",
            amount: 2,
            entryId: "ability:ksiega_kosmosu:ucielesnienie_magii_tajemnej",
          },
        ],
      },
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "natychmiastowe, obszarowe (33)",
        "Czas rzucania": "1 tura",
        "Czas działania": "1 minuta",
        Koszt: "2 KM, 6 Energii",
        Szansa: "UM",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "energy",
            amount: 6,
          },
        ],
      },
      mechanics: {
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_kosmosu:kontrola_pol_kwantowych",
      kind: "ability",
      name: "Kontrola Pól Kwantowych",
      page: 442,
      text: "### Pasywna\n\n„Błysku” można używać na dowolną odległość. Zwiększa zasięg „Błysku” o +4.\n\n### Aktywna\n\nkiedy masz stać się celem ataku zadającego obrażenia magiczne (akcja ofensywna może zadawać również obrażenia prawdziwe, czy przebijające), jednak nie są to obrażenia od „Fel”, możesz jako darmową reakcję zmniejszyć wartość obrażeń jakie otrzymasz (można wykonać po „bloku” i innych akcjach reakcji). Można użyć maksymalnie 3 razy na turę.",
      activation: "pasywna",
      fields: {
        Typ: "natychmiastowe, reakcja",
        "Wartość redukcji": "2d4+1/20 INT",
        "Czas rzucania": "darmowa reakcja",
        Koszt: "1 KM, 1 Energii",
        Szansa: "pewne",
        Odnowienie: "3 razy na turę",
      },
      circle: 3,
      puCost: 2,
      requirements: ["INT >/= 55", "„Błysk (aktywna)”"],
      combat: {
        pending: [
          {
            need: "counter",
            note: "Darmowa reakcja za 1 Kosmicznej Mocy i 1 Energii, do 3 razy na turę.",
          },
        ],
        passive: [
          {
            kind: "reminder",
            note: "Redukcja 2d4+1/20 INT obrażeń magicznych innych niż Fel, także po Bloku. Błysk nie wymaga minimalnej odległości.",
          },
        ],
      },
      grants: [
        {
          kind: "modifyAbility",
          abilityId: "ability:ksiega_mocy_tajemnych:blysk",
          ops: [{ op: "addRange", amount: 4 }],
        },
      ],
      mechanicsCurated: { cost: [{ resource: "energy", amount: 1 }] },
      requirementRules: [
        [
          {
            kind: "stat",
            stats: ["INT"],
            min: 55,
          },
        ],
        [
          {
            kind: "owns",
            entryIds: ["ability:ksiega_mocy_tajemnych:blysk"],
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_kosmosu:supernowa",
      kind: "ability",
      name: "Supernowa",
      page: 443,
      text: "Zbierasz energię kosmosu, by imitować wybuch gwiazdy. Zdolność po użyciu posiada 3 etapy: po użyciu, zadajesz natychmiastowe obrażenia prawdziwe na obszarze rozbłysku. Następnie, do swojej kolejnej tury pokrywasz się oślepiającym światłem dającym Ochronę (10). Na początku kolejnej tury, znikasz, niczym upadła gwiazda – możesz wykonać darmowy test na „Ukrycie”, nawet na otwartym terenie (Ukrycie magiczne, trwa maksymalnie 5 tur/30 sekund).",
      activation: "aktywna",
      circle: 3,
      puCost: 3,
      fields: {
        Typ: "natychmiastowe, rozbłysk, ochrona (10)",
        Obrażenia: "1d8+1/10 INT [Magia Tajemna]",
        "Czas rzucania": "1 tura",
        Koszt: "1 KM, 4 Energii",
        Szansa: "UM-5",
      },
      requirements: [
        "jeśli wykupiono „Tajemną Eksplozję (aktywna)” koszt wykupienia zdolności jest obniżony o 1 PU",
      ],
      combat: {
        effect: {
          kind: "buff",
          bonuses: [
            {
              kind: "reminder",
              note: "Na początku następnej tury możesz wykonać darmowe magiczne Ukrycie na otwartym terenie, maks. 5 tur/30 sekund.",
            },
          ],
          triggers: [{ on: "turnStart", endsEffect: true }],
        },
        pending: [
          { need: "buff", note: "Ochrona (10) do początku następnej tury." },
        ],
        counterCost: [
          {
            counter: "kosmiczna_moc",
            amount: 1,
            entryId: "ability:ksiega_kosmosu:ucielesnienie_magii_tajemnej",
          },
        ],
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
      },
      mechanics: {
        castTime: {
          turns: 1,
        },
      },
      requirementRules: [null],
    },
  ],
};

export default data;
