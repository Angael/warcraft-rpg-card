import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:powietrze",
    kind: "abilitySchool",
    name: "Powietrze",
    page: 334,
    parentId: "class:szaman",
    text: "",
    classId: "class:szaman",
  },
  abilities: [
    {
      id: "ability:powietrze:kontrola_wiatru",
      kind: "ability",
      name: "Kontrola Wiatru",
      page: 334,
      text: "Zyskujesz możliwość wpływania poprzez Moc Duchów na otaczające Cię powietrze. Możesz używać tej zdolności na poniższe sposoby:\n- Możesz stworzyć podmuch wiatru zdolny do poniesienia ze sobą obiektu o masie do 1 kilograma, lub przewrócenia obiektu o masie o 10 kilogramów. Podmuch może zatrzasnąć lub otworzyć drzwi, zgasić pochodnie lub zerwać część liści z drzewa.\n- Możesz wywołać wicher, który odepchnie wybraną przez Ciebie istotę o 1 jednostkę [metr]. Jest to efekt typu [[pocisk|keyword:pocisk]], a więc można go unikać.\n- Możesz osłabiać istniejący wiatr niemagiczny lub zmienić delikatnie jego trasę.",
      circle: 1,
      activation: "aktywna",
      fields: {
        "Czas rzucania": "1 tura",
        Koszt: "1 Energii",
        Zasięg: "10",
        Szansa: "pewna",
      },
      puCost: 0,
      requirements: ["umiejętność zaawansowana Sztuka Magiczna (2)"],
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
            rank: 2,
          },
        ],
      ],
    },
    {
      id: "ability:powietrze:pocisk_blyskawic",
      kind: "ability",
      name: "Pocisk Błyskawic",
      page: 334,
      text: "Wytwarzasz z otaczającego Cię powietrza [[pocisk|keyword:pocisk]] wysokiego napięcia, który zadaje obrażenia pojedynczemu celowi. Nie można użyć pod wodą. Koszt użycia zdolności podczas przebywania w miejscu zadaszonym wzrasta o 1 Energii.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[pocisk|keyword:pocisk]]",
        Obrażenia: "1d8+1/10 INT [Błyskawica]",
        "Czas rzucania": "1 tura",
        Koszt: "1 Energii",
        Zasięg: "10+1/20 PER",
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
      id: "ability:powietrze:rozwidlona_blyskawica",
      kind: "ability",
      name: "Rozwidlona Błyskawica",
      page: 334,
      text: "Z dłoni Szamana uwalnia się oszczep błyskawic, który rozwidla się i uderza 2 różne cele w zasięgu. Cele nie może dzielić odległość większa niż zasięg zdolności. Koszt użycia zdolności podczas przebywania w miejscu zadaszonym wzrasta o 1 Energii.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[pocisk|keyword:pocisk]]",
        Obrażenia: "1d8+1/10 INT [Błyskawica]",
        "Czas rzucania": "1 Tura",
        Koszt: "2 Energii",
        Zasięg: "10+1/20 PER",
        Szansa: "UM + 10",
      },
      requirements: ["„Pocisk Błyskawic”"],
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
          turns: 1,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:powietrze:pocisk_blyskawic"],
          },
        ],
      ],
    },
    {
      id: "ability:powietrze:pomniejszy_duch_powietrza",
      kind: "ability",
      name: "Pomniejszy Duch Powietrza",
      page: 334,
      text: "Wykonujesz rytuał, który przywołuje Pomniejszego Żywiołaka Powietrza. Do rytuału potrzebna jest 1 jednostka Pyłu Magicznego.\n\nIstota jest z tobą Duchowo związana. Wykonuje twoje polecenia, o ile nie stoją w sprzeczności z interesem jego Władcy Żywiołów.\n\nMożesz odwołać przywołanego Ducha do jego Domeny Żywiołu, o ile znajduje się on w promieniu 20 j. od Ciebie [zajmuje to 0,5 tury i jest akcją pewną [„inne”]. Jeśli sam odwołałeś Duszka, jego kolejny czas przywołania spada do 1 tury i nie musisz wydawać Pyłu Magicznego. Jeśli duszek zginie w fizycznym świecie, również powraca do Krainy Ognia, ale musisz go ponownie przyzwać z pełnym czasem przywoływania i ofiarą z Magii dla Ragnarosa.\n\nDuszek może:\n\n- Komunikować się z Tobą werbalnie i telepatycznie [i wzajemnie], o ile znajdujecie się od siebie w zasięgu do 20 jednostek [metrów].\n\n- Podpalać! Może nie z zawrotną prędkością, ale może zająć coś ogniem.\n\n- Po odwołaniu i zniszczeniu fizycznej powłoki zachowywać swoje wspomnienia.",
      summons: [
        {
          text: "Pomniejszego Żywiołaka Powietrza",
          creatures: ["creature:pomniejszy_zywiolak_powietrza_przywolany"],
        },
      ],
      circle: 1,
      activation: "aktywna",
      fields: {
        "Czas rzucania": "10 minut",
        Typ: "[[przywołanie|keyword:przywolanie]]",
        "Czas przywołania": "3+1/20 SPT tur",
        Koszt: "brak",
        Zasięg: "1,5 j.",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [],
        range: {
          base: 1.5,
        },
        castTime: {
          minutes: 10,
        },
      },
    },
    {
      id: "ability:powietrze:tarcza_wichrow",
      kind: "ability",
      name: "Tarcza Wichrów",
      page: 335,
      text: "Stawiasz barierę, która zmniejsza szansę na trafienie wszystkich strzałów i pocisków, na których trajektorii się znajduje o 20+1/10 SPT. Koszt użycia zdolności podczas przebywania w miejscu zadaszonym wzrasta o 1 Energii. Nie można użyć pod wodą. Na raz można mieć aktywną tylko 1 Tarczę Wichrów.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        "Czas rzucania": "darmowe",
        Koszt: "1 Energii",
        Zasięg: "6+1/20 INT",
        Obszar: "1x4 j. [metrów]",
        "Czas działania": "5+1/20 PER",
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
          base: 6,
          scale: {
            characteristic: "INT",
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
      id: "ability:powietrze:ped_wiatru",
      kind: "ability",
      name: "Pęd Wiatru",
      page: 335,
      text: "Ciebie lub jeden inny cel w zasięgu otaczają pomyślnie wiatry, nadając mu prędkości. Zwiększa zasięgi ruchów istoty o +1/+1/+2 na 3 jej najbliższe tury (jeśli rzucane na Szamana, tura rzucenia liczy się już jako jedna z tur czasu działania.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], [[wzmocnienie|keyword:wzmocnienie]]",
        "Czas rzucania": "0,5 tury",
        Koszt: "3 Energii",
        Zasięg: "10+1/10 SPT",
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
          scale: {
            characteristic: "SPT",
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
      id: "ability:powietrze:tarcza_blyskawic",
      kind: "ability",
      name: "Tarcza Błyskawic",
      page: 335,
      text: "Otacza sojusznika tarczą błyskawic. Zadaje ona na początku kolejnej tury Szamana 1d6+1/10 INT obrażeń wszystkim wrogom wokół celu tarczy [[[rozbłysk|keyword:rozblysk]]], po czym zniknie. Jeśli zada obrażenia co najmniej 3 wrogom, regeneruje rzucającemu 1d4 punktów Energii. Można użyć na sobie.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        Obrażenia: "1d6 + 1/10 INT [Błyskawica]",
        Koszt: "3 Energii",
        "Czas rzucania": "0,5 tury",
        Zasięg: "6+1/20 INT",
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
            characteristic: "INT",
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
      id: "ability:powietrze:blyskawica",
      kind: "ability",
      name: "Błyskawica",
      page: 335,
      text: "Potężny [[pocisk|keyword:pocisk]], który stanowi Gniew samej natury. Z Nieba spada potężna błyskawica. [[Pocisk|keyword:pocisk]] leci od nieboskłonu, więc użycie go w zadaszonym miejscu spowoduje uderzenie w przeszkody znajdujące się między Szamanem a chmurami.\n\nTrafiony cel wykonuje test na [[Koncentrację|skill:koncentracja]]. Jeśli nie zda, szansa na sukces jego kolejnej akcji spada o 25. Jeżeli panuje obecnie naturalna Burza, koszt Energii zdolności zmniejszony jest o 2, a zdolność zadaje zawsze 150% obrażeń.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[pocisk|keyword:pocisk]]",
        Obrażenia: "1d12+1/10 INT [Błyskawica]",
        "Czas rzucania": "1 Tura",
        Koszt: "4 Energii",
        Zasięg: "10+1/10 PER",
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
          scale: {
            characteristic: "PER",
            add: 1,
            per: 10,
          },
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:powietrze:burza_z_piorunami",
      kind: "ability",
      name: "Burza z piorunami",
      page: 335,
      text: "Przywołujesz nad obszarem ciemne chmury burzowe.\n\nNa koniec tury rzucania zadajesz do 4+1/15 SPT dowolnym wrogom obrażenia w formie pocisku błyskawic kierującego się od strony chmur na obszarze. Na koniec kolejnych tur podtrzymywania, znowu możesz uderzyć w nowo wybrane cele pociskami błyskawic. Jeśli panuje naturalna Burza lub ulewa, koszt rzucania jest zmniejszony o 3, a koszt podtrzymania o 2 Energii.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], obszarowe (20), podtrzymywane (4)",
        Obrażenia: "1d8+1/10 INT [Błyskawica]",
        "Czas rzucania": "1 tura (aktywacja i podtrzymywanie)",
        Koszt: "6 Energii + 3 Energii za każdą turę podtrzymania",
        Zasięg: "10+1/10 PER",
        Szansa: "UM + 10",
      },
      mechanics: {
        range: {
          base: 10,
          scale: {
            characteristic: "PER",
            add: 1,
            per: 10,
          },
        },
      },
    },
    {
      id: "ability:powietrze:furia_wichru",
      kind: "ability",
      name: "Furia Wichru",
      page: 336,
      text: "Zdolność, która sprawia, że do końca tury, możesz użyć dwóch darmowych ataków podstawowych. Dodatkowe ataki nie mogą zadawać obrażeń krytycznych, a ich szansa jest mniejsza o -10. Można użyć raz na 4 tury.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[wzmocnienie|keyword:wzmocnienie]]",
        "Czas rzucania": "0,5 tury",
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
      id: "ability:powietrze:rytual_znalezienia_wiatrem",
      kind: "ability",
      name: "Rytuał Znalezienia Wiatrem",
      page: 336,
      text: "Wzywasz Duchy 4 Wiatrów, by wyruszyły w poszukiwania wskazanej przez Ciebie istoty. Musisz podać imię poszukiwanej istoty lub określoną charakterystyczną dla niej nazwę [taką jak przydomek].\n\nPrzez cały czas rzucania, Szaman musi skupiać się na zaklęciu – może jedynie porozumiewać się ustnie prostymi zwrotami, nie może wykonywać innych ruchów, niż te wymagane do wykonania z sukcesem rytuału.\n\nPo zakończeniu rytuału, Szaman otrzymuje informacje zwrotną o znalezieniu istoty za okres czasu równy 5 minut x 1 km dzielący od istoty, jeśli istota znajduje się w promieniu do 10 km. Jeśli cel przemieszcza się, Szaman otrzymuje również informacje o sposobie przemieszczania się [konno, pieszo] i kierunku ruchu w danym momencie.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        "Czas rzucania": "30 minut",
        Koszt:
          "ustawia Energię na 0 na cały czas rzucania zdolności, 2 Punkty Przygotowania",
        Zasięg: "10 km",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          minutes: 30,
        },
      },
    },
    {
      id: "ability:powietrze:emisariusz_powietrza",
      kind: "ability",
      name: "Emisariusz Powietrza",
      page: 336,
      text: "Zwiększa zasięg ruchów wszystkich twoich Żywiołaków o +1/+1/+1. Ponadto, wszystkie twoje Żywiołaki zyskują +10 do szans na sukces reakcji. Żywiołak Powietrza zyskuje +4 Życia, 1 dodatkową reakcję na turę, +5% Bloku, a jego obrażenia ataku podstawowego rosną do 1d8+2.",
      circle: 3,
      activation: "pasywna",
      puCost: 0,
    },
    {
      id: "ability:powietrze:chodzenie_po_wietrze",
      kind: "ability",
      name: "Chodzenie po wietrze",
      page: 336,
      text: "Zyskujesz możliwość chodzenia w powietrzu, tak jakby było ono twardą powierzchnią. Prędkość ruchu pozostaje niezmieniona. Akt wystartowania do góry zajmuje 0,5 tury i normalnie generuje ataki okazji. Unosisz się wtedy na wysokość o maksymalnej wartości długości ruchu.\n\nBędąc w powietrzu nie możesz rzucać innych zdolności, wykonywać ataków czy strzałów.\n\n### Awanse (3)\n\nJeśli przemieszczasz się na Wierzchowcu, możesz sprawić, by był objęty efektem zdolności [działa tylko, jeśli postać wykupiła zdolność za stałe PU]",
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      fields: {
        Typ: "[[wzmocnienie|keyword:wzmocnienie]]",
        "Czas rzucania": "darmowe",
        "Czas działania": "3 tury",
        Koszt: "3 Energii",
        Szansa: "pewne",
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
      id: "ability:powietrze:furia_burzy",
      kind: "ability",
      name: "Furia Burzy",
      page: 336,
      text: "Wstrzymujesz bazową regenerację Energii na 3 kolejne tury. W ich czasie „Pocisk Błyskawic”, „Rozwidlona Błyskawica”, „Łańcuch Błyskawic”, „Błyskawica” i „Burza z piorunami” zadają 150% obrażeń. Można użyć raz na godzinę. Koszt Energii tej zdolności obniżony jest do 0 Energii, jeśli panuje naturalna Burza.",
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "[[wzmocnienie|keyword:wzmocnienie]]",
        "Czas rzucania": "darmowe",
        Koszt: "3 Energii",
        Szansa: "pewne",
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
          unit: "hour",
        },
      },
    },
    {
      id: "ability:powietrze:gniew_czterech_wiatrow",
      kind: "ability",
      name: "Gniew Czterech Wiatrów",
      page: 336,
      text: "Przyzywasz wokół siebie silny wiatr. Wszyscy wrogowie na obszarze rozbłysku otrzymują na koniec twojej tury obrażenia i muszą wykonać test na [[Wytrzymałość|skill:wytrzymalosc]] – jeśli nie zdadzą, zostają odrzuceni o 1d4 jednostek. Można użyć raz na godzinę.",
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      fields: {
        Typ: "[[wzmocnienie|keyword:wzmocnienie]], [[natychmiastowe|keyword:natychmiastowe]], [[rozbłysk|keyword:rozblysk]]",
        Obrażenia: "1d4+1/20 INT [Błyskawica]",
        "Czas rzucania": "0,5 tury",
        "Czas działania": "3 tury",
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
        castTime: {
          turns: 0.5,
        },
        cooldown: {
          every: 1,
          unit: "hour",
        },
      },
    },
    {
      id: "ability:powietrze:grom",
      kind: "ability",
      name: "Grom",
      page: 337,
      text: "Trafienia krytyczne oddziałują na zdolności typu Powietrze. Nie podnoszą jednak obrażeń, a mają szansę na [[ogłuszenie|keyword:ogluszenie_x]] celu – [[Ogłuszenie|keyword:ogluszenie_x]] (0).\n\n### Awanse (5)\n\nataki podstawowe Żywiołaka Powietrza mogą wywoływać trafienie krytyczne. Szansa istoty na trafienie krytyczne wynosi 20%.\n\n### Awanse (10)\n\nobrażenia zdolności z księgi „Powietrza” w zakresie trafienia krytycznego zadają +1d4+1 obrażeń.",
      circle: 3,
      activation: "pasywna",
      puCost: 3,
    },
    {
      id: "ability:powietrze:lancuch_blyskawic",
      kind: "ability",
      name: "Łańcuch Błyskawic",
      page: 337,
      text: "[[Pocisk|keyword:pocisk]] spleciony z błyskawic, który po trafieniu w cel może odbić się do kolejnych wrogów (1 za 1 nadliczbowy stopień sukcesu). Może uderzyć maksymalnie 4 wrogów. Koszt użycia zdolności podczas przebywania w miejscu zadaszonym wzrasta o 1 Energii.",
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      requirements: ["„Rozwidlona Błyskawica”"],
      fields: {
        Typ: "[[pocisk|keyword:pocisk]]",
        Obrażenia: "1d8+1/10 INT [Błyskawica]",
        "Czas rzucania": "1 Tura",
        Koszt: "4 Energii",
        Zasięg: "10+1/20 PER",
        "Zasięg odbicia": "5+1/20 PER",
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
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:powietrze:rozwidlona_blyskawica"],
          },
        ],
      ],
    },
    {
      id: "ability:powietrze:totem_furii_wichru",
      kind: "ability",
      name: "Totem Furii Wichru",
      page: 337,
      text: "Przywołujesz totem, który zwiększa szybkość ataków pobliskich sojuszników. Efekt nie kumuluje się ze zdolnością „Furia Wichru” Szamana. Na raz może być aktywny 1 totem danego typu. Totem ma 5 punktów Życia i 1 punkt [[pancerza|keyword:pancerz]].",
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]]",
        Koszt: "10 Energii",
        Zasięg: "6+1/20 INT",
        "Czas rzucania": "0,5 tury",
        Szansa: "UM – 10",
        Efekt:
          "Wszyscy pobliscy sojusznicy [[[rozbłysk|keyword:rozblysk]]] otrzymują efekt zdolności „Furia Wichru”, przez cały okres działania totemu.",
        "Czas działania": "2 Tury",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 10,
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
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:powietrze:dar_czterech_wiatrow",
      kind: "ability",
      name: "Dar Czterech Wiatrów",
      page: 337,
      text: "Otrzymujesz Błogosławieństwa Tronu Czterech Wiatrów. Zwiększa zasięg ruchów o +1/+1/+2.\n\nJeśli trzymasz dwie bronie jednoręczne do walki wręcz, po trafieniu jedną z nich, możesz wykonać atak drugą z nich jako darmową akcję [efekt może aktywować się raz a turę, lecz „Furia Wichrów” resetuje limit]. Możesz otrzymać dodatkową akcję reakcji [maksymalnie 1x na turę, maksymalnie 1+1/10 SPT razy na dzień].",
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "stan",
        "Czas rzucania": "0,5 tury",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          turns: 0.5,
        },
      },
      grants: [
        {
          kind: "movement",
          movement: 1,
          charge: 1,
          run: 2,
          when: { activeStance: "ability:powietrze:dar_czterech_wiatrow" },
        },
      ],
    },
    {
      id: "ability:powietrze:natarcie_burzy",
      kind: "ability",
      name: "Natarcie Burzy",
      page: 337,
      text: "Jeśli korzystasz z dwóch broni jednoręcznych, możesz kierować moc żywiołu z subtelnością niemożliwą do osiągnięcia użytkownikom broni dwuręcznej .\n\nZadanie obrażeń wrogowi przy pomocy ataku podstawowego bronią jednoręczną [wykonany był rzut na obrażenia] generuje ładunek „Natarcia Burzy”. Kiedy masz 3 ładunki, twój kolejny atak podstawowy bronią jednoręczną który zada obrażenia, zużyje automatycznie wszystkie ładunki i sprawi, że obrażenia te będą [[przebijające|keyword:przebijajace]] [Błyskawica] zwiększone o 1d4 punktów.\n\nAtak, który zużywa zebrane ładunki „Natarcia Burzy”, sam nie generuje ładunku. Ładunki są tracone, jeśli w ciągu 30 sekund nie wykonałeś ataku podstawowego bronią jednoręczną.\n\n### Awanse (5)\n\nZadanie obrażeń przy użyciu ataku podstawowego bronią jednoręczną [wykonano rzut na obrażenia] skraca o 0,5 tury czas rzucania najbliższej zdolności (rzuconej w tej lub następnej turze) z Księgi Powietrza Szamana o czasie rzucania 1 tury",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:powietrze:prowadzace_wiatry",
      kind: "ability",
      name: "Prowadzące Wiatry",
      page: 337,
      text: "Zwiększa bonus do zasięgu ruchów „Pędu Wiatru” do +2/+2/+4.\n\n### Awanse (5)\n\nraz na turę możesz użyć „Pędu Wiatru” jako akcji darmowej.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
  ],
};

export default data;
