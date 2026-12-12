import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:harmonia_zywiolow",
    kind: "abilitySchool",
    name: "Harmonia Żywiołów",
    page: 330,
    parentId: "class:szaman",
    text: "",
    classId: "class:szaman",
    circleNotes: {
      "3": "Dostęp do zdolności tego kręgu nie wymaga wyboru talentu na poziomie 10-tym, a zamiast tego są one dostępne dla każdego Szamana po osiągnięciu poziomu 15-tego.",
    },
    pageEnd: 332,
  },
  abilities: [
    {
      id: "ability:harmonia_zywiolow:moc_duchow",
      kind: "ability",
      name: "Moc Duchów",
      page: 330,
      text: "Szaman zyskuje o 1 mniej PU przy awansie na kolejne poziomy. W zamian, zyskuje pulę Punktów Umiejętności [3+poziom] do wykorzystania na zdolności aktywne z dostępnych dla siebie Ksiąg. Zdolności poznane w ten sposób reprezentują moc wspierających Szamana Duchów, a nie jego własną siłę. Szaman może, podczas rytualnej modlitwy [zajmującej co najmniej 1 godzinę w całkowitym skupieniu], wymieniać dowolnie te zdolności aktywne.",
      combat: {
        pending: [
          {
            need: "passive",
            note: "−1 PU za awans; zmienna pula 3+poziom PU na zdolności aktywne, wymienialne po co najmniej 1 godzinie rytuału.",
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:harmonia_zywiolow:rytual_komunikacji",
      kind: "ability",
      name: "Rytuał Komunikacji",
      page: 330,
      text: "Szaman ma możliwość komunikowania się z duchami pobliskich żywiołów. Wypełniając 30-minutowy Rytuał, może poprosić o przybycie pobliskiego ducha danego Żywiołu. Duch nie musi stawić się na wezwanie.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]]",
        Koszt: "1 Punkt Przygotowania",
        "Czas rzucania": "30 minut",
        Szansa: "pewne",
      },
      puCost: 0,
      requirements: ["SPT >= 25"],
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Po 30 minutach możesz wezwać pobliskiego ducha żywiołu; duch sam decyduje, czy przybędzie.",
          },
        ],
      },
      mechanics: {
        cost: [
          {
            resource: "preparation",
            amount: 1,
          },
        ],
        castTime: {
          minutes: 30,
        },
      },
      requirementRules: [
        [
          {
            kind: "stat",
            stats: ["SPT"],
            min: 25,
          },
        ],
      ],
    },
    {
      id: "ability:harmonia_zywiolow:blaganie_do_zywiolow",
      kind: "ability",
      name: "Błaganie do Żywiołów",
      page: 330,
      text: "Zbliżasz się coraz bardziej do Duchów Żywiołów. Zyskujesz możliwość wezwania ich na pomoc z konkretną prośbą. Zyskujesz możliwość zamiany zdolności z puli zapewnianej przez „Moc Duchów” o łącznej wartości do 3 PU. Po użyciu, nie można użyć ponownie tej zdolności do kolejnego wschodu Słońca.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        Koszt: "4 Energii",
        "Czas rzucania": "0,5 tury",
        Szansa: "pewne",
      },
      puCost: 0,
      requirements: ["poziom 5, SPT >=40"],
      combat: {
        pending: [
          {
            need: "usesPerDay",
            note: "Wymiana zdolności Mocy Duchów do 3 PU; ponowne użycie od kolejnego wschodu Słońca.",
          },
        ],
      },
      minLevel: 5,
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
      requirementRules: [
        [
          {
            kind: "level",
            min: 5,
          },
          {
            kind: "stat",
            stats: ["SPT"],
            min: 40,
          },
        ],
      ],
    },
    {
      id: "ability:harmonia_zywiolow:zaklinanie",
      kind: "ability",
      name: "Zaklinanie",
      page: 330,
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
      id: "ability:harmonia_zywiolow:piesn_zywiolow",
      kind: "ability",
      name: "Pieśń Żywiołów",
      page: 330,
      text: "Zwiększa szansę na trafienie krytyczne twojego kolejnego ataku podstawowego o 25.",
      combat: {
        effect: {
          kind: "buff",
          bonuses: [
            { kind: "critRange", scope: { kind: "basicAttack" }, amount: 25 },
          ],
          consumedBy: { kind: "basicAttack" },
        },
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[wzmocnienie|keyword:wzmocnienie]] ataku",
        "Czas rzucania": "darmowe",
        Koszt: "1 Punkt Przygotowania",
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
      id: "ability:harmonia_zywiolow:zasoby_rytualne",
      kind: "ability",
      name: "Zasoby Rytualne",
      page: 330,
      text: "Masz możliwość przesunięcia jednego ze swoich Punktów Przygotowania do Puli Rytualnej. Można użyć raz na dzień. Wymaga to skupienia się i poświęcenia na tą czynność 30 minut [spędzonych na medytacji]. Po osiągnięciu poziomu 20, zyskujesz możliwość używania tej zdolności maksymalnie 2 razy na dzień.\n\n### Pula Rytualna\n\nspecjalne Punkty Przygotowania, które nie resetują się na początku każdego dnia. Można posiadać maksymalnie 15 Punktów Przygotowania w tej Puli. Punkty z tej puli nie mogą być używane do zasilenia zdolności o czasie rzucania krótszym niż 30 minut.",
      combat: {
        counters: [{ id: "pula_rytualna", name: "Pula Rytualna", max: 15 }],
        pending: [
          {
            need: "usesPerDay",
            note: "Medytacja 30 minut przenosi 1 Punkt Przygotowania do Puli Rytualnej; raz dziennie, od poziomu 20 dwa razy dziennie.",
          },
          {
            need: "counter",
            note: "Pula Rytualna zasila tylko zdolności rzucane co najmniej 30 minut.",
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
      fields: {
        "Czas rzucania": "30 minut",
        Odnowienie: "raz na dzień [2 razy od poziomu 20]",
      },
      pageEnd: 331,
      mechanics: {
        castTime: {
          minutes: 30,
        },
      },
    },
    {
      id: "ability:harmonia_zywiolow:moc_i_sila",
      kind: "ability",
      name: "Moc i Siła",
      page: 331,
      text: "Użycie zdolności zwiększa obrażenia od twojego następnego ataku podstawowego o 1+1/20 SPT. Może się kumulować maksymalnie 4 razy. Porażka na trafienie nie zużywa ładunków, ale udana reakcja celu tak.",
      combat: {
        counters: [{ id: "ladunki", name: "Ładunki Mocy i Siły", max: 4 }],
        triggers: [
          {
            on: "use",
            scope: { kind: "abilities" },
            gain: [{ pool: { counter: "ladunki" }, amount: 1 }],
          },
          {
            on: "success",
            scope: { kind: "basicAttack" },
            gain: [{ pool: { counter: "ladunki" }, amount: -4 }],
          },
        ],
        passive: [
          {
            kind: "damage",
            scope: { kind: "basicAttack" },
            amount: "1+1/20 SPT",
            when: [
              { kind: "poolAtLeast", pool: { counter: "ladunki" }, amount: 1 },
            ],
          },
          {
            kind: "damage",
            scope: { kind: "basicAttack" },
            amount: "1+1/20 SPT",
            when: [
              { kind: "poolAtLeast", pool: { counter: "ladunki" }, amount: 2 },
            ],
          },
          {
            kind: "damage",
            scope: { kind: "basicAttack" },
            amount: "1+1/20 SPT",
            when: [
              { kind: "poolAtLeast", pool: { counter: "ladunki" }, amount: 3 },
            ],
          },
          {
            kind: "damage",
            scope: { kind: "basicAttack" },
            amount: "1+1/20 SPT",
            when: [
              { kind: "poolAtLeast", pool: { counter: "ladunki" }, amount: 4 },
            ],
          },
        ],
      },
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:harmonia_zywiolow:znak_zywiolow",
      kind: "ability",
      name: "Znak Żywiołów",
      page: 331,
      text: "Co czwarta (4) użyta zdolność sprawia, że twój kolejny atak podstawowy (jeśli trafi) przywróci Ci 1d4 Energii.",
      combat: {
        pending: [
          {
            need: "trigger",
            note: "Co 4. użycie zdolności wzmacnia kolejny atak podstawowy. Jeśli trafi, przywraca 1d4 Energii.",
          },
        ],
      },
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:harmonia_zywiolow:zly_urok",
      kind: "ability",
      name: "Zły urok",
      page: 331,
      text: "Zamienia cel w żabę o rozmiarze odpowiadającym przemienionej istocie. Przemieniony cel może się jedynie przemieszczać z prędkością [2/-/5]. Może używać reakcji, jednak ma szansę na ich sukces zmniejszoną o 20. Nie może wykonywać akcji ofensywnych, używać zdolności czy mówić. Może wykonywać interakcje z przedmiotami, o ile nie wymagają one chwytnych dłoni. Otrzymanie obrażeń przez cel zniesie efekt przemiany.\n\nW momencie rzucenia zdolności i na koniec każdej swojej tury, cel wykonuje rzut na „Koncentrację”. Jeśli powiedzie, efekty zaklęcia zostają zniesione. Zaklęcie to działa dużo skutecznej na prostaczków (brana jest pod uwagę różnica INT rzucającego i celu, jak również poziom celu). Poniższa tabelka przedstawia zmienne i ich wpływ:\n\nJeśli zdolność użyta została poza walką na celu niespodziewającym się tego, cel wykonuje jedynie rzut wstępny na „Koncentrację”, a następnie powtarza rzut jedynie co minutę (zamiast co turę). Przez cel niespodziewający się rozumiemy taki, który nie ma obecnie powodów do niepokoju o swój dobrostan –przykładowo będzie to strażnik stojący spokojnie na nocnej warcie, ale nie gwardzista wyczekujący intruzów w czasie oblężenia.",
      combat: {},
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "przemiana",
        "Czas rzucania": "1 tura",
        Koszt: "6 Energii",
        Zasięg: "6+1/20 INT",
        "Czas działania": "2+1/10 INT minut",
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
      id: "ability:harmonia_zywiolow:pierwotne_wyladowanie",
      kind: "ability",
      name: "Pierwotne wyładowanie",
      page: 331,
      text: "Wystrzeliwujesz moc samej esencji żywiołów w wybranego wroga. Zdolność ta liczy się jako zdolność każdej księgi Żywiołu. Otrzymuje również dodatkowe efekty, w zależności od twojej bliskości z danym żywiołem [posiadasz odpowiedni talent poziomu 10-tego]:\n\n- Mistrzostwo Żywiołów: Ogień – zwiększa kostkę obrażeń do 1d12.\n\n- Mistrzostwo Żywiołów: Powietrze – zwiększa zasięg zdolności o 5 j.\n\n- Mistrzostwo Żywiołów: Ziemia – zdolność obejmuje teraz obszar 2x2 [obszarowe (2)]\n\n- Mistrzostwo Żywiołów: Woda – zdolność nakłada Spowolnienie [1,1] oraz leczy za 1d4+1 sojuszników w odległości 3 j. od celu/obszaru",
      combat: {
        pending: [
          {
            need: "custom",
            note: "Zdolność należy do wszystkich Ksiąg Żywiołów. Z Mistrzostwem Ognia kość obrażeń rośnie do 1d12.",
          },
        ],
      },
      grants: [
        {
          kind: "modifyAbility",
          abilityId: "ability:harmonia_zywiolow:pierwotne_wyladowanie",
          when: { has: "talent:szaman:10:mistrzostwo_zywiolow_powietrze" },
          ops: [{ op: "addRange", amount: 5 }],
        },
      ],
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[pocisk|keyword:pocisk]]",
        Obrażenia: "1d10+1/10 INT",
        "Czas rzucania": "1 tura",
        Koszt: "3 Energii",
        Zasięg: "10+1/20 PER",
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
      id: "ability:harmonia_zywiolow:totemiczna_synergia",
      kind: "ability",
      name: "Totemiczna Synergia",
      page: 331,
      text: "Możesz wykonać akcję typu Zdolność 2 razy na turę w przypadku, gdy obie zdolności mają przywołać Totem.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Możesz wykonać 2 akcje typu Zdolność w jednej turze, jeśli obie przywołują Totem.",
          },
        ],
      },
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:harmonia_zywiolow:duch_wilka",
      kind: "ability",
      name: "Duch Wilka",
      page: 332,
      text: "Szaman przemienia się w Ducha Wilka. W tej formie nie może rozmawiać, ani używać zdolności. Obrażenia ataków podstawowych w tej formie to 1d8 + 1/20 INT + 1/20 SPT, a zasięg ruchów to 5/7/12. W turze wejścia w tą formę, postać może wykonać pojedynczą akcję „Ruch” jako akcję darmową, która nie generuje ataków okazji. W tej formie możesz wykonywać akcję typu atak wielokrotnie w trakcie tury. Wyjście z formy Ducha Wilka zajmuje 0,5 tury [akcja „Inne”]. Będąc w formie Ducha Wilka, możesz przedłużyć jej czas działania bez wychodzenia z niej, dopłacając jedynie koszt Energii.",
      combat: {
        effect: {
          kind: "form",
          duration: { minutes: 10 },
          bonuses: [
            {
              kind: "reminder",
              note: "W formie nie możesz mówić ani używać zdolności. Darmowy Ruch bez Ataku Okazji w turze wejścia.",
            },
          ],
          exitCastTime: { turns: 0.5 },
        },
        pending: [
          {
            need: "transformation",
            note: "Bazowe obrażenia ataku 1d8 + 1/20 INT + 1/20 SPT, ruchy 5/7/12, kilka akcji Ataku na turę; przedłużenie formy tylko za koszt Energii.",
          },
        ],
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[transformacja|keyword:transformacja]]",
        "Czas rzucania": "1 tura",
        Koszt: "6 Energii",
        "Czas działania": "10 minut",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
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
      id: "ability:harmonia_zywiolow:przywolanie_zywiolaka",
      kind: "ability",
      name: "Przywołanie Żywiołaka",
      page: 332,
      text: "Prosisz Duchy Podstawowych Żywiołów (Powietrze, Woda, Ogień, Ziemia) o przybycie. Wybierasz, którego z nich chcesz wezwać. Utrzymuje się przez 10 tur (licząc od kolejnej tury Szamana, do końca ostatniej tury). Żywiołak będzie silniejszy, jeśli poznasz tajniki 3 Kręgu z danej księgi. Żywiołak wspiera Cię według twoich poleceń. Można kontrolować jednego z Żywiołaków tej zdolności na raz. Możesz odwołać przywołanego Żywiołaka [0,5 tury]. Dostępne Duchy Żywiołów to: Żywiołak Ognia, Żywiołak Powietrza, Żywiołak Wody, Żywiołak Ziemi.",
      combat: {
        pending: [
          {
            need: "summon",
            note: "1 z 4 Żywiołaków przez 10 tur od następnej tury, silniejszy z Kręgiem III; odwołanie za 0,5 tury.",
          },
        ],
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]]",
        Koszt: "6 Energii",
        "Czas rzucania": "1 Tura",
        "Czas działania": "10 tur",
        Zasięg: "3+1/20 INT",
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
          base: 3,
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
      id: "ability:harmonia_zywiolow:harmonia_zywiolakow",
      kind: "ability",
      name: "Harmonia Żywiołaków",
      page: 332,
      text: "Podwaja czas utrzymywania się wszystkich Żywiołaków. Twoje żywiołaki zyskują +6 maksymalnego Życia. Zyskujesz możliwość przywołania Żywiołaka na nieokreślony czas (do snu bądź utraty przytomności), jednak zmniejsza to maksymalną Energię o 6 przez cały czas, kiedy istota jest przywołana.",
      combat: {
        pending: [
          {
            need: "summon",
            note: "Żywiołaki mają podwójny czas i +6 maksymalnego Życia. Opcjonalne przywołanie do snu lub utraty przytomności kosztuje 6 maksymalnej Energii.",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 0,
    },
    {
      id: "ability:harmonia_zywiolow:orez_zywiolow",
      kind: "ability",
      name: "Oręż Żywiołów",
      page: 332,
      text: "Podwaja czas działania „Kruszyskalnego Oręża”, „Oręża Ognistego Języka” i „Oręż Fal Oceanów”.",
      combat: {
        pending: [
          {
            need: "modifiesOther",
            note: "Dwukrotnie dłuższe działanie Kruszyskalnego Oręża, Oręża Ognistego Języka i Oręża Fal Oceanów.",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:harmonia_zywiolow:prowokujaca_oslona",
      kind: "ability",
      name: "Prowokująca Osłona",
      page: 332,
      text: "Kiedy rzucasz na siebie „Tarczę Błyskawic”, „Tarczę Orzeźwiających Wód” lub „Tarczę Ziemi”, wszyscy wrogowie na obszarze rozbłysku wokół Ciebie objęci są efektem Prowokacji (2).",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Po rzuceniu na siebie Tarczy Błyskawic, Orzeźwiających Wód lub Ziemi nałóż Prowokację (2) na wrogów w rozbłysku.",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:harmonia_zywiolow:duch_przodkow",
      kind: "ability",
      name: "Duch Przodków",
      page: 332,
      text: "Twoja bliskość z przodkami pozwala przywoływać duchy zmarłych. Zdolność ma 2 zastosowania:\n\n- Przywrócenie – istota, która zmarła nie wcześniej niż 1 godzinę temu, ma możliwość powrotu do Życia [jeśli jej dusza jest do tego chętna] – musisz znajdować się przy ciele zmarłego. Istota powraca z 1 punktem Życia i ma karę -10 na sukces wszystkich akcji na okres kolejnej doby. Aby wykonać Przywrócenie, Szaman powinien użyć 1 Kryształu Magicznego jako katalizatora.\n\n- Wezwanie Czcigodnego Przodka – prosisz ducha zmarłej istoty o przybycie. Musisz wywołać ducha poprzez jeden z warunków: znasz jego imię, znajdujesz się blisko miejsca jego śmierci / pochówku, posiadasz przedmiot ważny dla zmarłego. Im więcej z tych warunków spełniasz, tym większa szansa, że Duch przybędzie (jednak decyzja zawsze jest w rękach Mistrza Gry, gdyż nie każdy Duch chce być wezwanym). Użycie zdolności w ten sposób wymaga zużycia 1 Pyłu Magicznego.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      requirements: [
        "SPT >= 40; Zdolność nie może zostać wykupiona za pulę PU pochodzącą ze zdolności „Moc Duchów”",
        "SPT >= 40",
      ],
      combat: {
        ways: [
          {
            id: "przywrocenie",
            label: "Przywrócenie",
            mechanics: { cost: [{ resource: "energy", amount: 8 }] },
            bonuses: [
              {
                kind: "reminder",
                note: "Zużywa 1 Kryształ Magiczny przy ciele zmarłego do 1 godziny po śmierci.",
              },
            ],
          },
          {
            id: "wezwanie",
            label: "Wezwanie Czcigodnego Przodka",
            mechanics: { cost: [{ resource: "energy", amount: 8 }] },
            bonuses: [
              {
                kind: "reminder",
                note: "Zużywa 1 Pył Magiczny; przybycie ducha ocenia Mistrz Gry.",
              },
            ],
          },
        ],
      },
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
      requirementRules: [
        null,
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
      id: "ability:harmonia_zywiolow:pocisk_zywiolow",
      kind: "ability",
      name: "Pocisk Żywiołów",
      page: 333,
      text: "Wystrzeliwujesz [[pocisk|keyword:pocisk]] z Żywiołu, z którym jesteś najbardziej związany [posiadasz odpowiedni talent poziomu 10-tego]. Jeśli jesteś związany z więcej niż 1 Żywiołem, możesz wybrać, jaki efekt wybierasz, lub wybrać efekt łączony. Zdolności liczą się jako pochodzące z księgi żywiołu zawartego w opisie. Można użyć raz na 10 tur. Każdy wybrany talent „Mistrzostwa Żywiołów” skraca czas odnowienia o 1 turę.\n\nEfekty podstawowe:\n\n- Nawał Burzy (Powietrze) – posyłasz w cel furię wichury i błyskawic. Zadajesz przy trafieniu 3d6+1/20 INT [Błyskawica] i odrzucasz trafiony cel [duży lub mniejszy] o 2d4 j.\n\n- Dziki Pirowybuch (Ogień) – posyłasz najpotężniejszą kulę Ognia. Zadaje 4d4+4+1/10 INT obrażeń [Ogień]. Za każdą 4 wyrzuconą na kości d4 w pierwotnym rzucie, dorzucasz kolejną d4. Wyniki dodatkowych kości mogą generować kolejne rzuty dodatkowymi koścmi.\n\n- Szczelina (Ziemia) – fala sejsmiczna rozchodzi się w linii o szerokości 3 j. i długości równej zasięgowi, w wybranym przez Szamana kierunku, zadając wszystkim istotom na swoim obszarze 2d8+1/20 INT obrażeń. Dodatkowo, na obszarze powstaje gruzowisko, która stanowi wyjątkowo trudny teren. Ruch na dystansie 1 j. przez gruzowisko, wymaga poświęcenia aż 3 j. normalnego ruchu.\n\n- Fala Przypływu (Woda) – zadaje wybranemu celowi 1d8+1/10 INT obrażeń [Natura] i przywraca wszystkim sojusznikom w zasięgu rozbłysku wokół niego tyle samo brakujących punktów Życia. Efekty łączone:\n\n- Furia Słoneczna (Powietrze + Ogień) – na wrogów spadają z nieba siarczyste promienie plazmy. Zadają obrażenia na obszarze (3) o wartości 2d6+6+1/20 INT [Ogień, Błyskawica]. Cele, które otrzymały obrażenia od tej zdolności otrzymują karę -2 do [[pancerza|keyword:pancerz]] do końca kolejnej tury Szamana.\n\n- Erupcja Wulkaniczna (Ogień + Ziemia) – na obszarze [5] eksploduje podłoże skalne. Wszystkie istoty na obszarze otrzymują 3d4+4 obrażeń natychmiastowych [fizyczne]. Ze szczelin w strzaskanej ziemi wylewa się Magma, pokrywając ten sam obszar. Każda istota, która zaczyna na nim turę lub przez niego przechodzi, otrzymuje 1d4+1 natychmiastowych obrażeń [[prawdziwych|keyword:prawdziwe]] [Ogień] i zostaje spowolniona [2,1]. Efekt Magmy utrzymuje się przez 5 minut [50 tur] – po tym czasie Magma stygnie i zamienia się z powrotem w kamień.\n\n- Grząskie Błota (Ziemia + Woda) – wytwarzasz na obszarze strefę błota, którego łączna powierzchnia musi być równa obszarowi 9+1/10 SPT pól. Przynajmniej 1 pole błota musi znajdować się w odległości do 1,5 j. od Szamana, a każde pole błota musi łączyć się przynajmniej z jednym innym polem błota. Każda istota przechodząca przez pole z błotem zostaje spowolniona [2,2], a jej szansa na sukces wszystkich akcji spada o 15 do początku jego kolejnej tury. Błoto utrzymuje się przez 10 minut [100 tur].\n\n- Pole Statyczne (Woda + Powietrze) – w powietrzu wokół Ciebie czuć elektryczność. Wszyscy wrogowie Szamana w promieniu równym zasięgowi zdolności otrzymują na koniec jego tury 1d4+1 obrażeń prawdziwych natychmiastowych [Błyskawica]. Efekt utrzymuje się 6 tur i przez cały czas jest wycentrowany na Szamanie.\n\n- Burza Piaskowa (Powietrze + Ziemia) – wzbijasz ogromne tumany kurzu i pyłu, które pokrywają obszar [7], zadając 2d4+1/20 INT obrażeń natychmiastowych wszystkim wrogom w zasięgu i powodując utrudnione widzenie na obszarze – wszystkie istoty w jej obrębie mogą próbować wejść w „Ukrycie”. Burza szaleje na terenie przez 3 tury – zdolność ma Efekt Powtórny (3).\n\n- Gejzer (Woda + Ogień) – z gruntu bucha wrząca woda pod ogromnym ciśnieniem. Zadaje przy trafieniu 2d10+1/10 INT [Natura] na obszarze [3], odrzucając wszystkie cele [duże lub mniejsze] poza obszar efektu zdolności. Jeśli odrzucenie jest niemożliwe, zadaje obrażenia prawdziwe.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Każdy wybrany żywioł wymaga odpowiedniego Mistrzostwa. Pocisk liczy się jako zdolność z księgi każdego z wybranych żywiołów.",
          },
        ],
        ways: [
          {
            id: "powietrze",
            label: "Nawał Burzy",
            mechanics: { cost: [{ resource: "energy", amount: 6 }] },
          },
          {
            id: "ogien",
            label: "Dziki Pirowybuch",
            mechanics: { cost: [{ resource: "energy", amount: 6 }] },
          },
          {
            id: "ziemia",
            label: "Szczelina",
            mechanics: { cost: [{ resource: "energy", amount: 6 }] },
          },
          {
            id: "woda",
            label: "Fala Przypływu",
            mechanics: { cost: [{ resource: "energy", amount: 6 }] },
          },
          {
            id: "powietrze_ogien",
            label: "Furia Słoneczna",
            mechanics: { cost: [{ resource: "energy", amount: 6 }] },
          },
          {
            id: "ogien_ziemia",
            label: "Erupcja Wulkaniczna",
            mechanics: { cost: [{ resource: "energy", amount: 6 }] },
          },
          {
            id: "ziemia_woda",
            label: "Grząskie Błota",
            mechanics: { cost: [{ resource: "energy", amount: 6 }] },
          },
          {
            id: "woda_powietrze",
            label: "Pole Statyczne",
            mechanics: { cost: [{ resource: "energy", amount: 6 }] },
          },
          {
            id: "powietrze_ziemia",
            label: "Burza Piaskowa",
            mechanics: { cost: [{ resource: "energy", amount: 6 }] },
          },
          {
            id: "woda_ogien",
            label: "Gejzer",
            mechanics: { cost: [{ resource: "energy", amount: 6 }] },
          },
        ],
      },
      grants: [
        {
          kind: "modifyAbility",
          abilityId: "ability:harmonia_zywiolow:pocisk_zywiolow",
          when: { has: "talent:szaman:10:mistrzostwo_zywiolow_powietrze" },
          ops: [{ op: "addCooldown", every: -1 }],
        },
        {
          kind: "modifyAbility",
          abilityId: "ability:harmonia_zywiolow:pocisk_zywiolow",
          when: { has: "talent:szaman:10:mistrzostwo_zywiolow_ogien" },
          ops: [{ op: "addCooldown", every: -1 }],
        },
        {
          kind: "modifyAbility",
          abilityId: "ability:harmonia_zywiolow:pocisk_zywiolow",
          when: { has: "talent:szaman:10:mistrzostwo_zywiolow_ziemia" },
          ops: [{ op: "addCooldown", every: -1 }],
        },
        {
          kind: "modifyAbility",
          abilityId: "ability:harmonia_zywiolow:pocisk_zywiolow",
          when: { has: "talent:szaman:10:mistrzostwo_zywiolow_woda" },
          ops: [{ op: "addCooldown", every: -1 }],
        },
      ],
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "[[pocisk|keyword:pocisk]] [lub [[natychmiastowe|keyword:natychmiastowe]], jeśli zaznaczono w opisie efektu]",
        "Czas rzucania": "0,5 tur",
        Koszt: "6 Energii",
        Zasięg: "10+1/20 PER",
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
          every: 10,
          unit: "turn",
        },
      },
    },
  ],
};

export default data;
