import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:ksiega_krwi",
    kind: "abilitySchool",
    name: "Księga Krwi",
    page: 415,
    images: [
      {
        src: "/wiki/images/abilitySchool/ksiega_krwi.avif",
        page: 415,
        width: 280,
        height: 260,
      },
      {
        src: "/wiki/images/abilitySchool/ksiega_krwi_02.avif",
        page: 419,
        width: 1108,
        height: 646,
      },
    ],
    text: "",
  },
  abilities: [
    {
      id: "ability:ksiega_krwi:pocisk_krwi",
      kind: "ability",
      name: "Pocisk Krwi",
      page: 415,
      text: "Wystrzeliwujesz we wroga pocisk ze swojej krwi pod wielką prędkością. Zadaje 150% obrażeń celom w odległości do 3 jednostek.",
      combat: {},
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "pocisk",
        Obrażenia: "1d10+1/15 SPT [Krew]",
        "Czas rzucania": "0,5 tury",
        Koszt: "2 Energii, 3 Życia",
        Zasięg: "8+1/20 CHA",
        Szansa: "UM + 15",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
          {
            resource: "health",
            amount: 3,
          },
        ],
        range: {
          base: 8,
          scale: {
            characteristic: "CHA",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ksiega_krwi:nova_krwi",
      kind: "ability",
      name: "Nova Krwi",
      page: 415,
      text: "Uwalniasz [[rozbłysk|keyword:rozblysk]] swojej krwi, który zadaje obrażenia wszystkim celom wokół Ciebie.",
      combat: {},
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, rozbłysk",
        Obrażenia: "1d10+1/15 SPT [Krew]",
        "Czas rzucania": "0,5 tury",
        Koszt: "2 Energii, 5 Życia",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
          {
            resource: "health",
            amount: 5,
          },
        ],
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ksiega_krwi:slowo_krwi_karmazynowa_oslona",
      kind: "ability",
      name: "Słowo Krwi: Karmazynowa Osłona",
      page: 415,
      text: "Wyrywasz część krwi z ciała wybranej istoty. Zadajesz jej obrażenia [[prawdziwe|keyword:prawdziwe]], lecz jeśli w ich wyniku nie straci przytomności, zyska ona osłonę utrzymującą się przez 2 kolejne tury tej istoty. Nie można użyć na Konstruktach czy istotach przywołanych. W przypadku wielokrotnego użycia, osłona nie kumuluje się.",
      combat: {
        effect: {
          kind: "buff",
          target: "any",
          duration: { turns: 3 },
          bonuses: [
            {
              kind: "reminder",
              note: "Jeśli cel nie stracił przytomności, otrzymuje Osłonę równą trzykrotności zadanych obrażeń. Osłony nie kumulują się.",
            },
          ],
        },
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, osłona",
        Obrażenia: "1d4+1/20 SPT [Krew]",
        "Wartość (osłony)": "trzykrotność zadanych obrażeń",
        Zasięg: "8+1/20 CHA",
        Koszt: "1 Energii",
        "Czas rzucania": "0,5 tury",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
        range: {
          base: 8,
          scale: {
            characteristic: "CHA",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ksiega_krwi:sciezka_krwawych_bostw",
      kind: "ability",
      name: "Ścieżka Krwawych Bóstw",
      page: 415,
      text: "Daje dostęp do Drzewka talentów Krwawego Kultysty. Gracz sam wybiera, z którego z Drzewek (swojej klasy czy Krwawego Kultysty) talent wybierze na danym poziomie.",
      combat: {
        pending: [
          {
            need: "passive",
            note: "Wybór talentów z podstawowego drzewka klasy lub drzewka Krwawego Kultysty na każdym progu.",
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:ksiega_krwi:slowo_krwi_rowna_wymiana",
      kind: "ability",
      name: "Słowo Krwi: Równa wymiana",
      page: 416,
      text: "Możesz przelać celowi (nie Konstruktowi i istocie przywołanej) w zasięgu wybraną wartość punktów Życia w przedziale od 1 do 8+1/20 SPT. Możesz również pobrać od chętnego celu punkty Życia i przelać je sobie.",
      combat: {
        ways: [
          {
            id: "przekazanie",
            label: "Przekaż Życie",
            mechanics: { cost: [{ resource: "energy", amount: 1 }] },
          },
          {
            id: "pobranie",
            label: "Pobierz Życie",
            mechanics: { cost: [{ resource: "energy", amount: 1 }] },
            bonuses: [{ kind: "reminder", note: "Cel musi wyrazić zgodę." }],
          },
        ],
        pending: [
          {
            need: "trigger",
            note: "Przenieś od 1 do 8+1/20 SPT Życia od rzucającego do celu lub odwrotnie.",
          },
        ],
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe",
        Zasięg: "8+1/20 CHA",
        Koszt: "1 Energii",
        "Czas rzucania": "0,5 tury",
        Szansa: "UM + 20",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
        range: {
          base: 8,
          scale: {
            characteristic: "CHA",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ksiega_krwi:krwawe_zwierciadlo",
      kind: "ability",
      name: "Krwawe Zwierciadło",
      page: 416,
      text: "Możesz wytworzyć na dowolnej powierzchni odbijającej światło Krwawe Zwierciadło. By to uczynić musisz pozostawić na wybranej powierzchni (z intencją) kroplę swojej krwi i w myślach wypowiedzieć modlitwę. W momencie wytworzenia, Zwierciadło jest nieaktywne. Jeśli posiadasz dwa zwierciadła, możesz je aktywować.\n\nKiedy zwierciadła są aktywne, łączy je portal. Można obserwować otoczenie za bliźniaczym zwierciadłem (wydaje się jakby widok był delikatnie zamglony), jak również przejść w całości lub częścią ciała (np. wystawić rękę). Średnica Zwierciadła musi pozwalać na wykonanie określonego ruchu przez jego obręb. Niemożliwym jest wysłanie przez zwierciadło zdolności natychmiastowych lub pocisk, lecz uderzenia czy strzały mogą przeniknąć przez powierzchnię Zwierciadła.\n\nNie można mieć wytworzonych więcej niż 2 Zwierciadeł na raz. Aktywowane zwierciadło utrzymuje się przez minutę, lecz można je zamknąć wcześniej darmową akcją. Raz aktywowane zwierciadła zużywają się i trzeba je wytworzyć na nowo.",
      combat: {
        ways: [
          {
            id: "wytworzenie",
            label: "Wytworzenie zwierciadła",
            mechanics: {
              cost: [{ resource: "health", amount: 1 }],
              castTime: { turns: 1 },
              range: null,
            },
            bonuses: [
              { kind: "reminder", note: "Skupienie daje +30 zamiast +10." },
            ],
          },
          {
            id: "aktywacja",
            label: "Aktywacja zwierciadeł",
            mechanics: {
              cost: [{ resource: "energy", amount: 3 }],
              castTime: { free: true },
              range: {
                base: 6,
                scale: { characteristic: "SPT", add: 1, per: 20 },
              },
            },
            bonuses: [
              {
                kind: "reminder",
                note: "Zasięg licz od jednego ze Zwierciadeł. Portal utrzymuje się 1 minutę.",
              },
            ],
            counterCost: [{ counter: "zwierciadla", amount: 2 }],
          },
        ],
        counters: [{ id: "zwierciadla", name: "Krwawe Zwierciadła", max: 2 }],
        pending: [
          {
            need: "counter",
            note: "Wytworzenie dodaje 1 nieaktywne Zwierciadło zdatne do aktywacji przez 24 godziny.",
          },
        ],
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        "Typ (wytworzenie zwierciadła)": "natychmiastowe, dotyk",
        "Koszt (wytworzenie zwierciadła)": "1 Życia",
        "Czas rzucania (wytworzenie zwierciadła)": "1 tura",
        "Szansa (wytworzenie zwierciadła)":
          "UM [akcja „Skupienie” zwiększa szansę na sukces tej akcji o 30 (zamiast o 10)]",
        "Inne (wytworzenie zwierciadła)":
          "Zwierciadło można aktywować maksymalnie przez następne 24 godziny.",
        "Typ (aktywacja zwierciadeł)": "portal",
        "Koszt (aktywacja zwierciadeł)": "3 Energii",
        "Czas rzucania (aktywacja zwierciadeł)": "darmowe",
        "Zasięg (aktywacja zwierciadeł)":
          "do 6+1/20 SPT jednostek od jednego z wytworzonych Krwawych Zwierciadeł",
        "Szansa (aktywacja zwierciadeł)": "UM +20",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "health",
            amount: 1,
          },
        ],
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_krwi:slowo_krwi_karmazynowa_zaraza",
      kind: "ability",
      name: "Słowo Krwi: Karmazynowa Zaraza",
      page: 416,
      text: "Wypuszczasz na obszar zatrutą krew. Wszystkie istoty na obszarze zostają zatrute i będą otrzymywać [[obrażenia w czasie|keyword:obrazenia_w_czasie_x]] na początku swoich tur.",
      combat: {},
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, obszarowe (5), obrażenia w czasie (3), prawdziwe",
        Obrażenia: "1d4+1/20 SPT [Krew]",
        "Czas rzucania": "1 tura",
        Koszt: "4 Energii, 5 Życia",
        Zasięg: "8+1/20 CHA",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
          {
            resource: "health",
            amount: 5,
          },
        ],
        range: {
          base: 8,
          scale: {
            characteristic: "CHA",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_krwi:choroba_hemolityczna",
      kind: "ability",
      name: "Choroba Hemolityczna",
      page: 416,
      text: "Zsyłasz na istotę żywą [nie: Konstrukt, Nieumarły, Demon, Istota Pustki] straszliwą chorobę. Na początku każdego dnia, Maksymalne Życie celu będzie się zmniejszało o 3.\n\nKiedy ktoś chce oczyścić cel ze zdolności, musi wykonać przeciwstawny rzut na UM. Istota z większą liczbą stopni sukcesu wygrywa, a w przypadku wygranej Kapłana Krwi, wszystkie kolejne próby oczyszczenia choroby do końca dnia będą skutkowały otwarciem dodatkowych ran i zadaniem przeklętej istocie 2 punktów obrażeń [[prawdziwych|keyword:prawdziwe]].\n\nRzucanie tej zdolności na cel wymaga wpatrywania się w niego przez przynajmniej minutę. Nie wymaga się żadnych gestów albo słów.",
      combat: {},
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, klątwa",
        "Zasięg rzucenia zdolności": "8+1/20 CHA",
        "Czas rzucania": "10 tur (1 minuta)",
        Koszt: "10 Energii",
        Szansa: "UM",
      },
      mechanicsCurated: {
        castTime: {
          turns: 10,
        },
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 10,
          },
        ],
      },
    },
    {
      id: "ability:ksiega_krwi:krwawa_schizma",
      kind: "ability",
      name: "Krwawa Schizma",
      page: 417,
      text: "Możesz używać w ciągu tury wielokrotnie akcji typu zdolność.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Możesz wykonać akcję typu Zdolność wielokrotnie w ciągu tury.",
          },
        ],
      },
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:ksiega_krwi:desperacka_regeneracja",
      kind: "ability",
      name: "Desperacka Regeneracja",
      page: 417,
      text: "Jeśli kończysz turę z Życiem poniżej połowy Maksymalnej wartości, regenerujesz 1 punkt Życia.",
      combat: {
        triggers: [
          {
            on: "turnEnd",
            when: [{ kind: "healthBelowPercent", percent: 50 }],
            gain: [{ pool: { resource: "health" }, amount: 1 }],
          },
        ],
      },
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:ksiega_krwi:krwawy_strumien",
      kind: "ability",
      name: "Krwawy Strumień",
      page: 417,
      text: "Posyłasz strumień swojej skoncentrowanej Krwi, która zadaje obrażenia przebijając wrogów w linii.",
      combat: {},
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "pocisk, przeszycie (5)",
        Obrażenia: "1d8+1/15 SPT [Krew]",
        "Czas rzucania": "1 tura",
        Koszt: "2 Energii, 5 Życia",
        Zasięg: "8+1/20 CHA",
        Szansa: "UM + 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
          {
            resource: "health",
            amount: 5,
          },
        ],
        range: {
          base: 8,
          scale: {
            characteristic: "CHA",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_krwi:orez_rytualny_pralata",
      kind: "ability",
      name: "Oręż Rytualny Prałata",
      page: 417,
      text: "Jeśli nosisz pełen ekwipunek pancerza lekkiego, twoje ataki podstawowe zadają obrażenia z modyfikatora z Ducha (SPT zamiast STR czy PER). Dodatkowo w zależności od rodzaju broni, zyskujesz określone bonusy:\n- Sztylet – trafione ataki podstawowe nakładają na swój cel klątwę, która zadaje celowi na początku jego tury 2 punkty [[prawdziwych|keyword:prawdziwe]] obrażeń [efekt nie kumuluje się].\n- Maczuga – jeśli trafisz atakiem z 4 stopniami sukcesu, atak zada obrażenia magiczne [[przebijające|keyword:przebijajace]].\n- Miecz – sukces akcji „Parada” regeneruje Ci 1 punkt Życia.\n- Topór – możesz zużyć 2 punkty Życia [w kiedy cel został trafiony i nie zniweczył ataku reakcją czy blokiem], by zwiększyć obrażenia ataku o 1d6.",
      combat: {
        pending: [
          {
            need: "scopedBonus",
            note: "W pełnym lekkim pancerzu ataki podstawowe skalują obrażenia z SPT zamiast STR lub PER.",
          },
        ],
        triggers: [
          {
            on: "success",
            scope: { kind: "reaction", skillIds: ["skill:parada"] },
            when: [
              {
                kind: "judged",
                note: "Pełny lekki pancerz i miecz: odzyskaj 1 Życia.",
              },
            ],
            gain: [{ pool: { resource: "health" }, amount: 1 }],
          },
        ],
        passive: [
          {
            kind: "reminder",
            note: "W pełnym lekkim pancerzu: sztylet nakłada klątwę za 2 prawdziwe obrażenia; maczuga przy 4 stopniach sukcesu przebija; po trafieniu toporem można wydać 2 Życia na +1d6 obrażeń.",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:ksiega_krwi:krwawe_duchy",
      kind: "ability",
      name: "Krwawe Duchy",
      page: 417,
      text: "Wytwarzasz 3 Upiorne Maski. Możesz użyć 0,5 tury ze swojej tury, by wydać polecenie wszystkim kontrolowanym Maskom [Maski wymagają stymulacji poleceniem co turę, inaczej pozostają nieaktywne]. Zdolności można użyć raz na 5 tur. Przywołane Maski utrzymują się przez 3 tury. Maski nie mogą oddalić się od Ciebie na więcej niż 8+1/20 CHA jednostek – jeśli Ty oddalisz się od nich, w swojej turze będą próbowały najpierw zbliżyć się na wymaganą odległość.",
      combat: {
        pending: [
          {
            need: "summon",
            note: "3 Upiorne Maski przez 3 tury; polecenie co turę kosztuje 0,5 tury, zasięg sterowania 8+1/20 CHA.",
          },
        ],
      },
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "przywołanie",
        Zasięg: "2 j.",
        "Czas rzucania": "1 tura",
        Koszt: "6 Energii, 6 Życia",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 6,
          },
          {
            resource: "health",
            amount: 6,
          },
        ],
        range: {
          base: 2,
        },
        castTime: {
          turns: 1,
        },
        cooldown: {
          every: 5,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:ksiega_krwi:infekcja",
      kind: "ability",
      name: "Infekcja",
      page: 417,
      text: "Wybierasz cel. Na początku swojej tury będzie on otrzymywał 1 punkt [[prawdziwych|keyword:prawdziwe]] obrażeń. Efekt utrzymuje się przez 10 tur. Kiedy istota zakażona otrzyma obrażenia inną zdolnością z Księgi Krwi, przeniesie ten efekt na wszystkie istoty na obszarze rozbłysku wokół siebie. Istoty te zostają zainfekowane na 10 tur. Rzucający Kapłan jest odporny na zainfekowanie tą zdolnością.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Rzucający jest odporny na własną Infekcję. Trafienie zainfekowanego inną zdolnością z Księgi Krwi roznosi Infekcję na 10 tur na istoty w rozbłysku.",
          },
        ],
      },
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "klątwa, natychmiastowe, obrażenia w czasie (10), prawdziwe",
        Obrażenia: "1 [Śmierć]",
        Zasięg: "8+1/20 CHA",
        Koszt: "7 Energii",
        "Czas rzucania": "1 tura",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 7,
          },
        ],
        range: {
          base: 8,
          scale: {
            characteristic: "CHA",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_krwi:krwawa_forma",
      kind: "ability",
      name: "Krwawa Forma",
      page: 417,
      text: "Kiedy otrzymujesz obrażenia, możesz przemienić się w kałużę krwi. Obrażenia, które aktywowały zdolność są zmniejszone o 50% [po redukcji przez pancerz]. Po aktywacji, jesteś w formie płynnej, w której możesz pozostać przez maksymalnie 2 kolejne tury [wyjście automatyczne na początku tury 3 od wejścia] lub wyjść w dowolnym momencie w swojej turze jako akcje darmową.\n\nBędąc w formie kałuży, nie możesz komunikować się, atakować, strzelać, używać umiejętności ani zdolności. Nie możesz zostać też wybrany jako cel ataków, strzałów i zdolności, a obrażenia od ofensywnych akcji obszarowych zostają zmniejszone o 50%.\n\nW tej formie nie zajmujesz pola, jednak żeby wyjść z tej formy musisz znajdować się na polach niezajmowanych. Jeśli efekt kończy się na polach okupowanych przez inne istoty/obiekty, Kapłan otrzymuje 2d6+4 obrażeń [[prawdziwych|keyword:prawdziwe]] i pojawia się w najbliższej wolnej przestrzeni.\n\nZdolność ta może się aktywować nie częściej niż raz na godzinę, maksymalnie 3 razy na dzień.",
      combat: {
        effect: {
          kind: "form",
          duration: { turns: 3 },
          bonuses: [
            {
              kind: "reminder",
              note: "W kałuży nie można atakować, używać zdolności ani być celem bezpośrednim. Wyjście wymaga wolnego pola; przymusowe wyjście na zajętym polu zadaje 2d6+4 prawdziwych obrażeń.",
            },
          ],
        },
        pending: [
          {
            need: "transformation",
            note: "Opcjonalne wejście po otrzymaniu obrażeń; zmniejsza o 50% cios aktywujący po Pancerzu i obrażenia obszarowe w formie. Koniec na początku 3. tury od wejścia.",
          },
          {
            need: "usesPerDay",
            note: "Najwyżej raz na godzinę i 3 razy dziennie.",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:ksiega_krwi:zlodziej_mojo",
      kind: "ability",
      name: "Złodziej Mojo",
      page: 418,
      text: "Kiedy w promieniu do 7+1/20 CHA istota ginie lub traci przytomność, twoja Kula Krwi regeneruje sobie 6 punktów Życia (o ile jest przywołana).",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Śmierć lub utrata przytomności istoty w 7+1/20 CHA j. przywraca 6 Życia przywołanej Kuli Krwi.",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:ksiega_krwi:krwawe_ozywienie",
      kind: "ability",
      name: "Krwawe Ożywienie",
      page: 418,
      text: "Możesz wskrzesić martwą istotę – niezależnie od czasu jaki minął od jej śmierci. Do wskrzeszenia potrzebne są pozostałości ciała. Istota powraca do świata żywych mając 25% swojego maksymalnego Życia. Otrzymuje ona 1d6 Szaleństwa i efekt „Skażony”. Efekt ten można usunąć jedynie zdolnością [[Wskrzeszenie|ability:swiatlo_kaplana:wskrzeszenie]] – jeśli cel umarł „niedawno”, wtedy powraca do życia, jeśli zaś Wskrzeszenie użyte zostanie na stare zwłoki, ożywieniec zostaje zniszczony i nie może zostać ożywiony tą zdolnością przez kolejny dzień. \n- „Skażony” – na koniec każdej tury, otrzymuje 1d4-1 punkty obrażeń [[prawdziwych|keyword:prawdziwe]] [nie otrzymuje ich, kiedy jest obejmowany rytuałem zdolności „Wskrzeszenie”. Szansa na sukces wszystkich zdolności jest zmniejszona o 10. Kiedy życie istoty spada do 0, umiera ona zamiast zostać nieprzytomna.",
      combat: {},
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "natychmiastowe",
        "Czas rzucania": "1 tura",
        Koszt: "6 Energii, 7 Życia",
        Szansa: "UM – 15",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 6,
          },
          {
            resource: "health",
            amount: 7,
          },
        ],
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_krwi:krwawy_fetysz",
      kind: "ability",
      name: "Krwawy Fetysz",
      page: 418,
      text: "Możesz wytworzyć laleczkę-podobiznę danej istoty, która będzie z nią pewien sposób związana magicznie. Potrzebne składniki do jej wytworzenia są warte 5 srebra, lecz poza nimi potrzeba również kropli krwi wskazanej istoty. Wytworzenie laleczki zajmuje 10 minut.\n\nPrzy wytworzeniu Fetysza, rzuć 2d100 i zapisz wyniki. Kiedy istota, której krew zawiera laleczka, zdaje test [wykonuje rzut d100], możesz [po zobaczeniu wyniku jej rzutu] podjąć decyzję o zamianie go na jedną z dwóch wartości wyrzuconych przy tworzeniu Fetysza – jest to twoja reakcja. Po użyciu Fetysza w ten sposób, laleczka zaczyna spalać się w niewielkim, czerwonym magicznym płomieniu – zostaje zniszczona. Możesz mieć wytworzony na raz maksymalnie 1 Krwawy Fetysz.",
      combat: {
        ways: [
          {
            id: "wytworzenie",
            label: "Wytworzenie fetysza",
            mechanics: { cost: [], castTime: { minutes: 10 }, range: null },
            bonuses: [
              {
                kind: "reminder",
                note: "Koszt: materiały za 5 srebra i kropla krwi celu. Zapisz 2 rzuty d100.",
              },
            ],
          },
          {
            id: "aktywacja",
            label: "Aktywacja fetysza",
            mechanics: { cost: [], castTime: null, range: { base: 50 } },
            bonuses: [
              {
                kind: "reminder",
                note: "W reakcji możesz zastąpić d100 istoty jednym z zapisanych wyników. Fetysz spala się po użyciu.",
              },
            ],
          },
        ],
      },
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      fields: {
        "Typ (wytworzenie fetysza)": "„Inne”",
        "Koszt (wytworzenie fetysza)":
          "materiały warte 5 srebra, kropla krwi istoty",
        "Czas rzucania (wytworzenie fetysza)": "10 minut",
        "Szansa (wytworzenie fetysza)": "pewne",
        "Typ (aktywacja fetysza)": "„Inne”",
        "Zasięg (aktywacja fetysza)": "50",
        "Koszt (aktywacja fetysza)": "brak",
        "Czas rzucania (aktywacja fetysza)": "reakcja",
        "Szansa (aktywacja fetysza)": "pewne",
      },
      mechanicsCurated: {
        cost: [],
        castTime: {
          minutes: 10,
        },
      },
    },
  ],
};

export default data;
