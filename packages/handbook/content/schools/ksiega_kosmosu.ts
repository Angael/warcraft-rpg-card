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
      text: "Twoje ciało staje się złożone jedynie z Mocy Tajemnej. Od tej pory nie masz wartości Punktów Życia; za każdym razem, kiedy otrzymujesz obrażenia, zmniejszają one twoją wartość Punktów Energii.\n\nZyskujesz nowy wzór na Energię, który równy jest: 1/5 STA + 1/5 SPT + (poziom x (SPT + STA)) / 20 + 10 (mały) lub 12 (średni) lub 14 (duży).\n\nWszystkie zdolności i efekty, które przywracają punkty Życia, zamiast tego przywracają Ci Energię, jednak jedynie 50% wartości (jeśli efekt przywróciłby Ci 12 Życia, przywróci zamiast tego 6 Energii, minimum 1). Nie musisz (i nie możesz) jeść, pić, spać ani oddychać.\n\nIlekroć umrzesz na Planie Rzeczywistym, twoja esencja wraca do Wymiaru Porządku, skąd może zostać przywołana (1 Punkt Przygotowania, 30 minut czasu) przez Przyjazną Ci postać z Sztuką Magiczną na poziomie 3 (możesz odmówić przywołania).\n\nMasz możliwość iluzorycznego zachowania swojej pierwotnej formy organicznej – wejście lub wyjście z formy organicznej zajmuje 0,5 tury. Będąc w formie organicznej, szanse wszystkich akcji oraz reakcji są zmniejszone o 10. Iluzję wyczuć mogą jedynie istoty posiadające „Wyczucie Aury (3)”, zdając specjalny rzut przeciwstawny przeciw Ukryciu + 20 postaci konstelara.",
      activation: "pasywna",
      circle: 1,
      grants: [
        {
          kind: "pool",
          resource: "energy",
          formula:
            "1/5 STA + 1/5 SPT + (poziom x (SPT + STA)) / 20 + 10 (mały) lub 12 (średni) lub 14 (duży)",
          replacesHealth: true,
        },
      ],
    },
    {
      id: "ability:ksiega_kosmosu:podroze_przez_wielka_ciemnosc_miedzy_swiatami",
      kind: "ability",
      name: "Podróże przez Wielką Ciemność między Światami",
      page: 441,
      text: "Twoja „Teleportacja” i „Portal” mogą prowadzić do dowolnego znanego Ci miejsca w Stworzeniu. Niezależnie od dystansu, koszt użycia „Portalu” i wymagany przez niego test na „Koncentrację” lub „Wytrzymałość” odpowiadają Stopniowi 1. tej zdolności.\n\nJeśli chcesz objąć tymi zdolnościami inną planetę lub inny wymiar, czas rzucania tych zdolności wydłuża się o minutę.",
      activation: "pasywna",
      circle: 1,
      requirements: ["INT >/= 60"],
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
      text: "Zmniejsza koszt Energii wszystkich zdolności (z twojej pierwotnej klasy) o 1. Zwiększa o +1 wartość obrażeń ze zdolności zadających obrażenia od Mocy Tajemnej.\n\nZyskujesz nowy zasób – Kosmiczną Moc (KM), który to zasób jest wykorzystywany do używania niektórych potężnych zdolności z Księgi Kosmosu. Ilość Kosmicznej Mocy równa jest 1/5 INT. Na początku każdego dnia, regenerujesz 1d4+1 punktów KM.",
      activation: "pasywna",
      circle: 2,
      grants: [
        {
          kind: "modifySchool",
          books: "class",
          ops: [
            {
              op: "addCost",
              resource: "energy",
              amount: -1,
            },
          ],
        },
      ],
    },
    {
      id: "ability:ksiega_kosmosu:plaszcz_mglawicy",
      kind: "ability",
      name: "Płaszcz Mgławicy",
      grants: [
        {
          kind: "derivedStat",
          stat: "blockChance",
          amount: 15,
          more: 7,
          when: { active: "ability:ksiega_kosmosu:plaszcz_mglawicy" },
        },
      ],
      page: 442,
      text: "Otaczasz się niebiańską opoką, która zapewnia Ci 15% szansy na blok lub zwiększa twoją obecną szansę na blok o +7%.",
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
      mechanics: {
        cost: [
          {
            resource: "cosmicPower",
            amount: 2,
          },
          {
            resource: "energy",
            amount: 4,
          },
        ],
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
      fields: {
        Typ: "wzmocnienie, przebijające",
        Obrażenia: "+2d4 [Magia Tajemna]",
        "Czas rzucania": "darmowa",
        Koszt: "1 KM",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "cosmicPower",
            amount: 1,
          },
        ],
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
      mechanics: {
        cost: [
          {
            resource: "cosmicPower",
            amount: 2,
          },
          {
            resource: "energy",
            amount: 6,
          },
        ],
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
      grants: [
        {
          kind: "modifyAbility",
          abilityId: "ability:ksiega_mocy_tajemnych:blysk",
          ops: [
            {
              op: "addRange",
              amount: 4,
            },
          ],
        },
      ],
      mechanics: {
        cost: [
          {
            resource: "cosmicPower",
            amount: 1,
          },
          {
            resource: "energy",
            amount: 1,
          },
        ],
      },
    },
    {
      id: "ability:ksiega_kosmosu:supernowa",
      puDiscount: {
        boughtId: "ability:ksiega_mocy_tajemnych:tajemna_eksplozja",
        amount: 1,
      },
      kind: "ability",
      name: "Supernowa",
      page: 443,
      text: "Zbierasz energię kosmosu, by imitować wybuch gwiazdy.\n\nZdolność po użyciu posiada 3 etapy: po użyciu, zadajesz natychmiastowe obrażenia prawdziwe na obszarze rozbłysku.\n\nNastępnie, do swojej kolejnej tury pokrywasz się oślepiającym światłem dającym Ochronę (10).\n\nNa początku kolejnej tury, znikasz, niczym upadła gwiazda – możesz wykonać darmowy test na „Ukrycie”, nawet na otwartym terenie (Ukrycie magiczne, trwa maksymalnie 5 tur/30 sekund).",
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
      mechanics: {
        cost: [
          {
            resource: "cosmicPower",
            amount: 1,
          },
          {
            resource: "energy",
            amount: 4,
          },
        ],
        castTime: {
          turns: 1,
        },
      },
      requirementRules: [null],
    },
  ],
};

export default data;
