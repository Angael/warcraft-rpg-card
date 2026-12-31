import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:swiatlo_kaplana",
    kind: "abilitySchool",
    name: "Światło",
    page: 292,
    parentId: "class:kaplan",
    text: "",
    classId: "class:kaplan",
  },
  abilities: [
    {
      id: "ability:swiatlo_kaplana:porazenie",
      kind: "ability",
      name: "Porażenie",
      page: 292,
      text: "Porażasz przeciwnika mocą światłości. Zmniejsza szansę celu na sukces kolejnej akcji o 5.",
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[pocisk|keyword:pocisk]]",
        Obrażenia: "1d6+1/10 SPT [Moc Święta]",
        Zasięg: "8+1/20 PER",
        Koszt: "2 Energii",
        "Czas rzucania": "1 tura",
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
          base: 8,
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
      id: "ability:swiatlo_kaplana:skok_wiary",
      kind: "ability",
      name: "Skok Wiary",
      page: 292,
      text: "Przyciągasz wybranego (chętnego) sojusznika do siebie. Zwiększasz pancerz celu na turę. Można użyć będąc powalonym, oraz można obraż za cel powalonego sojusznika.",
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[translokacja|keyword:translokacja]]",
        Pancerz: "+1",
        "Czas rzucania": "0,5 tury",
        Koszt: "3 Energii",
        Zasięg: "10+1/20 SPT",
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
      id: "ability:swiatlo_kaplana:szybkie_uzdrowienie",
      kind: "ability",
      name: "Szybkie Uzdrowienie",
      page: 292,
      text: "Leczysz wybranego sojusznika lub siebie Świętą Mocą.",
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        "Wartość leczenia": "1d6+1/20 CHA",
        "Czas rzucania": "0,5 tury",
        Koszt: "3 Energii",
        Zasięg: "8+1/20 PER",
        Szansa: "UM + 15",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
        range: {
          base: 8,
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
      id: "ability:swiatlo_kaplana:uzdrowienie",
      kind: "ability",
      name: "Uzdrowienie",
      page: 292,
      text: "Leczysz wybranego sojusznika lub siebie Świętą Mocą.",
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        "Wartość leczenia": "1d10+1/10 CHA",
        "Czas rzucania": "1 tura",
        Koszt: "2 Energii",
        Zasięg: "6+1/20 PER",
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
          base: 6,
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
      id: "ability:swiatlo_kaplana:oczyszczenie",
      kind: "ability",
      name: "Oczyszczenie",
      page: 293,
      text: "Usuwasz z wybranego sojusznika 1 wybrany negatywny efekt. Każde kolejne użycie zdolności w ciągu tury jest 2 razy droższe od poprzedniego.",
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], oczyszczenie",
        "Czas rzucania": "darmowe",
        Koszt: "1 Energii",
        Zasięg: "8+1/20 SPT",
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
          base: 8,
          scale: {
            characteristic: "SPT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:swiatlo_kaplana:skarbnica_wiary",
      kind: "ability",
      name: "Skarbnica Wiary",
      page: 293,
      text: "Kiedy twoja Energia jest pełna, twoje zdolności leczące przywracają dodatkowo 2+1/5 poziomu Życia.",
      activation: "pasywna",
      circle: 1,
    },
    {
      id: "ability:swiatlo_kaplana:swiete_slowo_blask",
      kind: "ability",
      name: "Święte Słowo: Blask",
      page: 293,
      text: "Otaczasz cel świętym blaskiem. Ilekroć cel staje się celem ataku lub strzału podstawowego, a także zdolności typu „Strzał” i „Uderzenie”, atakujący musi wykonać 2 rzuty i wybrać mniej korzystny.",
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "wzmocnienie",
        Zasięg: "6",
        Koszt: "6 Energii",
        "Czas rzucania": "0,5 tury",
        "Czas działania": "5 tur",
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
          base: 6,
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:swiatlo_kaplana:swiete_slowo_pocieszenie",
      kind: "ability",
      name: "Święte Słowo: Pocieszenie",
      page: 293,
      text: "Wymawiasz słowa nadziei, które splatają się jako Światłość w twych dłoniach. Przy sukcesie zdolności, odzyskujesz 1d4 punktów Energii. Za każde 2 nadliczbowe stopnie sukcesu, wybierasz dodatkowy cel w zasięgu – jeśli będzie to wróg, wystrzelisz w niego pocisk zadający obrażenia i przywrócisz sobie dodatkowo 1 punkt Energi; jeśli natomiast celem będzie sojusznik (inny niż rzucający), zostanie on uleczony i odzyska 1 punkt Energii lub Kondycji.\n\nZdolności można użyć raz na 4 tury. Nie można użyć, jeśli posiada się więcej niż 10 Punktów Szaleństwa.",
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], [[przebijające|keyword:przebijajace]]",
        Obrażenia: "1d6+1/20 CHA[Moc Święta]",
        Uzdrowienie: "2d4+1/20 CHA",
        "Czas rzucania": "1 tura",
        Koszt: "2 Energii, 1 Punkt Przygotowania",
        Szansa: "UM + 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
          {
            resource: "preparation",
            amount: 1,
          },
        ],
        castTime: {
          turns: 1,
        },
        cooldown: {
          every: 4,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:swiatlo_kaplana:swiete_slowo_ukojenie",
      kind: "ability",
      name: "Święte Słowo: Ukojenie",
      page: 293,
      text: "Kiedy jeden z twoich sojuszników nie zda testu na Odwagę, Kapłan może uspokoić go swoją mocą.",
      activation: "aktywna",
      circle: 1,
      requirements: ["SPT >= 40"],
      fields: {
        Typ: "[[reakcja|keyword:reakcja_2]], [[natychmiastowe|keyword:natychmiastowe]]",
        Koszt: "1 Energii",
        Zasięg: "12",
        Szansa: "UM + 10",
      },
      puCost: 0,
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
        range: {
          base: 12,
        },
      },
      requirementRules: [
        [
          {
            kind: "stat",
            stats: ["SPT"],
            min: 40,
          },
        ],
      ],
    },
    {
      id: "ability:swiatlo_kaplana:swiete_slowo_umocnienie",
      kind: "ability",
      name: "Święte Słowo: Umocnienie",
      page: 293,
      text: "Obdarza sojusznika mocą Światła. Na okres 1 tury zyskuje +5 szansy na sukces wszystkich akcji ofensywnych, a także zadaje obrażenia zwiększone o 1/20 CHA kapłana. Można użyć na celu nie częściej niż raz na 4 tury.",
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "0,5 tury",
        Koszt: "5 Energii",
        Zasięg: "12",
        Szansa: "UM + 10",
        Odnowienie: "raz na 4 tury na cel",
      },
      circle: 2,
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
          },
        ],
        range: {
          base: 12,
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:swiatlo_kaplana:swietlik",
      kind: "ability",
      name: "Świetlik",
      page: 293,
      text: "Tworzysz kulę Światła, która oświetla obszar w zasięgu 3 j. a w zasięgu 6 j. stwarzając półmrok (w zupełnej ciemności). Świetlik zajmuje 1 j. nie blokując ruchu i może być przemieszczany (raz na turę, darmowa akcja).",
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]]",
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
      id: "ability:swiatlo_kaplana:boski_hymn",
      kind: "ability",
      name: "Boski Hymn",
      page: 294,
      text: "Użycie zdolności leczącej zwiększa obrażenia zadawane przez twoje kolejne „Porażenia” o 1. Efekt może się kumulować (maksymalnie 4 razy). Zadanie obrażeń Porażeniem zmniejsza obrażenia zadane przez najbliższy atak celu o 2. Ładunki są tracone po minucie spędzonej poza walką.",
      activation: "pasywna",
      circle: 3,
      puCost: 2,
    },
    {
      id: "ability:swiatlo_kaplana:cenzura",
      kind: "ability",
      name: "Cenzura",
      grants: [
        { kind: "derivedStat", stat: "meleeDamage", amount: 1 },
        { kind: "derivedStat", stat: "meleeHit", amount: 5 },
      ],
      page: 294,
      text: "Zwiększa obrażenia ataków podstawowych Kapłana o 1, a ich szansę na sukces o 5. Ataki podstawowe w zakresie trafienia krytyczne powodują w u celu „Wyciszenie (1)”.",
      activation: "pasywna",
      circle: 3,
      puCost: 2,
    },
    {
      id: "ability:swiatlo_kaplana:desperacka_modlitwa",
      kind: "ability",
      name: "Desperacka Modlitwa",
      page: 294,
      text: "Potężna zdolność lecząca, która natychmiastowo przywraca ogromne ilości Życia wybranej istocie. Można użyć raz na turę.",
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        "Wartość leczenia": "1d10+1/10 SPT",
        "Czas rzucania": "darmowe",
        Koszt: "3 Energii + 1 Punkt Przygotowania",
        Zasięg: "8+1/20 PER",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
          {
            resource: "preparation",
            amount: 1,
          },
        ],
        range: {
          base: 8,
          scale: {
            characteristic: "PER",
            add: 1,
            per: 20,
          },
        },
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
      id: "ability:swiatlo_kaplana:halo",
      kind: "ability",
      name: "Halo",
      page: 294,
      text: "Postać wyzwala w okręgu wokół siebie rozchodzącą się falę Światłości. Usuwa 1 wybrany negatywny efekty ze wszystkich wybranych celów w zasięgu i przywraca im punkty Życia.",
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], oczyszczenie",
        "Wartość leczenia": "1d8+1/20 CHA",
        "Czas rzucania": "0,5 tury",
        Koszt: "6 Energii",
        Zasięg: "8",
        Szansa: "UM + 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 6,
          },
        ],
        range: {
          base: 8,
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:swiatlo_kaplana:modlitwy_o_powrot_do_zdrowia",
      kind: "ability",
      name: "Modlitwy o Powrót do Zdrowia",
      page: 294,
      text: "Uleczenie najbardziej rannego sojusznika przywraca Ci 1 punkt Energii.",
      activation: "pasywna",
      circle: 2,
    },
    {
      id: "ability:swiatlo_kaplana:pontyfikat",
      kind: "ability",
      name: "Pontyfikat",
      grants: [
        {
          kind: "derivedStat",
          stat: "criticalChance",
          amount: 0,
          per: { of: "CHA", every: 20 },
          when: { advances: 4 },
        },
      ],
      page: 294,
      text: "Użycie zdolności leczącej w zakresie trafienia krytycznego zwiększa wartość uzdrowienia tej zdolności o +2, jak również skraca czas użycia następnej zdolności „Porażenie” (użytej w tej lub następnej turze) o 0,5 tury.\n\n### Awanse (4)\n\nzwiększa szansę na trafienie krytyczne postaci o +1/20 CHA %.",
      activation: "pasywna",
      circle: 3,
      puCost: 2,
    },
    {
      id: "ability:swiatlo_kaplana:swieta_nova",
      kind: "ability",
      name: "Święta Nova",
      page: 294,
      text: "Wywołujesz wybuch świętej energii wokół siebie, zadając obrażenia [[natychmiastowe|keyword:natychmiastowe]] i [[przebijające|keyword:przebijajace]] wrogom w zasięgu, a sojuszników lecząc za tę samą wartość. Jeśli masz objąć zdolnością 3 lub więcej istot, pierwsze użycie w turze jest akcją darmową.",
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], [[przebijające|keyword:przebijajace]], [[rozbłysk|keyword:rozblysk]]",
        "Wartość obrażeń/leczenia": "1d4+1/20 SPT [Moc Święta]",
        "Czas rzucania": "0,5 tury",
        Koszt: "4 Energii",
        Szansa: "UM",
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
      id: "ability:swiatlo_kaplana:swiete_slowo_nowina_uzdrowienia",
      kind: "ability",
      name: "Święte Słowo: Nowina Uzdrowienia",
      page: 294,
      text: "Nakładasz na cel efekt „Nowiny Uzdrowienia”. Kiedy następnym razem cel otrzyma obrażenia, efekt ten zniknie i uleczy cel, po czym następnie przeniesie się na 2 wybrane cele w określonym zasięgu (aktywacja efektu na dodatkowych celach nie powoduje dalszego przeniesienia na kolejnych sojuszników).",
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "wzmocnienie",
        "Wartość leczenia": "2d4+1/20 CHA",
        "Czas rzucania": "0,5 tury",
        Koszt: "6 Energii",
        "Zasięg (użycia zdolności)": "8+1/20 PER",
        "Zasięg (przeniesienia efektu)": "1+1/20 SPT",
        Szansa: "UM - 10",
      },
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
      },
    },
    {
      id: "ability:swiatlo_kaplana:boska_gwiazda",
      kind: "ability",
      name: "Boska Gwiazda",
      page: 295,
      text: "Wystrzeliwujesz w cel gwiazdę, która zadaje mu 1d10+1/10 SPT [[prawdziwych|keyword:prawdziwe]] obrażeń (wróg, można unikać) albo przywraca mu tyle samo punktów Życia (sojusznik).\n\nGwiazda uleczy wszystkich sojuszników w promieniu 3 j. od celu o d4+1/20 SPT Życia i zada tyle samo obrażeń prawdziwych wszystkim wrogom w tym promieniu ([[natychmiastowe|keyword:natychmiastowe]]) poza pierwotnym celem. Jeśli gwiazda zostanie uniknięta lub zablokowana, jej efekt obszarowy na promieniu pozostaje aktywny, a pierwotny cel też zostanie nim objęty.",
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], [[natychmiastowe|keyword:natychmiastowe]], [[prawdziwe|keyword:prawdziwe]]",
        "Wartość leczenia": "1d10+1/10 SPT [Moc Święta]",
        "Czas rzucania": "1 tura",
        Koszt: "5 Energii",
        Zasięg: "8+1/20 PER",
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
          base: 8,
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
      id: "ability:swiatlo_kaplana:oczyszczajaca_swiatlosc",
      kind: "ability",
      name: "Oczyszczająca Światłość",
      page: 295,
      text: "Przeprowadzasz rytuał zdejmujący potężne [[klątwy|keyword:klatwa_x]] i mroczną magię z celu. Przeprowadzenie rytuału wymaga 2 jednostek Pyłu Magicznego.\n\nW czasie wykonywania obrzędu wykonujesz 3 rzuty przeciwstawne na UM z rzucającym klątwę [rzut za każde 10 minut ukończonego rytuału]. Jeśli Kapłan wygra 2 z tych rzutów, cel zostaje oczyszczony z większej klątwy.\n\nCel rytuału musi być chętny lub unieruchomiony, jak również musi być przytomny. Po zakończeniu obrzędu, Kapłan wie zazwyczaj czy udało mu się zdjąć klątwę.",
      activation: "aktywna",
      circle: 3,
      requirements: [
        "zdolność „Oczyszczenie”, umiejętność „Koncentracja (3)”, poziom: 14",
      ],
      minLevel: 14,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], większe oczyszczenie",
        "Czas rzucania": "30 minut",
        Koszt: "2 Punkty Przygotowania",
        Zasięg: "2 j.",
        Szansa: "UM",
      },
      puCost: 0,
      mechanics: {
        cost: [
          {
            resource: "preparation",
            amount: 2,
          },
        ],
        range: {
          base: 2,
        },
        castTime: {
          minutes: 30,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:swiatlo_kaplana:oczyszczenie"],
          },
          {
            kind: "skill",
            skillId: "skill:koncentracja",
            rank: 3,
          },
          {
            kind: "level",
            min: 14,
          },
        ],
      ],
    },
    {
      id: "ability:swiatlo_kaplana:swietlista_studnia",
      kind: "ability",
      name: "Świetlista Studnia",
      page: 295,
      text: "Przywołujesz Świetlistą Studnię, która na początku każdej tury Kapłana będzie przywracać sojusznikowi w zasięgu część brakujących punktów Życia. Na raz można kontrolować nie więcej niż 1 Studnię.",
      summons: [
        {
          text: "Świetlistą Studnię",
          creatures: ["creature:swietlista_studnia"],
        },
      ],
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]]",
        "Czas rzucania": "0,5 tury",
        "Czas przywołania": "3+1/20 SPT tur",
        Koszt: "7 Energii",
        "Zasięg (użycia zdolności)": "5",
        "Zasięg (uzdrowienia)": "8+1/20 PER",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 7,
          },
        ],
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:swiatlo_kaplana:wskrzeszenie",
      kind: "ability",
      name: "Wskrzeszenie",
      page: 295,
      text: "Modlisz się do Świętego Światła i do Jego nieskończonej Łaski. Zdolność ma 2 zastosowania:\n- Przywrócenie – istota, która zmarła nie wcześniej niż 1 godzinę temu, ma możliwość powrotu do Życia [jeśli jej dusza jest do tego chętna]. Istota powraca z 1 punktem Życia i ma karę -10 na sukces wszystkich akcji na okres kolejnej doby. Aby wykonać Przywrócenie, należy poświęcić Światłu 1 Kryształ Magiczny jako katalizator.\n- Uświęcenie – pieczętujesz światłem zwłoki zmarłej istoty [niezależnie od okresu jaki upłynął od jej śmierci]. Istota ta nie będzie mogła zostać ożywiona przez następny rok. Użycie zdolności w ten sposób wymaga zużycia 1 Pyłu Magicznego.",
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], dotyk",
        "Czas rzucania": "10 minut / 3 tury",
        Koszt: "8 Energii",
        Szansa: "pewne / 3x rzut na UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 8,
          },
        ],
      },
    },
    {
      id: "ability:swiatlo_kaplana:prawdziwe_wskrzeszenie",
      kind: "ability",
      name: "Prawdziwe Wskrzeszenie",
      page: 296,
      text: "Akt ostatecznej łaski. Za wstawiennictwem nieskończonej Światłości Kapłan może być w stanie przywrócić do życia zmarłą istotę. Wskrzeszenie istot, które zmarły w odleglejszych czasach jest trudniejsze (wedle tabeli poniżej).\n\nZdolność wymaga użycia jako katalizatora co najmniej 3 Kryształów Magicznych. Użycie przy przeprowadzaniu „Prawdziwego Wskrzeszenia” potężnych artefaktów, uzyskanie błogosławieństw istot poziomu boskiego lub przeprowadzenie rytu zaklęcia na przecięciu Lini Energetycznych Planety, zapewnia bonusy do szansy na jej sukces (ocenia Mistrz Gry).\n\nW przypadku niepowodzenia, zdolności nie można powtórzyć na tym samym celu w ciągu następnej doby, a wszystkie próby wykonane w ciągu tego samego roku na tym samym celu otrzymują karę -25 na sukces. Rzutu na szansę na sukces zdolności nie można przerzucić standardowo przy użyciu Punktu Przeznaczenia. Wykonanie przerzutu na sukces tej zdolności wymaga stałego zużycia Punkt Przeznaczenia (tak jak w przypadku akcji Trybu Heroicznego).\n\nCzas od zgonu wskrzeszanej istoty – Kara do szansy na sukces zdolności:\n- do 1 tygodnia – Bez dodatkowych modyfikatorów\n- do 1 miesiąca: -15\n- do 1 roku: -30\n- do 100 lat: -45\n- do 1000 lat: -60\n- do 10 000 lat: -75\n- powyżej 10 000 lat: -90",
      activation: "aktywna",
      circle: 3,
      requirements: ["zdolność „Wskrzeszenie”", "SPT >= 60", "poziom 20"],
      minLevel: 20,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], dotyk",
        "Czas rzucania": "10 minut",
        Koszt:
          "zmniejszenie maksymalnej Energii na następny dzień o 1/4 (może się kumulować)",
        Szansa: "UM – 10",
      },
      puCost: 0,
      mechanics: {
        castTime: {
          minutes: 10,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:swiatlo_kaplana:wskrzeszenie"],
          },
        ],
        [
          {
            kind: "stat",
            stats: ["SPT"],
            min: 60,
          },
        ],
        [
          {
            kind: "level",
            min: 20,
          },
        ],
      ],
    },
  ],
};

export default data;
