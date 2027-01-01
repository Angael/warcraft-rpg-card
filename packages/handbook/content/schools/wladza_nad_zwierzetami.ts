import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:wladza_nad_zwierzetami",
    kind: "abilitySchool",
    name: "Władza nad Zwierzętami",
    page: 278,
    parentId: "class:lowca",
    text: "",
    classId: "class:lowca",
  },
  abilities: [
    {
      id: "ability:wladza_nad_zwierzetami:zwierzecy_towarzysz",
      kind: "ability",
      name: "Zwierzęcy Towarzysz",
      page: 278,
      text: "Pasywna: Łowca zawsze ma przy swoim boku Zwierzęcego Towarzysza. Posiada odrębną turę na wykonywanie akcji, bezpośrednio przed lub po Łowcy.\n\nMożna wybrać jednego z trzech podstawowych typów towarzyszy. Dokładny gatunek zwierzęcia z jakim postać rozpoczyna grę jest wyborem gracza – jednak nie może być to zwierzę latające (do ustalenia z Mistrzem Gry).\n\nGdy Łowca traci przytomność, towarzysz musi zdać test na „Odwagę”, jeśli go nie zda, doznaje efektu „Strachu”. Łowca może porzucić i zmienić towarzysza.\n\nAktywna: Łowca próbuje oswoić napotkaną bestię. Stanie się ona jego nowym Towarzyszem [zamiast poprzedniego]. Typ nowego towarzysza [ofensywny, defensywny, przebiegły] określa Mistrz Gry.",
      summons: [
        {
          text: "jednego z trzech podstawowych typów towarzyszy",
          creatures: [
            "creature:ofensywny_przywolany",
            "creature:defensyny_przywolany",
            "creature:przebiegly_przywolany",
          ],
        },
      ],
      circle: 1,
      activation: "pasywna/aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        "Czas rzucania": "30 minut",
        Koszt: "wstrzymuje regenerację Energii",
        Szansa:
          "CHA+15+/-odpowiedni modyfikator (3 rzuty – za każde 10 minut rzucania)",
      },
      mechanics: {
        castTime: {
          minutes: 30,
        },
      },
    },
    {
      id: "ability:wladza_nad_zwierzetami:trik",
      kind: "ability",
      name: "Trik",
      page: 278,
      text: "Polecasz Towarzyszowi wykonać jakąś wyznaczoną akcję.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "komenda",
        "Czas rzucania": "1 tura",
        Szansa: "CHA+30+/-modyfikator za trudność Triku",
      },
      mechanics: {
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:wladza_nad_zwierzetami:za_przykladem",
      kind: "ability",
      name: "Za Przykładem",
      page: 278,
      text: "Zadanie wrogowi obrażeń krytycznych atakiem podstawowym lub strzałem podstawowym powoduje, że twój Zwierzęcy Towarzysz zaatakuje cel, wykonując w niego darmowy atak podstawowy (jeśli ma taką możliwość).",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:wladza_nad_zwierzetami:aspekt_geparda",
      kind: "ability",
      name: "Aspekt Geparda",
      page: 278,
      text: "Zwiększa zasięg wszystkich ruchów twoich i Towarzysza o 1.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "stan",
        "Czas rzucania": "1 tura",
        Koszt: "brak",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [],
        castTime: {
          turns: 1,
        },
      },
      grants: [
        {
          kind: "movement",
          movement: 1,
          charge: 1,
          run: 1,
          when: {
            activeStance: "ability:wladza_nad_zwierzetami:aspekt_geparda",
          },
        },
      ],
    },
    {
      id: "ability:wladza_nad_zwierzetami:wylizanie_ran",
      kind: "ability",
      name: "Wylizanie Ran",
      page: 278,
      text: "Przywracasz punkty Życia swojego Zwierzęcego towarzysza do pełna. Można użyć jedynie poza walką.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        "Czas rzucania": "10 minut",
        Koszt: "wstrzymuje bazową regenerację Energii",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          minutes: 10,
        },
      },
    },
    {
      id: "ability:wladza_nad_zwierzetami:strzala_z_przyneta",
      kind: "ability",
      name: "Strzała z Przynętą",
      page: 278,
      text: "Przygotowujesz strzałę z porcją pokarmu dla twojego zwierzaka. Jeśli strzał podstawowy wzmocniony tą zdolnością trafi w cel, kolejny atak/strzał podstawowy Towarzysza wymierzony w ten cel będzie miał szansę na sukces zwiększoną o 10 oraz obrażenia zwiększone o 1/20 CHA.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie strzału",
        "Czas rzucania": "darmowe",
        Koszt: "1 Punkt Przygotowania + porcja pokarmu dla Towarzysza",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:wladza_nad_zwierzetami:rozkaz_zabicia",
      kind: "ability",
      name: "Rozkaz zabicia",
      page: 278,
      text: "Zwiększa szansę na trafienie twojego zwierzaka o 20% na kilka tur.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "komenda, wzmocnienie",
        "Czas działania": "3+1/20 CHA tury",
        "Czas rzucania": "0,5 tury",
        Koszt: "2 Energii",
        Szansa: "CHA+30",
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
      id: "ability:wladza_nad_zwierzetami:gniew_bestii",
      kind: "ability",
      name: "Gniew Bestii",
      page: 278,
      text: "Zwiększa obrażenia zadawane przez Zwierzęcego Towarzysza o 1 i jego szansę na trafienie o 10.",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:wladza_nad_zwierzetami:skoordynowany_atak",
      kind: "ability",
      name: "Skoordynowany atak",
      page: 279,
      text: "Ty i twój towarzysz razem atakujecie cel, zadając mu obrażenia. Cel musi być w zasięgu ataku/strzału podstawowego zarówno Łowcy jak i Towarzysza.\n\nZdolność może zadawać obrażenia krytyczne, jednak zamiast zadawać 150% obrażeń, jej obrażenia rosną o 1d4+1. Zdolności można użyć nie częściej niż raz na 4 tury. Każde trafienie ataku/strzału podst. twojego Towarzysza (osiągnięto sukces na trafienie, niezależnie od [[reakcji|keyword:reakcja_2]] celu) zmniejsza koszt Energii zdolności o 1.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "komenda, uderzenie/strzał",
        Obrażenia: "1d10+1d4+1/20 AGY + 1/10 CHA [fizyczne]",
        "Czas rzucania": "1 tura (Zwierzęcy Towarzysz), 0,5 tury (Łowca)",
        Koszt: "4 Energii",
        Szansa: "0,5 x (WS + MBB lub BS + MBS) + CHA + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        cooldown: {
          every: 4,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:wladza_nad_zwierzetami:zwierzak_gruboskorny",
      kind: "ability",
      name: "Zwierzak Gruboskórny",
      page: 279,
      text: "Zwiększa Pancerz zwierzaka o 1 i wartość jego Życia o 5+1/5 Poziomu.",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:wladza_nad_zwierzetami:drapieznik_doskonaly",
      kind: "ability",
      name: "Drapieżnik doskonały",
      page: 279,
      text: "Zwiększa zasięg ruchu towarzysza o +1/+1/+1, jak również zapewnia dodatkowy bonus w zależności od typu:\n\n- Ofensywny – +3% szansy na trafienie krytyczne (Towarzysza i Łowcy);\n- Defensywny – +1 punkt pancerza;\n- Przebiegły – +1 dodatkową [[reakcję|keyword:reakcja_2]] na turę.\n\n### Awanse (4)\n\nZwiększa Maksymalne Życie Towarzysza o +8.\n\n### Awanse (8)\n\nZapewnia Towarzyszowi +5 do szansy na sukces ataku/strzału podstawowego. Zwiększa obrażenia ataku/strzału podstawowego Towarzysza o +1.\n\n### Awanse (12)\n\nZapewnia Towarzyszowi dodatkowy bonus zależny od jego typu:\n\n- Ofensywny – zwiększa obrażenia ataku podstawowego o 1d4-1;\n- Defensywny – zapewnia dodatkowo +1 Pancerza, +5 do szansy na „Paradę”, jak również +4 Życia;\n- Przebiegły – zwiększa obrażenia „Trujących Ataków” do 4 punktów obrażeń na turę, jak również sprawia, że akcja „Bieg” wzmocniona „Zmianą Pozycji” nie generuje ataków okazji.",
      circle: 3,
      activation: "pasywna",
      puCost: 4,
    },
    {
      id: "ability:wladza_nad_zwierzetami:zwierzeta_pod_ochrona",
      kind: "ability",
      name: "Zwierzęta pod Ochroną",
      page: 279,
      text: "Zwierzęcy Towarzysz regeneruje 2 punkt Życia za każdym razem, gdy zadaje wrogowi obrażenia atakiem lub strzałem podstawowym. Zwiększa maksymalne Życie Towarzysza o 6.",
      circle: 3,
      activation: "pasywna",
      puCost: 3,
    },
    {
      id: "ability:wladza_nad_zwierzetami:rozkaz_szarzy",
      kind: "ability",
      name: "Rozkaz Szarży",
      page: 279,
      text: "Zwierzak szarżuje na dużym dystansie, zadając obrażenia wszystkim celom w linii i mając szansę na ich [[ogłuszenie|keyword:ogluszenie_x]]. Przemieszczenie nie generuje ataków okazji. Można użyć raz na 4 tury.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "komenda, [[translokacja|keyword:translokacja]], przeszycie, [[ogłuszenie|keyword:ogluszenie_x]] (10)",
        Obrażenia: "1d10+1/10 AGY [fizyczne]",
        "Czas rzucania": "1 tura (zwierzaka), 0,5 tury (łowcy)",
        Zasięg: "3+1/20 AGY",
        Koszt: "5 Energii",
        Szansa: "CHA+15",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
          },
        ],
        range: {
          base: 3,
          scale: {
            characteristic: "AGY",
            add: 1,
            per: 20,
          },
        },
        cooldown: {
          every: 4,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:wladza_nad_zwierzetami:aspekty_bestii",
      kind: "ability",
      name: "Aspekty Bestii",
      page: 279,
      text: "Zwierzęcy Towarzysz czerpie również korzyści z aspektu wybranego przez Łowcę. W przypadku Aspektów, które i tak obejmują normalnie Towarzysza, bonus przez nie zapewniany jest podwajany.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:wladza_nad_zwierzetami:zabkowany_strzal",
      kind: "ability",
      name: "Ząbkowany strzał",
      page: 279,
      text: "Wzmacniasz swój strzał podstawowy, by pobudzić dzikość Towarzysza. Jeśli strzał trafi w cel [nie zostanie zablokowany lub zniweczy reakcją], Towarzysz wyprowadzi w niego darmowy atak lub strzał podstawowy [o ile jest w zasięgu]. Można użyć maksymalnie raz na turę.",
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "wzmocnienie strzału",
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
          unit: "turn",
        },
      },
    },
    {
      id: "ability:wladza_nad_zwierzetami:sztuczka",
      kind: "ability",
      name: "Sztuczka",
      page: 280,
      text: "Twój towarzysz może wykonać nagłą sztuczkę w czasie walki. Można użyć zdolności na poniższe sposoby:\n- Towarzysz może przeturlać się o 3 j. Jeśli wykonano z sukcesem, towarzysz odzyskuje 0,5 tury. Generuje ataki Okazji.\n- Towarzysz może przemieścić się za istotę, z którą jest w zwarciu. Kolejny atak/strzał podstawowy który Towarzysz wyprowadzi w cel za który się przemieścił, będzie niemożliwy do zniweczenia [[reakcją|keyword:reakcja_2]].\n- Towarzysz może zamienić się z chętnym sojusznikiem [mogącym się przemieścić] w odległości do 2 j. miejscami. Nie generuje Ataków Okazji.\n\nSztuczki można użyć raz na 3 tury. Nie można użyć, kiedy Łowca jest nieprzytomny.",
      circle: 3,
      activation: "pasywna",
      fields: {
        Typ: "[[translokacja|keyword:translokacja]]",
        "Czas rzucania": "0,5 tury (Towarzysza), darmowe (Łowcy)",
        Koszt: "darmowe",
        Szansa: "CHA+30",
        Odnowienie: "raz na 3 tury",
      },
      requirements: ["zdolność „Trik”"],
      puCost: 0,
      mechanics: {
        cost: [],
        cooldown: {
          every: 3,
          unit: "turn",
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:wladza_nad_zwierzetami:trik"],
          },
        ],
      ],
    },
  ],
};

export default data;
