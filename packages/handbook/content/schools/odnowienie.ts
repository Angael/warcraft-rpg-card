import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:odnowienie",
    kind: "abilitySchool",
    name: "Odnowienie",
    page: 325,
    parentId: "class:druid",
    text: "",
    classId: "class:druid",
  },
  abilities: [
    {
      id: "ability:odnowienie:zielone_usta",
      kind: "ability",
      name: "Zielone usta",
      page: 325,
      text: "Bliski kontakt z roślinami pozwala Ci na ich zrozumienie. Możesz wykonać przez minutę rytuał, który po ukończeniu pozwoli Ci na wyczucie emocji pobliskich roślin. Napełni je też energią magiczną, dzięki czemu będą w stanie się z tobą komunikować. Rośliny będą w stanie udzielić Ci informacji dotyczących wydarzeń w okolicy swojego wzrostu, lecz będą odpowiadać tylko na zadane konkretne pytania. Efektu rytuały traci moc po 10 minutach. Rytuał można przeprowadzić raz na godzinę.",
      circle: 1,
      activation: "aktywna",
      puCost: 0,
      requirements: [
        "nie można wykupić, jeśli wykupiono „Mówca zwierząt” i „Astrologia”",
        "4 inne zdolności z księgi Odnowienia",
      ],
      combat: {
        effect: {
          kind: "buff",
          duration: { minutes: 10 },
          bonuses: [
            {
              kind: "reminder",
              note: "Możesz porozumiewać się z pobliskimi roślinami.",
            },
          ],
        },
      },
      mechanicsCurated: {
        cost: [],
        castTime: {
          minutes: 1,
        },
        cooldown: {
          every: 1,
          unit: "hour",
        },
      },
      requirementRules: [
        [
          {
            kind: "excludes",
            entryIds: [
              "ability:dzikosc:mowca_zwierzat",
              "ability:rownowaga:astrologia",
            ],
          },
        ],
        null,
      ],
    },
    {
      id: "ability:odnowienie:gwaltowny_wzrost",
      kind: "ability",
      name: "Gwałtowny wzrost",
      page: 325,
      text: "Pobudzasz tkanki celu do szybszej regeneracji. Przywracasz sojusznikowi punkty Życia. Użyte na roślinach powoduje jej szybsze dojrzewanie. Im większa roślina, tym więcej użyć potrzeba do osiągnięcia widocznych efektów. Użyte na starszych roślinach przywraca im część sił witalnych.",
      combat: {},
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        Leczenie: "1d8-1+1/10 SPT",
        "Czas rzucania": "1 tura",
        Koszt: "4 Energii",
        Zasięg: "10",
        Szansa: "UM + 15",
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
      id: "ability:odnowienie:orzezwienie",
      kind: "ability",
      name: "Orzeźwienie",
      page: 325,
      text: "Czerpiesz z zasobów magii otaczającego świata. Przywracasz wybranemu sojusznikowi Energię. Nie można użyć na sobie. Można użyć w jednej turze obok innej zdolności. Można użyć raz na 4 tury.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Możesz użyć obok innej zdolności w tej samej turze, tylko na sojuszniku.",
          },
        ],
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        "Czas rzucania": "darmowe",
        Wartość: "1d4 Energii",
        Koszt: "1 Energii",
        Zasięg: "10",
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
          base: 10,
        },
        castTime: {
          free: true,
        },
        cooldown: {
          every: 4,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:odnowienie:dar_natury",
      kind: "ability",
      name: "Dar Natury",
      page: 325,
      text: "Natura udziela celowi swoją oczyszczającą moc. Zdejmujesz z celu jeden (wybrany) negatywny efekt magiczny, klątwę, obrażenia w czasie lub chorobę.",
      combat: {},
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "dotyk, [[oczyszczenie|keyword:oczyszczenie]]",
        "Czas rzucania": "0,5 tury",
        Koszt: "1 Energii",
        Szansa: "UM + 15",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:odnowienie:uzdrawiajacy_dotyk",
      kind: "ability",
      name: "Uzdrawiający Dotyk",
      page: 325,
      text: "Używasz mocy życia, by przywrócić sojusznikowi punkty Życia przy kontakcie. Użyte na Nieumarłym, zamiast tego zada obrażenia.",
      combat: {},
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "dotyk",
        Leczenie: "1d6+1/20 SPT",
        "Czas rzucania": "0,5 tury",
        Koszt: "1 Energii",
        Szansa: "UM + 15",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:odnowienie:sadzonki",
      kind: "ability",
      name: "Sadzonki",
      page: 325,
      text: "Przywołujesz 3 Sadzonki na wybranych polach w zasięgu. Rozpoczynają one jako nieaktywne i na początku każdej tury Druida mają szansę obudzić się. Kiedy Sadzonki obudzą się na początku tury Druida, mogą wykonywać swoje akcje od razu po tym, jak Druid wykona swoje. [Po użyciu tej zdolności, możesz za kolejne 0,5 tury ponowić rzucanie „Sadzonek” mimo, że są to akcje tego samego typu.]",
      combat: {
        pending: [
          {
            need: "summon",
            note: "3 nieaktywne Sadzonki z szansą przebudzenia na początku każdej tury Druida.",
          },
        ],
        passive: [
          {
            kind: "reminder",
            note: "Możesz powtórzyć przywołanie za kolejne 0,5 tury.",
          },
        ],
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], [[przywołanie|keyword:przywolanie]]",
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
      id: "ability:odnowienie:zywe_korzenie",
      kind: "ability",
      name: "Żywe korzenie",
      page: 326,
      text: "Przywołujesz korzenie, które zadają obrażenia [[prawdziwe|keyword:prawdziwe]] i spowalniają wroga.",
      combat: {},
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], [[prawdziwe|keyword:prawdziwe]], spowolnienie (2,2)",
        Obrażenia: "1d6+1/20 SPT [Natura]",
        "Czas rzucania": "1 tura",
        Koszt: "4 Energii",
        Zasięg: "10",
        Szansa: "UM",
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
      id: "ability:odnowienie:oplatujace_korzenie",
      kind: "ability",
      name: "Oplątujące korzenie",
      page: 326,
      text: "Z ziemi powstają korzenie, które chwytają cel.",
      combat: {},
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], spętanie",
        "Czas rzucania": "0,5 tury",
        Koszt: "1 Energii",
        Zasięg: "10",
        Szansa: "UM",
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
      id: "ability:odnowienie:strefa_korzeni",
      kind: "ability",
      name: "Strefa Korzeni",
      page: 326,
      text: "Wszystkie cele na obszarze zostają spętane przez korzenie.",
      circle: 1,
      activation: "aktywna",
      requirements: ["zdolność „Oplątujące korzenie”"],
      combat: {},
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], obszarowe (3), spętanie",
        "Czas rzucania": "1 tura",
        Zasięg: "10",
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
            kind: "owns",
            entryIds: ["ability:odnowienie:oplatujace_korzenie"],
          },
        ],
      ],
    },
    {
      id: "ability:odnowienie:dar_dzikich_ostepow",
      kind: "ability",
      name: "Dar Dzikich Ostępów",
      page: 326,
      text: "Wzmacniasz wybranego sojusznika, zapewniając mu [[osłonę|keyword:oslona]] oraz zwiększając zadawane przez niego obrażenia od ataków podstawowych na okres 2 tur.",
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 2 },
          target: "ally",
          bonuses: [
            {
              kind: "damage",
              scope: { kind: "basicAttack" },
              amount: "1+1/20 STA",
            },
            {
              kind: "reminder",
              note: "Sojusznik otrzymuje też Osłonę 1d6+1/10 SPT.",
            },
          ],
        },
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[wzmocnienie|keyword:wzmocnienie]], [[osłona|keyword:oslona]]",
        "Czas rzucania": "0,5 tury",
        "Wartość osłony": "1d6+1/10 SPT",
        "Zwiększenie obrażeń": "1+1/20 STA [fizyczne]",
        Koszt: "4 Energii",
        Zasięg: "10",
        Szansa: "UM",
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
      id: "ability:odnowienie:nasycenie",
      kind: "ability",
      name: "Nasycenie",
      page: 326,
      text: "Na koniec tury odzyskujesz 1 punkt Energii za każde 4 punkty Energii zużyte w tej turze.",
      combat: {
        pending: [
          {
            need: "trigger",
            note: "Na koniec tury odzyskujesz 1 Energii za każde 4 Energii zużyte w tej turze.",
          },
        ],
      },
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:odnowienie:opieka_lasu",
      kind: "ability",
      name: "Opieka Lasu",
      page: 326,
      text: "Akcja reakcji przeciwko potężnym zaklęciom wroga. Daje wszystkim sprzymierzeńcom w zasięgu dodatkowe punkty [[pancerza|keyword:pancerz]], które zredukują obrażenia od zaklęcia, przeciwko któremu użyta jest ta reakcja.",
      combat: {},
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "reakcja",
        "Wartość Pancerza": "2+1/20 SPT",
        Koszt: "4 Energii",
        Zasięg: "10+1/20 SPT",
        Szansa: "UM",
      },
      mechanicsCurated: {
        castTime: {
          free: true,
        },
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
          scale: {
            characteristic: "SPT",
            add: 1,
            per: 20,
          },
        },
      },
    },
    {
      id: "ability:odnowienie:omen_przejrzystosci",
      kind: "ability",
      name: "Omen Przejrzystości",
      page: 326,
      text: "Zdejmujesz z wszystkich sojuszników wokół ciebie w zasięgu 3j. jeden (wybrany) negatywny efekt magiczny, klątwę, obrażenia w czasie lub chorobę.",
      combat: {},
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], [[oczyszczenie|keyword:oczyszczenie]]",
        "Czas rzucania": "1 tura",
        Koszt: "2 Energii + 1 Punkt Przygotowania",
        Zasięg: "3",
        Szansa: "UM + 10",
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
        range: {
          base: 3,
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:odnowienie:strefa_orzezwienia",
      kind: "ability",
      name: "Strefa Orzeźwienia",
      page: 327,
      text: "Orzeźwienie działa na wszystkich sprzymierzeńców sąsiadujących z wybranym celem.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Orzeźwienie obejmuje też wszystkich sprzymierzeńców sąsiadujących z celem.",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:odnowienie:cierniste_pociski",
      kind: "ability",
      name: "Cierniste Pociski",
      page: 327,
      text: "Wypuszczasz we wroga pociski stworzone z żywych roślin. Pozostawia na wrogu 2 „Nasionka”.",
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      requirements: ["zdolność „Nasionka”"],
      combat: {},
      fields: {
        Typ: "[[pocisk|keyword:pocisk]]",
        Obrażenia: "1d10+1/10 SPT [Natura]",
        "Czas rzucania": "0,5 tury",
        Koszt: "3 Energii",
        Zasięg: "10",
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
          base: 10,
        },
        castTime: {
          turns: 0.5,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:odnowienie:nasionka"],
          },
        ],
      ],
    },
    {
      id: "ability:odnowienie:znak_natury",
      kind: "ability",
      name: "Znak natury",
      page: 327,
      text: "Na początku walki wybierasz cel (nie siebie). Na koniec swojej tury, regeneruje on 1/20 SPT Życia.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Na początku walki wybierz inną istotę. Na koniec każdej twojej tury odzyskuje 1/20 SPT Życia.",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 3,
    },
    {
      id: "ability:odnowienie:ukojenie",
      kind: "ability",
      name: "Ukojenie",
      page: 327,
      text: "Wszyscy sojusznicy wokół Druida zostają uzdrowieni.",
      combat: {},
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], [[rozbłysk|keyword:rozblysk]]",
        Leczenie: "1d8+1/10 SPT",
        Koszt: "6 Energii",
        "Czas rzucania": "0,5 tury",
        Szansa: "UM - 5",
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
      id: "ability:odnowienie:nasionka",
      kind: "ability",
      name: "Nasionka",
      page: 327,
      text: "Druid rozkłada ręce i wypuszcza dookoła nasiona przepełnione mocą natury. Może rozdzielić je na cele w zasięgu – zarówno sojuszników, jak i wrogów [można użyć na sobie]. Na raz, nie możesz nałożyć na 1 cel więcej niż 5 Nasionek. Nasionka mogą zostać „oczyszczone” ze swojego celu. Jeśli na 1 celu znajdują się przynajmniej 3 Nasionka, 3 Nasionka zostają automatycznie zużyte, by wywołać 1 z poniższych efektów [wybiera Druid]:\n- Zrośnięcie Ran – przywraca istocie 1d4+1 Życia.\n- Wrośnięcie w Ciało – zadaje istocie 1d4+1 obrażeń [[prawdziwych|keyword:prawdziwe]].\n- Lotki – zwiększa zasięg ruchów celu do końca jej najbliższej tury o +1/+1/+2.\n- Zakorzenianie – wywołuje „Spętanie” celu na okres 1 tury.\n- Wyssanie Zła – wywołuje [[Oczyszczenie|keyword:oczyszczenie]] istoty z negatywnych efektów.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Na cel nałóż najwyżej 5 Nasionek naraz. Za każde 3 wybierz leczenie lub obrażenia prawdziwe 1d4+1, ruch +1/+1/+2 do końca najbliższej tury, Spętanie na 1 turę albo Oczyszczenie.",
          },
        ],
      },
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        "Ilość Nasionek do rozdzielenia": "4+1/10 SPT",
        "Czas rzucania": "1 Tura",
        Koszt: "3 Energii",
        Zasięg: "15",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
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
      id: "ability:odnowienie:krag_zycia",
      kind: "ability",
      name: "Krąg Życia",
      page: 327,
      text: "Tworzysz krąg z połyskującej, życiodajnej energii, uzdrawiając zarówno sojuszników jak i wrogów, o ile są istotami żywymi. Pierścień pozostaje w miejscu na kolejnej dwie tury Druida.\n\nJeśli jednostka objęta jest zdolnością w momencie rzucania lub po przekroczeniu pola pierścienia w późniejszych turach, dane pole znika, przywracając punkty życia istocie (nie Nieumarły, nie Konstrukt). Dana jednostka może zniszczyć wiele pól w jednej turze, jednak odzyskanie życia może wystąpić maksymalnie (1+1/10 Poziomu celu) razy na turę. Nieumarli nie odzyskują życia, lecz zużywają pole. Konstrukty nie oddziałują z Kręgiem Życia.",
      combat: {},
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], pierścień (5)",
        "Wartość leczenia": "1d6+1/20 SPT",
        Koszt: "5 Energii",
        Zasięg: "10+1/20 PER",
        "Czas rzucania": "1 tura",
        "Czas działania": "2 tury",
        Szansa: "UM - 5",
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
      id: "ability:odnowienie:orzezwiajaca_moc_natury",
      kind: "ability",
      name: "Orzeźwiająca Moc Natury",
      page: 328,
      text: "Wzmacnia kolejną użytą zdolność „Orzeźwienie”. Obejmie ona swój cel jednym z poniższych efektów (w przypadku objęcia zdolnością więcej niż jednej postaci, dla wszystkich wybierany jest ten sam efekt). Efekty utrzymują się na celu do 2 tur.\n- Życiodajne Orzeźwienie – następna zdolność lecząca (rzucona przez Druida) przywróci celowi 150% punktów Życia.\n- Chłonięcie Orzeźwienia – pierwsza zdolność lecząca, jaką Druid będzie chciał wyprowadzić w cel, będzie miała czas rzucania skrócony o 0,5 tury (jeśli zdolność ma uzdrowić więcej niż jeden cel, ten efekt na nią nie wpłynie).\n- Orzeźwiający Pęd – cel będzie mógł wykonać w swojej najbliższej turze 1 darmową akcję „Ruch”.",
      combat: {
        effect: {
          kind: "buff",
          consumedBy: {
            kind: "ability",
            abilityId: "ability:odnowienie:orzezwienie",
          },
          bonuses: [
            {
              kind: "reminder",
              note: "Wybierz jeden efekt dla wszystkich celów na maksymalnie 2 tury. Następne leczenie Druida przywraca 150% Życia, pojedyncze leczenie trwa o 0,5 tury krócej albo cel zyskuje 1 darmowy Ruch w najbliższej turze.",
            },
          ],
        },
        ways: [
          { id: "zyciodajne", label: "Życiodajne Orzeźwienie" },
          { id: "chloniecie", label: "Chłonięcie Orzeźwienia" },
          { id: "ped", label: "Orzeźwiający Pęd" },
        ],
      },
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "[[wzmocnienie|keyword:wzmocnienie]]",
        "Czas rzucania": "darmowe",
        Koszt: "4 Energii, 2 Kondycji, 1 Punkt Przygotowania",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
          {
            resource: "stamina",
            amount: 2,
          },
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
      id: "ability:odnowienie:odnowienie_zycia",
      kind: "ability",
      name: "Odnowienie Życia",
      page: 328,
      text: "Przelewasz moc natury skupiając się na siłach życiowych, które opuściły żywe stworzenia. Zdolność ma 2 zastosowania:\n- Przywrócenie – istota, która zmarła nie wcześniej niż 1 godzinę temu, ma możliwość powrotu do Życia [jeśli jej dusza jest do tego chętna] – musisz znajdować się przy ciele zmarłego. Istota powraca z 1 punktem Życia i ma karę -10 na sukces wszystkich akcji na okres kolejnej doby. Aby wykonać przyrócenie, Druid powinien użyć 1 Kryształu Magicznego jako katalizatora.\n- Przebudzenie natury – energia natury przywraca do życia okoliczne rośliny i zwierzęta. W zasięgu 10 j./metrów od użytkownika, wszystkie zwierzęta i rośliny których resztki organiczne się tam znajdują, wracają do życia w pełni sił. Jeśli w okolicy nie było roślin i zwierząt, miejsce porasta bujną roślinnością. Użycie zdolności w ten sposób wymaga zużycia 1 Pyłu Magicznego.",
      combat: {
        ways: [
          {
            id: "przywrocenie",
            label: "Przywrócenie",
            mechanics: { castTime: { minutes: 10 } },
            bonuses: [
              { kind: "reminder", note: "Pewne. Użyj 1 Kryształu Magicznego." },
            ],
          },
          {
            id: "przebudzenie",
            label: "Przebudzenie natury",
            mechanics: { castTime: { turns: 3 } },
            bonuses: [
              {
                kind: "reminder",
                note: "Wykonaj 3 rzuty na UM i zużyj 1 Pył Magiczny.",
              },
            ],
          },
        ],
      },
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], dotyk",
        "Czas rzucania": "10 minut / 3 tury",
        Koszt: "8 Energii",
        Szansa: "pewne / 3x rzut na UM",
      },
      mechanicsCurated: {
        castTime: {
          minutes: 10,
        },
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
      id: "ability:odnowienie:rytual_przejrzystosci",
      kind: "ability",
      name: "Rytuał Przejrzystości",
      page: 328,
      text: "Postać może użyć zdolności „Omen Przejrzystości” w sposób alternatywny, przeprowadzając w jego ramach 30 minutowy rytuał, który jest w stanie przełamać potężne klątwy i mroczną magię ze wszystkich istot w swoim zasięgu. Takie użycie zdolności wymaga dodaktowo 1 jednostki Pyłu Magicznego.\n\nW czasie wykonywania rytuału wykonujesz 3 rzuty przeciwstawne na UM z istotą, która rzuciła klątwę [rzut za każde 10 minut ukończonego rytuału]. Jeśli Druid wygra 2 z tych rzutów, wszystkie cele w zasięgu zostają oczyszczone z efektu większej klątwy. Cele rytuału muszą być chętne lub unieruchomione, jak również muszą być przytomne. Po zakończeniu obrzędu, Druid wie zazwyczaj czy udało mu się zdjąć klątwę.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
      requirements: ["zdolność „Omen Przejrzystości”, poziom: 14"],
      combat: {
        pending: [
          {
            need: "modifiesOther",
            note: "Alternatywny Omen Przejrzystości trwa 30 minut i wymaga dodatkowo 1 Pyłu Magicznego.",
          },
        ],
        passive: [
          {
            kind: "reminder",
            note: "Co 10 minut wykonaj rzut przeciwstawny na UM. Wygraj 2 z 3, aby usunąć większą klątwę.",
          },
        ],
      },
      minLevel: 14,
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:odnowienie:omen_przejrzystosci"],
          },
          {
            kind: "level",
            min: 14,
          },
        ],
      ],
    },
  ],
};

export default data;
