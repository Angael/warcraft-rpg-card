import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:inzynieria_ogolna",
    kind: "abilitySchool",
    name: "Inżynieria Ogólna",
    page: 384,
    parentId: "class:majster",
    text: "",
    classId: "class:majster",
    circleNotes: {
      "3": "Dostęp do zdolności tego kręgu nie wymaga wyboru talentu na poziomie 10-tym, a zamiast tego są one dostępne dla każdego Majstra po osiągnięciu poziomu 15-tego.",
    },
    pageEnd: 385,
  },
  abilities: [
    {
      id: "ability:inzynieria_ogolna:zawodowy_inzynier",
      kind: "ability",
      name: "Zawodowy Inżynier",
      page: 384,
      text: "Postać zyskuje dostęp do „Księgi Technologii”. Zyskuje zdolność „Majster” z tej księgi, jak również pulę 3 PU do wydania na inne zdolności z tej księgi.\n\nPostać może użyć 1 Punktu Przygotowania, by w ciągu 1 godziny czasu móc wykonać przedmioty z Księgi Technologii, których standardowe wytworzenie zajęłoby do 90+INT minut.\n- Awanse (3): postać zyskuje +1 [[Punkt Przygotowania|keyword:punkty_przygotowania]].\n- Awanse (6): koszt „części” potrzebnych do wytworzenia przedmiotów z Księgi Technologii jest zredukowany o 20+1/2 INT %.\n- Awanse (9): postać zyskuje +1 dodatkowy Punkt Przygotowania.\n- Awanse (12): użycie Punktu Przygotowania w celu szybszego wykonania przedmiotów w ramach tej zdolności wymaga jedynie 45 minut (zamiast 1 godziny).",
      circle: 1,
      activation: "pasywna",
      grants: [
        {
          kind: "schoolAccess",
          schoolId: "abilitySchool:ksiega_technologii",
        },
        {
          kind: "ability",
          abilityId: "ability:ksiega_technologii:majster",
        },
        {
          kind: "abilityPoints",
          amount: 3,
          schoolIds: ["abilitySchool:ksiega_technologii"],
        },
        {
          kind: "resourceMax",
          resource: "preparationPoints",
          amount: 1,
          when: { advances: 3 },
        },
        {
          kind: "resourceMax",
          resource: "preparationPoints",
          amount: 1,
          when: { advances: 9 },
        },
      ],
    },
    {
      id: "ability:inzynieria_ogolna:zlom",
      kind: "ability",
      name: "Złom",
      page: 384,
      text: "Pasywna: Postać zyskuje dostęp do dodatkowego zasobu/przedmiotu – „Złom”. Każdy „punkt” Złomu waży 0,15 j..\n\nNa początku każdego dnia postać generuje 1/15 INT j. Złomu (symbolizuje to ogólną zaradność Majstra w znajdywaniu materiałów w otaczającym świecie czy pasywny dostęp do zasobów postaci).\n\nPodczas tworzenia przedmiotów z Księgi Technologii postać może wybrać, by zamiast użyć wymaganych zasobów (części, miedzi, żelaza, pyłu magicznego i/lub Kryształu magicznego) wykorzystać do stworzenia przedmiotu Złom. Każdy wykorzystany punkt Złomu pokrywa zapotrzebowanie na zasoby o koszcie 20+1/5 INT srebra.\n\nPodczas tworzenia przedmiotów można wybrać, by przy pomocy Złomu pokryć całe zapotrzebowanie na składniki lub zrobić to tylko częściowo. Jeśli wartość przedmiotu jest mniejsza niż wartość wykorzystanego Złomu, nadliczbowa „wartość” zostaje zamieniona na zasób „części” o adekwatnej wartości. Złom jest również zasobem wykorzystywanym do użycia niektórych zdolności z Ksiąg Majstra.\n\nAktywna: postać może wybrać, by zezłomować posiadany przed siebie przedmiot, by wygenerować dodatkowy punkt Złomu. Postać niszczy 1 element pancerza (pancerz lekki lub płytowy), tarczę lub broń, by wygenerować 1 punkt Złomu.",
      circle: 1,
      activation: "pasywna/aktywna",
      fields: {
        Typ: "Inne",
        "Czas rzucania": "10 minut",
        Szansa: "91%",
      },
      mechanics: {
        castTime: {
          minutes: 10,
        },
      },
    },
    {
      id: "ability:inzynieria_ogolna:recykling_golemow",
      kind: "ability",
      name: "Recykling Golemów",
      page: 384,
      text: "Jeśli postać pokona przeciwnika, który jest Konstruktem/odnajdzie jego pokonane szczątki, może poświęcić 10 minut, by spróbować pozyskać z nich cenne materiały. Postać musi wykonać rzut na [[Mistycyzm|skill:mistycyzm]] (z ewentualnym modyfikatorem nadanym przez Mistrza Gry) – jeśli zda, otrzymuje 1 Złom. W przypadku porażki nie można pomocnie próbować wykonać akcji.\n\nW przypadku większości Konstruktów akcję można wykonać jednokrotnie, jednak wyjątkowo masywne konstrukcje mogą pozwalać na próbę pozyskania Złomu wielokrotnie (ocenia Mistrz Gry).",
      circle: 1,
      activation: "pasywna",
      requirements: ["umiejętność Mistycyzm (3)"],
      pageEnd: 385,
      puCost: 0,
      requirementRules: [
        [
          {
            kind: "skill",
            skillId: "skill:mistycyzm",
            rank: 3,
          },
        ],
      ],
    },
    {
      id: "ability:inzynieria_ogolna:naprawa_metalu",
      kind: "ability",
      name: "Naprawa Metalu",
      page: 385,
      text: "Majster przeprowadza szybką konserwację i [[wzmocnienie|keyword:wzmocnienie]] metalowych i technologicznych elementów celu. Na 1+1/20 INT tur pancerz celu wzrasta o +1.\n\nAby użyć na postaci, musi ona mieć elementy metalowe lub przynajmniej 1 element pancerza lekkiego/płytowego. Jeśli cel jest konstruktem, pojazdem lub konstrukcją, zostaje ona dodatkowo uzdrowiona o 2d4+1/15 INT.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe",
        "Czas rzucania": "0,5 tury",
        Zasięg: "1,5 j.",
        Koszt: "1 Energii",
        Szansa: "Majsterkowanie + 15",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
        range: {
          base: 1.5,
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:inzynieria_ogolna:mistrz_recyklingu",
      kind: "ability",
      name: "Mistrz Recyklingu",
      page: 385,
      text: "Po zakończonej walce postać ma możliwość przeszukać pole bitwy w poszukiwaniu pozostałości po użytym przez siebie sprzęcie.\n\nPostać musi poświęcić na powyższe czynności przynajmniej 5 minut. Za każdy użyty przez siebie w czasie walki przedmiot zużywalny z Księgi Technologii postać wykonuje rzut d100 – jeśli wyrzuci wartość w zakresie 5+1/20 INT, generuje ona 1 punkt Złomu.",
      circle: 2,
      activation: "pasywna",
      requirements: ["umiejętność Przeszukiwanie (3); INT>/= 40"],
      puCost: 0,
      requirementRules: [
        [
          {
            kind: "skill",
            skillId: "skill:przeszukiwanie",
            rank: 3,
          },
          {
            kind: "stat",
            stats: ["INT"],
            min: 40,
          },
        ],
      ],
    },
    {
      id: "ability:inzynieria_ogolna:mecha_zwierzak",
      kind: "ability",
      name: "Mecha-Zwierzak",
      page: 385,
      text: "Postać tworzy małego, robotycznego towarzysza, którym możesz sterować i wydawać mu polecenia. Może samodzielnie chodzić i pływać, ale nie latać.\n\nMecha-Zwierzak ma 15 punktów Życia, 3 punkty Pancerza i ma rozmiar „mały”. Zwierzak ma możliwość podstawowego zrozumienia komend, ale nie jest w stanie mówić – może jedynie potwierdzać, lub zaprzeczać na zadane pytania.\n\nNiepowodzenie w rzucie tworzy Mechazwierzaka, jednak ma on wbudowaną wadę sprzętową (ocenia Mistrz Gry). Mecha-zwierzak dezaktywuje się po 24 godzinach, chyba, że zostanie zasilony – kosztem 1 Złomu i 5 minut czasu.",
      summons: [
        {
          text: "małego, robotycznego towarzysza",
          creatures: ["creature:mecha_zwierzak"],
        },
      ],
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "przywołanie",
        "Czas rzucania": "60-1/2 INT minut",
        Koszt: "wstrzymuje bazową regenerację energii, 1 Złom",
        Szansa: "Majsterkowanie + 20",
      },
    },
    {
      id: "ability:inzynieria_ogolna:wiekszy_zlom",
      kind: "ability",
      name: "Większy Złom",
      page: 385,
      text: "Postać zyskuje dostęp do dodatkowego zasobu/przedmiotu – „Lepszy Złom”. Każdy „punkt” Lepszego Złomu waży 0,15 j..\n\nNa początku każdego dnia postać generuje 1 punkt Lepszego Złomu. Postać może wykorzystywać Lepszy Złom w podobny sposób, jak zwykłego Złomu. Każdy wykorzystany punkt Lepszego Złomu pokrywa zapotrzebowanie na zasoby o koszcie 50+INT srebra.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
      requirements: ["zdolność „Złom”"],
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:inzynieria_ogolna:zlom"],
          },
        ],
      ],
    },
    {
      id: "ability:inzynieria_ogolna:natychmiastowa_generacja_czesci",
      kind: "ability",
      name: "Natychmiastowa generacja części",
      page: 385,
      text: "Postać efektywnie wykorzystuje czas i zasoby, by wygenerować dodatkowy Złom. W przypadku sukcesu zdolności postać generuje 1 j. Złomu, jak również +1 dodatkową jednostkę za każde 2 nadliczbowe stopnie sukcesu. W przypadku rzutu w zakresie szansy na [[trafienie krytyczne|keyword:trafienie_krytyczne]], postać generuje dodatkowo 1 j. Lepszego Złomu.",
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      requirements: ["umiejętność Majsterkowanie (4); AGY>/= 35"],
      fields: {
        Typ: "natychmiastowe",
        "Czas rzucania": "1 minuta",
        Koszt: "1 Punkt Przygotowania",
        Szansa: "Majsterkowanie",
      },
      mechanics: {
        cost: [
          {
            resource: "preparation",
            amount: 1,
          },
        ],
        castTime: {
          minutes: 1,
        },
      },
      requirementRules: [
        [
          {
            kind: "skill",
            skillId: "skill:majsterkowanie",
            rank: 4,
          },
          {
            kind: "stat",
            stats: ["AGY"],
            min: 35,
          },
        ],
      ],
    },
    {
      id: "ability:inzynieria_ogolna:ekspercka_naprawa_metalu",
      kind: "ability",
      name: "Ekspercka Naprawa Metalu",
      page: 385,
      text: "Pierwsze użycie zdolności „Naprawa Metalu” w ciągu minuty jest akcją darmową. Wartość uzdrowienia zdolności rośnie dodatkowo o +1 za każdy nadliczbowe 2 stopnie sukcesu.",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
      requirements: ["zdolność „Naprawa metalu”"],
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:inzynieria_ogolna:naprawa_metalu"],
          },
        ],
      ],
    },
    {
      id: "ability:inzynieria_ogolna:zaawansowana_robotyka",
      kind: "ability",
      name: "Zaawansowana robotyka",
      page: 386,
      text: "W czasie tworzenia „Mecha-zwierzaka” możesz zamontować dodatkowe moduły, wydając dodatkowo 1 Złomu. Wybierz jeden z poniższych efektów, jakim objęty będzie Mecha-Zwierzak:\n1. Ładunek autodestrukcji – montujesz w zwierzaku „Projekt: Granat”, który możesz aktywować gdy jesteś w odległości do 10j. od niego (0,5 tury, szansa: „Majsterkowanie”), lub wydać Mecha-zwierzakowi polecenie wykonania konkretnej sekwencji ruchów, a następnie wybuch (0,5 tury, pewna akcja).\n2. Moduł latający – Mecha-zwierzak zyskuje zdolność do lotu. W czasie lotu nie może wykonywać żadnych skomplikowanych akcji [m.in. bitewnych].\n3. Tele-wizjery – z użyciem „Projekt: Gogle Cud” możesz oglądać w czasie rzeczywistym co widzi Mecha-zwierzak. Przełączenie wizji (ze swojej na Mecha-zwierzaka i odwrotnie) jest akcją darmową o pewnym sukcesie, możliwą do wykonania raz na turę.\n4. Obudowa kamuflująca – możesz aktywować kamuflaż na zwierzaku, by zwiększyć jego szansę na „Ukrycie” o 30 na kolejne 10 minut. Aktywacja jest akcją darmową, o szansie na „Majsterkowanie”, którą można wykonać 1/20 INT razy dziennie.\n5. Realistyczna obudowa – Mecha-Zwierzak wygląda niemal nieodróżnialnie od zwykłego zwierzęcia, na bazie którego jest zbudowany. Mecha-Zwierzak posiada bonus +30 na „Odgrywanie i występy” w celu udawania zwykłego zwierzęcia.",
      circle: 3,
      activation: "pasywna",
      requirements: [
        "zdolność „Mecha-zwierzak”, umiejętność Majsterkowanie (5)",
      ],
      puCost: 0,
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:inzynieria_ogolna:mecha_zwierzak"],
          },
          {
            kind: "skill",
            skillId: "skill:majsterkowanie",
            rank: 5,
          },
        ],
      ],
    },
    {
      id: "ability:inzynieria_ogolna:podkrecenie_stacji",
      kind: "ability",
      name: "Podkręcenie Stacji",
      page: 386,
      text: "Postać skupia swoje technologiczne wysiłki na jednym z Mechanizmów z Ksiąg Majstra znajdującym się obecnie na polu bitwy.\n\nPrzy sukcesie zdolności Mechanizm aktywuje swój efekt w tej turze 1 dodatkowy raz (bez konieczności wykonywania rzutu na szansę Mechanizmu). Jeśli efektem Mechanizmu ponownie zostanie objęty ten sam cel, efekty działania mogą się kumulować. Można użyć nie częściej niż raz na 3 tury.",
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "natychmiastowe",
        "Czas rzucania": "darmowe",
        Koszt: "6 Energii",
        Zasięg: "10+1/20 INT",
        Szansa: "Majsterkowanie",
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
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          free: true,
        },
        cooldown: {
          every: 3,
          unit: "turn",
        },
      },
    },
  ],
};

export default data;
