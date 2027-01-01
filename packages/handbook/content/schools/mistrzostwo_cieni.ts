import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:mistrzostwo_cieni",
    kind: "abilitySchool",
    name: "Mistrzostwo Cieni",
    page: 285,
    parentId: "class:lotr",
    text: "",
    classId: "class:lotr",
  },
  abilities: [
    {
      id: "ability:mistrzostwo_cieni:cienista_dlon",
      kind: "ability",
      name: "Cienista dłoń",
      page: 285,
      text: "Możesz użyć magii Cieni, by otworzyć niewielki portal magiczny do wybranej zacienionej lokacji w promieniu do 10 j. Łotr nie musi widzieć tej lokacji, jednak musi być świadomy jej pozycji w przestrzeni. Przykładami takich lokacji są cień pod murem, ale też m.in. wnętrze cudzej torby czy kieszeni.\n\nPrzez portal wejściowy przełożyć można tylko dłoń, na maksymalną odległość 20 cm. Po przejściu przez portal, przybiera ona formę niewidzialnej energii magicznej – nie może bezpośrednio uszkodzić lub zranić celu za portalem. Podniesione za portalem przedmioty będą dla obserwatora widoczne jako lewitujące i mogą być przesuwane powoli.\n\nPortal może pozostać otwarty maksymalnie przez 30 sekund. W tym czasie Łotr nie może się ruszać, ani wykonywać innych czynności, bez wcześniejszego wyciągnięcia ręki z portalu. Zdolności tej można użyć nie częściej niż raz na godzinę.",
      circle: 1,
      activation: "pasywna",
      fields: {
        Zasięg: "10 j.",
        Odnowienie: "raz na godzinę",
      },
      requirements: [
        "umiejętność zaawansowana Sztuka Magiczna (2), SPT + INT >= 40",
      ],
      puCost: 0,
      mechanics: {
        range: {
          base: 10,
        },
        cooldown: {
          every: 1,
          unit: "hour",
        },
      },
      requirementRules: [
        [
          {
            kind: "skill",
            skillId: "skill:sztuka_magiczna",
            rank: 2,
          },
          {
            kind: "stat",
            stats: ["SPT", "INT"],
            min: 40,
          },
        ],
      ],
    },
    {
      id: "ability:mistrzostwo_cieni:szpon_ciemnosci",
      kind: "ability",
      name: "Szpon Ciemności",
      page: 285,
      text: "Jeśli korzystasz z broni dwuręcznej do walki wręcz, twoja szansa na trafienie krytyczne rośnie o 2%, a trafienia krytyczne twoich ataków podstawowych są o 15 trudniejsze do uniknięcia/sparowania przez wroga.",
      circle: 1,
      activation: "pasywna",
      requirements: ["nie można wykupić, jeśli wykupiono „Kafar”"],
      requirementRules: [
        [
          {
            kind: "excludes",
            entryIds: ["ability:mistrzostwo_cieni:kafar"],
          },
        ],
      ],
      grants: [
        {
          kind: "derivedStat",
          stat: "criticalChance",
          amount: 2,
          when: { gear: "twoHandedMelee" },
        },
      ],
    },
    {
      id: "ability:mistrzostwo_cieni:kafar",
      kind: "ability",
      name: "Kafar",
      page: 285,
      text: "Jeśli używasz jednej broni dwuręcznej do walki wręcz, obrażenia twoich ataków podstawowych wzrastają o 1.",
      circle: 1,
      activation: "pasywna",
      requirements: ["nie można wykupić, jeśli wykupiono „Szpon Ciemności”"],
      requirementRules: [
        [
          {
            kind: "excludes",
            entryIds: ["ability:mistrzostwo_cieni:szpon_ciemnosci"],
          },
        ],
      ],
    },
    {
      id: "ability:mistrzostwo_cieni:zlowieszczy_cios",
      kind: "ability",
      name: "Złowieszczy cios",
      page: 285,
      text: "Wzmacnia kolejny atak podstawowy mocą Cienia. Przebije on część punktów pancerza celu.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie ataku",
        "Wartość Przebicia": "50% pancerza celu",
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
      id: "ability:mistrzostwo_cieni:gwiazdy_cieni",
      kind: "ability",
      name: "Gwiazdy Cieni",
      page: 285,
      text: "Rzucasz we wroga trzema shurikenami. Możesz się przemieszczać w czasie rzucania o 2+1/10 AGY j. (generuje Ataki Okazji).",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], grad (3), [[translokacja|keyword:translokacja]]",
        Obrażenia: "1d6+1/20 PER [Cień]",
        Koszt: "1 Energii",
        Zasięg: "6+1/20 PER",
        "Czas rzucania": "1 tura",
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
      id: "ability:mistrzostwo_cieni:cios_w_plecy",
      kind: "ability",
      name: "Cios w plecy",
      page: 285,
      text: "Pierwszy atak podstawowy po wyjściu z Ukrycia, zadaje dodatkowo 1+1/20 WS obrażeń. Efektu można użyć przez maksymalnie 2 tury od wyjścia z Ukrycia.",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:mistrzostwo_cieni:znikniecie",
      kind: "ability",
      name: "Zniknięcie",
      page: 285,
      text: "Znikasz wśród Cieni. Wchodzisz w Ukrycie magiczne. Musisz znajdować się przynajmniej 2 j. od wroga. Ukrycie to utrzymuje się maksymalnie przez 30 minut.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "0,5 tury",
        Koszt: "2 Energii",
        Szansa: "Ukrycie + 10",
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
      id: "ability:mistrzostwo_cieni:mroczne_serce",
      kind: "ability",
      name: "Mroczne Serce",
      page: 285,
      text: "Zwiększa szansę na sukces akcji „Ukrycie” o 5. Kiedy postać rozpoczyna turę w Ukryciu, regeneruje 1 punkt Energii.",
      circle: 2,
      activation: "pasywna",
      grants: [{ kind: "skillChance", skillId: "skill:ukrycie", amount: 5 }],
    },
    {
      id: "ability:mistrzostwo_cieni:kombinacja",
      kind: "ability",
      name: "Kombinacja",
      page: 285,
      text: "Co trzecia użyta przez Ciebie zdolność z kosztem Energii (w ciągu maksymalnie minuty), ma ten koszt obniżony o 3 punkty.",
      circle: 2,
      activation: "pasywna",
      requirements: [
        "nie można wykupić, jeśli wykupiono „Zabójcza Kombinacja”",
      ],
      requirementRules: [
        [
          {
            kind: "excludes",
            entryIds: ["ability:mistrzostwo_cieni:zabojcza_kombinacja"],
          },
        ],
      ],
    },
    {
      id: "ability:mistrzostwo_cieni:zabojcza_kombinacja",
      kind: "ability",
      name: "Zabójcza Kombinacja",
      page: 286,
      text: "Na koniec każdej tury, w której udało Ci się użyć zdolności aktywnej oraz zadać obrażenia, otrzymujesz ładunek „Zabójczej Kombinacji”, maksymalnie do 4. Możesz użyć 2 ładunki, by zmniejszyć koszt następnej zdolności o 4 Energii.\n\nDodatkowo, przy odblokowaniu Kręgu III, otrzymujesz dostęp do potężnych zdolności wykorzystujących ładunki „Zabójczej Kombinacji”.",
      circle: 2,
      activation: "pasywna",
      requirements: ["nie można wykupić, jeśli wykupiono „Kombinacja”"],
      requirementRules: [
        [
          {
            kind: "excludes",
            entryIds: ["ability:mistrzostwo_cieni:kombinacja"],
          },
        ],
      ],
    },
    {
      id: "ability:mistrzostwo_cieni:szybki_i_ciemny",
      kind: "ability",
      name: "Szybki i Ciemny",
      page: 286,
      text: "Zwiększa Szybkość Łotra o 3. Zwiększa zasięg ruchów podczas przebywania w Ukryciu o +1/+1/+2.",
      circle: 2,
      activation: "pasywna",
      grants: [
        { kind: "speed", amount: 3 },
        {
          kind: "movement",
          movement: 1,
          charge: 1,
          run: 2,
          when: { situation: "hidden" },
        },
      ],
    },
    {
      id: "ability:mistrzostwo_cieni:wachlarz_ostrzy",
      kind: "ability",
      name: "Wachlarz Ostrzy",
      page: 286,
      text: "Ciskasz ostrzami zrodzonymi z Cieni w obszar 1x3 j., z centrum na polu przyległym do łotra, zadając obrażenia wszystkim obecnym tam celom. Zadanie obrażeń co najmniej dwóm wrogom refunduje koszt Energii tej zdolności.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[pocisk|keyword:pocisk]]",
        Obrażenia: "1d8+1/10 PER [Cień]",
        Zasięg: "3 j.",
        "Czas rzucania": "0,5 tury",
        Koszt: "4 Energii",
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
          base: 3,
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:mistrzostwo_cieni:cieniste_rozprucie",
      kind: "ability",
      name: "Cieniste Rozprucie",
      page: 286,
      text: "Wykonujesz potężne cięcie, przepełnione energią cieni. Wyzwolona energia po skutecznym ataku daje ci [[Osłonę|keyword:oslona]], jeśli przeciwnik straci przytomność, albo zadaje Ci obrażenia [[prawdziwe|keyword:prawdziwe]], jeśli tak się nie stanie.",
      circle: 3,
      activation: "aktywna",
      requirements: ["zdolność „Zabójcza Kombinacja”"],
      puCost: 0,
      fields: {
        Typ: "uderzenie, [[osłona|keyword:oslona]], [[prawdziwe|keyword:prawdziwe]]",
        "Obrażenia (uderzenie)": "2d10+1/10 SPT [Cień]",
        "Osłona/obrażenia prawdziwe": "1d8 +1/20 SPT [Cień]",
        "Czas rzucania": "darmowe",
        Koszt: "4 Energii, 4 ładunki Zabójczej Kombinacji",
        Szansa: "WS+MBB+5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
          {
            resource: "comboPoints",
            amount: 4,
          },
        ],
        castTime: {
          free: true,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:mistrzostwo_cieni:zabojcza_kombinacja"],
          },
        ],
      ],
    },
    {
      id: "ability:mistrzostwo_cieni:kradziez_cienia",
      kind: "ability",
      name: "Kradzież Cienia",
      page: 286,
      text: "Znikasz z obecnego miejsca i chowasz się w cieniu swojego przeciwnika, odsłaniając jego słabe punkty, powodując zmniejszenie jego pancerza o 50%, szanse na trafienie go zwiększają się o 10, a szansa na trafienie krytyczne wobec niego zwiększona jest o 5 do początku twojej następnej tury. Można użyć tylko z ukrycia.\n\nW czasie trwania efektu nie możesz wykonywać akcji, ale nie możesz być również celem akcji (dalej możesz otrzymać obrażenia obszarowe) i nieprzerwanie znajdujesz się w Ukryciu. Na początku twojej następnej tury, wyskakujesz z cienia pojawiając się na wybranym polu obok celu, wyprowadzając pewny atak podstawowy, który zada pewne obrażenia krytyczne.",
      circle: 3,
      activation: "aktywna",
      requirements: ["zdolność „Zabójcza Kombinacja”"],
      puCost: 0,
      fields: {
        Typ: "[[translokacja|keyword:translokacja]], uderzenie, [[klątwa|keyword:klatwa_x]] (1)",
        "Czas rzucania": "1 tura",
        Obrażenia: "obrażenia ataku podstawowego (150%)",
        Koszt: "2 Energii, 4 ładunki Zabójczej Kombinacji",
        Zasięg: "8+1/20 PER",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
          {
            resource: "comboPoints",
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
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:mistrzostwo_cieni:zabojcza_kombinacja"],
          },
        ],
      ],
    },
    {
      id: "ability:mistrzostwo_cieni:ostrze_nocy",
      kind: "ability",
      name: "Ostrze Nocy",
      page: 286,
      text: "Wzmacnia kolejny atak podstawowy mocą Cienia. Przebije on część punktów pancerza celu i nałoży na cel [[klątwę|keyword:klatwa_x]], która pochłonie 4+1/10 SPT leczenia, które cel ma przyjąć. Klątwa utrzymuje się do początku kolejnej tury łotra lub do momentu, kiedy pochłonie odpowiednią wartość leczenia.\n\nNie można wzmocnić jednego ataku tą zdolnością oraz „Złowieszczym Ciosem”.",
      circle: 3,
      activation: "aktywna",
      requirements: ["zdolność „Złowieszczy Cios”"],
      puCost: 0,
      fields: {
        Typ: "wzmocnienie ataku",
        "Wartość Przebicia": "50% pancerza celu",
        "Czas rzucania": "darmowe",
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
          free: true,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:mistrzostwo_cieni:zlowieszczy_cios"],
          },
        ],
      ],
    },
    {
      id: "ability:mistrzostwo_cieni:oczy_ciemnosci",
      kind: "ability",
      name: "Oczy Ciemności",
      page: 287,
      text: "Pozwala na dostosowanie oczu postaci do widzenia w absolutnej ciemności. Przez kolejne 10 minut, możesz widzieć w ciemności tak samo dobrze jak za dnia. Możesz odwołać zdolność jako akcja darmowa.",
      circle: 3,
      activation: "aktywna",
      puCost: 0,
      fields: {
        Typ: "wzmocnienie",
        Koszt: "1 Energii, wstrzymuje bazową regenerację Energii",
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
      id: "ability:mistrzostwo_cieni:przejscie_przez_cienie",
      kind: "ability",
      name: "Przejście przez Cienie",
      page: 287,
      text: "Przemieszczasz się wśród Cieni. Możesz przenikać przez istoty na swojej drodze. Otrzymują one [[prawdziwe|keyword:prawdziwe]] obrażenia niemożliwe do uniknięcia. Opuszczenie strefy kontroli wroga nie generuje ataków okazji.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "[[translokacja|keyword:translokacja]], [[prawdziwe|keyword:prawdziwe]]",
        Obrażenia: "1d6+1/20 PER [Cień]",
        Zasięg: "3+1/20 SPT",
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
          base: 3,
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
      id: "ability:mistrzostwo_cieni:taniec_cieni",
      kind: "ability",
      name: "Taniec Cieni",
      grants: [
        {
          kind: "derivedStat",
          stat: "blockChance",
          amount: 15,
          more: 15,
          when: { active: "ability:mistrzostwo_cieni:taniec_cieni" },
        },
      ],
      page: 287,
      text: "Otaczasz się cieniami, które rozmywają twój obraz. Zyskujesz 15% szansy na blok nadchodzących obrażeń, a wszystkie twoje akcje ofensywne są o 15 trudniejsze do uniknięcia. Ciosy wzmocnione „Ostrzem Nocy” zadają w tym okresie +1/10 SPT obrażeń. Można użyć raz na godzinę.",
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "wzmocnienie Blok: +15%",
        "Czas działania": "3 tury",
        Koszt: "3 Energii, 1 Punkt Przygotowania",
        "Czas rzucania": "darmowe",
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
        castTime: {
          free: true,
        },
        cooldown: {
          every: 1,
          unit: "hour",
        },
      },
    },
    {
      id: "ability:mistrzostwo_cieni:kolekcjoner_kosci",
      kind: "ability",
      name: "Kolekcjoner Kości",
      page: 287,
      text: "Mistrz Cieni kolekcjonuje kości swoich wrogów. Czerpie on siłę z pozostałości duszy ofiary. Otrzymuje on 1/10 najwyższej statystyki zmarłej ofiary. Może czerpać siłę jednocześnie z maksymalnie 5 kości. Do oceny statystyki potrzebny jest Mistycyzm (2). Łotr musiał brać udział w zabójstwie.",
      circle: 3,
      activation: "pasywna",
      puCost: 3,
    },
    {
      id: "ability:mistrzostwo_cieni:znak_zniwiarza",
      kind: "ability",
      name: "Znak Żniwiarza",
      page: 287,
      text: "Oznaczasz cel upiornym piętnem Mrocznej Energii. Obrażenia od kolejnego ataku podstawowego lub strzału podstawowego Łotra są zwiększone do 150% [całość liczy się jako obrażenia od Cienia].\n\nMożna użyć z ukrycia bez jego przerwania. Nie inicjalizuje walki. Znak utrzymuje się na celu przez 2 tury (licząc od kolejnej tury Łotra, do końca ostatniej tury).",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "[[natychmiastowa|keyword:natychmiastowe]], [[klątwa|keyword:klatwa_x]]",
        Koszt: "3 Energii",
        "Czas rzucania": "0,5 tury",
        Zasięg: "5+1/20 PER",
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
          base: 5,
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
  ],
};

export default data;
