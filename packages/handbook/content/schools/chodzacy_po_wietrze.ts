import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:chodzacy_po_wietrze",
    kind: "abilitySchool",
    name: "Chodzący po Wietrze",
    page: 305,
    parentId: "class:mnich",
    text: "",
    classId: "class:mnich",
  },
  abilities: [
    {
      id: "ability:chodzacy_po_wietrze:cios_reki_wloczni",
      kind: "ability",
      name: "Cios Ręki Włóczni",
      page: 305,
      text: "Twój kolejny atak podstawowy wyciszy przeciwnika i zmniejsza szansę na sukces jego kolejnej akcji o 10. Wymaga posiadania przynajmniej jednej wolnej ręki. Można użyć raz na 3 tury.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Wymaga co najmniej jednej wolnej ręki.",
          },
        ],
        effect: {
          kind: "buff",
          consumedBy: {
            kind: "basicAttack",
          },
          noManualExit: true,
          bonuses: [
            {
              kind: "reminder",
              note: "Kolejny atak podstawowy wycisza cel (1) i obniża szansę jego kolejnej akcji o 10.",
            },
          ],
        },
      },
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "wzmocnienie ataku, [[wyciszenie|keyword:wyciszenie_x]] (1)",
        "Czas rzucania": "darmowe",
        Koszt: "2 Energii",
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
        cooldown: {
          every: 3,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:chodzacy_po_wietrze:kopniecie_wschodzacego_slonca",
      kind: "ability",
      name: "Kopnięcie Wschodzącego Słońca",
      page: 305,
      text: "Zadajesz dotkliwe obrażenia celowi silnym kopnięciem. Po wykonaniu ciosu z sukcesem (nawet jeśli nie zadał obrażeń, został zniweczony [[reakcją|keyword:reakcja_2]] czy zablokowany), możesz odskoczyć o 3 jednostki w stronę przeciwną od zaatakowanego wroga nie generując przy tym ataków okazji.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Po sukcesie możesz odskoczyć o 3 j. od celu bez ataków okazji, również po zniweczeniu ciosu.",
          },
        ],
      },
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "uderzenie, [[translokacja|keyword:translokacja]]",
        Obrażenia: "1d10+1+1/10 AGY [fizyczne]",
        "Czas rzucania": "1 Tura",
        Koszt: "3 Energii",
        Szansa: "„Sztuki Walki” +10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:chodzacy_po_wietrze:ognista_piesc",
      kind: "ability",
      name: "Ognista Pięść",
      page: 305,
      text: "Wyprowadzasz we wroga atak pięścią, który zadaje zwiększone obrażenia. Można użyć raz na 4 tury. Trafienie wroga atakiem podstawowym [jeśli wykonano rzut na obrażenia] skraca czas ten czas o 1 turę. Wymaga posiadania przynajmniej jednej wolnej ręki. W przypadku niepowodzenia rzutu na szansę lub sukcesie bloku lub akcji [[reakcji|keyword:reakcja_2]] celu, typ akcji nieudanego ataku liczy się jako „Inne”, a limit użycia nie obowiązuje.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Wymaga co najmniej jednej wolnej ręki.",
          },
          {
            kind: "reminder",
            note: "Jeżeli cel zniweczy atak blokiem lub reakcją, nieudany atak liczy się jako „Inne” i nie podlega limitowi użycia.",
          },
        ],
        pending: [
          {
            need: "modifiesOther",
            note: "Po trafieniu atakiem podstawowym skróć odnowienie Ognistej Pięści o 1 turę z bazowych 4.",
          },
          {
            need: "custom",
            note: "Po niepowodzeniu rzutu akcja liczy się jako „Inne” i nie podlega limitowi użycia.",
          },
        ],
      },
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "uderzenie",
        Obrażenia: "2d6+1/20 AGY+1/20 STR [fizyczne]",
        "Czas rzucania": "0,5 Tury",
        Koszt: "2 Energii",
        Szansa: "„Sztuki Walki” +15",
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
        cooldown: {
          every: 4,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:chodzacy_po_wietrze:turlanie_sie",
      kind: "ability",
      name: "Turlanie się",
      page: 305,
      text: "Wykonujesz przekręcenie się i przemieszczasz się na niewielki dystans. Normalnie generuje ataki okazji. Można wykonać maksymalnie 3 razy na turę. Można wykonać będąc Powalonym, jednak za połowę zasięgu.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Turlanie generuje ataki okazji. Przy Powaleniu stosuj połowę zasięgu.",
          },
        ],
        pending: [
          {
            need: "custom",
            note: "Maksymalnie 3 użycia na turę.",
          },
        ],
      },
      activation: "aktywna",
      fields: {
        Typ: "[[translokacja|keyword:translokacja]]",
        "Czas rzucania": "darmowe",
        Koszt: "1 Energii",
        Zasięg: "1+1/20 AGY",
        Szansa: "pewne",
        Odnowienie: "3 razy na turę",
      },
      circle: 1,
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
        range: {
          base: 1,
          scale: {
            characteristic: "AGY",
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
      id: "ability:chodzacy_po_wietrze:blyskajace_ostrze",
      kind: "ability",
      name: "Błyskające Ostrze",
      page: 306,
      text: "Wzmacniasz swój kolejny atak podstawowy przy użyciu miecza, topora lub broni drzewcowej. Zada on dodatkowo 1/20 WS obrażeń. Jeśli trafi on krytycznie [nawet jeśli zostanie zniweczony [[reakcją|keyword:reakcja_2]] lub blokiem], będziesz mógł wyprowadzić w cel 2 szybkie ataki podstawowe, jednak szansa na sukces każdego z nich będzie zmniejszona o 30. Można użyć raz na turę.",
      combat: {
        effect: {
          kind: "buff",
          bonuses: [
            {
              kind: "damage",
              scope: { kind: "basicAttack" },
              amount: "1/20 WS",
              when: [
                {
                  kind: "judged",
                  note: "Kolejny atak podstawowy mieczem, toporem lub bronią drzewcową.",
                },
              ],
            },
            {
              kind: "reminder",
              note: "Krytyk wzmocnionego ataku pozwala wyprowadzić 2 szybkie ataki podstawowe w ten sam cel, każdy z karą −30, nawet jeśli cel zniweczył krytyk.",
            },
          ],
        },
        pending: [
          {
            need: "buff",
            note: "Zużyj wzmocnienie tylko przy ataku podstawowym mieczem, toporem lub bronią drzewcową.",
          },
        ],
      },
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "wzmocnienie ataku",
        Obrażenia: "+1/20 WS [fizyczne]",
        "Czas rzucania": "darmowe",
        Koszt: "4 Energii",
        Szansa: "WS + MBB",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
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
      id: "ability:chodzacy_po_wietrze:chodzenie_po_powietrzu",
      kind: "ability",
      name: "Chodzenie po powietrzu",
      page: 306,
      text: "Akcja bieg pozwala Mnichowi przebiec po pionowej powierzchni. Zabiera jednak wtedy dodatkowy punkt Kondycji. Może zakończyć turę na pionowej powierzchni, jednak jeśli na początku kolejnej tury nie będzie kontynuował tej akcji, zacznie spadać z owej powierzchni.",
      activation: "pasywna",
      circle: 1,
      requirements: ["SPT + AGY >= 70"],
      combat: {
        passive: [
          {
            kind: "cost",
            scope: { kind: "basicAction", actionId: "action:bieg" },
            resource: "stamina",
            amount: 1,
            when: [{ kind: "judged", note: "Bieg po pionowej powierzchni." }],
          },
          {
            kind: "reminder",
            note: "Jeśli na początku kolejnej tury nie kontynuujesz biegu po pionowej powierzchni, zaczynasz spadać.",
          },
        ],
      },
      puCost: 0,
      requirementRules: [
        [
          {
            kind: "stat",
            stats: ["SPT", "AGY"],
            min: 70,
          },
        ],
      ],
    },
    {
      id: "ability:chodzacy_po_wietrze:grad_piesci",
      kind: "ability",
      name: "Grad Pięści",
      page: 306,
      text: "Wyprowadzasz we wroga serię ciosów. Wymaga posiadania przynajmniej jednej wolnej ręki. Każdy trafiony atak regeneruje 1 Energii. Można użyć maksymalnie raz na turę.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Wymaga co najmniej jednej wolnej ręki.",
          },
        ],
        triggers: [
          {
            on: "hit",
            scope: {
              kind: "ability",
              abilityId: "ability:chodzacy_po_wietrze:grad_piesci",
            },
            gain: [
              {
                pool: {
                  resource: "energy",
                },
                amount: 1,
              },
            ],
          },
        ],
      },
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "uderzenie, grad (4)",
        Obrażenia: "1d8 + 1/20 AGY + 1/20 STR [fizyczne]",
        "Czas rzucania": "0,5 tury",
        Koszt: "6 Energii",
        Szansa: "„Sztuki Walki” + 5",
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
        cooldown: {
          every: 1,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:chodzacy_po_wietrze:kopniecia_obracajacego_sie_zurawia",
      kind: "ability",
      name: "Kopnięcia Obracającego się Żurawia",
      page: 306,
      text: "Zadajesz obrażenia wszystkim wrogom wokół siebie.",
      combat: {},
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "uderzenie, [[rozbłysk|keyword:rozblysk]]",
        Obrażenia: "1d6 + 1/10 AGY [fizyczne]",
        "Czas rzucania": "0,5 Tury",
        Koszt: "3 Energii",
        Szansa: "„Sztuki Walki” +10",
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
      id: "ability:chodzacy_po_wietrze:precyzja_ciecia",
      kind: "ability",
      name: "Precyzja Cięcia",
      page: 306,
      text: "Możesz używać akcji „Celowanie”, by zwiększyć szansę na sukces najbliższego ataku podstawowego w tej lub kolejnej turze [zamiast strzału podstawowego]. Celowanie zwiększa szansę na trafienie krytyczne „celowanego” ataku podstawowego o 3%.",
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 2 },
          consumedBy: { kind: "basicAttack" },
          noManualExit: true,
          bonuses: [
            { kind: "chance", scope: { kind: "basicAttack" }, amount: 10 },
            { kind: "critRange", scope: { kind: "basicAttack" }, amount: 3 },
          ],
        },
        passive: [
          {
            kind: "reminder",
            note: "Włącz przy Celowaniu w ataku podstawowym zamiast w strzale podstawowym.",
          },
        ],
      },
      activation: "pasywna",
      circle: 1,
    },
    {
      id: "ability:chodzacy_po_wietrze:ruch_to_zdrowie",
      kind: "ability",
      name: "Ruch to zdrowie",
      page: 306,
      text: "Jeśli w przeciągu tury przemieściłeś się, na jej koniec otrzymujesz 1 punkt Energii.",
      combat: {
        triggers: [
          {
            on: "turnEnd",
            when: [
              {
                kind: "judged",
                note: "Jeśli postać przemieściła się w tej turze, odzyskaj 1 Energii.",
              },
            ],
            gain: [{ pool: { resource: "energy" }, amount: 1 }],
          },
        ],
      },
      activation: "pasywna",
      circle: 1,
    },
    {
      id: "ability:chodzacy_po_wietrze:statuetka_bialego_tygrysa",
      kind: "ability",
      name: "Statuetka Białego Tygrysa",
      page: 306,
      text: "Przywołujesz statuetkę przepełnioną energią Ki. Na koniec tury, statuetka zadaje obrażenia [[natychmiastowe|keyword:natychmiastowe]] jednemu wybranemu celowi w zasięgu. Statuetka jest średnia i ma 8 życia. Można kontrolować jednocześnie maksymalnie jedną statuetkę (dowolnego rodzaju).",
      combat: {
        pending: [
          {
            need: "summon",
            note: "Średnia statuetka na 2 tury, 8 Życia, najwyżej 1 dowolnego rodzaju. Na koniec tury atak podstawowy −2 obrażeń w zasięgu 5 j.",
          },
        ],
      },
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]]",
        "Czas rzucania": "0,5 tury",
        Obrażenia: "równe atakowi podstawowemu – 2 [fizyczne]",
        Koszt: "4 Energii",
        Zasięg: "10 j.",
        "Zasięg (efektu)": "5j.",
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
      id: "ability:chodzacy_po_wietrze:wiatry_krytyczne",
      kind: "ability",
      name: "Wiatry Krytyczne",
      page: 306,
      text: "Zwiększa szansę na Trafienie Krytyczne ataków Mnicha o 4.",
      combat: {
        passive: [
          {
            kind: "critRange",
            scope: {
              kind: "basicAttack",
            },
            amount: 4,
          },
          {
            kind: "critRange",
            scope: {
              kind: "basicShot",
            },
            amount: 4,
          },
        ],
      },
      activation: "pasywna",
      circle: 2,
    },
    {
      id: "ability:chodzacy_po_wietrze:kopniecie_jak_latajacy_smok",
      kind: "ability",
      name: "Kopnięcie jak Latający Smok",
      page: 307,
      text: "Skaczesz z nogą wysuniętą do przodu, przemieszczając się na ogromny dystans i zadając obrażenia wszystkim po drodze. Jeśli zdolność ta trafi krytycznie, regeneruje 1 punkt Energii za każdy trafiony cel. Nie generuje Ataków Okazji. Zdolności można zarówno unikać jak i parować.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Przy trafieniu krytycznym odzyskaj 1 Energii za każdy trafiony cel.",
          },
        ],
      },
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "[[translokacja|keyword:translokacja]], uderzenie, przeszycie",
        Obrażenia: "1d10+1/20 AGY [fizyczne]",
        "Czas rzucania": "0,5 tury",
        Koszt: "6 Energii",
        Zasięg: "4+1/10 AGY",
        Szansa: "„Sztuki Walki”",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 6,
          },
        ],
        range: {
          base: 4,
          scale: {
            characteristic: "AGY",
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
      id: "ability:chodzacy_po_wietrze:pancerz_wiatru",
      kind: "ability",
      name: "Pancerz Wiatru",
      page: 307,
      text: "Po wyprowadzeniu trafienia krytycznego [nawet jeśli zostało zniweczone], twój Pancerz wzrasta o 1 do początku twojej następnej tury. Bonus z tej zdolności kumuluje się maksymalnie 2 razy.",
      combat: {
        counters: [{ id: "pancerz_wiatru", name: "Pancerz Wiatru", max: 2 }],
        passive: [
          {
            kind: "stat",
            grant: { kind: "armor", amount: 1 },
            when: [
              {
                kind: "poolAtLeast",
                pool: { counter: "pancerz_wiatru" },
                amount: 1,
              },
            ],
          },
          {
            kind: "stat",
            grant: { kind: "armor", amount: 1 },
            when: [
              {
                kind: "poolAtLeast",
                pool: { counter: "pancerz_wiatru" },
                amount: 2,
              },
            ],
          },
          {
            kind: "reminder",
            note: "Uwzględnij także zniweczone trafienie krytyczne przy naliczaniu Pancerza Wiatru.",
          },
        ],
        triggers: [
          {
            on: "crit",
            gain: [{ pool: { counter: "pancerz_wiatru" }, amount: 1 }],
          },
          {
            on: "turnStart",
            gain: [{ pool: { counter: "pancerz_wiatru" }, amount: -2 }],
          },
        ],
      },
      activation: "pasywna",
      circle: 3,
      puCost: 2,
    },
    {
      id: "ability:chodzacy_po_wietrze:polaczenie_duszy",
      kind: "ability",
      name: "Połączenie Duszy",
      page: 307,
      text: "Twoja broń zyskuje połączenie z twoją duszą. W momencie wykupienia tej zdolności wybierz jedną z poniższych esencji, która przeniknie z twojego wnętrza i zasili broń. Dodatkowo możesz dematerializować i materializować swoją broń jako darmową akcję [raz na turę]. Możesz złączyć z duszą maksymalnie 3 bronie na raz. Połączenie broni z duszą wymaga medytacji i zajmuje co najmniej 30 minut. Jeśli nie korzystasz z żadnej broni, twoje nieuzbrojone ataki czerpią korzyści z wybranego efektu.\n- Cień: zwiększa szansę na sukces ataku podstawowego o 5. ataki podstawowe zmniejszają skuteczność leczenia otrzymywanego przez cel do końca kolejnej tury Mnicha o 2.\n- Ogień: pierwsze trafienie atakiem podstawowym w turze zada celowi obrażenia zwiększone o d4.\n- Woda: cel trafiony atakiem [wykonano rzut na obrażenia] zostaje spowolniony [2,1]. Dodatkowo, trafienia krytyczne twoich ataków podstawowych przywracają Ci 2 Energii.\n- Wiatr: akcja „Celowanie” staje się akcją darmową, którą można wykonać raz na turę. Trafienie krytyczne atakiem podstawowym sprawia, że możesz przemieścić się o 1+1/20 SPT j. w wybranym kierunku [generuje ataki okazji].\n- Ziemia: niweluje efekty „Pecha” przy rzutach 96-100. Wciąż liczą się jako niepowodzenie.\n- Błyskawica: trafienia krytyczne twoich ataków wywołują wiązkę błyskawic, która zada celowi 1d4+1 obrażeń [[przebijających|keyword:przebijajace]] [Błyskawica] i przeskoczy na maksymalnie 2 inne cele w zasięgu 3+1/20 SPT j. od celu ataku.\n- Światło: ataki podstawowe nakładają na swoje cele ładunek „Światła”. Póki znajduje się on na celu, szansa na sukces akcji ofensywnych twoich sojuszników [nie Mnicha] w ten cel wzrasta o 10. Kiedy istota otrzyma obrażenia od istoty innej niż Mnich, ładunek ulegnie detonacji i znika. Detonacja ładunku zadaje d4 [[prawdziwych|keyword:prawdziwe]] obrażeń.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Połącz z duszą do 3 broni po co najmniej 30 minutach medytacji. Materializacja lub dematerializacja broni jest darmowa raz na turę. Wybrana esencja działa też bez broni.",
          },
          {
            kind: "reminder",
            note: "Cień: trafiony cel otrzymuje o 2 mniej leczenia do końca kolejnej tury Mnicha.",
          },
          {
            kind: "reminder",
            note: "Woda: trafienie spowalnia cel (2,1). Wiatr: po krytyku ataku podstawowego możesz przemieścić się o 1+1/20 SPT j., generując ataki okazji.",
          },
          {
            kind: "reminder",
            note: "Błyskawica: po krytyku 1d4+1 przebijających obrażeń Błyskawicą, przeskok na maksymalnie 2 cele do 3+1/20 SPT j. od trafionego celu.",
          },
          {
            kind: "reminder",
            note: "Światło: atak podstawowy oznacza cel; akcje ofensywne sojuszników przeciw niemu mają +10 do sukcesu. Obrażenia od innej istoty detonują znacznik za d4 prawdziwych obrażeń.",
          },
        ],
        pending: [
          {
            need: "scopedBonus",
            note: "Esencja Cienia: +5 do ataku podstawowego połączoną bronią lub bez broni. Ogień: +d4 obrażeń przy pierwszym trafieniu atakiem podstawowym w turze.",
          },
          {
            need: "trigger",
            note: "Esencja Wody: +2 Energii przy krytyku ataku podstawowego.",
          },
          {
            need: "custom",
            note: "Esencja Wiatru: Celowanie darmowe raz na turę. Esencja Ziemi: 96–100 bez Pecha, nadal porażka.",
          },
        ],
      },
      activation: "pasywna",
      circle: 3,
      puCost: 3,
    },
    {
      id: "ability:chodzacy_po_wietrze:przeminelo_z_trafieniem_krytycznym",
      kind: "ability",
      name: "Przeminęło z trafieniem krytycznym",
      page: 307,
      text: "Wszystkie zdolności, które zadają obrażenia, mogą wywołać trafienie krytyczne [nie działa w przypadku zdolności zapewnianych przez przedmioty]. Zdolności typu „grad” nie zadają 150% obrażeń w przypadku trafienia krytycznego, a zamiast tego powodują wyprowadzenie jednego dodatkowego ciosu z serii – może być nadliczbowy [np. zdolność „grad (4)” może wyprowadzić 5 instancji obrażeń].",
      combat: {
        pending: [
          {
            need: "scopedBonus",
            note: "Zdolności zadające obrażenia mogą trafić krytycznie z wyłączeniem zdolności z przedmiotów. Grad daje 1 dodatkowy cios zamiast 150% obrażeń.",
          },
        ],
      },
      activation: "pasywna",
      circle: 3,
      puCost: 3,
    },
    {
      id: "ability:chodzacy_po_wietrze:zlamanie_limitu_predkosc",
      kind: "ability",
      name: "Złamanie Limitu: Prędkość",
      page: 307,
      text: "„Złamanie Limitu”!] Na 2 tury [wliczając obecną] zyskujesz możliwość powtarzania akcji tego samego typu. W tym czasie, możesz użyć jednej akcji „Ruch” na turę jako akcji darmowej. Można użyć raz na 4 tury.",
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 2 },
          noManualExit: true,
          bonuses: [
            {
              kind: "castTime",
              scope: { kind: "basicAction", actionId: "action:ruch" },
              castTime: { free: true },
              when: [{ kind: "judged", note: "Jeden wybrany Ruch na turę." }],
            },
          ],
        },
        pending: [
          {
            need: "buff",
            note: "Przez 2 tury włącznie z obecną można powtarzać akcje tego samego typu.",
          },
        ],
      },
      activation: "aktywna",
      circle: 3,
      puCost: 3,
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowe",
        Koszt: "4 Energii, 3 Kondycji",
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
    },
    {
      id: "ability:chodzacy_po_wietrze:zlamanie_limitu_piesci_smoka",
      kind: "ability",
      name: "Złamanie Limitu: Pięści Smoka",
      page: 308,
      text: '„Złamanie Limitu”!] Na 3 tury [wliczając obecną] twoje zdolności wymagające wolnej ręki oraz ataki podstawowe zadają dodatkowo 1d6+1 obrażeń [[prawdziwych|keyword:prawdziwe]] [Ogień] w [[stożku|keyword:stozek]] za celem (nie wliczając celu). Efekt może aktywować się raz na turę. Podczas trwania zdolności, trafienie krytyczne akcji ofensywnej podwaja te obrażenia i skraca czas odnowienia "Ognistej Pięści" o dodatkową turę. Można użyć raz na 10 tur.',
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
              note: "Raz na turę atak podstawowy lub zdolność wymagająca wolnej ręki zadaje 1d6+1 prawdziwych obrażeń Ogniem w stożku za celem, z wyłączeniem celu. Krytyk akcji ofensywnej podwaja te obrażenia.",
            },
          ],
        },
        pending: [
          {
            need: "modifiesOther",
            note: "W trakcie 3 tur działania krytyk ofensywny skraca odnowienie Ognistej Pięści o dodatkową 1 turę.",
          },
        ],
      },
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie, [[prawdziwe|keyword:prawdziwe]]",
        "Czas rzucania": "darmowe",
        Koszt: "3 Energii, 2 kondycji",
        Szansa: "pewne",
        Odnowienie: "raz na 10 tur",
      },
      circle: 3,
      puCost: 2,
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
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
