import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:magia_uniwersalna",
    kind: "abilitySchool",
    name: "Magia Uniwersalna",
    page: 369,
    text: "",
    classId: "class:mag",
  },
  abilities: [
    {
      id: "ability:magia_uniwersalna:kontrola_plomieni",
      kind: "ability",
      name: "Kontrola Płomieni",
      page: 369,
      text: "Zyskujesz możliwość wpływania poprzez Moc Tajemną na otaczające Cię niemagiczny ogień. Możesz używać tej zdolności na poniższe sposoby:\n\n- Możesz sprawić, że płomień na polu 1 j. przygasi się lub zgaśnie całkowicie.\n\n- Możesz sprawić, że rozprzestrzeni się on o 1 j. w wybranym kierunku, o ile ma tam potrzebne paliwo.\n\n- Możesz sprawić, by ogień rozjaśniał silniej, w niewielkim rozbłysku.\n\n- Możesz zapalić pochodnię, koksownik lub inny przedmiot z gotowym łatwopalnym paliwem.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe",
        "Czas rzucania": "0,5 tury",
        Koszt: "brak",
        Zasięg: "12 j.",
        Szansa: "pewne",
      },
      puCost: 0,
      requirements: ["INT >= 30 + zdolność „Kula Ognia” lub INT >= 40"],
      combat: {
        ways: [
          { id: "gaszenie", label: "Przygaszenie lub zgaszenie" },
          { id: "rozprzestrzenienie", label: "Rozprzestrzenienie o 1 j." },
          { id: "rozblysk", label: "Rozbłysk" },
          { id: "zaplon", label: "Zapalenie paliwa" },
        ],
      },
      mechanics: {
        cost: [],
        range: {
          base: 12,
        },
        castTime: {
          turns: 0.5,
        },
      },
      requirementRules: [null],
    },
    {
      id: "ability:magia_uniwersalna:kontrola_wody",
      kind: "ability",
      name: "Kontrola Wody",
      page: 369,
      text: "Zyskujesz możliwość wpływania poprzez magię tajemną na otaczającą Cię niemagiczną wodę. Możesz używać tej zdolności na poniższe sposoby:\n\n- Możesz sprawić, że woda na polu 1 j. ochłodzi się lub ociepli o 10 stopni.\n\n- Możesz sprawić, że woda o objętości max. 1 metra sześciennego na polu powierzchni maksymalne metra\n\nkwadratowego rozstąpi się z niego na okoliczne pola, pozostawiając jedynie ślad wilgoci. Woda wróci na miejsce po upływie minuty lub wcześniej, jeśli Mag sobie tego zażyczy.\n\n- Możesz sprawić, by woda nad powierzchnią o polu 1 metra sześciennego zaczęła się skraplać, wywołując\n\npowstanie rosy / mżawki [zależnie od stopnia wilgotności powietrza].",
      circle: 1,
      activation: "aktywna",
      puCost: 0,
      requirements: ["INT >= 30 + zdolność „Lodowy Pocisk” lub INT >=40"],
      combat: {
        ways: [
          { id: "temperatura", label: "Zmiana temperatury o 10 stopni" },
          { id: "rozstapienie", label: "Rozstąpienie wody" },
          { id: "skraplanie", label: "Skraplanie" },
        ],
      },
      fields: {
        Typ: "natychmiastowe",
        "Czas rzucania": "1 tura",
        Koszt: "1 Energii",
        Zasięg: "10",
        Szansa: "pewna",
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
          turns: 1,
        },
      },
      requirementRules: [null],
    },
    {
      id: "ability:magia_uniwersalna:kontrola_wiatru",
      kind: "ability",
      name: "Kontrola Wiatru",
      page: 370,
      text: "Zyskujesz możliwość wpływania poprzez [[Moc Duchów|ability:harmonia_zywiolow:moc_duchow]] na otaczające Cię powietrze. Możesz używać tej zdolności na poniższe sposoby:\n\n- Możesz stworzyć [[podmuch wiatru|talent:mnich:25:podmuch_wiatru]] zdolny do poniesienia ze sobą obiektu o masie do 1 kilograma, lub\n\nprzewrócenia obiektu o masie o 10 kilogramów. Podmuch może zatrzasnąć lub otworzyć drzwi, zgasić pochodnie lub zerwać część liści z drzewa.\n\n- Możesz wywołać wicher, który odepchnie wybraną przez Ciebie istotę o 1 jednostkę [metr]. Jest to efekt\n\ntypu pocisk, a więc można go unikać.\n\n- Możesz osłabiać istniejący wiatr niemagiczny lub zmienić delikatnie jego trasę.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe",
        "Czas rzucania": "1 tura",
        Koszt: "1 Energii",
        Zasięg: "10",
        Szansa: "pewna",
      },
      puCost: 0,
      requirements: ["umiejętność zaawansowana Sztuka Magiczna (3)"],
      combat: {
        ways: [
          { id: "podmuch", label: "Podmuch" },
          { id: "wicher", label: "Odepchnięcie o 1 j." },
          { id: "zmiana", label: "Osłabienie lub zmiana kierunku wiatru" },
        ],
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
          turns: 1,
        },
      },
      requirementRules: [
        [
          {
            kind: "skill",
            skillId: "skill:sztuka_magiczna",
            rank: 3,
          },
        ],
      ],
    },
    {
      id: "ability:magia_uniwersalna:telekineza",
      kind: "ability",
      name: "Telekineza",
      page: 370,
      text: "Zyskujesz możliwość przemieszczania przedmiotów siłą swojej woli i energią magiczną. Możesz przesuwać przedmioty o masie do 3 j. wagi. Zasięg twojej telekinezy to 10+1/5 poziomu j. odległości. Przedmiot można przesunąć maksymalnie o 1/20 INT jednostek co turę.",
      circle: 1,
      activation: "pasywna",
      puCost: 0,
      requirements: ["INT >= 30, umiejętność podstawowa Mistycyzm (3)"],
      combat: {},
      requirementRules: [
        [
          {
            kind: "stat",
            stats: ["INT"],
            min: 30,
          },
          {
            kind: "skill",
            skillId: "skill:mistycyzm",
            rank: 3,
          },
        ],
      ],
    },
    {
      id: "ability:magia_uniwersalna:naprawa",
      kind: "ability",
      name: "Naprawa",
      page: 370,
      text: "Zyskujesz możliwość wpływania naprawy uszkodzonych obiektów, których dotykasz. Im większe uszkodzenie, tym dłużej czasu należy poświęcić na naprawę [scalenie pojedynczego przerwanego ogniwa w łańcuchu może zająć 6 sekund, a naprawa wyważonych drzwi np. minutę]. Jeśli w uszkodzonym przedmiocie brakuje części, musisz mieć materiał potrzebny do jej uzupełnienia.\n\nPrzedmiot naprawiany jest według twojej wizji – jeśli w uszkodzonym fragmencie był element, o istnieniu którego nie wiesz, zostanie naprawiony według stanu twojej wiedzy. Nie możesz naprawić przedmiotów, których konstrukcji nie rozumiesz. Aby ocenić, czy przedmiot został poprawnie odtworzony, możesz wykonać test na [[Rękodzielnictwo|skill:rekodzielnictwo]].",
      circle: 1,
      activation: "pasywna",
      puCost: 0,
      requirements: ["INT >= 35, umiejętność podstawowa Rękodzielnictwo (2)"],
      combat: {},
      requirementRules: [
        [
          {
            kind: "stat",
            stats: ["INT"],
            min: 35,
          },
          {
            kind: "skill",
            skillId: "skill:rekodzielnictwo",
            rank: 2,
          },
        ],
      ],
    },
    {
      id: "ability:magia_uniwersalna:lewitacja",
      kind: "ability",
      name: "Lewitacja",
      page: 370,
      text: "Dotykasz chętną istotę (lub obiekt nieożywiony o masie do 2xINT) sprawiając, że będzie ona unosiła się do 2 metrów nad powierzchnią ziemi przez okres do 2 minut [Mag może wcześniej zakończyć ten efekt]. W razie upadku z wysokości, powoduje wyhamowanie i brak otrzymania obrażeń (musi być czas na rzucenie zaklęcia w trakcie upadku). Można użyć na sobie. Mag może poświęcić 0,5 tury, aby poruszyć osobą/obiektem z prędkością 1/20 INT j. na turę. Można kontrolować na raz 1/10 INT zaklęć „Lewitacji”. Postać unosząca się nad ziemią, nie może wykonywać akcji ofensywnych.",
      combat: {
        effect: {
          kind: "buff",
          duration: { minutes: 2 },
          bonuses: [
            { kind: "renewal", resource: "energy", stop: true },
            {
              kind: "reminder",
              note: "Unosząca się postać nie może atakować. Przemieszczenie celu o 1/20 INT j. zajmuje 0,5 tury.",
            },
          ],
        },
        pending: [
          {
            need: "buff",
            note: "Jednocześnie do 1/10 INT Lewitacji z osobnymi czasami trwania i wspólną blokadą regeneracji Maga.",
          },
        ],
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie, dotyk",
        Koszt: "1 Energii, wstrzymuje bazową regenerację Energii",
        "Czas rzucania": "0,5 tury",
        Szansa: "UM + 10",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
      },
      mechanics: {
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:magia_uniwersalna:rozproszenie",
      kind: "ability",
      name: "Rozproszenie",
      page: 370,
      text: "Mag skupia się na mocy otaczającej daną istotę i próbuje ją rozproszyć. Wysyła magiczny pocisk, który nie zadaje obrażeń, ale niszczy czary otaczające cel. Pocisk może usunąć w ten sposób pozytywny efekt magiczny wzmacniający cel lub negatywny efekt z sojusznika. Można użyć w 1 turze obok innego zaklęcia.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Możesz użyć w tej samej turze co inne zaklęcie.",
          },
        ],
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "pocisk, oczyszczenie",
        "Czas rzucania": "0,5 tury",
        Koszt: "2 Energii",
        Zasięg: "6+1/20 PER",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        range: {
          base: 6,
          scale: {
            characteristic: "PER",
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
      id: "ability:magia_uniwersalna:iluzja",
      kind: "ability",
      name: "Iluzja",
      page: 371,
      text: "Wytwarzasz iluzoryczny obiekt o rozmiarach do 1/20 INT metra3. Iluzja nie może się przemieszczać ani wydawać dźwięków. Iluzja utrzymuje się do 1/10 INT godzin lub do momentu wyłączenia Iluzji przez Maga, jego zaśnięcia, utraty przytomności bądź śmierci. Przez ten czas zatrzymana jest regeneracja Energii maga.",
      combat: {
        effect: {
          kind: "buff",
          bonuses: [
            { kind: "renewal", resource: "energy", stop: true },
            {
              kind: "reminder",
              note: "Iluzja znika przy zaśnięciu, utracie przytomności lub śmierci Maga.",
            },
          ],
        },
        pending: [{ need: "buff", note: "Iluzja trwa do 1/10 INT godzin." }],
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe",
        "Czas rzucania": "1 tura",
        Koszt: "2 Energii, wstrzymuje bazową regenerację Energii",
        Zasięg: "8+1/20 INT",
        Szansa: "UM + 10",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
      },
      mechanics: {
        range: {
          base: 8,
          scale: {
            characteristic: "INT",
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
      id: "ability:magia_uniwersalna:zaklinanie",
      kind: "ability",
      name: "Zaklinanie",
      page: 371,
      text: "Otrzymujesz dostęp do Księgi Zaklinania. Otrzymujesz zdolność pasywną „Odczarowanie” z tejże księgi.",
      combat: {},
      grants: [
        { kind: "schoolAccess", schoolId: "abilitySchool:ksiega_zaklinania" },
        {
          kind: "ability",
          abilityId: "ability:ksiega_zaklinania:odczarowanie",
        },
      ],
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:magia_uniwersalna:wyczarowanie_jedzenia",
      kind: "ability",
      name: "Wyczarowanie Jedzenia",
      page: 371,
      text: "Skupiasz otaczającą cię magię, by wytworzyć 1/15 INT jednodniowych porcji prowiantu. Może przyjąć dowolną formę wysnutą przez wyobraźnię Maga. Najczęściej nie jest to wykwintne danie, jednak jest pożywne. By ocenić jakość wytworzonego prowiantu, możesz wykonać test UM+10 i ocenić stopnie sukcesu bądź porażki.",
      combat: {
        effect: {
          kind: "buff",
          duration: { minutes: 10 },
          bonuses: [{ kind: "renewal", resource: "energy", stop: true }],
        },
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe",
        "Czas rzucania": "10 minut",
        Koszt:
          "wstrzymuje bazową regenerację energii na czas rzucania zdolności, 1 punkt przygotowania",
        Zasięg: "5 j.",
        Szansa: "pewne",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "preparation",
            amount: 1,
          },
        ],
      },
      mechanics: {
        range: {
          base: 5,
        },
        castTime: {
          minutes: 10,
        },
      },
    },
    {
      id: "ability:magia_uniwersalna:wyczarowanie_napoju",
      kind: "ability",
      name: "Wyczarowanie Napoju",
      page: 371,
      text: "Skupiasz otaczającą cię magię na pustym naczyniu (do 10 litrów), by wypełniło się czystą wodą pitną.\n\n### Awanse (5)\n\nMożesz stworzyć bardziej wytworne napoje jak np. leżakowane wino czy orzeźwiający sok. Wypicie wytwornego napoju zapewnia +5 do szans na [[umiejętności podstawowe|rule:umiejetnosci:basic]] na kolejne 20 minut.",
      combat: {
        effect: {
          kind: "buff",
          duration: { minutes: 10 },
          bonuses: [
            { kind: "renewal", resource: "energy", stop: true },
            {
              kind: "reminder",
              note: "Po 5 awansach wytworny napój daje pijącemu +5 do umiejętności podstawowych na 20 minut.",
            },
          ],
        },
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe",
        "Czas rzucania": "10 minut",
        Koszt:
          "wstrzymuje bazową regenerację energii na czas rzucania zdolności",
        Zasięg: "5 j.",
        Szansa: "pewne",
      },
      mechanicsCurated: {
        cost: [],
      },
      mechanics: {
        range: {
          base: 5,
        },
        castTime: {
          minutes: 10,
        },
      },
    },
    {
      id: "ability:magia_uniwersalna:plecak_bez_dna",
      kind: "ability",
      name: "Plecak bez dna",
      page: 371,
      text: "Możesz chować przedmioty w swoim ekwipunku w ponadwymiarowej, magicznej przestrzeni, o ile zmieszczą się w twoim plecaku. Możesz w ten sposób unieść przedmioty nie licząc ich do swojego maksymalnego obciążenia, kosztem maksymalnej energii. Każda uniesiona tym sposobem 1 j. obciążenia zmniejsza maksymalną energię maga o 3.",
      combat: {
        pending: [
          {
            need: "passive",
            note: "Za każdą 1 j. pominiętego Obciążenia zmniejsz maksymalną Energię o 3.",
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:magia_uniwersalna:swietlik",
      kind: "ability",
      name: "Świetlik",
      page: 371,
      text: "Tworzysz kulę Światła, która oświetla obszar w zasięgu 3 j. od źródła. Świetlik zajmuje 1 j. , jest rozmiaru małego i może być przemieszczany przez maga (jednokrotnie w turze jako darmowa akcja).",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Raz na turę możesz przemieścić Świetlik za darmo.",
          },
        ],
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "przywołanie",
        "Czas rzucania": "0,5 tury",
        Koszt: "1 Energii",
        Zasięg: "6+1/20 SPT",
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
          base: 6,
          scale: {
            characteristic: "SPT",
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
      id: "ability:magia_uniwersalna:ukazanie_mysli",
      kind: "ability",
      name: "Ukazanie Myśli",
      page: 371,
      text: "Zyskujesz możliwość ukazania swoich myśli w formie hologramu z energii magicznej [ma barwę odpowiednią dla typu energii używanej przez rzucającego]. Obraz znika, kiedy rzucający przestanie się na nim skupiać.",
      combat: {},
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "przywołanie",
        "Czas rzucania": "1 tura",
        Koszt: "4 Energii",
        Zasięg: "3",
        Szansa: "UM + 20",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        range: {
          base: 3,
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:magia_uniwersalna:utworzenie_krysztalow_komunikacji",
      kind: "ability",
      name: "Utworzenie Kryształów Komunikacji",
      page: 372,
      text: "Umożliwia utworzenie pary związanych ze sobą kryształów. Kryształ pozwala na przesyłanie myślą wiadomości, które będą możliwe do odczytu przy użyciu drugiego z kryształów. Wiadomości wysłane przez kryształ będą możliwe do odczytu przez dobę, po czym z niego znikną. Przesył wiadomości jest natychmiastowy. Do odczytu wiadomości wymagana jest [[Sztuka Magiczna|skill:sztuka_magiczna]] (1), ale do wysłania potrzebna jest Sztuka Magiczna (2).",
      combat: {
        effect: {
          kind: "buff",
          duration: { minutes: 120 },
          bonuses: [{ kind: "renewal", resource: "energy", stop: true }],
        },
        pending: [
          { need: "missingCost", note: "Potrzebne 2 kryształy magiczne." },
        ],
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "przywołanie",
        "Czas rzucania": "2 godziny",
        Szansa: "pewne",
        Koszt: "2 kryształy magiczne, wstrzymuje regenerację Energii.",
      },
      mechanicsCurated: {
        cost: [],
        castTime: {
          minutes: 120,
        },
      },
    },
    {
      id: "ability:magia_uniwersalna:utworzenie_krysztalu_many",
      kind: "ability",
      name: "Utworzenie Kryształu Many",
      page: 372,
      text: "Możesz przemienić Pył Magiczny na specjalny kryształ. Użycie Kryształu zużywa go i przywraca istocie używającej 1d4+2 Energii. Użycie kryształu zajmuje 0,5 tury i może być wykonane przez każdą istotę ze Sztuką Magiczną na poziomie 1 lub wyższym. Przerwanie wytwarzania w trakcie powoduje utratę Magicznego Pyłu.",
      combat: {
        effect: {
          kind: "buff",
          duration: { minutes: 5 },
          bonuses: [
            { kind: "renewal", resource: "energy", stop: true },
            {
              kind: "reminder",
              note: "Przerwanie tworzenia niszczy Pył Magiczny. Użycie kryształu zajmuje 0,5 tury i przywraca 1d4+2 Energii.",
            },
          ],
        },
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        "Czas rzucania": "5 minut",
        Szansa: "pewne",
        Koszt: "wstrzymuje regenerację Energii.",
      },
      mechanicsCurated: {
        cost: [],
      },
      mechanics: {
        castTime: {
          minutes: 5,
        },
      },
    },
    {
      id: "ability:magia_uniwersalna:specjalizacja_w_iluzjach",
      kind: "ability",
      name: "Specjalizacja w Iluzjach",
      page: 372,
      text: "Zdolność „Iluzja” zyskuje 4 alternatywne możliwości użycia:\n1. Większa iluzja – Wytwarzasz bardziej zaawansowany iluzoryczny obiekt. Zwiększa maksymalny rozmiar iluzji do 1/10 INT metra3 oraz umożliwia jej poruszanie i wydawanie dźwięków według mentalnych rozkazów Maga. Zmiana cech iluzji zajmuje 0,5 tury [akcja typu „Inne”].\n2. Magiczne przebranie – Możesz zmienić wygląd swój lub wybranego sojusznika, aby upodobnić go do innej istoty. Pod wpływem zaklęcia, szansa na sukces umiejętności „Odgrywanie & Występy” (użytej w celu podszywania się), wzrasta o maksymalnie 1/3 INT rzucającego. Efektywność zaklęcia jest mniejsza przy drastycznych zmianach wyglądu (np. próba upodobnienia centaura do ogra), a jego skuteczność ocenia Mistrz Gry.\n3. Iluzoryczny kamuflaż – Możesz zmienić wygląd ciała i ekwipunku tak, aby nadać im kolory zbliżone do otoczenia. Można użyć na sobie lub sojuszniku. Pod wpływem zaklęcia, szansa na sukces umiejętności „Ukrycie” wzrasta o maksymalnie 1/3 INT rzucającego. Efektywnosć zaklęcia jest większa w bardziej jednorodnych lokacjach (np. na polanie, w przeciwieństwie do miasta), a jego skuteczność ocenia Mistrz Gry.\n4. Lustrzane Odbicia - Możesz wygenerować 1d4 Lustrzanych Odbić. Koszt użycia zdolności w tym celu jest większy o 2.\n\nKażde Lustrzane Odbicie ma 1 punkt Życia i znika po otrzymaniu obrażeń. Wszystkie odbicia wyglądają jak idealne kopie rzucającego, dokładnie odzwierciedlając jego akcje, nie zadają jednak obrażeń i nie wywołują żadnych efektów. Iluzje nie mogą fizycznie oddziaływać na świat zewnętrzny, oraz są odporne na efekty mentalne.\n\nUtrzymuje się do 2+1/20 INT tur lub do momentu zakończenia Iluzji przez Maga. Przez ten czas wstrzymuje bazową regenerację Energii.\n\nDo odróżnienia odbicia od rzeczywistej postaci wymagane jest zdanie testu posiadając „[[Wyczucie Aury|skill:wyczucie_aury]] (3)”. Test jest darmowy oraz odbywa się oraz z szansą +10 jeżeli przeciwnik znajdzie się w odległości 7 j. od iluzji.",
      circle: 2,
      activation: "pasywna",
      requirements: ["zdolność „Iluzja”, INT >= 50"],
      combat: {
        pending: [
          {
            need: "modifiesOther",
            note: "Iluzja zyskuje 4 zastosowania. Lustrzane Odbicia kosztują o 2 Energii więcej i trwają do 2+1/20 INT tur.",
          },
        ],
        passive: [
          {
            kind: "reminder",
            note: "MG ocenia premię do Odgrywania i Występów przy przebraniu lub Ukrycia przy kamuflażu (do 1/3 INT). Zmiana większej iluzji zajmuje 0,5 tury.",
          },
        ],
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:magia_uniwersalna:iluzja"],
          },
          {
            kind: "stat",
            stats: ["INT"],
            min: 50,
          },
        ],
      ],
    },
  ],
};

export default data;
