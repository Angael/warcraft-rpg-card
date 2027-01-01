import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:rownowaga",
    kind: "abilitySchool",
    name: "Równowaga",
    page: 318,
    parentId: "class:druid",
    text: "",
    classId: "class:druid",
  },
  abilities: [
    {
      id: "ability:rownowaga:ksiezycowy_ogien",
      kind: "ability",
      name: "Księżycowy Ogień",
      grants: [
        {
          kind: "abilityChance",
          amount: 10,
          abilityId: "ability:rownowaga:ksiezycowy_ogien",
          when: { situation: "nightSky" },
        },
        {
          kind: "modifyAbility",
          abilityId: "ability:rownowaga:ksiezycowy_ogien",
          ops: [{ op: "addValue", value: "damage", formula: "1" }],
          when: { situation: "nightSky" },
        },
        {
          kind: "abilityChance",
          amount: -10,
          abilityId: "ability:rownowaga:ksiezycowy_ogien",
          when: { situation: "roofed" },
        },
        {
          kind: "modifyAbility",
          abilityId: "ability:rownowaga:ksiezycowy_ogien",
          ops: [{ op: "addValue", value: "damage", formula: "-1" }],
          when: { situation: "roofed" },
        },
      ],
      page: 318,
      text: "Promień Energii, który zadaje obrażenia przeciwnikom natury.\n\nPromień porusza się od góry, nie od rzucającego, a pochodzi z nieboskłonu, przez co utrudnione jest używanie zdolności w zamkniętych przestrzeniach – szansa na sukces zmniejszona o 10, a obrażenia o 1. Jeśli „Księżycowy Ogień” używany jest natomiast w nocy pod otwartym niebem, obrażenia rosną o 1, a szansa na sukces o 10.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[pocisk|keyword:pocisk]]",
        Obrażenia: "1d6+1+1/20 SPT [Magia Tajemna]",
        Koszt: "1 Energii",
        "Czas rzucania": "0,5 tury",
        Zasięg: "10",
        Szansa: "UM + 15",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
        range: {
          base: 10,
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:rownowaga:sloneczny_blask",
      kind: "ability",
      name: "Słoneczny Blask",
      grants: [
        {
          kind: "abilityChance",
          amount: 10,
          abilityId: "ability:rownowaga:sloneczny_blask",
          when: { situation: "daySky" },
        },
        {
          kind: "modifyAbility",
          abilityId: "ability:rownowaga:sloneczny_blask",
          ops: [{ op: "addValue", value: "damage", formula: "1" }],
          when: { situation: "daySky" },
        },
        {
          kind: "abilityChance",
          amount: -10,
          abilityId: "ability:rownowaga:sloneczny_blask",
          when: { situation: "roofed" },
        },
        {
          kind: "modifyAbility",
          abilityId: "ability:rownowaga:sloneczny_blask",
          ops: [{ op: "addValue", value: "damage", formula: "-1" }],
          when: { situation: "roofed" },
        },
      ],
      page: 318,
      text: "Promień słonecznej mocy, która zadaje obrażenia i zmniejsza szansę na sukces akcji reakcji celu o 10 do początku twojej następnej tury.\n\nPromień porusza się od góry, nie od rzucającego, a pochodzi z nieboskłonu, przez co utrudnione jest używanie zdolności w zamkniętych przestrzeniach – szansa na sukces zmniejszona o 10, a obrażenia o 1. Jeśli „Słoneczny Blask” używany jest natomiast w dzień pod otwartym niebem, obrażenia rosną o 1, a szansa na sukces o 10.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], [[przebijające|keyword:przebijajace]]",
        Obrażenia: "1d4+1/15 SPT [Natura]",
        Koszt: "2 Energii",
        "Czas rzucania": "0,5 tury",
        Zasięg: "10",
        Szansa: "UM + 15",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        range: {
          base: 10,
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:rownowaga:astrologia",
      kind: "ability",
      name: "Astrologia",
      page: 318,
      text: "Bliski kontakt z ciałami firmamentu daje Ci możliwość wejrzenia w przyszłość. Szukasz na nocnym [bezchmurnym] niebie śladów dotyczących określonego wydarzenia, osoby, czynności lub celu.\n\nWykonujesz rzut na INT + 1/2 SPT. Jeśli go zdasz, Mistrz Gry udziela prawdziwej odpowiedzi na tajemnicę, którą chciałeś odkryć. Możesz zobaczyć przyszłość, która będzie miała miejsce maksymalnie za 7 dni.\n\nPróbę można podejmować tylko raz na noc. Za każdą dodatkową godzinę, szansa na sukces rośnie o 5, maksymalnie do +15.",
      circle: 1,
      activation: "aktywna",
      puCost: 0,
      requirements: [
        "nie można wykupić, jeśli wykupiono „Mówca zwierząt” i „Zielone usta”",
        "SPT + INT >= 50",
      ],
      requirementRules: [
        [
          {
            kind: "excludes",
            entryIds: [
              "ability:dzikosc:mowca_zwierzat",
              "ability:odnowienie:zielone_usta",
            ],
          },
        ],
        [
          {
            kind: "stat",
            stats: ["SPT", "INT"],
            min: 50,
          },
        ],
      ],
    },
    {
      id: "ability:rownowaga:rownowaga_to_zycie",
      kind: "ability",
      name: "Równowaga to życie",
      page: 318,
      text: "Przepełnia Cię harmonia płynąca ze świata. Zwiększa szansę na sukces akcji „Koncentracja” o 10.",
      circle: 1,
      activation: "pasywna",
      grants: [
        { kind: "skillChance", skillId: "skill:koncentracja", amount: 10 },
      ],
    },
    {
      id: "ability:rownowaga:perfekcjonizm",
      kind: "ability",
      name: "Perfekcjonizm",
      page: 319,
      text: "Moc magii natury może być wykorzystywana również, do wyostrzenia zmysłów i wzmocnienia dokładności Druida. Możesz używać akcji „Skupienie”, by zwiększyć szansę na sukces kolejnej umiejętności podstawowej.",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:rownowaga:gwiezdne_wplywy",
      kind: "ability",
      name: "Gwiezdne Wpływy",
      page: 319,
      text: "Doskonała kontrola nad prawami natury pozwala Druidowi na przelanie w używaną magię więcej mocy. Zwiększasz zasięg twojej następnej zdolności o 5 jednostek, oraz szansę na jej sukces o 10.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        "Czas rzucania": "darmowe",
        Koszt: "1 punkt Przygotowania",
        Szansa: "pewne",
      },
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
      },
    },
    {
      id: "ability:rownowaga:filar_sloneczny",
      kind: "ability",
      name: "Filar słoneczny",
      page: 319,
      text: "Słońce spogląda na wybrany obszar, powodując u wszystkich na nich obecnych wrogów [[Wyciszenie|keyword:wyciszenie_x]]. Sojusznicy przebywający na obszarze czują natomiast pobudzające działanie światła. Odzyskują 1d4 brakujących punktów życia, a szansa na sukces ich kolejnej akcji jest zwiększona o 5.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], [[wyciszenie|keyword:wyciszenie_x]] (3), obszarowe (5)",
        Leczenie: "1d4",
        "Czas rzucania": "darmowe",
        Koszt: "5 Energii",
        Zasięg: "10",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
          },
        ],
        range: {
          base: 10,
        },
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:rownowaga:gniew",
      kind: "ability",
      name: "Gniew",
      page: 319,
      text: "[[Pocisk|keyword:pocisk]], który zadaje obrażenia celowi i daje najbliższemu sojusznikowi [w zasięgu do 3 j.] [[osłonę|keyword:oslona]] o wartości otrzymanych przez wroga obrażeń [przed redukcją przez [[pancerz|keyword:pancerz]]]. Utrzymuje się ona przez 2 tury (licząc od kolejnej tury osłoniętego, do końca ostatniej tury).\n\nCel, który posiada osłonę otrzymaną w wyniku sukcesu „Gniewu”, nie może być objęty kolejną [[osłoną|keyword:oslona]].",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], [[osłona|keyword:oslona]]",
        Obrażenia: "1d8+1/20 SPT [Natura]",
        Koszt: "4 Energii",
        "Czas rzucania": "1 tura",
        Zasięg: "10",
        Szansa: "UM + 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        range: {
          base: 10,
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:rownowaga:rownowaga_swiata",
      kind: "ability",
      name: "Równowaga świata",
      page: 319,
      text: "Druid pojmuje doskonale, że ciała niebieskie dopełniają swoje funkcje i są od siebie nierozerwalne. Księżycowy ogień sprawia, że twój kolejny Słoneczny Blask wywrze swój efekt na dodatkową turę. Słoneczny Blask sprawia, że twój kolejny Księżycowy Ogień zignoruje 2 punkty [[Pancerza|keyword:pancerz]] swojego celu.",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:rownowaga:spadajace_gwiazdy",
      kind: "ability",
      name: "Spadające Gwiazdy",
      page: 319,
      text: "Nad wskazanym obszarem pojawiają się kule srebrzystej, połyskującej energii, które spadają na znajdujących się na nim wrogów Druida. Efekt wystąpi powtórnie na początku kolejnej tury Druida.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], obszarowe (6), efekt powtórny (1)",
        Obrażenia: "1d6+1+1/20 SPT [Magia Tajemna]",
        "Czas rzucania": "1 tura",
        Koszt: "6 Energii",
        Zasięg: "10",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 6,
          },
        ],
        range: {
          base: 10,
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:rownowaga:niebieski_gniew",
      kind: "ability",
      name: "Niebieski Gniew",
      page: 319,
      text: "Księżycowy Ogień i Spadające Gwiazdy zadają dodatkowo 1d6 obrażeń. Słoneczny blask zadaje obrażenia zwiększone o 1d4. Od teraz możesz użyć „Księżycowego Ognia” i „Słonecznego Blasku” w ciągu jednej tury.",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
      grants: [
        {
          kind: "modifyAbility",
          abilityId: "ability:rownowaga:ksiezycowy_ogien",
          ops: [{ op: "addValue", value: "damage", formula: "1d6" }],
        },
        {
          kind: "modifyAbility",
          abilityId: "ability:rownowaga:spadajace_gwiazdy",
          ops: [{ op: "addValue", value: "damage", formula: "1d6" }],
        },
        {
          kind: "modifyAbility",
          abilityId: "ability:rownowaga:sloneczny_blask",
          ops: [{ op: "addValue", value: "damage", formula: "1d4" }],
        },
      ],
    },
    {
      id: "ability:rownowaga:znak_ksiezyca",
      kind: "ability",
      name: "Znak Księżyca",
      page: 319,
      text: "Na początku walki wybierasz cel (nie siebie). Do końca walki zmniejsza koszt wszystkich jego zdolności o 1 (nie może zredukować poniżej 1 punktu).",
      circle: 3,
      activation: "pasywna",
      puCost: 3,
    },
    {
      id: "ability:rownowaga:furia_nocy",
      kind: "ability",
      name: "Furia Nocy",
      page: 320,
      text: "Z Księżyca spada filar płomieni. Tworzy na 5 tur strefę tajemnych wyładowań. Wszyscy, którzy rozpoczynają na niej turę, otrzymują obrażenia ([[prawdziwe|keyword:prawdziwe]]) i zostają spowolnieni. Przy użyciu przed zachodem słońca, rzut na szansę odbywa się z karą -20. Można używać również w zamkniętych pomieszczeniach.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], obszarowe (5), [[prawdziwe|keyword:prawdziwe]], spowolnienie (2,2), efekt powtórny (4)",
        Obrażenia: "1d6+1/20 INT [Magia Tajemna]",
        "Czas rzucania": "1 tura",
        Koszt: "8 Energii",
        Zasięg: "15",
        Szansa: "UM - 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 8,
          },
        ],
        range: {
          base: 15,
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:rownowaga:przejscie_fazowe",
      kind: "ability",
      name: "Przejście Fazowe",
      page: 320,
      text: "Częściowo przechodzisz na turę do Szmaragdowego Snu. Możesz się tu przemieszczać, lecz nie możesz ingerować w zwykły świat. Widzisz rozmyte obrazy pochodzące z rzeczywistości, lecz ty pozostajesz niewidzialny i niemożliwy do wykrycia za pomocą „Wyczucia Aury”.\n\nZ przejścia fazowego wychodzisz na początku swojej kolejnej tury. Możesz wykonać jako akcji reakcji, by uniknąć zadania Ci obrażeń. Można wykonać będąc Powalonym.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "[[translokacja|keyword:translokacja]]/reakcja",
        Koszt: "3 Energii",
        "Czas rzucania": "darmowe / 1 akcja reakcji",
        Szansa: "UM+5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
      },
    },
    {
      id: "ability:rownowaga:tajemna_szczelina",
      kind: "ability",
      name: "Tajemna Szczelina",
      page: 320,
      text: "Wzywasz mistyczne moce, by otworzyły przed tobą wszystkie drogi. Kiedy zdolność użyta zostaje na ścianie, przestrzeń zakrzywia się, łącząc punkt wyjściowy z najbliższą wolną przestrzenią po drugiej stronie tej ściany [maksymalnie około 100+SPT metrów].\n\nSzczelina pozostaje otwarta na okres 30 sekund [5 tur], a Druid nie może jej zamknąć przed czasem. Na raz może być otwarta maksymalnie 1 Szczelina.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        Koszt: "5 Energii",
        "Czas rzucania": "0,5 tury",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
          },
        ],
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:rownowaga:zacmienie",
      kind: "ability",
      name: "Zaćmienie",
      grants: [
        {
          kind: "derivedStat",
          stat: "criticalChance",
          amount: 4,
          when: { active: "ability:rownowaga:zacmienie", advances: 8 },
        },
      ],
      page: 320,
      text: "Powodujesz chwilowe zaćmienie księżyca lub słońca, w zależności od pory dnia, wzmacniając siłę twoich zaklęć. Można użyć raz na 5 tur.\n\nGdy na niebie widnieje słońce, twoje zdolności zadające obrażenia od Światła i Natury zadają ich o 1d4 więcej. Rzut na sukces tych zdolności w zakresie trafienia krytycznego powoduje przedłużenie efektu o 1 turę (bez kosztu Energii).\n\nGdy na niebie widnieje księżyc, twoje zdolności zadające obrażenia od Magii Tajemnej zadają ich o 1d4 więcej. Rzut na sukces tych zdolności w zakresie trafienia krytycznego powoduje przedłużenie efektu o 1 turę (bez kosztu Energii).\n\n### Awanse (4)\n\nKsiężycowy Ogień (przy zaćmieniu księżyca) i Słoneczny Blask (przy zaćmieniu słońca) mogą zadawać obrażenia krytyczne w czasie trwania zdolności.\n\n### Awanse (8)\n\nPodczas trwania „Zaćmienia” zapewnia postaci +4% szansy na trafienie krytyczne.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "[[wzmocnienie|keyword:wzmocnienie]], podtrzymywane (2)",
        Koszt: "5 Energii (aktywacja)/ 2 Energii (podtrzymywanie)",
        "Czas rzucania": "darmowe (aktywacja i podtrzymywanie)",
        "Czas trwania": "2 tury",
        Szansa: "UM",
      },
      mechanics: {
        cooldown: {
          every: 5,
          unit: "turn",
        },
      },
    },
  ],
};

export default data;
