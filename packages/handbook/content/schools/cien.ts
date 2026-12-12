import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:cien",
    kind: "abilitySchool",
    name: "Cień",
    page: 300,
    parentId: "class:kaplan",
    text: "",
    classId: "class:kaplan",
  },
  abilities: [
    {
      id: "ability:cien:cisza",
      kind: "ability",
      name: "Cisza",
      page: 300,
      text: "Wytwarzasz magiczną strefę, która pochłania wszelki dźwięk. Na początku każdej tury przebywania na obszarze zaklęcia, istoty będą musiały zdać darmowy test na koncentrację albo zostaną Wyciszone na 1 turę. Strefa utrzymuje się przez 10 tur (licząc od kolejnej tury Kapłana, do końca ostatniej tury).",
      combat: {},
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], obszarowe (6), [[wyciszenie|keyword:wyciszenie_x]] (1)",
        Zasięg: "12+1/10 PER",
        Koszt: "4 Energii",
        "Czas rzucania": "0,5 tury",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        range: {
          base: 12,
          scale: {
            characteristic: "PER",
            add: 1,
            per: 10,
          },
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:cien:kontrola_cieni",
      kind: "ability",
      name: "Kontrola Cieni",
      page: 300,
      text: "Możesz kontrolować ruchy cieni na powierzchniach. Cienie będą uginać się do twojej woli przez czas rzucania zaklęcia. Możesz w dowolnym momencie przestać je kontrolować.",
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 1 },
          bonuses: [{ kind: "renewal", resource: "energy", stop: true }],
        },
      },
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        Zasięg: "12+1/20 PER",
        "Czas rzucania": "1 tura",
        Koszt: "wstrzymuje bazową regenerację Energii na okres kontroli",
        Szansa: "UM + 20",
      },
      mechanicsCurated: {
        cost: [],
      },
      mechanics: {
        range: {
          base: 12,
          scale: {
            characteristic: "PER",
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
      id: "ability:cien:uderzenie_umyslu",
      kind: "ability",
      name: "Uderzenie umysłu",
      page: 300,
      text: "Kapłan atakuje umysł wroga. Cel musi wykonać darmowy test na „Koncentrację” – jeśli nie zda, obrażenia zdolności rosną do 150%. Nie działa przeciwko obiektom nieożywionym [w tym Konstruktom]. Obrażenia względem Nieumarłych są zmniejszone o połowę.",
      combat: {},
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], [[przebijające|keyword:przebijajace]]",
        Obrażenia: "1d6+1/15 SPT [Cień]",
        Zasięg: "12+1/20 PER",
        Koszt: "2 Energii",
        "Czas rzucania": "1 Tura",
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
          base: 12,
          scale: {
            characteristic: "PER",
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
      id: "ability:cien:uzdrowienie_cieni",
      kind: "ability",
      name: "Uzdrowienie Cieni",
      page: 300,
      text: "Koncentrujesz w celu Energię Cienia, która go leczy, lecz zadaje również [[prawdziwe|keyword:prawdziwe]] obrażenia w czasie. Obrażenia w czasie mogą się kumulować.",
      combat: {},
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], obrażenia w czasie (2), [[prawdziwe|keyword:prawdziwe]]",
        "Wartość leczenia": "1d12-1+1/20 CHA",
        Obrażenia: "2 [Cień; mogą się kumulować]",
        "Czas rzucania": "0,5 tury",
        Koszt: "2 Energii",
        Zasięg: "10+1/20 PER",
        Szansa: "UM + 10",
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
      id: "ability:cien:wejrzenie_w_cienie",
      kind: "ability",
      name: "Wejrzenie w cienie",
      page: 300,
      text: "Kapłan pozwala na dostosowanie oczu do widzenia w absolutnej ciemności. Przez kolejne 10 minut, cel może widzieć w ciemności tak samo dobrze jak za dnia. Możesz odwołać zdolność jako akcja darmowa.",
      activation: "aktywna",
      circle: 1,
      requirements: ["5 PU wydane na zdolności z księgi Cienia"],
      combat: {
        effect: {
          kind: "buff",
          duration: {
            minutes: 10,
          },
          target: "any",
          bonuses: [
            {
              kind: "reminder",
              note: "Cel może widzieć w absolutnej ciemności przez 10 minut lub do darmowego odwołania.",
            },
          ],
        },
        pending: [
          {
            need: "renewal",
            note: "Wstrzymaj bazową odnowę Energii rzucającego również wtedy, gdy przez 10 minut korzysta z widzenia inny cel.",
          },
        ],
      },
      fields: {
        Typ: "wzmocnienie",
        Zasięg: "15+1/20 PER",
        Koszt: "1 Energii, wstrzymuje bazową regenerację Energii",
        "Czas rzucania": "0,5 tury",
        Szansa: "UM + 15",
      },
      puCost: 0,
      mechanicsCurated: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
      },
      mechanics: {
        range: {
          base: 15,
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
      requirementRules: [
        [
          {
            kind: "puInSchool",
            schoolId: "abilitySchool:cien",
            amount: 5,
          },
        ],
      ],
    },
    {
      id: "ability:cien:zanikanie",
      kind: "ability",
      name: "Zanikanie",
      page: 300,
      text: "Otaczasz się mrokiem. Otrzymujesz +1 Pancerza do początku kolejnej tury. Na początku następnej tury wchodzisz w Ukrycie magiczne. Ukrycie to utrzymuje się maksymalnie przez 5 tur (30 sekund).",
      combat: {
        effect: {
          kind: "buff",
          noManualExit: true,
          triggers: [
            {
              on: "turnStart",
              endsEffect: true,
            },
          ],
          bonuses: [
            {
              kind: "stat",
              grant: {
                kind: "armor",
                amount: 1,
              },
            },
          ],
        },
        pending: [
          {
            need: "buff",
            note: "Na początku kolejnej tury włącz Ukrycie magiczne, najwyżej na 5 tur (30 sekund).",
          },
        ],
      },
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowe",
        Koszt: "2 Energii",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:cien:kradziez_mysli",
      kind: "ability",
      name: "Kradzież Myśli",
      page: 301,
      text: "Pozwala Ci wejść do umysłu istoty i odczytać jej myśli. Im więcej stopni sukcesu, tym głębsze myśli można odczytać. Jeśli cel spodziewa się ataku, może wykonać rzut przeciwstawny na „Koncentrację”+10 by oprzeć się zdolności – wówczas porównuje się stopnie sukcesu w rzucie na zdolność i Koncentracji celu. Po skutecznym użyciu, cel będzie czuł, że coś się dzieje i może wyczuć rzucającego „Wyczuciem Aury” lub innymi umiejętnościami czy zdolnościami.",
      combat: {},
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        Koszt: "1 Energii",
        "Czas rzucania": "0,5 tury",
        Zasięg: "12+1/20 SPT",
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
          base: 12,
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
      id: "ability:cien:macki_pustki",
      kind: "ability",
      name: "Macki Pustki",
      page: 301,
      text: "Przywołujesz z innego wymiaru macki, które wystrzeliwują i zadają wrogowi obrażenia [[prawdziwe|keyword:prawdziwe]] i powodują jego [[spętanie|keyword:spetanie]]. Po zakończeniu efektu spętania, Macki dalej pozostają na celu powodując jego [[spowolnienie|keyword:spowolnienie_x_y]]. Jeśli cel zginie lub straci przytomność będąc pod wpływem spowolnienia lub spętania wywołanych tą zdolnością, Macka wystrzeli w wybrany cel w zasięgu. Jedna Macka może dokonać takiego przeskoku maksymalnie 4 razy.",
      combat: {},
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], [[prawdziwe|keyword:prawdziwe]], [[spętanie|keyword:spetanie]], [[spowolnienie|keyword:spowolnienie_x_y]] (1,2), [[klątwa|keyword:klatwa_x]] (2)",
        Obrażenia: "1d6+1/20 CHA [Cień]",
        Zasięg: "12+1/20 PER",
        Koszt: "4 Energii",
        "Czas rzucania": "0,5 tury",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        range: {
          base: 12,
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
      id: "ability:cien:mroczne_wizje",
      kind: "ability",
      name: "Mroczne Wizje",
      page: 301,
      text: "Pozwala Ci zsyłać na umysł istoty straszne wizje. W zależności od ilości stopni sukcesu możesz częściowo kontrolować ich treść. Istota musi zdać test na Odwagę. Jeśli zawiedzie, przez kolejne 6+1d6 godzin będzie rozkojarzona (w walce jej szansa na sukces wszystkich akcji będzie obniżona o 5+1/20 INT). Jeśli Wizje były zesłane w czasie snu, będą się utrzymywały 2 razy dłużej. Kapłan musiał spojrzeć danej istocie w oczy (przynajmniej raz w przeciągu 7 dni), by móc zesłać na nią wizje.",
      combat: {
        effect: {
          kind: "buff",
          duration: { minutes: 30 },
          bonuses: [{ kind: "renewal", resource: "energy", stop: true }],
        },
      },
      activation: "aktywna",
      circle: 2,
      fields: {
        Koszt: "wstrzymuje regenerację Energii na okres rzucania",
        "Czas rzucania": "30 minut",
        Szansa: "UM",
      },
      mechanicsCurated: {
        cost: [],
      },
      mechanics: {
        castTime: {
          minutes: 30,
        },
      },
    },
    {
      id: "ability:cien:objecia_wampiryzmu",
      kind: "ability",
      name: "Objęcia Wampiryzmu",
      page: 301,
      text: "Kolejna zdolność typu Pocisk lub [[Natychmiastowe|keyword:natychmiastowe]], jaką spróbujesz rzucić, przywróci Ci punkty Życia o wartości 50% zadanych obrażeń [nie uwzględniając Pancerza czy Odporności na Magię]. Można użyć raz na turę.",
      combat: {
        pending: [
          {
            need: "buff",
            note: "Zużycie wzmocnienia przy najbliższej próbie dowolnej zdolności typu Pocisk lub Natychmiastowe.",
          },
        ],
        effect: {
          kind: "buff",
          bonuses: [
            {
              kind: "reminder",
              note: "Najbliższa próba rzucenia Pocisku lub zdolności Natychmiastowej: przywróć sobie Życie równe 50% zadanych obrażeń przed Pancerzem i Odpornością na Magię.",
            },
          ],
        },
      },
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "wzmocnienie",
        Koszt: "3 Energii",
        "Czas rzucania": "darmowe",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
        castTime: {
          free: true,
        },
        cooldown: {
          every: 1,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:cien:pocisk_pustki",
      kind: "ability",
      name: "Pocisk Pustki",
      page: 301,
      text: "Potężny pocisk negatywnej Energii, który niszczy materię celu.",
      combat: {},
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "[[pocisk|keyword:pocisk]]",
        Obrażenia: "1d12 + 1/10 SPT [Cień]",
        Zasięg: "12+1/20 PER",
        Koszt: "3 Energii",
        "Czas rzucania": "1 Tura",
        Szansa: "UM + 7",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
        range: {
          base: 12,
          scale: {
            characteristic: "PER",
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
      id: "ability:cien:siec_mysli",
      kind: "ability",
      name: "Sieć Myśli",
      page: 301,
      text: "Możesz stworzyć pomiędzy sobą i chętnymi istotami w promieniu do 3 j. połączenie umysłów. Dzięki niemu, możecie porozumiewać się myślami, bez użycia słów. Połączenie pozostaje aktywne do momentu, gdy Kapłan je zakończy lub aż minie 10 minut. W tym czasie, bazowa regeneracja Energii Kapłana zostaje wstrzymana. Połączenie zostaje zakłócone, jeśli między istotami jest warstwa 1 metra kamienia lub ponad 25 cm metalu, jak również jeśli osoba oddali się od innych członków sieci na dystans ponad 100 j. Połączenie nie musi być liczone w prostej linii – może zakręcać w drzwiach, oknach czy szczelinach.",
      activation: "pasywna",
      circle: 1,
      requirements: ["umiejętność bitewna Wyczucie Aury (2), INT >= 20"],
      combat: {
        effect: {
          kind: "buff",
          duration: {
            minutes: 10,
          },
          bonuses: [
            {
              kind: "renewal",
              resource: "energy",
              stop: true,
            },
            {
              kind: "reminder",
              note: "Porozumiewanie się myślami z uczestnikami sieci przez maksymalnie 10 minut. Zasięg nawiązania 3 j., utrata połączenia powyżej 100 j., przy 1 m kamienia lub ponad 25 cm metalu.",
            },
          ],
        },
      },
      puCost: 0,
      requirementRules: [
        [
          {
            kind: "skill",
            skillId: "skill:wyczucie_aury",
            rank: 2,
          },
          {
            kind: "stat",
            stats: ["INT"],
            min: 20,
          },
        ],
      ],
    },
    {
      id: "ability:cien:cienisty_stwor",
      kind: "ability",
      name: "Cienisty Stwór",
      page: 302,
      text: "Przywołujesz bestię z odmętów Pustki, która przez okres [[przywołania|keyword:przywolanie]] może atakować twoich wrogów. Można kontrolować maksymalnie 1 Stwora na raz.",
      combat: {
        pending: [
          {
            need: "summon",
            note: "Kontrola do 1 Cienistego Stwora przez 3+1/20 SPT tur.",
          },
        ],
      },
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]]",
        "Czas rzucania": "1 tura",
        "Czas przywołania": "3+1/20 SPT tur",
        Koszt: "6 Energii",
        Zasięg: "12",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 6,
          },
        ],
        range: {
          base: 12,
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:cien:krzyk_umyslow",
      kind: "ability",
      name: "Krzyk Umysłów",
      page: 302,
      text: "Wysyła pocisk psychicznej energii, który wywołuje u wszystkich wrogów wokół Kapłana test na Odwagę.",
      combat: {},
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], [[rozbłysk|keyword:rozblysk]], strach (0)",
        Koszt: "3 Energii",
        "Czas rzucania": "0,5 tury",
        Szansa: "UM + 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:cien:slowo_cienia_bol",
      kind: "ability",
      name: "Słowo Cienia: Ból",
      page: 302,
      text: "Nakładasz na wroga [[klątwę|keyword:klatwa_x]], która zadaje mu na początku jego tury 3 punkty [[prawdziwych|keyword:prawdziwe]] obrażeń i zmniejsza szansę na sukces pierwszej akcji w turze o 10. Otrzymuje 1 obrażeń więcej od wszystkich pozostałych akcji ofensywnych rzucającego. Można użyć obok innej akcji typu „Zdolność” w turze. Można użyć raz na 4 tury.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Pozostałe akcje ofensywne rzucającego zadają przeklętemu celowi +1 obrażeń.",
          },
        ],
        pending: [
          {
            need: "custom",
            note: "Słowo Cienia: Ból można użyć obok innej akcji typu „Zdolność” w turze.",
          },
        ],
      },
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], [[klątwa|keyword:klatwa_x]] (4), obrażenia w czasie (4), [[prawdziwe|keyword:prawdziwe]]",
        Obrażenia: "3 punkty [[prawdziwych|keyword:prawdziwe]] obrażeń [Cień]",
        Zasięg: "12+1/20 PER",
        Koszt: "3 Energii",
        "Czas rzucania": "0,5 tury",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
        range: {
          base: 12,
          scale: {
            characteristic: "PER",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 0.5,
        },
        cooldown: {
          every: 4,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:cien:slowo_cienia_pustka",
      kind: "ability",
      name: "Słowo Cienia: Pustka",
      page: 302,
      text: "[[Wyciszenie|keyword:wyciszenie_x]], [[spowolnienie|keyword:spowolnienie_x_y]], [[spętanie|keyword:spetanie]] lub wywołanie strachu u wroga za pomocą zdolności z Księgi Cienia zmniejsza koszt użycia następnej zdolności o 1 – jeśli jest to zdolność mogąca zadać obrażenia, ich wartość wzrasta o 1. [Efekt kumuluje się maksymalnie 2 razy].",
      combat: {
        passive: [
          {
            kind: "cost",
            scope: { kind: "abilities" },
            amount: -1,
            resource: "energy",
            when: [
              { kind: "poolAtLeast", pool: { counter: "pustka" }, amount: 1 },
            ],
          },
          {
            kind: "damage",
            scope: { kind: "abilities" },
            amount: 1,
            when: [
              { kind: "poolAtLeast", pool: { counter: "pustka" }, amount: 1 },
              { kind: "judged", note: "Zdolność może zadawać obrażenia." },
            ],
          },
          {
            kind: "cost",
            scope: { kind: "abilities" },
            amount: -1,
            resource: "energy",
            when: [
              { kind: "poolAtLeast", pool: { counter: "pustka" }, amount: 2 },
            ],
          },
          {
            kind: "damage",
            scope: { kind: "abilities" },
            amount: 1,
            when: [
              { kind: "poolAtLeast", pool: { counter: "pustka" }, amount: 2 },
              { kind: "judged", note: "Zdolność może zadawać obrażenia." },
            ],
          },
        ],
        counters: [{ id: "pustka", name: "Słowo Cienia: Pustka", max: 2 }],
        triggers: [
          {
            on: "use",
            scope: { kind: "abilities" },
            gain: [{ pool: { counter: "pustka" }, amount: -2 }],
          },
          {
            on: "success",
            scope: { kind: "school", schoolId: "abilitySchool:cien" },
            when: [
              {
                kind: "judged",
                note: "Jeśli zdolność wyciszyła, spowolniła lub spętała wroga albo wywołała u niego strach, dodaj 1 ładunek Pustki.",
              },
            ],
            gain: [{ pool: { counter: "pustka" }, amount: 1 }],
          },
        ],
      },
      activation: "pasywna",
      circle: 3,
      puCost: 1,
    },
    {
      id: "ability:cien:slowo_cienia_smierc",
      kind: "ability",
      name: "Słowo Cienia: Śmierć",
      page: 302,
      text: "Wyzwalasz wewnątrz istoty wybuch energii pustki, który razi zarówno jej ciało i duszę. Nie można użyć na istotach nieposiadających duszy czy jej odpowiednika. Jeśli cel straci przytomność w wyniku obrażeń tej zdolności, zdolność podwoi swoje obrażenia. Jeśli cel pozostaje przytomny po otrzymaniu obrażeń tej zdolności, Kapłan otrzyma równowartość tych obrażeń. Jeśli postać używająca zdolności ma mniej niż 50 Punktów Szaleństwa, zdolność wygeneruje jej 1d4+2 punktów Szaleństwa. Można użyć na celu maksymalnie raz na dzień.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Jeżeli cel zachował przytomność, otrzymujesz równowartość jego obrażeń. Ograniczenie do 1 użycia dziennie na konkretnym celu.",
          },
        ],
        pending: [
          {
            need: "trigger",
            note: "Przy mniej niż 50 punktach Szaleństwa zyskujesz 1d4+2 Szaleństwa.",
          },
        ],
      },
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], [[przebijające|keyword:przebijajace]]",
        Obrażenia: "2d6+1/2 poziomu [Cień]",
        Zasięg: "12+1/20 PER",
        Koszt: "8 Energii, 1 Punkt Przygotowania",
        "Czas rzucania": "0,5 tury",
        Szansa: "UM",
        Odnowienie: "raz na dzień na cel",
      },
      circle: 2,
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 8,
          },
          {
            resource: "preparation",
            amount: 1,
          },
        ],
        range: {
          base: 12,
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
      id: "ability:cien:szalenstwo_cieni",
      kind: "ability",
      name: "Szaleństwo Cieni",
      page: 302,
      text: "Atakujesz umysł wybranej istroty (musi być istotą obdarzoną wolą). Ty i cel wykonujecie przeciwstawny rzut na Ducha (SPT) - jeśli Kapłan osiągnie więcej stopni sukcesu, cel wykona atak lub strzał podstawowy (zależnie od dzierżonej przez siebie broni) w najbliższą istotę i straci 0,5 tury ze swojej najbliższej tury - jeśli cel zdolności sąsiaduje z więcej niż 1 istotą, o wyborze decyduje losowanie. Użycie na celu korzystającym z broni do walki wręcz bez innych istot w zasięgu broni skutkuje utratą 0,5 tury celu bez wykonania ataku. Można objąć jeden cel nie częściej niż raz na 4 tury.",
      combat: {},
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        Koszt: "4 Energii",
        "Czas rzucania": "0,5 tury",
        Zasięg: "8+1/20 SPT",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        range: {
          base: 8,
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
      id: "ability:cien:bomba_umyslu",
      kind: "ability",
      name: "Bomba Umysłu",
      page: 303,
      text: "Wystrzeliwujesz w istotę cienie, które oplątują się wokół niego. Po upływie 2 kolejnych tur celu, cienie wyzwolą się, wywołując u celu i wszystkich istot na obszarze [[rozbłysku|keyword:rozblysk]] wokół niego test na [[Ogłuszenie|keyword:ogluszenie_x]] (10).",
      combat: {},
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], [[klątwa|keyword:klatwa_x]]",
        Koszt: "3 Energii",
        "Czas rzucania": "0,5 tury",
        Zasięg: "10",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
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
      id: "ability:cien:dyspersja",
      kind: "ability",
      name: "Dyspersja",
      page: 303,
      text: "Rozpraszasz swoją fizyczną postać. Przez tę i 2 kolejne tury otrzymujesz jedynie 25% obrażeń, ale nie możesz rzucać zdolności ani wykonywać jakichkolwiek akcji ofensywnych. W tym czasie, nie blokujesz przejścia przez pole, oraz jesteś w stanie przechodzić przez przestrzenie dwukrotnie mniejsze od twojej fizycznej postaci.",
      combat: {
        effect: {
          kind: "buff",
          duration: {
            turns: 3,
          },
          noManualExit: true,
          bonuses: [
            {
              kind: "reminder",
              note: "Nie blokujesz przejścia przez pole i możesz przechodzić przez przestrzenie 2 razy mniejsze.",
            },
          ],
        },
        pending: [
          {
            need: "buff",
            note: "Przez tę i 2 kolejne tury otrzymujesz 25% obrażeń i nie możesz używać zdolności ani wykonywać akcji ofensywnych.",
          },
        ],
      },
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        Koszt: "3 Energii",
        "Czas rzucania": "darmowe",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:cien:forma_cienia",
      kind: "ability",
      name: "Forma Cienia",
      page: 303,
      text: "Uczysz się jednoczyć z mocą cieni. Możesz wzmocnić się poprzez otoczenie swojego ciała mocą pustki. Wejście w formę zajmuje 0,5 tury i jest akcją typu „Inne”. Wyjście z formy zajmuje 1 turę i jest akcją typu „Inne”.\n- Forma Cienia (wykupienie): Możesz wejść w Formę Cienia [stan]. Kiedy się w niej znajdujesz, zyskujesz Ochronę (15), a wszystkie zadawane przez Ciebie obrażenia wzrastają o 1. Przebywanie w formie cienia wstrzymuje regenerację Energii na początku tury.\n- Ulepszone Zanikanie (3 Awanse): Będąc w „Formie Cieni” możesz podtrzymać „Zanikanie” bez potrzeby wychodzenia z magicznego ukrycia, jednak z normalnym kosztem Energii.\n- Konwersja Materii (6 Awansów): Zadanie obrażeń w „Formie Cienia” regeneruje Kapłanowi 1d4-1+1/25 Szaleństwa, punktów Życia. Może się aktywować maksymalnie raz na turę.\n- Aura Nieuchronnej Zagłady (9 Awansów): Odwaga wszystkich wrogów w promieniu 10+1/10 SPT j. od Kapłana w „Formie Cienia” spada o 10+1/8 CHA. Dodatkowo, wejście w „Formę Cienia” staje się akcją darmową, a wyjście z niej zajmuje jedynie 0,5 tury.\n- Forma Pustki (12 Awansów): Zwiększa bonus do obrażeń zapewniany przez „Formę Cieni” do +3, jednak na początku każdej tury tracisz dodatkowo 1 punkt Energii [jeśli nie masz punktów Energii, tracisz 1 punkt Życia]. Dodatkowo „Pocisk Pustki” rzucony w „Formie Pustki” może zadać teraz obrażenia na obszarze (3), a efekt Ochrony zostaje podniesiony do Ochrona (20).",
      combat: {
        effect: {
          kind: "stance",
          exitCastTime: { turns: 1 },
          bonuses: [
            { kind: "damage", scope: { kind: "all" }, amount: 1 },
            { kind: "renewal", resource: "energy", stop: true },
          ],
        },
        pending: [
          {
            need: "transformation",
            note: "W Formie Cienia Ochrona (15). Od 9 Awansów wejście darmowe, wyjście 0,5 tury.",
          },
          {
            need: "modifiesOther",
            note: "Od 3 Awansów podtrzymuj Zanikanie za zwykły koszt Energii bez wychodzenia z Ukrycia.",
          },
          {
            need: "trigger",
            note: "Od 6 Awansów zadanie obrażeń w formie przywraca 1d4-1+1/25 Szaleństwa punktów Życia, maksymalnie raz na turę.",
          },
          {
            need: "transformation",
            note: "Od 12 Awansów +3 do obrażeń zamiast +1, Ochrona (20) i utrata 1 Energii na początku tury lub 1 Życia przy braku Energii.",
          },
        ],
        passive: [
          {
            kind: "reminder",
            note: "Od 9 Awansów: w Formie Cienia wrogowie do 10+1/10 SPT j. mają −(10+1/8 CHA) do Odwagi.",
            when: [
              { kind: "effectActive", entryId: "ability:cien:forma_cienia" },
            ],
          },
          {
            kind: "reminder",
            note: "Od 12 Awansów: Pocisk Pustki może zadawać obrażenia na obszarze (3).",
            when: [
              { kind: "effectActive", entryId: "ability:cien:forma_cienia" },
            ],
          },
        ],
      },
      activation: "aktywna",
      circle: 3,
      puCost: 4,
      mechanicsCurated: {
        cost: [],
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:cien:slowo_cienia_widmo_spoza_czasu",
      kind: "ability",
      name: "Słowo Cienia: Widmo spoza Czasu",
      page: 303,
      text: "Jeśli jedna z twoich zdolności [nie istoty przywołane] zada obrażenia (przynajmniej 1 celowi), zyskujesz 1 ładunek „Widma” (maksymalnie 7 ładunków). Kiedy posiadasz 5 ładunków „Widma”, obrażenia Pocisku Pustki rosną o 1d6+2, a na koniec tury regenerujesz 1d4 Punkt Życia. Niepowodzenie w rzucaniu „Pocisku Pustki” sprawia, że tracisz 2 ładunki „Widma”. Zablokowanie lub uniknięcie tej zdolności, jak również nie rzucenie żadnej zdolności w turze powoduje utratę 1 ładunku „Widma”.",
      combat: {
        counters: [{ id: "widmo", name: "Widmo", max: 7 }],
        passive: [
          {
            kind: "damage",
            scope: { kind: "ability", abilityId: "ability:cien:pocisk_pustki" },
            amount: "1d6+2",
            when: [
              { kind: "poolAtLeast", pool: { counter: "widmo" }, amount: 5 },
            ],
          },
        ],
        triggers: [
          {
            on: "hit",
            scope: { kind: "abilities" },
            gain: [{ pool: { counter: "widmo" }, amount: 1 }],
          },
          {
            on: "fail",
            scope: { kind: "ability", abilityId: "ability:cien:pocisk_pustki" },
            gain: [{ pool: { counter: "widmo" }, amount: -2 }],
          },
          {
            on: "success",
            scope: { kind: "ability", abilityId: "ability:cien:pocisk_pustki" },
            when: [
              {
                kind: "judged",
                note: "Jeśli cel zablokował Pocisk Pustki lub go uniknął, odejmij 1 Widmo.",
              },
            ],
            gain: [{ pool: { counter: "widmo" }, amount: -1 }],
          },
        ],
        pending: [
          {
            need: "trigger",
            note: "Przy co najmniej 5 Widmach odzyskaj 1d4 Życia na koniec tury; −1 Widmo, jeśli nie rzucono w niej zdolności.",
          },
        ],
      },
      activation: "pasywna",
      circle: 3,
      puCost: 2,
    },
    {
      id: "ability:cien:uderzenie_wizji",
      kind: "ability",
      name: "Uderzenie Wizji",
      page: 303,
      text: "Kiedy rzucasz „Uderzenie Umysłu”, możesz wybrać, by cel zdał darmowy test na „Koncentrację” z karą -10 na sukces. Jeśli cel nie zda tego testu, wybierasz efekt, jakie „Uderzenie Umysłu” wywrze na umysł celu:\n- Mroczki przed oczami – cienie zasłaniają pole widzenia celu. Zmniejsza szansę na sukces kolejnej [[reakcji|keyword:reakcja_2]] celu o 15, jak również zmniejsza zasięg strzałów i zdolności celu o 1+1/10 INT jednostek [efekt nie kumuluje się].\n- Koszmary za plecami – istocie wydaje się, że tuż za jej plecami znajduje się nieznany mu koszmar. Musi wykonać test na Strach (10). Efekt działa raz na cel na 4 tury.\n- Zapadanie się – istota uważa, że grunt rozmywa się pod jego stopami. Zostaje spowolniony (2,1) [efekt nie kumuluje się].\n- Depresja – znacząco obniża nastrój istoty. Staje się nerwowa. Zmniejsza szansę na sukces umiejętności interpersonalnych celu o 10 na okres 1 godzinę [efekt nie kumuluje się]. Poza tymi efektami, zyskujesz większą kontrolę nad mocą psychiczną. Kostka obrażeń zdolności rośnie do d8 [z d6]. Alternatywnie, przy rzucaniu zdolności, możesz wybrać, by cel zdolności nie otrzymał od niej obrażeń, a jedynie mógł być ofiarą efektu „Uderzenia wizji”.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Przy Uderzeniu Umysłu można wybrać efekt po nieudanej Koncentracji celu z karą −10 i pominąć zadawanie obrażeń.",
          },
        ],
        pending: [
          {
            need: "modifiesOther",
            note: "Kość obrażeń Uderzenia Umysłu rośnie z d6 do d8.",
          },
        ],
      },
      activation: "pasywna",
      circle: 3,
      puCost: 1,
    },
  ],
};

export default data;
