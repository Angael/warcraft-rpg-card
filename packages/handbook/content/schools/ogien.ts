import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:ogien",
    kind: "abilitySchool",
    name: "Ogień",
    page: 338,
    parentId: "class:szaman",
    text: "",
    classId: "class:szaman",
  },
  abilities: [
    {
      id: "ability:ogien:kontrola_plomieni",
      kind: "ability",
      name: "Kontrola Płomieni",
      page: 338,
      text: "Zyskujesz możliwość wpływania poprzez Moc Duchów na otaczający Cię niemagiczny ogień. Możesz używać tej zdolności na poniższe sposoby:\n\n- Możesz sprawić, że płomień na polu 1 j. przygasi się lub zgaśnie całkowicie.\n\n- Możesz sprawić, że rozprzestrzeni się on o 1 j. w wybranym kierunku, o ile ma tam potrzebne paliwo.\n\n- Możesz sprawić, by ogień rozjaśniał silniej, w niewielkim rozbłysku.\n\n- Możesz zapalić pochodnię, koksownik lub inny przedmiot z gotowym łatwopalnym paliwem.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        "Czas rzucania": "1 tura",
        Koszt: "1 Energii",
        Zasięg: "10",
        Szansa: "pewna",
      },
      puCost: 0,
      requirements: ["INT >= 35"],
      combat: {
        ways: [
          { id: "gaszenie", label: "Przygaszenie lub zgaszenie" },
          { id: "rozprzestrzenienie", label: "Rozprzestrzenienie o 1 j." },
          { id: "rozblysk", label: "Rozbłysk" },
          { id: "zaplon", label: "Zapalenie paliwa" },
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
            kind: "stat",
            stats: ["INT"],
            min: 35,
          },
        ],
      ],
    },
    {
      id: "ability:ogien:pocisk_ognia",
      kind: "ability",
      name: "Pocisk Ognia",
      page: 338,
      text: "Kula rozżarzonych płomieni bucha z ręki Szamana. Jeśli na kostce obrażeń [d10] wyrzucone zostanie 9 lub 10, dorzuć kolejną kostkę d10. Dodatkowe obrażenia mogą wystąpić maksymalnie 1 raz na użycie zdolności. Przebywanie w strefie wulkanicznej lub rozległym pożarze, zmniejsza koszt zdolności o 2 Energii.",
      combat: {
        passive: [
          {
            kind: "cost",
            scope: { kind: "ability", abilityId: "ability:ogien:pocisk_ognia" },
            amount: -2,
            resource: "energy",
            when: [
              {
                kind: "judged",
                note: "W strefie wulkanicznej lub rozległym pożarze.",
              },
            ],
          },
        ],
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[pocisk|keyword:pocisk]]",
        Obrażenia: "1d10+1/10 INT [Ogień]",
        "Czas rzucania": "1 tura",
        Koszt: "3 Energii",
        Zasięg: "10+1/20 PER",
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
      id: "ability:ogien:ognisty_cios",
      kind: "ability",
      name: "Ognisty Cios",
      page: 338,
      text: "Otaczasz swoją broń płomieniami. Zwiększają one obrażenia kolejnego ataku podstawowego i sprawi, że jego trafiony cel musi wykonać rzut na [[Wytrzymałość|skill:wytrzymalosc]] – jeśli nie zda, zostanie odrzucony o 1d4 jednostki [odrzucenie działa na istoty rozmiaru: duży lub mniejsze].",
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 2 },
          consumedBy: { kind: "basicAttack" },
          bonuses: [
            {
              kind: "damage",
              scope: { kind: "basicAttack" },
              amount: "1d4+1+1/20 INT",
            },
            {
              kind: "reminder",
              note: "Duży lub mniejszy cel po nieudanym teście Wytrzymałości zostaje odrzucony o 1d4 j.",
            },
          ],
        },
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[wzmocnienie|keyword:wzmocnienie]] ataku",
        "Obrażenia dodatkowe": "1d4+1+1/20 INT [Ogień]",
        "Czas rzucania": "0,5 tury",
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
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ogien:orez_ognistego_jezyka",
      kind: "ability",
      name: "Oręż Ognistego Języka",
      page: 338,
      text: "Wzmacnia broń Szamana, sprawiając, że ataki podstawowe zostawiają na celu moc ognia. Kiedy cel otrzyma obrażenia od ataku podstawowego, nałożony zostaje na niego „Znak Ognia”. Trafienie zdolnością szamana celu objętego „Znakiem Ognia”, sprawia, że otrzymuje on dodatkowe obrażenia [[prawdziwe|keyword:prawdziwe]] i znika z niego efekt „Znaku Ognia”. Tylko jeden typ wzmocnienia oręża może być użyty na raz („Kruszyskalny Oręż”, „Oręż Ognistego Języka” albo „Oręż Fal Oceanów”).",
      combat: {
        effect: {
          kind: "buff",
          exclusive: "orez_szamana",
          bonuses: [
            {
              kind: "reminder",
              note: "Po obrażeniach z ataku podstawowego nałóż Znak Ognia. Trafienie zdolnością Szamana zużywa znak i zadaje dodatkowo 3+1/15 INT obrażeń prawdziwych.",
            },
          ],
        },
        pending: [
          { need: "buff", note: "Wzmocnienie oręża trwa 3+1/20 SPT tur." },
        ],
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[wzmocnienie|keyword:wzmocnienie]], [[prawdziwe|keyword:prawdziwe]]",
        "Wartość obrażeń": "3+1/15 INT [Ogień]",
        "Czas rzucania": "darmowe",
        Koszt: "2 Energii",
        "Czas działania": "3+1/20 SPT tur",
        Szansa: "pewne",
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
      id: "ability:ogien:plomienna_inwokacja",
      kind: "ability",
      name: "Płomienna Inwokacja",
      page: 338,
      text: "[[Przywołanie|keyword:przywolanie]] totemu zmniejsza koszt użycia kolejnej zdolności o 2 Energii.",
      combat: {
        effect: {
          kind: "buff",
          consumedBy: { kind: "abilities" },
          bonuses: [
            {
              kind: "cost",
              scope: { kind: "abilities" },
              amount: -2,
              resource: "energy",
            },
          ],
        },
        triggers: [
          {
            on: "success",
            scope: {
              kind: "ability",
              abilityId: "ability:ogien:totem_ognistego_jezyka",
            },
            startsEffect: true,
          },
          {
            on: "success",
            scope: {
              kind: "ability",
              abilityId: "ability:powietrze:totem_furii_wichru",
            },
            startsEffect: true,
          },
          {
            on: "success",
            scope: {
              kind: "ability",
              abilityId: "ability:woda:totem_zyciodajny",
            },
            startsEffect: true,
          },
          {
            on: "success",
            scope: {
              kind: "ability",
              abilityId: "ability:woda:totem_przeplywu_many",
            },
            startsEffect: true,
          },
          {
            on: "success",
            scope: {
              kind: "ability",
              abilityId: "ability:woda:totem_uzdrawiajacej_glebi",
            },
            startsEffect: true,
          },
          {
            on: "success",
            scope: {
              kind: "ability",
              abilityId: "ability:ziemia:totem_ziemiochwytny",
            },
            startsEffect: true,
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:ogien:totem_ognistego_jezyka",
      kind: "ability",
      name: "Totem Ognistego Języka",
      page: 339,
      text: "Przywołujesz Totem, który będzie strzelał w najbliższego wroga. Na raz może być aktywny 1 totem danego typu. Strzał następuje na początku tury Szamana. Totem ma 5 punktów Życia i 1 punkt [[pancerza|keyword:pancerz]].",
      combat: {
        pending: [
          {
            need: "summon",
            note: "1 Totem tego typu na 3 tury, 5 Życia i 1 Pancerza. Na początku tury strzela z szansą 55% za 1d6+1/10 INT.",
          },
        ],
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]]",
        "Czas rzucania": "0,5 tura",
        Koszt: "4 Energii",
        Zasięg: "3 j.",
        Szansa: "UM",
        "Czas działania totemu": "3 tury",
        "Zasięg totemu": "6+1/20 PER",
        Obrażenia: "1d6+1/10 INT [Ogień, typ: [[pocisk|keyword:pocisk]]]",
        "Szansa na trafienie": "55%",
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
      id: "ability:ogien:pomniejszy_duch_ognia",
      kind: "ability",
      name: "Pomniejszy Duch Ognia",
      page: 339,
      text: "Wykonujesz rytuał, który przywołuje Pomniejszego Żywiołaka Ognia. Do rytuału potrzebna jest 1 jednostka Pyłu Magicznego. Istota jest z tobą Duchowo związana. Wykonuje twoje polecenia, o ile nie stoją w sprzeczności z interesem jego Władcy Żywiołów.\n\nMożesz odwołać przywołanego Ducha do jego Domeny Żywiołu, o ile znajduje się on w promieniu 20 j. od Ciebie [zajmuje to 0,5 tury i jest akcją pewną [„inne”]. Jeśli sam odwołałeś Duszka, jego kolejny czas przywołania spada do 1 tury i nie musisz wydawać Pyłu Magicznego. Jeśli duszek zginie w fizycznym świecie, również powraca do Krainy Ognia, ale musisz go ponownie przyzwać z pełnym czasem przywoływania i ofiarą z Magii dla Ragnarosa.\n\nDuszek może:\n\n- Komunikować się z Tobą werbalnie i telepatycznie [i wzajemnie], o ile znajdujecie się od siebie w zasięgu do 20 jednostek [metrów].\n\n- Podpalać! Może nie z zawrotną prędkością, ale może zająć coś ogniem.\n\n- Po odwołaniu i zniszczeniu fizycznej powłoki zachowywać swoje wspomnienia.",
      combat: {
        ways: [
          {
            id: "rytual",
            label: "Rytuał",
            mechanics: { castTime: { minutes: 10 } },
            bonuses: [{ kind: "reminder", note: "Zużyj 1 Pył Magiczny." }],
          },
          {
            id: "powrot",
            label: "Po samodzielnym odwołaniu",
            mechanics: { castTime: { turns: 1 } },
            bonuses: [{ kind: "reminder", note: "Bez Pyłu Magicznego." }],
          },
        ],
        pending: [
          {
            need: "summon",
            note: "Duch trwa 3+1/20 SPT tur. Odwołanie za 0,5 tury w promieniu 20 j.",
          },
        ],
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]], [[prawdziwe|keyword:prawdziwe]]",
        "Czas rzucania": "10 minut",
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
      id: "ability:ogien:spopielenie",
      kind: "ability",
      name: "Spopielenie",
      page: 339,
      text: "Cel wybucha od środa. Otrzymuje obrażenia [[przebijające|keyword:przebijajace]]. Jeśli na kostce obrażeń [d8] wyrzucone zostanie 8, dorzuć kolejną kostkę d8. Dodatkowe obrażenia mogą wystąpić maksymalnie 2 razy na użycie zdolności. Przebywanie w strefie wulkanicznej lub rozległym pożarze, zmniejsza koszt zdolności o 2 Energii.",
      combat: {
        passive: [
          {
            kind: "cost",
            scope: { kind: "ability", abilityId: "ability:ogien:spopielenie" },
            amount: -2,
            resource: "energy",
            when: [
              {
                kind: "judged",
                note: "W strefie wulkanicznej lub rozległym pożarze.",
              },
            ],
          },
        ],
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], [[przebijające|keyword:przebijajace]]",
        Obrażenia: "1d8+1/20 INT [Ogień]",
        "Czas rzucania": "0,5 tury",
        Koszt: "6 Energii",
        Zasięg: "3+1/20 PER",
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
      id: "ability:ogien:uderzenie_dzikich_plomieni",
      kind: "ability",
      name: "Uderzenie Dzikich Płomieni",
      page: 339,
      text: "Cały obszar staje w morzu płomieni. Jeśli na kostce obrażeń [d10] wyrzucone zostanie 10, dorzuć kolejną kostkę d10. Dodatkowe obrażenia mogą wystąpić maksymalnie 2 razy na użycie zdolności. Przebywanie w strefie wulkanicznej lub rozległym pożarze, zmniejsza koszt zdolności o 2 Energii.",
      combat: {
        passive: [
          {
            kind: "cost",
            scope: {
              kind: "ability",
              abilityId: "ability:ogien:uderzenie_dzikich_plomieni",
            },
            amount: -2,
            resource: "energy",
            when: [
              {
                kind: "judged",
                note: "W strefie wulkanicznej lub rozległym pożarze.",
              },
            ],
          },
        ],
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], obszarowe (7)",
        Obrażenia: "1d10+1/10 INT [Ogień]",
        "Czas rzucania": "1 tura",
        Koszt: "10 Energii",
        Zasięg: "5+1/20 PER",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 10,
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
          turns: 1,
        },
      },
    },
    {
      id: "ability:ogien:runa_ognia",
      kind: "ability",
      name: "Runa Ognia",
      page: 340,
      text: "Tworzysz na ziemi (1 pole) ognistą pułapkę. Kiedy jakikolwiek cel (poza samym Szamanem) wejdzie w to pole, Runa wybuchnie i zada dotkliwe obrażenia celowi i wszystkim jego sąsiadom. Runa utrzymuje się przez 10 tur (licząc od kolejnej tury Szamana, do końca ostatniej tury).",
      combat: {},
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], pułapka",
        Obrażenia: "1d10+1/10 INT [Ogień]",
        "Czas rzucania": "0,5 tury",
        Koszt: "4 Energii",
        Zasięg: "8+1/20 PER",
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
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ogien:ogniokol",
      kind: "ability",
      name: "Ogniokół",
      page: 340,
      text: "Tworzysz pierścień płomieni, który utrzymujesz swoimi zasobami magicznymi. Zadaje obrażenia [[natychmiastowe|keyword:natychmiastowe]] wszystkim celom które znajdują się na obszarze zdolności, następnie płomienie mogą pozostać na obszarze, raniąc postacie przechodzące przez nie lub kończące w nich turę. Płomienie mogą być podtrzymywane w kolejnych turach jako akcja darmowa o standardowym koszcie Energii.",
      combat: {
        effect: {
          kind: "sustained",
          duration: { turns: 4 },
          upkeep: {
            cost: [{ resource: "energy", amount: 4 }],
            at: "turnStart",
          },
          bonuses: [
            {
              kind: "chance",
              scope: {
                kind: "reaction",
                skillIds: ["skill:unik", "skill:parada"],
              },
              amount: -10,
            },
            {
              kind: "reminder",
              note: "Podtrzymanie jest akcją darmową. Płomienie ranią przy przejściu lub zakończeniu tury w pierścieniu.",
            },
          ],
        },
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], pierścień (4), podtrzymywane (3)",
        Obrażenia: "1d8+1/20 INT [Ogień]",
        "Czas rzucania": "1 tura (aktywacja); darmowa (podtrzymywanie)",
        Koszt: "4 Energii / 4 Energii",
        Zasięg: "6+1/20 PER",
        Szansa: "UM + 5",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        castTime: {
          turns: 1,
        },
      },
      mechanics: {
        range: {
          base: 6,
          scale: {
            characteristic: "PER",
            add: 1,
            per: 20,
          },
        },
      },
    },
    {
      id: "ability:ogien:emisariusz_ognia",
      kind: "ability",
      name: "Emisariusz Ognia",
      page: 340,
      text: "Zwiększa szansę na sukces akcji ofensywnych wszystkich twoich Żywiołaków o 10 oraz ich obrażenia o 1. Zwiększa Życie i [[Odporność na Magię|keyword:odpornosc_na_magie]] Żywiołaka Ognia o 3. Jego [[strzał podstawowy|keyword:strzal_podstawowy]] może zadać teraz obrażenia na obszarze (2) [2x2 j.].",
      combat: {
        pending: [
          {
            need: "summon",
            note: "Żywiołaki mają +10 do szansy akcji ofensywnych i +1 do obrażeń. Żywiołak Ognia ma +3 Życia i Odporności na Magię oraz strzał obszarowy (2).",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 0,
    },
    {
      id: "ability:ogien:furia_krainy_ognia",
      kind: "ability",
      name: "Furia Krainy Ognia",
      page: 340,
      text: "Trafienia krytyczne oddziałują na zdolności księgi Ognia. Podnoszą ich obrażenia do 150%.",
      combat: {
        passive: [
          {
            kind: "critMultiplier",
            scope: { kind: "school", schoolId: "abilitySchool:ogien" },
            percent: 150,
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 3,
    },
    {
      id: "ability:ogien:rozerwanie_magmy",
      kind: "ability",
      name: "Rozerwanie Magmy",
      page: 340,
      text: "Wystrzeliwujesz we wroga [[pocisk|keyword:pocisk]] z kamieni i stopionej skały (próba użycia w środowisku pozbawionym stałej powierzchni zwiększa koszt zdolności o 2). Można użyć raz na 5 tur. Trafienie krytyczne lub sukces zdolności w jego zakresie skracają ten czas o 1 turę.",
      combat: {
        passive: [
          {
            kind: "cost",
            scope: {
              kind: "ability",
              abilityId: "ability:ogien:rozerwanie_magmy",
            },
            amount: 2,
            resource: "energy",
            when: [
              { kind: "judged", note: "W środowisku bez stałej powierzchni." },
            ],
          },
        ],
        pending: [
          {
            need: "trigger",
            note: "Trafienie krytyczne lub sukces w jego zakresie skraca odnowienie o 1 turę.",
          },
        ],
      },
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "[[pocisk|keyword:pocisk]]",
        Obrażenia: "1d12-1+1/15 INT [Ogień]",
        "Czas rzucania": "darmowe",
        Zasięg: "10+1/20 PER",
        Koszt: "5 Energii",
        Szansa: "UM + 15",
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
          free: true,
        },
        cooldown: {
          every: 5,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:ogien:dar_sulfurona",
      kind: "ability",
      name: "Dar Sulfurona",
      page: 340,
      text: "Otrzymujesz Dar Ragnarosa. Ilekroć jedna z twoich zdolności rzucona jest w zakresie trafienia krytycznego, regenerujesz 1d4 Energii, a kolejna zdolność z Księgi Ognia rzucona w tej lub kolejnej turze zada +1 obrażeń.",
      combat: {
        effect: {
          kind: "stance",
          bonuses: [
            {
              kind: "damage",
              scope: { kind: "school", schoolId: "abilitySchool:ogien" },
              amount: 1,
              when: [
                {
                  kind: "judged",
                  note: "Pierwsza zdolność z księgi Ognia po rzucie na zdolność w zakresie krytycznym w tej lub poprzedniej turze.",
                },
              ],
            },
          ],
        },
        pending: [
          {
            need: "trigger",
            note: "Każdy rzut na zdolność w zakresie krytycznym przywraca 1d4 Energii.",
          },
        ],
      },
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "stan",
        "Czas rzucania": "0,5 tury",
        Szansa: "pewne",
      },
      mechanicsCurated: {
        cost: [],
      },
      mechanics: {
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ogien:nova_magmy",
      kind: "ability",
      name: "Nova Magmy",
      page: 340,
      text: "Szaman przyzywa rozżarzone Duchy Lawy. Ziemia wokół niego pęka, uwalniając wrzące gazy i fale roztopionych skał. Opary odpychają wszystkie przylegające do Szamana cele o 1d4+1 jednostek. Odrzucenie nie działa na cele duże lub większe. Lawa z kolei ochlapuje przyległe istoty, zadając im obrażenia. Jeśli istota chce uniknąć tej zdolności, w razie powodzenia musi opuścić obszar rozbłysku. Zdolności można użyć raz na 3 tury.",
      combat: {},
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], [[rozbłysk|keyword:rozblysk]]",
        Obrażenia: "1d8+1/10 INT [Ogień]",
        "Czas rzucania": "0,5 tury",
        Koszt: "5 Energii",
        Szansa: "UM + 5",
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
          every: 3,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:ogien:wiecznie_plonaca_energia",
      kind: "ability",
      name: "Wiecznie Płonąca Energia",
      page: 341,
      text: "Trafienie atakiem podstawowym lub zdolnością typu „Uderzenie” wroga (wykonano rzut na obrażenia) zmniejsza koszt Energii użycia kolejnej zdolności zadającej obrażenia od Ognia o 1 punkt (efekt może się kumulować). Po 1 minucie bez przeprowadzenia ataku podstawowego we wroga, korzyści z tej zdolności zanikają.",
      combat: {
        counters: [{ id: "znizka", name: "Wiecznie Płonąca Energia" }],
        triggers: [
          {
            on: "hit",
            scope: { kind: "basicAttack" },
            when: [{ kind: "judged", note: "Trafienie wroga." }],
            gain: [{ pool: { counter: "znizka" }, amount: 1 }],
          },
          {
            on: "hit",
            scope: { kind: "abilityType", type: "uderzenie" },
            when: [{ kind: "judged", note: "Trafienie wroga." }],
            gain: [{ pool: { counter: "znizka" }, amount: 1 }],
          },
        ],
        pending: [
          {
            need: "counter",
            note: "Kolejna zdolność z obrażeniami od Ognia zużywa całą zniżkę po 1 Energii za trafienie. Zniżka znika po 1 minucie bez ataku podstawowego we wroga.",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:ogien:nie_stoj_w_ogniu",
      kind: "ability",
      name: "„Nie stój w ogniu!”",
      page: 341,
      text: "Jeśli zadałeś obrażenia zdolnością „Ogniokół” 3 celom, podnosi to kolejne obrażenia obecnie używanego „Ogniokołu” (wszelkie obrażenia zadawane przez zdolność aż do końca jej podtrzymywania) o 1. Może kumulować się do 3 razy.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
      requirements: ["zdolność „Ogniokół”"],
      combat: {
        counters: [{ id: "plomienie", name: "Nie stój w ogniu", max: 3 }],
        triggers: [
          {
            on: "hit",
            scope: { kind: "ability", abilityId: "ability:ogien:ogniokol" },
            when: [
              { kind: "effectActive", entryId: "ability:ogien:ogniokol" },
              { kind: "judged", note: "Ogniokół zadał obrażenia 3 celom." },
            ],
            gain: [{ pool: { counter: "plomienie" }, amount: 1 }],
          },
        ],
        passive: [
          {
            kind: "damage",
            scope: { kind: "ability", abilityId: "ability:ogien:ogniokol" },
            amount: 1,
            when: [
              { kind: "effectActive", entryId: "ability:ogien:ogniokol" },
              {
                kind: "poolAtLeast",
                pool: { counter: "plomienie" },
                amount: 1,
              },
            ],
          },
          {
            kind: "damage",
            scope: { kind: "ability", abilityId: "ability:ogien:ogniokol" },
            amount: 1,
            when: [
              { kind: "effectActive", entryId: "ability:ogien:ogniokol" },
              {
                kind: "poolAtLeast",
                pool: { counter: "plomienie" },
                amount: 2,
              },
            ],
          },
          {
            kind: "damage",
            scope: { kind: "ability", abilityId: "ability:ogien:ogniokol" },
            amount: 1,
            when: [
              { kind: "effectActive", entryId: "ability:ogien:ogniokol" },
              {
                kind: "poolAtLeast",
                pool: { counter: "plomienie" },
                amount: 3,
              },
            ],
          },
        ],
        pending: [
          {
            need: "counter",
            note: "Wyzeruj premię po zakończeniu podtrzymywania Ogniokołu.",
          },
        ],
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:ogien:ogniokol"],
          },
        ],
      ],
    },
    {
      id: "ability:ogien:wulkan",
      kind: "ability",
      name: "Wulkan",
      page: 341,
      text: "Potężny rytuał, który pozwala Szamanowi wezwać Furię Żywiołów z Krainy Ognia, by ranić i rozrywać Ziemię we wskazanym miejscu. Przez cały czas rzucania, Szaman musi skupiać się na zaklęciu – może jedynie porozumiewać się ustnie prostymi zwrotami, nie może wykonywać innych ruchów, niż te wymagane do wykonania z sukcesem rytuału.\n\nPodczas rzucania, ziemia w promieniu 10 kilometrów od miejsca rzucania zaczyna drżeć – im dalej, tym wstrząsy stają się słabsze. Po upływie 6 godzin od rozpoczęcia rzucania, ziemia w okolicy punktu zdolności zaczyna się unosić, tworząc wzgórze, które będzie wzrastać do końca rzucania rytuału w tempie 25 metrów [jednostek] na godzinę.\n\nPo zakończeniu rytuału, dzikie Duchy Ognia i Magmy rozrywają skorupę planety – czop czarnego dymu unosi się wysoko w powietrze [jest widziany z odległości do 50 kilometrów], fale lawy wypływają ze wzgórza we wszystkie strony, lub w wybraną stronę [zależne od intencji Szamana w czasie rzucania] i będą wypływać nieprzerwanie przez kolejne 6 godzin.\n\nStrumień lawy może przemieścić się na maksymalną odległość kilometra – lawa przemieszcza się z prędkością 1 metra [j.] na sekundę [3,6 km/h] – po osiągnięciu maksymalnej odległości, lawa stygnie i przemienia się w kamień.\n\nPrzebywanie w lawie zadaje 4d6+10 obrażeń na turę. Wszystko co palne, co zetknie się z lawą, topi się i jest niszczone – jedynie lity kamień o grubości większej od 5 metrów lub warstwa stali o grubości 0,5 metra są w stanie zatrzymać falę [jak również niektóre przedmioty i substancje wzmocnione magicznie].",
      circle: 3,
      activation: "aktywna",
      puCost: 10,
      requirements: ["INT >= 50, poziom >= 15"],
      combat: {
        pending: [
          {
            need: "scaledCost",
            note: "1 Punkt Przygotowania za każdą godzinę rzucania przez 12 godzin.",
          },
          {
            need: "missingCost",
            note: "Energia pozostaje na 0 przez cały rytuał.",
          },
        ],
      },
      minLevel: 15,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        "Czas rzucania": "12 godzin",
        Obrażenia: "4d6+10 obrażeń na turę",
        "Zasięg rzucania": "200 jednostek",
        Koszt:
          "ustawia Energię na 0 na cały czas rzucania zdolności, 1 Punkt Przygotowania za godzinę rzucania",
        Szansa: "pewne",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "preparation",
            amount: 1,
          },
        ],
        castTime: {
          minutes: 720,
        },
      },
      requirementRules: [
        [
          {
            kind: "stat",
            stats: ["INT"],
            min: 50,
          },
          {
            kind: "level",
            min: 15,
          },
        ],
      ],
    },
  ],
};

export default data;
