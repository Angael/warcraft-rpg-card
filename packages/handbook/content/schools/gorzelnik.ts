import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:gorzelnik",
    kind: "abilitySchool",
    name: "Gorzelnik",
    page: 313,
    parentId: "class:mnich",
    text: "",
    classId: "class:mnich",
  },
  abilities: [
    {
      id: "ability:gorzelnik:antalek",
      kind: "ability",
      name: "Antałek",
      page: 313,
      text: "### Pasywna\n\nNa plecach możesz nosić Antałek wypełniony najwybitniejszymi trunkami. Zaczerpnięcie z Antałka jest możliwe nawet, jeśli ręce Mnicha są zajęte.\n\n### Aktywna\n\nMnich pije ze swojego Antałka, zapewniając sobie [[osłonę|keyword:oslona]]. Co trzecie użycie tej zdolności w okresie krótszym niż 10 minut wywołuje test na „Mocną Głowę”. Osłona utrzymuje się przez 2 tury (licząc od kolejnej tury Mnicha, do końca ostatniej tury). Ponowne użycie „Antałka” w tym okresie powoduje zastąpienie starej osłony nową.",
      combat: {
        effect: { kind: "buff", duration: { turns: 3 }, bonuses: [] },
        pending: [
          {
            need: "buff",
            note: "Osłona 2d4 + 1/15 STA trwa 2 tury od następnej tury Mnicha; ponowne użycie ją zastępuje.",
          },
          {
            need: "missingCost",
            note: "Oprócz 1 Energii kosztuje 0,25 litra gorzałki.",
          },
          {
            need: "counter",
            note: "Co 3. użycie w okresie krótszym niż 10 minut wywołuje test na Mocną Głowę.",
          },
        ],
      },
      mechanicsCurated: { cost: [{ resource: "energy", amount: 1 }] },
      activation: "pasywna/aktywna",
      circle: 1,
      fields: {
        Typ: "inne, [[osłona|keyword:oslona]]",
        "Wartość osłony": "2d4 + 1/15 STA",
        Koszt: "1 Energii, 0,25 litra gorzałki",
        "Czas rzucania": "0,5 tury",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:gorzelnik:bycze_zycie",
      kind: "ability",
      name: "Bycze Życie",
      page: 313,
      text: "Zwiększa maksymalną Energię o 1+1/15 STA.",
      combat: {},
      activation: "pasywna",
      circle: 1,
      grants: [
        { kind: "resourceMax", resource: "energy", amount: "1+1/15 STA" },
      ],
    },
    {
      id: "ability:gorzelnik:cios_gasimy_swiatlo",
      kind: "ability",
      name: "Cios „Gasimy Światło”",
      page: 313,
      text: "Wzmacniasz siłę kolejnego ciosu swoją masą. Ma on szansę ogłuszyć cel. Wymaga korzystania z kostura, maczugi lub broni drzewcowej.",
      combat: {},
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "uderzenie, [[ogłuszenie|keyword:ogluszenie_x]] (0)",
        Obrażenia: "obrażenia broni + 1/20 STA [fizyczne]",
        "Czas rzucania": "0,5 Tury",
        Koszt: "3 Energii",
        Szansa: "WS + MBB",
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
      id: "ability:gorzelnik:dlugi_zasieg",
      kind: "ability",
      name: "Długi zasięg",
      page: 313,
      text: "Jeśli Mnich używa broni dwuręcznej, jest w stanie zadawać atak celowi w zasięgu 2,5 jednostki tak, jakby ten znajdował się z nim w zwarciu (o ile pomiędzy nimi nie stoi inny cel). Nie może on jednak wykonywać akcji Ataku Okazji przeciwko celom nie będącym w zwarciu.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Broń dwuręczna sięga na 2,5 j. bez celu po drodze; Atak Okazji nadal wymaga zwarcia.",
          },
        ],
      },
      activation: "pasywna",
      circle: 1,
    },
    {
      id: "ability:gorzelnik:mityczna_glowa",
      kind: "ability",
      name: "Mityczna głowa",
      page: 313,
      text: "Logiczne ilości trunku nie wpływają już negatywnie na Gorzelnika. Najpotężniejsze trunki natomiast lub absurdalna ilość słabszych, cały czas mogą wpływać na niego niekorzystnie, jednak wyniki rzutów na ich skutek są zmniejszone o 20. Od teraz, co czwarte (nie co trzecie) użycie „Antałka” w okresie 10 minut, powoduje test na „Mocną Głowę”.",
      activation: "pasywna",
      circle: 1,
      requirements: ["STA >= 40"],
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Zwykła ilość trunku nie szkodzi; przy mocnych trunkach lub nadmiarze wynik rzutu na skutek jest niższy o 20.",
          },
          {
            kind: "abilityNote",
            abilityIds: ["ability:gorzelnik:antalek"],
            note: "test na Mocną Głowę co 4. użycie w 10 minut zamiast co 3.",
          },
        ],
      },
      puCost: 0,
      requirementRules: [
        [
          {
            kind: "stat",
            stats: ["STA"],
            min: 40,
          },
        ],
      ],
    },
    {
      id: "ability:gorzelnik:nie_odplywamy",
      kind: "ability",
      name: "Nie odpływamy!",
      page: 313,
      text: "Możesz używać Punktów Przygotowania, by móc przerzucać nieudane testy na Koncentrację.",
      combat: {
        pending: [
          {
            need: "reaction",
            note: "Punkty Przygotowania pozwalają przerzucać nieudane testy na Koncentrację.",
          },
        ],
      },
      activation: "pasywna",
      circle: 1,
    },
    {
      id: "ability:gorzelnik:ognisty_oddech",
      kind: "ability",
      name: "Ognisty Oddech",
      page: 313,
      text: "Wypijasz ognisty trunek, po czym zioniesz płomieniami we wrogów.",
      activation: "aktywna",
      circle: 1,
      requirements: ["zdolność „Antałek”"],
      combat: {
        pending: [
          {
            need: "missingCost",
            note: "Oprócz 3 Energii kosztuje 0,15 litra gorzałki.",
          },
        ],
      },
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], stożek",
        Obrażenia:
          "1d6 + 1/20 STA [Ogień] (podwójne w przypadku celów spowolnionych gorzałką)",
        "Czas rzucania": "0,5 tury",
        Koszt: "3 Energii, 0,15 litra gorzałki",
        Szansa: "UM + 10",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
      },
      mechanics: {
        castTime: {
          turns: 0.5,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:gorzelnik:antalek"],
          },
        ],
      ],
    },
    {
      id: "ability:gorzelnik:oplucie_gorzalka",
      kind: "ability",
      name: "Oplucie Gorzałką",
      page: 313,
      text: "Pijesz część swojego trunku i opluwasz nim obszar. Oblani wrogowie są spowolnieni gorzałką na 2 tury.",
      activation: "aktywna",
      circle: 1,
      requirements: ["zdolność „Antałek”"],
      combat: {
        pending: [
          {
            need: "missingCost",
            note: "Oprócz 1 Energii kosztuje 0,2 litra gorzałki.",
          },
        ],
      },
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], obszarowe (3), [[spowolnienie|keyword:spowolnienie_x_y]] (2,2)",
        "Czas rzucania": "0,5 tury",
        Zasięg: "6",
        Koszt: "1 Energii, 0,2 litra gorzałki",
        Szansa: "UM + 15",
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
        range: {
          base: 6,
        },
        castTime: {
          turns: 0.5,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:gorzelnik:antalek"],
          },
        ],
      ],
    },
    {
      id: "ability:gorzelnik:czysty_umysl_brak_zmartwien",
      kind: "ability",
      name: "Czysty umysł, brak zmartwień",
      page: 314,
      text: "Jeśli nie posiadasz żadnych Punktów Szaleństwa, zyskujesz 1 dodatkowy Punkt Przeznaczenia, a szansa na sukces wszystkich zdolności i ataków podstawowych wzrasta o 3.",
      combat: {
        pending: [
          {
            need: "conditionalBonus",
            note: "Przy 0 Szaleństwa: +1 Punkt Przeznaczenia i +3 do szansy zdolności oraz ataków podstawowych.",
          },
        ],
      },
      activation: "pasywna",
      circle: 1,
    },
    {
      id: "ability:gorzelnik:niekonczacy_sie_antalek",
      kind: "ability",
      name: "Niekończący się Antałek",
      page: 314,
      text: "W antałku Gorzelnika nigdy nie zabraknie dla niego trunku. Działa tylko, gdy pije się bezpośrednio z antałka, nie można przelewać ani magazynować alkoholu poza nim.",
      activation: "pasywna",
      circle: 3,
      requirements: [
        "SPT >= 30, zdolność „Antałek”, umiejętność bitewna „Koncentracja (3)”",
      ],
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Trunku nie ubywa przy piciu prosto z antałka; nie można go przelewać ani magazynować poza nim.",
          },
        ],
      },
      puCost: 0,
      requirementRules: [
        [
          {
            kind: "stat",
            stats: ["SPT"],
            min: 30,
          },
          {
            kind: "owns",
            entryIds: ["ability:gorzelnik:antalek"],
          },
          {
            kind: "skill",
            skillId: "skill:koncentracja",
            rank: 3,
          },
        ],
      ],
    },
    {
      id: "ability:gorzelnik:obrot_na_druga_nozke",
      kind: "ability",
      name: "Obrót na drugą nóżkę",
      page: 314,
      text: "Uderza wszystkich pobliskich wrogów pociskami Energii, odsuwa ich od siebie o 1 jednostkę [jeśli rozmiar istot jest duży lub mniejszy]. Ma szansę na [[ogłuszenie|keyword:ogluszenie_x]] celu.",
      combat: {},
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], [[rozbłysk|keyword:rozblysk]], [[ogłuszenie|keyword:ogluszenie_x]] (-10)",
        Obrażenia: "1d4 + 1/10 STA [Natura]",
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
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:gorzelnik:przeskok",
      kind: "ability",
      name: "Przeskok",
      page: 314,
      text: "Akcja „Szarża” pozwala na przeskok za wroga (jeśli zakończona sukcesem, przeskok możliwy nad wrogiem rozmiaru bardzo dużego [3x3] lub mniejszego). Wykonana w taki sposób powoduje [[spowolnienie|keyword:spowolnienie_x_y]] celu (1,1).",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Udana Szarża pozwala przeskoczyć za cel 3×3 lub mniejszy i nałożyć Spowolnienie (1,1).",
          },
        ],
      },
      activation: "pasywna",
      circle: 1,
    },
    {
      id: "ability:gorzelnik:rownowaga_gorzelnika",
      kind: "ability",
      name: "Równowaga Gorzelnika",
      page: 314,
      text: "Zwiększa szansę na akcji „Koncentracja” Gorzelnika o 5. Zdanie testu na „Koncentrację” daje Ci [[osłonę|keyword:oslona]] o wartości 1d4+1 do początku twojej następnej tury.",
      combat: {
        pending: [
          {
            need: "trigger",
            note: "Udana Koncentracja daje Osłonę 1d4+1 do początku następnej tury.",
          },
        ],
        effect: {
          kind: "buff",
          bonuses: [],
          triggers: [{ on: "turnStart", endsEffect: true }],
        },
        triggers: [
          {
            on: "success",
            scope: { kind: "reaction", skillIds: ["skill:koncentracja"] },
            startsEffect: true,
          },
        ],
      },
      grants: [
        { kind: "skillChance", skillId: "skill:koncentracja", amount: 5 },
      ],
      activation: "pasywna",
      circle: 2,
    },
    {
      id: "ability:gorzelnik:statuetka_czarnego_wolu",
      kind: "ability",
      name: "Statuetka Czarnego Wołu",
      page: 314,
      text: "Przywołujesz statuetkę przepełnioną energią Ki. Statuetka zwiększa pancerz sojuszników w zasięgu o 1 i oraz zapewnia +10 do „Wytrzymałości” i „Koncentracji”. Statuetka jest średnia, ma 10 Życia i 3 Pancerza. Można kontrolować jednocześnie maksymalnie jedną statuetkę (dowolnego rodzaju).",
      combat: {
        pending: [
          {
            need: "summon",
            note: "Statuetka: 2 tury, 10 Życia, 3 Pancerza, maks. 1 statuetka. W 5 j. daje sprzymierzonym +1 Pancerza i +10 do Wytrzymałości oraz Koncentracji.",
          },
        ],
      },
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]]",
        "Czas rzucania": "0,5 tury",
        Koszt: "4 Energii",
        Zasięg: "10 j.",
        "Zasięg (efektu)": "5 j.",
        "Czas działania": "2 tury",
        Szansa: "pewne",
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
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:gorzelnik:styl_pijanego_mistrza",
      kind: "ability",
      name: "Styl Pijanego Mistrza",
      page: 314,
      text: "Gorzelnik zyskuje Ochronę (5). Utrudnia sukces [[reakcji|keyword:reakcja_2]] wobec ataków Gorzelnika o 10.",
      combat: {
        pending: [{ need: "passive", note: "Stała Ochrona (5)." }],
        passive: [
          {
            kind: "reminder",
            note: "Reakcje przeciw atakom Gorzelnika mają szansę sukcesu mniejszą o 10.",
          },
        ],
      },
      activation: "pasywna",
      circle: 3,
      puCost: 2,
    },
    {
      id: "ability:gorzelnik:szybki_lyk",
      kind: "ability",
      name: "Szybki Łyk",
      page: 314,
      text: "Zaczerpujesz pośpiesznie ze swojego Antałka. Zyskujesz niewielką [[osłonę|keyword:oslona]] do początku twojej kolejnej tury.",
      activation: "aktywna",
      circle: 1,
      requirements: ["zdolność „Antałek”"],
      combat: {
        pending: [
          {
            need: "missingCost",
            note: "Oprócz 1 Energii i 1 Kondycji kosztuje 0,1 litra gorzałki.",
          },
          {
            need: "buff",
            note: "Osłona 1d4 + 1/20 STA do początku kolejnej tury.",
          },
        ],
        effect: {
          kind: "buff",
          bonuses: [],
          triggers: [{ on: "turnStart", endsEffect: true }],
        },
      },
      fields: {
        Typ: "wzmocnienie, [[osłona|keyword:oslona]]",
        "Wartość osłony": "1d4 + 1/20 STA",
        Koszt: "1 Energii, 0,1 litra gorzałki, 1 kondycji",
        "Czas rzucania": "darmowe",
        Szansa: "pewne",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
          {
            resource: "stamina",
            amount: 1,
          },
        ],
      },
      mechanics: {
        castTime: {
          free: true,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:gorzelnik:antalek"],
          },
        ],
      ],
    },
    {
      id: "ability:gorzelnik:trzep_przez_leb",
      kind: "ability",
      name: "Trzep Przez Łeb!",
      page: 314,
      text: "Uderzasz wroga swoim antałkiem oraz oblewasz go swoim alkoholem, spowalniając go gorzałką. Obrażenia zwiększają się o +2 za każdy 1 litr alkoholu użytego z antałka w tej walce. [maksymalnie +6].",
      activation: "aktywna",
      circle: 2,
      requirements: ["zdolność „Antałek”"],
      combat: {
        pending: [
          {
            need: "missingCost",
            note: "Oprócz 2 Energii kosztuje 0,15 litra gorzałki.",
          },
          {
            need: "counter",
            note: "W walce +2 do obrażeń za każdy litr gorzałki zużyty z antałka, maksymalnie +6.",
          },
        ],
      },
      fields: {
        Typ: "uderzenie, [[spowolnienie|keyword:spowolnienie_x_y]] (2,2)",
        Obrażenia: "1d6 + 1/20 STR + 1/20 STA [fizyczne]",
        Koszt: "2 Energii, 0,15 litra gorzałki",
        "Czas rzucania": "0,5 tury",
        Szansa: "WS + MBB + 10",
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
        castTime: {
          turns: 0.5,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:gorzelnik:antalek"],
          },
        ],
      ],
    },
    {
      id: "ability:gorzelnik:dar_byka",
      kind: "ability",
      name: "Dar Byka",
      page: 315,
      text: "Na początku walki pozwala zwiększyć maksymalną wartość Życia wybranego sojusznika o 1+1/10 STA Gorzelnika. Nie można użyć na sobie. Działa do końca walki. Kiedy cel „Daru Byka” zostaje zaatakowany, a Mnich znajduje się na polu przyległym do atakującego, może wyprowadzić w niego darmowy atak podstawowy [niemożliwy do zablokowania czy zniweczenia reakcją]. Efekt może aktywować się maksymalnie raz na turę. Zdolności obszarowe nie aktywują tego efektu.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Na początku walki wybierz innego sojusznika. Do końca walki ma +1+1/10 STA Gorzelnika maksymalnego Życia.",
          },
          {
            kind: "reminder",
            note: "Raz na turę możesz wykonać darmowy atak podstawowy bez reakcji celu na atakującego obdarzonego sojusznika, jeśli przylegasz do atakującego. Akcje obszarowe nie wyzwalają ataku.",
          },
        ],
      },
      activation: "pasywna",
      circle: 3,
      puCost: 3,
    },
    {
      id: "ability:gorzelnik:lotnik_na_podwojnym_gazie",
      kind: "ability",
      name: "Lotnik na podwójnym gazie",
      page: 315,
      text: "Jeśli Mnich w ciągu ostatniej minuty był objęty [[osłoną|keyword:oslona]] wywołaną przez zdolności z księgi Gorzelnika, obrażenia od upadku zmniejszone są o połowę.",
      activation: "pasywna",
      circle: 3,
      requirements: [
        "STA >= 40, zdolność „Antałek”, umiejętność bitewna „Wytrzymałość (2)”",
      ],
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Połowa obrażeń od upadku, jeśli w ostatniej minucie działała Osłona z Księgi Gorzelnika.",
          },
        ],
      },
      puCost: 0,
      requirementRules: [
        [
          {
            kind: "stat",
            stats: ["STA"],
            min: 40,
          },
          {
            kind: "owns",
            entryIds: ["ability:gorzelnik:antalek"],
          },
          {
            kind: "skill",
            skillId: "skill:wytrzymalosc",
            rank: 2,
          },
        ],
      ],
    },
    {
      id: "ability:gorzelnik:napojenie",
      kind: "ability",
      name: "Napojenie",
      page: 315,
      text: "Unieruchamiasz przeciwnika i wlewasz w niego alkohol ze swojego antałka. Wybrany wróg musi wykonać test na „Mocną Głowę”. Kolejne użycia na tym samym celu powodują test na „Mocną Głowę” trudniejszy do zdania o 5, ale nie kumulują efektów – natomiast wyrzucenie efektu gorszego dla celu nadpisuje obecny. Jeśli wynik jest korzystniejszy dla celu, nic się nie dzieje. Cel musi być w stanie spożywać napoje, być istotą organiczną, oraz rozmiaru dużego lub mniejszego. Wróg zostaje spowolniony gorzałką.",
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      requirements: ["zdolność „Antałek”"],
      combat: {
        pending: [
          {
            need: "missingCost",
            note: "Oprócz 2 Energii kosztuje 0,4 litra gorzałki.",
          },
        ],
      },
      fields: {
        Typ: "dotyk, [[spowolnienie|keyword:spowolnienie_x_y]] [2,1]",
        "Czas rzucania": "1 tura",
        Koszt: "2 Energii, 0,4 litra gorzałki",
        Szansa: "Sztuki Walki + 10",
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
        castTime: {
          turns: 1,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:gorzelnik:antalek"],
          },
        ],
      ],
    },
    {
      id: "ability:gorzelnik:uzdrawiajacy_eliksir",
      kind: "ability",
      name: "Uzdrawiający Eliksir",
      page: 315,
      text: "Użycie „Antałka” przywraca dodatkowo Mnichowi 1d4 punktów Życia. Dodatkowo zwiększa ono szansę na sukces kolejnej akcji ofensywnej Mnicha o 10 [bonus ten nie kumuluje się].",
      activation: "pasywna",
      circle: 3,
      puCost: 2,
      requirements: ["zdolność „Antałek”"],
      combat: {
        triggers: [
          {
            on: "use",
            scope: { kind: "ability", abilityId: "ability:gorzelnik:antalek" },
            gain: [{ pool: { resource: "health" }, amount: "1d4" }],
          },
        ],
        passive: [
          {
            kind: "reminder",
            note: "Po Antałku +10 do sukcesu kolejnej akcji ofensywnej (bez kumulacji).",
          },
        ],
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:gorzelnik:antalek"],
          },
        ],
      ],
    },
    {
      id: "ability:gorzelnik:zlamanie_limitu_alkoholizm",
      kind: "ability",
      name: "Złamanie Limitu: Alkoholizm",
      page: 315,
      text: "„Złamanie Limitu”! Na 3 tury [wliczając obecną] użycie „Antałka” staje się akcją darmową, która może być wykonana raz na turę, a generowana [[osłona|keyword:oslona]] wzrasta o 150%. Użycie „Antałka” w tym czasie zapewnia do początku następnej tury odporność na efekty kontroli tłumu. Można użyć raz na 10 tur.",
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowe",
        Koszt: "3 Energii, 3 Kondycji",
        Szansa: "pewne",
        Odnowienie: "raz na 10 tur",
      },
      circle: 3,
      puCost: 2,
      requirements: [
        "nie można wykupić, jeśli wykupiono inną zdolność „Złamanie Limitu”",
        "zdolność „Antałek”",
      ],
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 3 },
          bonuses: [
            {
              kind: "castTime",
              scope: {
                kind: "ability",
                abilityId: "ability:gorzelnik:antalek",
              },
              castTime: { free: true },
            },
          ],
        },
        passive: [
          {
            kind: "abilityNote",
            abilityIds: ["ability:gorzelnik:antalek"],
            note: "przez 3 tury raz na turę, Osłona +150%; po użyciu odporność na kontrolę tłumu do początku następnej tury",
          },
        ],
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
          {
            resource: "stamina",
            amount: 3,
          },
        ],
        castTime: {
          free: true,
        },
        cooldown: {
          every: 10,
          unit: "turn",
        },
      },
      requirementRules: [
        null,
        [
          {
            kind: "owns",
            entryIds: ["ability:gorzelnik:antalek"],
          },
        ],
      ],
    },
    {
      id: "ability:gorzelnik:zlamanie_limitu_odleglosc",
      kind: "ability",
      name: "Złamanie Limitu: Odległość",
      page: 315,
      text: "„Złamanie Limitu”!] Na 3 tury [wliczając obecną] twoje ataki podstawowe mogą być wykonywane na dystans 8+1/20 SPT. Nie mogą być one parowane, a zamiast tego mogą być unikane. Szansa na sukces ataków podstawowych w tym okresie wzrasta o 10. Można użyć raz na 10 tur.",
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 3 },
          bonuses: [
            { kind: "chance", scope: { kind: "basicAttack" }, amount: 10 },
            {
              kind: "reminder",
              note: "Atak podstawowy ma zasięg 8+1/20 SPT; można go uniknąć zamiast parować.",
            },
          ],
        },
      },
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowe",
        Koszt: "2 Energii, 2 Kondycji",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
          {
            resource: "stamina",
            amount: 2,
          },
        ],
        castTime: {
          free: true,
        },
        cooldown: {
          every: 10,
          unit: "turn",
        },
      },
    },
  ],
};

export default data;
