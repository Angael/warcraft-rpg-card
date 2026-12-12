import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:ochrona",
    kind: "abilitySchool",
    name: "Ochrona",
    page: 264,
    classId: "class:paladyn",
    text: "",
  },
  abilities: [
    {
      id: "ability:ochrona:charyzmatyczna_osobowosc",
      kind: "ability",
      name: "Charyzmatyczna Osobowość",
      page: 264,
      text: "Jeśli nie zdasz testu na „Blefowanie”, możesz przerzucić rzut bez używania Punktu Przeznaczenia. Efekt może wystąpić nie częściej niż raz na godzinę.",
      circle: 1,
      activation: "pasywna",
      puCost: 0,
      requirements: ["CHA >= 30"],
      combat: {
        pending: [
          {
            need: "custom",
            note: "Raz na godzinę możesz przerzucić nieudany test Blefowania bez Punktu Przeznaczenia.",
          },
        ],
      },
      requirementRules: [
        [
          {
            kind: "stat",
            stats: ["CHA"],
            min: 30,
          },
        ],
      ],
    },
    {
      id: "ability:ochrona:doskok",
      kind: "ability",
      name: "Doskok",
      page: 264,
      text: "Możesz wykonać akcję „Szarża” do sprzymierzeńca. Zamiast atakować go, dajesz mu dodatkową akcję reakcji do początku jego kolejnej tury. Akcja ma 91% szansy na sukces. Istnieje 50% szansy na refundację 0,5 tury.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Szarża do sojusznika ma 91% szansy sukcesu. Zamiast ataku daje mu reakcję do początku jego tury. 50% szansy na zwrot 0,5 tury.",
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:ochrona:modlitwa_obroncy",
      kind: "ability",
      name: "Modlitwa Obrońcy",
      page: 264,
      text: "Nakłada na ciebie efekt „Wiernego Obrońcy”. Kiedy następnym razem otrzymasz obrażenia, efekt ten zniknie i uleczy Cię. Zdolność można użyć tylko na sobie. Efekt nie kumuluje się. Można użyć raz na turę.",
      combat: {
        effect: {
          kind: "buff",
          triggers: [{ on: "damageTaken", endsEffect: true }],
          bonuses: [],
          noManualExit: true,
        },
        pending: [
          {
            need: "trigger",
            note: "Przy następnych obrażeniach Wierny Obrońca przywraca 1d6+1/15 STA Życia.",
          },
        ],
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe",
        "Wartość leczenia": "1d6+1/15 STA",
        "Czas rzucania": "darmowe",
        Koszt: "5 Energii",
        Szansa: "UM+15",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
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
      id: "ability:ochrona:obronca_ucisnionych",
      kind: "ability",
      name: "Obrońca Uciśnionych",
      page: 264,
      text: "Paladyn otacza się blaskiem sprawiedliwości i męczeństwa. Wszyscy wrogowie zostają sprowokowani na 3 tury (z karą do testu o wartości -10) lub do momentu opuszczenia przez którąś ze stron zwarcia. Można podjąć próbę użycia zdolności maksymalnie 1 raz na turę.",
      combat: {},
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, rozbłysk, prowokacja (3)",
        "Czas rzucania": "darmowe",
        Koszt: "3 Energii",
        Szansa: "UM + 10",
      },
      mechanicsCurated: {
        cooldown: {
          every: 1,
          unit: "turn",
        },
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
      id: "ability:ochrona:podstawy_obrony",
      kind: "ability",
      name: "Podstawy obrony",
      page: 264,
      text: "Umożliwia postaci prawidłowe korzystanie z tarczy.",
      combat: {},
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:ochrona:przelamanie_ochrony",
      kind: "ability",
      name: "Przełamanie Ochrony",
      page: 264,
      text: "Wzmacniasz swój kolejny atak podstawowy. Będzie on o 10+1/5 SPT trudniejszy do zablokowania (blok, unik, parada i inne akcje reakcji). Porażka w rzucie na sukces zabiera cały koszt Energii.",
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 2 },
          consumedBy: { kind: "basicAttack" },
          bonuses: [
            {
              kind: "reminder",
              note: "Kolejny atak podstawowy jest o 10+1/5 SPT trudniejszy do zatrzymania reakcją.",
            },
          ],
        },
        onFail: "fullCost",
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie ataku",
        "Czas rzucania": "darmowa",
        Koszt: "2 Energii",
        Szansa: "UM + 20",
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
      id: "ability:ochrona:swiatlo_mnie_broni",
      kind: "ability",
      name: "„Światło Mnie Broni!”",
      page: 264,
      text: "Zapewnia +1 odporności na magię.",
      combat: {
        pending: [{ need: "passive", note: "+1 do Odporności na Magię." }],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:ochrona:tarcza_swiatlosci",
      kind: "ability",
      name: "Tarcza Światłości",
      page: 264,
      text: "Rzucasz swoją tarczą w wybranego wroga. Tarcza wiedziona mocą Światłości powraca po chwili do twojej ręki.",
      combat: {
        passive: [{ kind: "reminder", note: "Wymaga tarczy na wyposażeniu." }],
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "pocisk",
        Obrażenia: "1d8+1/20 SPT [Moc Święta]",
        "Czas rzucania": "1 tura",
        Zasięg: "5+1/20 SPT",
        Koszt: "2 Energii (wymaga posiadania tarczy na wyposażeniu)",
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
          base: 5,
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
      id: "ability:ochrona:ustapienie_przed_prawda",
      kind: "ability",
      name: "Ustąpienie przed Prawdą",
      page: 264,
      text: "Akcja „Szarży” zakończona sukcesem, powoduje odepchnięcie wroga do tyłu o 1d3 j. (cel musi być duży albo mniejszy).",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Udana Szarża odpycha dużego lub mniejszego wroga o 1d3 j.",
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:ochrona:blogoslawienstwo_wolnosci",
      kind: "ability",
      name: "Błogosławieństwo Wolności",
      page: 265,
      text: "Znosisz z wybranego celu [nie siebie] większość efektów kontroli tłumu [[[ogłuszenie|keyword:ogluszenie_x]], [[spowolnienie|keyword:spowolnienie_x_y]], [[strach|keyword:strach_x]], [[wyciszenie|keyword:wyciszenie_x]], [[spętanie|keyword:spetanie]]]. Dodatkowo cel ten otrzymuje odporność na te efekty do końca kolejnej tury Paladyna. Jeśli zdjęto z powodzeniem choć jeden negatywny efekt, cel otrzymuje również +10 bonusu szansy na reakcje na ów okres, jak również zostaje uzdrowiony o 1d4+1/20 CHA punktów Życia.",
      combat: {},
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "0,5 tury",
        Koszt: "2 Energii",
        Szansa: "UM + 15",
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
      id: "ability:ochrona:dar_krolow",
      kind: "ability",
      name: "Dar Królów",
      page: 265,
      text: "Na początku walki wybierasz jednego ze swoich sprzymierzeńców (nie siebie). Zapewniasz mu bonus +5 do wszystkich cech. Utrata przytomności przez Paladyna przerywa efekt. Po odzyskaniu przytomności, Paladyn może (jako akcję darmową) ponownie wybrać cel tej zdolności.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Na początku walki wybierz sojusznika z premią +5 do wszystkich cech. Po utracie i odzyskaniu przytomności możesz wybrać ponownie za darmo.",
          },
        ],
      },
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:ochrona:konsekracja",
      kind: "ability",
      name: "Konsekracja",
      page: 265,
      text: "Zadajesz [[prawdziwe|keyword:prawdziwe]] obrażenia wszystkim wrogom na obszarze.",
      combat: {},
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, obszarowe (4), efekt powtórny (2), [[prawdziwe|keyword:prawdziwe]]",
        Obrażenia: "1d4+1/20 SPT [Moc Święta]",
        "Czas rzucania": "1 tura",
        Zasięg: "4+1/20 PER",
        Koszt: "5 Energii",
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
          base: 4,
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
      id: "ability:ochrona:mlot_prawosci",
      kind: "ability",
      name: "Młot Prawości",
      page: 265,
      text: "Wyprowadzasz we wroga uderzenie swoją bronią wzmocnioną Światłem. Zadaje celowi obrażenia. Jeśli cel otrzymał w przeciągu 2 ostatnich tur Paladyna obrażenia od Konsekracji, uderzenie to wyzwala dodatkową falę, która zadaje obrażenia [[prawdziwe|keyword:prawdziwe]] [natychmiastowe] wszystkim celom w stożku (obejmującym cel uderzenia) i sprawia, że muszą zdać test na „Koncentrację” albo zostaną wyciszeni. Dla określenia typu wykonywanej akcji jest to „uderzenie”. Można użyć nie częściej niż raz na 3 tury.",
      combat: {},
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "uderzenie, natychmiastowe, stożek, [[prawdziwe|keyword:prawdziwe]], [[wyciszenie|keyword:wyciszenie_x]] (1)",
        "Obrażenia [uderzenie]": "1d8+1/15 CHA [fizyczne]",
        "Obrażenia [stożek]":
          "1d6+1/20 SPT [[[prawdziwe|keyword:prawdziwe]]] [Moc Święta]",
        "Czas rzucania": "0,5 tury",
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
        cooldown: {
          every: 3,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:ochrona:niezachwiana_wiara",
      kind: "ability",
      name: "Niezachwiana Wiara",
      page: 265,
      text: "Umacniasz swój pancerz przy pomocy Świętego Światła. Twój pancerz rośnie na okres 2+1/15 SPT tur.",
      combat: {
        effect: { kind: "buff", bonuses: [] },
        pending: [
          { need: "buff", note: "+1/20 CHA do Pancerza przez 2+1/15 SPT tur." },
        ],
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie",
        "Wartość pancerza": "1/20 CHA",
        "Czas rzucania": "0,5 tury",
        Koszt: "3 Energii",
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
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ochrona:niezachwiany_obronca",
      kind: "ability",
      name: "Niezachwiany obrońca",
      page: 265,
      text: "Jeżeli nie wykonałeś w turze żadnej akcji typu „ruch”, „szarża”, „bieg” lub zdolności typu „translokacja”, otrzymujesz ładunek „Niezachwianego obrońcy”. Kiedy zbierzesz 3 ładunki możesz je zużyć, by sprawić, że do początku kolejnej tury ty i sojusznicy przebywający w promieniu do 1,5 j. wokół Ciebie otrzymali +2 Pancerza. Jeśli sojusznik przestanie być z tobą w zwarciu, traci ten efekt.",
      combat: {
        counters: [{ id: "obronca", name: "Niezachwiany obrońca" }],
        triggers: [
          {
            on: "turnEnd",
            when: [
              {
                kind: "judged",
                note: "W tej turze bez Ruchu, Szarży, Biegu i translokacji.",
              },
            ],
            gain: [{ pool: { counter: "obronca" }, amount: 1 }],
          },
        ],
        effect: {
          kind: "buff",
          duration: { turns: 1 },
          bonuses: [
            { kind: "stat", grant: { kind: "armor", amount: 2 } },
            {
              kind: "reminder",
              note: "Sojusznicy do 1,5 j. także zyskują +2 Pancerza, dopóki pozostają w zwarciu z tobą.",
            },
          ],
        },
        pending: [
          {
            need: "counter",
            note: "Aktywacja premii do Pancerza kosztuje 3 ładunki Niezachwianego obrońcy.",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:ochrona:wiekszy_dar_krolow",
      kind: "ability",
      name: "Większy Dar Królów",
      page: 265,
      text: "Kiedy wybierasz cel „Daru Królów”, możesz wybrać jeden z efektów poniżej:\n\n-  Dar Ocalenia: jeśli wartość punktów Życia celu ma spaść poniżej 0, aktywuje się osłona o wartości 4d4+4 Życia, która przyjmie obrażenia w pierwszej kolejności. Osłona utrzymuje się do początku tury celu. Efekt może aktywować się nie częściej niż raz na 10 tur.\n-  Dar Mądrości: kiedy Paladyn otrzymuje z rąk wroga obrażenia, cel „Daru Królów” regeneruje 1 punkt Energii [maksymalnie 1 punkt Energii na turę].\n-  Dar Mocy: cel zadaje obrażenia zwiększone o +1 względem Nieumarłych, Demonów i Istot Pustki.",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
      requirements: ["zdolność „Dar Królów”"],
      combat: {
        ways: [
          { id: "ocalenie", label: "Dar Ocalenia" },
          { id: "madrosc", label: "Dar Mądrości" },
          { id: "moc", label: "Dar Mocy" },
        ],
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:ochrona:dar_krolow"],
          },
        ],
      ],
    },
    {
      id: "ability:ochrona:niezlamany_duch",
      kind: "ability",
      name: "Niezłamany Duch",
      page: 266,
      text: "Święty wojownik całkowicie powierza swój los Światłości. Nie boi się już niczego. Automatycznie zdaje wszystkie testy na [[Strach|keyword:strach_x]]. Dodatkowo kiedy twoje Życie ma spaść do 0 lub poniżej, przytomność tracisz dopiero na koniec twojej następnej tury (o ile nie zostałeś uzdrowiony). Efekt może się aktywować raz na godzinę.",
      combat: {
        passive: [
          { kind: "reminder", note: "Automatycznie zdajesz testy na Strach." },
        ],
        pending: [
          {
            need: "trigger",
            note: "Raz na godzinę przy spadku Życia do 0 lub niżej tracisz przytomność dopiero na koniec następnej tury, o ile nie nastąpi leczenie.",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:ochrona:ochrona_przed_falszywymi_bogami",
      kind: "ability",
      name: "Ochrona przed fałszywymi bogami",
      page: 266,
      text: "### Pasywna\n\nPodnosi Odporność na Magię celu „Daru Królów” o 1.\n\n### Aktywna\n\nDaje Paladynowi oraz wszystkim wybranym celom na obszarze, znaczącą odporność na wrogie zaklęcia. Wartość Odporności na Magię zostaje zwiększona o 10+1/2 CHA do końca następnej tury Paladyna. Można użyć raz na godzinę.",
      circle: 3,
      activation: "pasywna/aktywna",
      puCost: 3,
      requirements: [
        "zdolności „Światło Mnie Broni!”",
        "„Dar Królów”",
        "STA + CHA >= 75",
      ],
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Cel Daru Królów zyskuje +1 Odporności na Magię.",
          },
        ],
        effect: {
          kind: "buff",
          duration: { turns: 2 },
          bonuses: [
            {
              kind: "reminder",
              note: "Premia obejmuje też wybrane cele w obszarze.",
            },
          ],
        },
        pending: [
          {
            need: "buff",
            note: "Aktywacja zwiększa Odporność na Magię o 10+1/2 CHA.",
          },
        ],
      },
      fields: {
        Typ: "natychmiastowe, obszarowe (4)",
        "Czas rzucania": "0,5 tury",
        Koszt: "5 Energii",
        Zasięg: "4+1/10 CHA",
        Szansa: "UM – 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
          },
        ],
        range: {
          base: 4,
          scale: {
            characteristic: "CHA",
            add: 1,
            per: 10,
          },
        },
        castTime: {
          turns: 0.5,
        },
        cooldown: {
          every: 1,
          unit: "hour",
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:ochrona:swiatlo_mnie_broni"],
          },
        ],
        [
          {
            kind: "owns",
            entryIds: ["ability:ochrona:dar_krolow"],
          },
        ],
        [
          {
            kind: "stat",
            stats: ["STA", "CHA"],
            min: 75,
          },
        ],
      ],
    },
    {
      id: "ability:ochrona:swiety_cel_tyra",
      kind: "ability",
      name: "Święty Cel Tyra",
      page: 266,
      text: "Wybierasz sprzymierzony cel, w którego dobro wierzysz. Ilekroć otrzyma on obrażenia, zyskujesz 1 ładunek „Obrońcy Niewinnych”. Ilekroć cel zdolności zada obrażenia, tracisz wszystkie ładunki „Obrońcy Niewinnych”.",
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      requirements: [
        "„Nauki Miłosierdzia”, umiejętność podstawowa „Mistycyzm (3)”",
      ],
      combat: {
        counters: [{ id: "obronca_niewinnych", name: "Obrońca Niewinnych" }],
        effect: {
          kind: "buff",
          bonuses: [
            {
              kind: "reminder",
              note: "Dodaj 1 ładunek, gdy wybrany sojusznik otrzyma obrażenia. Gdy zada obrażenia, usuń wszystkie ładunki.",
            },
          ],
        },
        pending: [{ need: "buff", note: "Święty Cel Tyra trwa 1/5 CHA tur." }],
      },
      fields: {
        Typ: "natychmiastowe, wzmocnienie",
        "Czas rzucania": "0,5 tury",
        "Czas działania": "1/5 CHA tur",
        Koszt: "4 Energii",
        Zasięg: "10+1/10 CHA",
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
          scale: {
            characteristic: "CHA",
            add: 1,
            per: 10,
          },
        },
        castTime: {
          turns: 0.5,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:swiatlo:nauki_milosierdzia"],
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
      id: "ability:ochrona:uswiecony_grunt",
      kind: "ability",
      name: "Uświęcony Grunt",
      page: 266,
      text: "Zdolność „Konsekracja” tworzy na swoim obszarze strefę uświęconego gruntu, która utrzymuje się przez 2 kolejne tury Paladyna. Kiedy Paladyn znajduje się w tej strefie, otrzymuje +1 Odporności na Magię i +3% szansy na „blok” (jeśli korzysta z tarczy). Obszar objęty „Konsekracją” liczy się jako trudny teren dla Demonów, Nieumarłych i Istot Pustki.\n\n### Awanse (3)\n\nkiedy postać znajduje się na obszarze „Uświęconego Gruntu”, wykonany z sukcesem „blok” skraca czas następnego użycia (w tej lub następnej turze) „Niezachwianej Wiary”, „Ciosu Krzyżowca” lub „Świętego Światła” o 0,5 tury (efekt ten może aktywować się nie częściej niż raz na turę).\n\n### Awanse (5)\n\nzwiększa obszar zdolności Konsekracja do obszarowe (5). Obszar objęty „Konsekracją” staje się dla Demonów, Nieumarłych i Istoty Pustki wyjątkowo trudnym terenem (ruch na dystansie 1 j. wymaga poświęcenia 3 j. ruchu).\n\n### Awanse (7)\n\npozostawiona na obszarze „Uświęconego Gruntu” święta energia wywołuje świetliste wyładowania. Na początku każdej tury, którą Paladyn rozpoczyna na obszarze „Uświęconego Gruntu”, może on wytworzyć 2 impulsy energii, które zadadzą 2 wybranym celom w obszarze 1d4+1 obrażeń [[prawdziwych|keyword:prawdziwe]] [Moc Święta] – jeśli celem jest sojusznik (nie Nieumarły, nie Demon, nie Istota Pustki) może zostać zamiast tego uzdrowiona o tożsamą wartość.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
      requirements: ["„Konsekracja”, „Światło Mnie Broni!”"],
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Na Uświęconym Gruncie przez 2 kolejne tury masz +1 Odporności na Magię i z tarczą +3% do Bloku. Dla Demonów, Nieumarłych i Istot Pustki to trudny teren.",
          },
          {
            kind: "reminder",
            note: "Od 3 awansów raz na turę po Bloku w strefie skróć o 0,5 tury następne użycie Niezachwianej Wiary, Ciosu Krzyżowca lub Świętego Światła w tej lub następnej turze.",
          },
          {
            kind: "reminder",
            note: "Od 5 awansów obszar (5), przejście 1 j. kosztuje te istoty 3 j. ruchu. Od 7 awansów na początku tury w strefie możesz wywołać 2 impulsy po 1d4+1 obrażeń prawdziwych lub leczenia.",
          },
        ],
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: [
              "ability:ochrona:konsekracja",
              "ability:ochrona:swiatlo_mnie_broni",
            ],
          },
        ],
      ],
    },
    {
      id: "ability:ochrona:wieksza_modlitwa_obroncy",
      kind: "ability",
      name: "Większa Modlitwa Obrońcy",
      page: 266,
      text: "Niezachwiana wola Paladyna czyni z niego doskonałego obrońcę i wzór wytrwałości, nawet w obliczu ran. Zmniejsza koszt „Modlitwy Obrońcy” do 4 punktów Energii.\n\n### Awanse (4)\n\nZwiększa wartość uzdrowienia z „Modlitwy Obrońcy” do 1d8+1/15 STA.\n\n### Awanse (8)\n\nZwiększa wartość uzdrowienia z „Modlitwy Obrońcy” do 1d10+1/15 STA.",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
      requirements: [
        "„Modlitwa Obrońcy”",
        "„[[Koncentracja|skill:koncentracja]] (2)",
      ],
      combat: {
        pending: [
          {
            need: "modifiesOther",
            note: "Modlitwa Obrońcy leczy po 4 awansach 1d8+1/15 STA, po 8 awansach 1d10+1/15 STA.",
          },
        ],
      },
      grants: [
        {
          kind: "modifyAbility",
          abilityId: "ability:ochrona:modlitwa_obroncy",
          ops: [{ op: "setCost", resource: "energy", amount: 4 }],
        },
      ],
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:ochrona:modlitwa_obroncy"],
          },
        ],
        null,
      ],
    },
    {
      id: "ability:ochrona:ulepszona_tarcza_swiatlosci",
      kind: "ability",
      name: "Ulepszona Tarcza Światłości",
      page: 267,
      text: "Zwiększa obrażenia „Tarczy Światłości” o +1/20 CHA. „Tarcza Światłości” może odbić się w dodatkowy cel za każde 2 nadliczbowe stopnie sukcesu. Może się odbić się maksymalnie do dwóch dodatkowych celów. Tarcza nie może wielokrotnie uderzyć w ten sam cel.\n\n### Awanse (4)\n\nraz na 8 tur możesz użyć „Tarczy Światłości” jako akcji darmowej. Każda wykonana z sukcesem w obszarze „Uświęconego Gruntu” reakcja „Parada”, „Wytrzymałość” lub „Blok” skraca ten czas o 1 turę.",
      combat: {
        passive: [
          {
            kind: "damage",
            scope: {
              kind: "ability",
              abilityId: "ability:ochrona:tarcza_swiatlosci",
            },
            amount: "1/20 CHA",
          },
          {
            kind: "reminder",
            note: "Tarcza Światłości odbija się w dodatkowy cel za każde 2 nadliczbowe stopnie sukcesu, maksymalnie w 2 różne cele.",
          },
        ],
        pending: [
          {
            need: "modifiesOther",
            note: "Po 4 awansach darmowa Tarcza Światłości raz na 8 tur. Udana Parada, Wytrzymałość lub Blok na Uświęconym Gruncie skraca odnowienie o 1 turę.",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
  ],
};

export default data;
