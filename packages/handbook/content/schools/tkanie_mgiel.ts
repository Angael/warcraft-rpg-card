import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:tkanie_mgiel",
    kind: "abilitySchool",
    name: "Tkanie Mgieł",
    page: 309,
    parentId: "class:mnich",
    text: "",
    classId: "class:mnich",
  },
  abilities: [
    {
      id: "ability:tkanie_mgiel:chmurka",
      kind: "ability",
      name: "Chmurka",
      page: 309,
      text: "Przywołujesz Chmurkę, na której możesz przemieszczać się równolegle do podłoża lub powoli opadać. Niweluje ona obrażenia od upadku, jeśli jest użyta na czas. Można próbować użyć raz na turę. Można użyć będąc powalonym.\n\nPodręcznik podaje przy tej zdolności dwie szanse: UM + 10 oraz 91%.",
      activation: "aktywna",
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]], [[translokacja|keyword:translokacja]]",
        "Czas rzucania": "darmowe",
        Koszt: "1 Energii na turę użytkowania",
        Szansa: "UM + 10",
        Odnowienie: "raz na turę",
      },
      circle: 1,
      mechanics: {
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
      id: "ability:tkanie_mgiel:detoks",
      kind: "ability",
      name: "Detoks",
      page: 309,
      text: "Usuwa z sojusznika w zwarciu 1 wybrany negatywny efekt magiczny i przywraca mu część Życia.",
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "dotyk, oczyszczenie",
        "Wartość leczenia": "1d6+1/20 SPT",
        "Czas rzucania": "0,5 tury",
        Koszt: "3 Energii",
        Szansa: "UM + 15",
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
      id: "ability:tkanie_mgiel:jednosc_z_wiatrem",
      kind: "ability",
      name: "Jedność z wiatrem",
      page: 309,
      text: "Możesz kontrolować ruchy wiatru. Masz możliwość wytwarzania podmuchów, które mogą przewrócić przedmiot lub istotę o masie do SPT kilogramów lub porwać i ponieść w miejsce wybrane przez Mnicha przedmiot/istotę o masie do 1/4 SPT kilogramów. Istoty mogą wykonywać rzut na Wytrzymałość+15-SPT Mnicha, by oprzeć się Podmuchowi.\n\nDodatkowo zdolności można użyć by osłabić podmuch naturalnego wiatru.",
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], powalenie",
        "Czas rzucania": "1 tura",
        Koszt: "1 Energii",
        Zasięg: "12+1/20 PER",
        Szansa: "UM+15",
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
      id: "ability:tkanie_mgiel:mgla_wojny",
      kind: "ability",
      name: "Mgła Wojny",
      page: 309,
      text: "Tworzy mur mgły, który zapewnia Ukrycie magiczne istotom, o ile znajdują się w jej obszarze. Mgła utrzymuje się 3 tury (licząc od kolejnej tury Mnicha, do końca ostatniej tury). Można użyć raz na 4 tury.",
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], obszarowe (4)",
        "Czas rzucania": "1 tura",
        Zasięg: "8+1/20 PER",
        Koszt: "4 Energii",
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
        cooldown: {
          every: 4,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:tkanie_mgiel:odnawiajaca_mgla",
      kind: "ability",
      name: "Odnawiająca Mgła",
      page: 309,
      text: "Przywraca wszystkim sojusznikom na obszarze brakujące punkty Życia. Daje im 1 Punkt Pancerza na okres 1 tury [do początku kolejnej tury Mnicha].",
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], obszarowe (3)",
        "Wartość leczenia": "1d6+1/20 SPT",
        "Czas rzucania": "0,5 tury",
        Zasięg: "6+1/20 PER",
        Koszt: "3 Energii",
        Szansa: "UM + 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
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
      id: "ability:tkanie_mgiel:pocisk_fali",
      kind: "ability",
      name: "Pocisk Fali",
      page: 309,
      text: "Wysyłasz we wroga w zasięgu pocisk energii z otaczającego Cię świata, która przenika obronę, zadając obrażenia [[prawdziwe|keyword:prawdziwe]].",
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], [[prawdziwe|keyword:prawdziwe]]",
        Obrażenia: "1d4+1/20 SPT [Natura]",
        "Czas rzucania": "1 tura",
        Koszt: "1 Energii",
        Zasięg: "8+1/20 SPT",
        Szansa: "UM + 5",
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
          turns: 1,
        },
      },
    },
    {
      id: "ability:tkanie_mgiel:ki_otoczenia",
      kind: "ability",
      name: "Ki otoczenia",
      grants: [
        {
          kind: "derivedStat",
          stat: "criticalChance",
          amount: 0,
          per: { of: "SPT", every: 10 },
          when: { active: "ability:tkanie_mgiel:ki_otoczenia" },
        },
      ],
      page: 310,
      text: "Skupiasz się na otaczającym Cię świecie, wykrywając Energii Ki wszystkich pobliskich istot. Twoja szansa na trafienie krytyczne wzrasta do końca kolejnej tury o 1/10 SPT. Dodatkowo może mieć dodatkowe właściwości:\n- Jeśli posiadasz „Wyczucie Aury (3)”: automatycznie wykrywa wszystkie istoty [włącznie z Ukrytymi] w promieniu 10+1/20 SPT jednostek [nie działa na Konstrukty, ale działa na Nieumarłych].\n- Jeśli posiadasz zdolność „Precyzja Cięcia”: automatycznie wykonujesz akcję „Celowanie” jako darmową.",
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "0,5 tury",
        Koszt: "2 Energii",
        Szansa: "UM+10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:tkanie_mgiel:lekarz_z_powolania",
      kind: "ability",
      name: "Lekarz z powołania",
      page: 310,
      text: "Możesz wykonać akcje typu zdolność 2 razy na turę w przypadku korzystania ze zdolności leczących.",
      activation: "pasywna",
      circle: 2,
    },
    {
      id: "ability:tkanie_mgiel:medytacja",
      kind: "ability",
      name: "Medytacja",
      page: 310,
      text: "Wyciszasz swoje myśli, oczyszczasz swój umysł. W zamian za godzinę czasu i przygotowanie, zmniejszasz swój poziom Szaleństwa. Można użyć alternatywnie w ciągu 15 minut, jednak wówczas szansa na sukces równa jest „Koncentracji” + 30.",
      activation: "aktywna",
      circle: 1,
      requirements: ["umiejętność bitewna „Koncentracja (1)”, SPT ≥ 30"],
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "15 minut / 1 godzina",
        "Redukcja Szaleństwa": "1d4",
        Koszt: "2 Punkty Przygotowania",
        Szansa: "„Koncentracja” + 30 / pewne",
      },
      puCost: 0,
      mechanics: {
        cost: [
          {
            resource: "preparation",
            amount: 2,
          },
        ],
      },
      requirementRules: [
        [
          {
            kind: "skill",
            skillId: "skill:koncentracja",
            rank: 1,
          },
          {
            kind: "stat",
            stats: ["SPT"],
            min: 30,
          },
        ],
      ],
    },
    {
      id: "ability:tkanie_mgiel:nauki_klasztorne",
      kind: "ability",
      name: "Nauki klasztorne",
      page: 310,
      text: "Wyrzucenie wartości w zakresie trafienia krytycznego na sukces zdolności „Detoks” i „Odnawiająca Mgła” powoduje, że twój kolejny „Kopniak Wschodzącego Słońca” staje się akcją darmową oraz bez kosztu Energii.",
      activation: "pasywna",
      circle: 2,
    },
    {
      id: "ability:tkanie_mgiel:piesn_chi_ji",
      kind: "ability",
      name: "Pieśń Chi-Ji",
      page: 310,
      text: "Przywołujesz świetlistą mgłę, która zdaje się być przesiąknięta słowami odległej pieśni. W trakcie każdej z kolejnych swoich tur, Mnich może przesunąć chmurę mgły o maksymalnie 3 j. (jako akcja darmowa, jednak o koszcie 1 punktu Energii).\n\nChmura wpływa na istoty na swoim obszarze – na koniec każdej tury Mnicha, Jego sojusznicy na obszarze zyskują efekt „Pieśń Nadziei” na okres 3 kolejnych tur (celu), natomiast wrogowie wykonują darmowy test na Koncentrację – jeśli go nie zdadzą, zyskują efekt „Uspokajająca Pieśń” na 1 turę. Świetlista mgła utrzymuje się przez 3 tury (licząc od kolejnej tury Mnicha, do końca ostatniej tury).\n- „Pieśń Nadziei” – jeśli szansa na [[reakcję|keyword:reakcja_2]] celu wynosi mniej niż 30+1/5 SPT (Mnicha) %, jest ona zrównywana z powyższą wartością. Na początku swojej tury cel zostaje uzdrowiony o 1d4 punktów Życia.\n- „Uspokajająca Pieśń” – szansa na sukces akcji ofensywnych istoty spada o 10+1/5 SPT (Mnicha), a jej szansa na trafienie krytyczne o 4%.",
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], obszarowe (3)",
        "Czas rzucania": "0,5 tury",
        Zasięg: "12+1/20 PER",
        Koszt: "5 Energii",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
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
      id: "ability:tkanie_mgiel:statuetka_jadeitowego_smoka",
      kind: "ability",
      name: "Statuetka Jadeitowego Smoka",
      page: 310,
      text: "Przywołujesz statuetkę przepełnioną Energią Ki. Za każdym razem, gdy uleczysz statuetkę, uleczy ona wszystkich pobliskich sojuszników za taką samą wartość. Statuetka jest średnia i ma 8 Życia. Można kontrolować jednocześnie maksymalnie 1 statuetkę (dowolnego rodzaju).",
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]]",
        "Czas rzucania": "0,5 tury",
        Koszt: "4 Energii",
        Zasięg: "10 j.",
        "Zasięg leczenia (efekt)": "5",
        "Czas działania": "2 tury (od kolejnej tury Mnicha)",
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
      id: "ability:tkanie_mgiel:dlon_nieba_stopa_ziemi",
      kind: "ability",
      name: "Dłoń Nieba, Stopa Ziemi",
      page: 311,
      text: "Otaczasz sojusznika mistyczną Energią. Jeżeli jego Życie spadnie do 0 w czasie działania zdolności (nawet jeśli obrażenia były ogromne i cel zginie), jego Życie zostanie ustawione na 1. Czas utrzymywania się efektu to 2 tury celu. Wrogowie wyczuwają ten efekt, jeśli mają „Wyczucie Aury (3)”.",
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "1 tura",
        Koszt: "5 Energii",
        Zasięg: "10+1/20 SPT",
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
          scale: {
            characteristic: "SPT",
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
      id: "ability:tkanie_mgiel:kokon_zycia",
      kind: "ability",
      name: "Kokon życia",
      page: 311,
      text: "Otaczasz sojusznika (nie siebie) warstwą Życiodajnej mgły, która chroni przed wszelką szkodą. Sojusznik nie może być celem akcji ofensywnych i objęty jest [[Osłoną|keyword:oslona]] o wartości 5 x SPT do zakończenia trwania zdolności. Postać ta nie może wykonywać żadnych akcji, jak również nie może zostać celem efektów akcji innych istot. Efekt trwa do początku kolejnej tury Mnicha.\n\nPo wyjściu z „Kokonu Życia” cel zostaje uleczony o połowę brakującego mu Życia. Wartość uzdrowienia nie może przekroczyć SPT rzucającego. Można użyć raz na 4 tury.",
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], [[osłona|keyword:oslona]]",
        "Czas rzucania": "0,5 tury",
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
          turns: 0.5,
        },
        cooldown: {
          every: 4,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:tkanie_mgiel:lot_wsrod_chmur",
      kind: "ability",
      name: "Lot wśród chmur",
      page: 311,
      text: "Przy pomocy „Chmurki” możesz przemieszczać się w dowolnym kierunku.",
      activation: "pasywna",
      circle: 3,
      puCost: 0,
      requirements: [
        "umiejętności Jeździectwo (3), Sztuka Magiczna (3), zdolność „Chmurka”",
      ],
      requirementRules: [
        [
          {
            kind: "skill",
            skillId: "skill:jezdziectwo",
            rank: 3,
          },
          {
            kind: "skill",
            skillId: "skill:sztuka_magiczna",
            rank: 3,
          },
          {
            kind: "owns",
            entryIds: ["ability:tkanie_mgiel:chmurka"],
          },
        ],
      ],
    },
    {
      id: "ability:tkanie_mgiel:odpedzenie_szkody",
      kind: "ability",
      name: "Odpędzenie Szkody",
      page: 311,
      text: "Otaczasz siebie i sojuszników na obszarze Mgłami, które zapewniają im Ochronę, która zmniejsza szansę wrogów na trafienie ich swoimi atakami, strzałami i pociskami. Efekt utrzymuje się przez 2 tury.",
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "wzmocnienie, ochrona (10+1/10 SPT), obszarowe (5)",
        Koszt: "5 Energii",
        "Czas rzucania": "0,5 tury",
        Zasięg: "7+1/20 PER",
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
          base: 7,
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
      id: "ability:tkanie_mgiel:odrodzenie_smoka_przyczajone_szczescie",
      kind: "ability",
      name: "Odrodzenie Smoka, Przyczajone Szczęście",
      page: 311,
      text: "Bliskość z Chi Świata zbliża Cię do świata duchów. Zdolność ma 2 zastosowania:\n- Przywrócenie – istota, która zmarła nie wcześniej niż 1 godzinę temu, ma możliwość powrotu do Życia [jeśli jej dusza jest do tego chętna] – musisz znajdować się przy ciele zmarłego. Istota powraca z 1 punktem Życia i ma karę -10 na sukces wszystkich akcji na okres kolejnej doby. Aby wykonać Przywrócenie, należy użyć 1 Kryształu Magicznego jako katalizatora.\n- Rytuał Większego Oczyszczenia – Mnich koncentruje otaczającą Energię Ki, by przywrócić wewnętrzną równowagę otaczajacego Świata. Mnich może objąć 1/15 SPT istot w zasięgu do 10 j. efektem większego oczyszczenia (można objąć siebie). Mnich wykonuje rzut UM z karą -10 przeciwko UM istoty, która nałożyła większą klatwę – jeśli osiągnie większą ilość stopni sukcesu, efekt większej [[klątwy|keyword:klatwa_x]] zostaje oczyszczony. Istota może wybrać, by skupić swoje siły duchowe na mniejszej ilości celów – za każdy potencjalny cel, którego nie obejmuje, zyskuje bonus +10 wobec pozostałych celów tej zdolności. Użycie zdolności w ten sposób wymaga zużycia 1 Pyłu Magicznego.",
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]/[[przywołanie|keyword:przywolanie]], dotyk",
        "Czas rzucania": "10 minut",
        Koszt: "8 Energii",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 8,
          },
        ],
        castTime: {
          minutes: 10,
        },
      },
    },
    {
      id: "ability:tkanie_mgiel:stala_fala_niebianskiego_przyplywu",
      kind: "ability",
      name: "Stała Fala Niebiańskiego Przypływu",
      page: 311,
      text: "„Pocisk Fali” zajmuje teraz 0,5 tury, nie zabiera Energii, a jego typ akcji może liczyć się jako „Strzał”.",
      activation: "pasywna",
      circle: 3,
      puCost: 1,
    },
    {
      id: "ability:tkanie_mgiel:zlamanie_limitu_niebianskie_mgly",
      kind: "ability",
      name: "Złamanie Limitu: Niebiańskie Mgły",
      page: 312,
      text: "„Złamanie Limitu”!] Na 3 tury [wliczając obecną] sprawiasz, że pierwsze użycie w turze jednej z następujących zdolności: „Odnawiająca Mgła”, „Detoks” „Pieśń Chi-Ji” lub „Odpędzenie Szkody”, będzie akcją darmową z kosztem Energii zredukowanym o 1 punkt. Można użyć raz na 10 tur.",
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowe",
        Koszt: "2 Energii, 4 Kondycji",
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
            amount: 4,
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
    {
      id: "ability:tkanie_mgiel:zlamanie_limitu_rzezbiarz_mirazu",
      kind: "ability",
      name: "Złamanie Limitu: Rzeźbiarz Mirażu",
      page: 312,
      text: "„Złamanie Limitu”! Sprawiasz, że twoja kolejna „Statuetka Jadeitowego Smoka” posiadać będzie dodatkowo 12 Życia i 2 Pancerza, a jej użycie będzie akcją darmową. Jej zasięg leczenia, wartość leczenia oraz czas działania będą zwiększone o 2.\n\nPonadto, tak wzmocniona Statuetka Jadeitowego Smoka nie będzie liczyć się do limitu przywołanych pozostałych statuetek. Można użyć raz na 4 tury.",
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      requirements: [
        "nie można wykupić, jeśli wykupiono inną zdolność „Złamanie Limitu”",
        "„Statuetka Jadeitowego Smoka”",
      ],
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowe",
        Koszt: "2 Energii, 3 Kondycji",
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
            amount: 3,
          },
        ],
        castTime: {
          free: true,
        },
        cooldown: {
          every: 4,
          unit: "turn",
        },
      },
      requirementRules: [
        null,
        [
          {
            kind: "owns",
            entryIds: ["ability:tkanie_mgiel:statuetka_jadeitowego_smoka"],
          },
        ],
      ],
    },
  ],
};

export default data;
