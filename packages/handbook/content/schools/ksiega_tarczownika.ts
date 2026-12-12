import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:ksiega_tarczownika",
    kind: "abilitySchool",
    name: "Księga Tarczownika",
    page: 469,
    images: [
      {
        src: "/wiki/images/abilitySchool/ksiega_tarczownika.avif",
        page: 469,
        width: 512,
        height: 512,
      },
      {
        src: "/wiki/images/abilitySchool/ksiega_tarczownika_02.avif",
        page: 473,
        width: 1178,
        height: 897,
      },
    ],
    text: "TALENTY TARCZOWNIKA",
    classId: "class:paladyn",
  },
  abilities: [
    {
      id: "ability:ksiega_tarczownika:defensywne_nastawienie",
      kind: "ability",
      name: "Defensywne nastawienie",
      page: 469,
      text: "Po udanym „Bloku”, otrzymujesz Osłonę o wartości 1/15 CHA do końca twojej najbliższej tury.",
      combat: {
        pending: [
          {
            need: "buff",
            note: "Udany Blok daje Osłonę 1/15 CHA do końca najbliższej tury.",
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:ksiega_tarczownika:fala_pokoju",
      kind: "ability",
      name: "Fala Pokoju",
      page: 469,
      text: 'Tarczownik uderza w swoją tarczę uwalniając potężną falę świetlistej energii, która odpycha przeciwników o 3j. i nakłada na nich klątwę "Zakazu agresji" na 2 tury. Cele mogą wykonać darmowy test na „Wytrzymałość”, by zniwelować odepchnięcie. [Odepchniecie działa na istoty bardzo duże [3x3] lub mniejsze, jak również na obiekty o masie do SPT x 10 kg.] Zakaz agresji: Wszystkie obrażenia zadawane przez postać zostają zmniejszone o 2 (nie kumuluje się).',
      combat: {},
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "pocisk, stożek, klątwa",
        "Czas rzucania": "1 tura",
        Koszt: "3 Energii",
        Szansa: "UM+15",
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
      id: "ability:ksiega_tarczownika:niegodziwe_narzedzia_dwie_tarcze_sprawiedliwosci",
      kind: "ability",
      name: "Niegodziwe narzędzia: Dwie tarcze sprawiedliwości",
      page: 469,
      text: "Paladyn odrzuca możliwość dzierżenia jakichkolwiek broni poza tarczą. Trzymanie broni nie będącej tarczą zadaje Paladynowi 1d4 obrażeń [[prawdziwych|keyword:prawdziwe]] [Moc Święta] pod koniec jego tury. Tarcza podniesiona przez Tarczownika staje się bronią jednoręczną, która zadaje 1d4 + 1/20 SPT obrażeń. Możesz korzystać z dwóch tarcz, wówczas szansa na blok to średnia wartość bloku obu tarcz +5%. Przy trafionym ataku jedną z tarczy, możesz wykonać atak drugą z tarcz w ten sam cel.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Przy dwóch tarczach szansa Bloku to średnia wartości Bloku obu tarcz +5%.",
          },
          {
            kind: "reminder",
            note: "Po trafieniu jedną tarczą możesz zaatakować ten sam cel drugą.",
          },
        ],
        pending: [
          {
            need: "passive",
            note: "Tarcza staje się bronią jednoręczną z obrażeniami 1d4+1/20 SPT.",
          },
          {
            need: "trigger",
            note: "Trzymanie broni innej niż tarcza zadaje 1d4 prawdziwych obrażeń (Moc Święta) pod koniec tury.",
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:ksiega_tarczownika:niegodziwe_narzedzia_wielka_tarcza_opieki",
      kind: "ability",
      name: "Niegodziwe narzędzia: Wielka Tarcza Opieki",
      page: 469,
      text: "Paladyn odrzuca możliwość dzierżenia jakichkolwiek broni poza tarczą. Trzymanie broni nie będącej tarczą zadaje Paladynowi 1d4 obrażeń [[prawdziwych|keyword:prawdziwe]] [Moc Święta] pod koniec jego tury. Jakakolwiek tarcza podniesiona przez Tarczownika zostaje świetliście rozszerzona, stając się bronią dwuręczną zadającą 1d6 + 1/20 SPT obrażeń. Szansa na paradę jest obliczana za pomocą średniej wartości Walki Wręcz (WS) i Ducha (SPT) [zamiast WS].",
      combat: {
        pending: [
          {
            need: "passive",
            note: "Tarcza staje się bronią dwuręczną z obrażeniami 1d6+1/20 SPT. Parada korzysta ze średniej WS i SPT zamiast WS.",
          },
          {
            need: "trigger",
            note: "Trzymanie broni innej niż tarcza zadaje 1d4 prawdziwych obrażeń (Moc Święta) pod koniec tury.",
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:ksiega_tarczownika:zakonczenie_konfliktu",
      kind: "ability",
      name: "Zakończenie konfliktu",
      page: 469,
      text: "Tarczownik skupia się na konkretnym przeciwniku. Szansa na sparowanie ataków celu zwiększa się o 20 do kolejnej tury tarczownika. Udane sparowanie liczy się jako próba rozbrojenia przeciwnika. Dodatkowo, cel wykonuje darmowy test na „Wytrzymałość”. Jeśli go nie zda, zostanie odepchnięty o 1 j. do tyłu [o ile jest duży lub mniejszy]. Nie możesz wykonywać akcji ofensywnych wobec tego celu do końca swojej kolejnej tury. Można użyć tylko raz na jednym przeciwniku w ciągu walki. Można użyć maksymalnie raz na turę.",
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 2 },
          bonuses: [
            {
              kind: "chance",
              scope: { kind: "reaction", skillIds: ["skill:parada"] },
              amount: 20,
              when: [
                {
                  kind: "judged",
                  note: "Tylko przeciw atakom wybranego przeciwnika do początku kolejnej tury Tarczownika.",
                },
              ],
            },
            {
              kind: "reminder",
              note: "Udana Parada to też próba rozbrojenia. Nie atakuj wskazanego celu do końca następnej tury. Raz na turę i raz na przeciwnika w walce.",
            },
          ],
        },
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie",
        Koszt: "3 Energii",
        "Czas rzucania": "darmowe",
        Szansa: "Pewne",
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
      id: "ability:ksiega_tarczownika:ognista_tarcza",
      kind: "ability",
      name: "Ognista tarcza",
      page: 471,
      text: "Paladyn napełnia swoją tarczę energią sprawiając, że staje ona w płomieniach. Na koniec każdej tury postać może zadać 1 prawdziwych obrażeń celowi znajdującemu się w zwarciu.",
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 3 },
          bonuses: [
            {
              kind: "reminder",
              note: "Na koniec każdej tury możesz zadać 1 prawdziwych obrażeń celowi w zwarciu.",
            },
          ],
        },
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie",
        Koszt: "3 Energii",
        "Czas rzucania": "darmowe",
        "Czas trwania": "3 tury",
        Szansa: "UM+5",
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
      id: "ability:ksiega_tarczownika:przeplyw_mocy",
      kind: "ability",
      name: "Przepływ mocy",
      page: 471,
      text: "Jeżeli sojusznik jest w zwarciu z Tarczownikiem, jego szansa na sukces akcji ofensywnych zwiększa się o 1+1/5 CHA Tarczownika.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Sojusznik w zwarciu z Tarczownikiem ma +1+1/5 CHA Tarczownika do szansy na akcje ofensywne.",
          },
        ],
      },
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:ksiega_tarczownika:sciana_mocy",
      kind: "ability",
      name: "Ściana mocy",
      page: 471,
      text: "Tarczownik stawia tarczę na ziemi, rozszerzając ja do rozmiarów 3x1 j. Ściana zatrzymuje wszystkie pociski, strzały i wybuchy z obu stron. Wojownik nie może się ruszać ani atakować w trakcie działania umiejętności. Umiejętność dezaktywuje się, jeżeli tarcza otrzyma więcej niż 2 x SPT obrażeń. Podtrzymywanie tarczy nie pobiera energii. Można użyć raz na 10 minut.",
      combat: {
        effect: {
          kind: "sustained",
          duration: { turns: 4 },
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
              note: "Ściana 3×1 j. zatrzymuje pociski, strzały i wybuchy z obu stron. Znika po przyjęciu ponad 2 × SPT obrażeń.",
            },
            {
              kind: "reminder",
              note: "Podczas podtrzymywania nie można się poruszać ani atakować.",
            },
          ],
        },
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "Natychmiastowe, podtrzymywane (3)",
        Koszt: "5 Energii",
        Szansa: "Pewne",
        "Czas rzucania": "1 Tura",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
          },
        ],
        castTime: {
          turns: 1,
        },
        cooldown: {
          every: 10,
          unit: "minute",
        },
      },
    },
    {
      id: "ability:ksiega_tarczownika:sciezka_tarczy",
      kind: "ability",
      name: "Ścieżka Tarczy",
      page: 471,
      text: "Daje dostęp do Drzewka talentów Tarczownika. Gracz sam wybiera, z którego z Drzewek (Paladyna czy Tarczownika) talent wybierze na danym poziomie.",
      combat: {},
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:ksiega_tarczownika:skrzydla_sprawiedliwosci",
      kind: "ability",
      name: "Skrzydła sprawiedliwości",
      page: 471,
      text: "Rozkładasz świetliste skrzydła i delikatnie unosisz się nad ziemię. Skrzydła rozciągają się na 2 j. z twojej prawej i lewej strony, przekierowując w Tarczownika wszystkie wrogie strzały i pociski przechodzące przez skrzydła. Obrażenia od przechwyconych strzałów i pocisków są zmniejszone o 1/20 CHA.",
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 2 },
          bonuses: [
            {
              kind: "reminder",
              note: "Skrzydła sięgają po 2 j. na prawo i lewo; wrogie strzały i pociski przechodzące przez skrzydła przekieruj na Tarczownika, zmniejszając ich obrażenia o 1/20 CHA.",
            },
          ],
        },
      },
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "Wzmocnienie",
        Koszt: "5 Energii",
        "Czas rzucania": "0,5 tury",
        "Czas trwania": "2 tury",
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
      },
    },
    {
      id: "ability:ksiega_tarczownika:swietliste_polaczenie",
      kind: "ability",
      name: "Świetliste połączenie",
      page: 471,
      text: "Łączysz się z sojusznikiem. Jeżeli otrzyma obrażenia [z rąk wroga], regenerujesz 1 Energii. Jeśli ty otrzymasz obrażenia [z rąk wroga], sojusznik ten zregeneruje 1 Energii. Połączenie zostanie zerwane, jeśli istoty nim objęte oddalą się o 12 j. od siebie.",
      combat: {
        effect: {
          kind: "buff",
          duration: { minutes: 60 },
          bonuses: [
            {
              kind: "reminder",
              note: "Gdy połączony sojusznik otrzyma obrażenia od wroga, zyskujesz 1 Energii. Gdy ty otrzymasz takie obrażenia, sojusznik zyskuje 1 Energii. Zerwij połączenie przy oddaleniu o 12 j.",
            },
          ],
        },
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie, dotyk",
        "Zasięg (aktywacja)": "dotyk",
        "Zasięg (połączenia)": "12 j.",
        "Czas rzucania": "1 tura",
        "Czas działania": "1 godzina",
        Koszt: "4 Energii",
        Szansa: "UM+10",
      },
      mechanics: {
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
    },
    {
      id: "ability:ksiega_tarczownika:swietliste_przechwycenie",
      kind: "ability",
      name: "Świetliste przechwycenie",
      page: 471,
      text: "Paladyn za pomocą świetlistej energii osłabia lub niszczy pocisk przelatujący w jego zasięgu. Obrażenia pocisku zmniejszają się o 1d6+1/10 CHA. Tarczownik nie może próbować osłabić i uniknąć tego samego pocisku. Przechwycenie następuje po „Uniku” pierwotnego celu, o ile jest on w zasięgu zdolności.",
      combat: {},
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "reakcja",
        Koszt: "3 Energii",
        Zasięg: "1,5 j.",
        Szansa: "UM+5",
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
            amount: 3,
          },
        ],
        range: {
          base: 1.5,
        },
      },
    },
    {
      id: "ability:ksiega_tarczownika:krytyczna_obrona",
      kind: "ability",
      name: "Krytyczna obrona",
      page: 472,
      text: "Jeżeli wykonasz „Paradę” w zakresie 1-10, wszystkie obrażenia jakie otrzymasz do końca twojej następnej tury zostają zmniejszone o połowę (po redukcji przez pancerz).",
      combat: {
        pending: [
          {
            need: "buff",
            note: "Parada z wynikiem 1–10 zmniejsza otrzymywane obrażenia po Pancerzu o połowę do końca kolejnej tury.",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:ksiega_tarczownika:powidok_potegi",
      kind: "ability",
      name: "Powidok potęgi",
      page: 472,
      text: "Tarczownik tworzy magiczną replikę swojej tarczy o wymiarach 3x1. Replika samoistnie co turę porusza się - 2 j. w stronę w którą została użyta, zadając 1d8+1/10 SPT obrażeń wrogom przez których przenika. Nie można użyć w trakcie działania Ściany mocy.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Nie można użyć Powidoku Potęgi podczas działania Ściany Mocy.",
            when: [
              {
                kind: "effectActive",
                entryId: "ability:ksiega_tarczownika:sciana_mocy",
              },
            ],
          },
        ],
      },
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "pocisk",
        Zasięg: "12+1/10 PER",
        "Czas rzucania": "1 tura",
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
          base: 12,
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
      id: "ability:ksiega_tarczownika:przekazanie_ochrony",
      kind: "ability",
      name: "Przekazanie ochrony",
      page: 472,
      text: "Tarcza rozpada się na drobne elementy, które otaczają twoje ciało zapewniając +2 pancerza oraz zamieniając twoje ręce w bronie jednoręczne zadające 1d6+1/10 SPT obrażeń. W tym stanie nie możesz blokować ani korzystać z innych zdolności.",
      combat: {
        effect: {
          kind: "sustained",
          duration: { turns: 11 },
          upkeep: {
            cost: [{ resource: "energy", amount: 3 }],
            at: "turnStart",
          },
          bonuses: [
            { kind: "stat", grant: { kind: "armor", amount: 2 } },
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
              note: "Nie możesz blokować ani korzystać z innych zdolności.",
            },
          ],
        },
        pending: [
          {
            need: "buff",
            note: "Ręce stają się bronią jednoręczną z obrażeniami 1d6+1/10 SPT.",
          },
        ],
      },
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "wzmocnienie, podtrzymywane (10)",
        "Czas rzucania": "0,5 tury",
        Koszt: "3 Energii na turę",
        Szansa: "UM+10",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
      },
      mechanics: {
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ksiega_tarczownika:swiatlo_pokory",
      kind: "ability",
      name: "Światło Pokory",
      page: 472,
      text: "Tarczownik uczy się skuteczniej bronić swoich sojuszników przed wrogimi atakami. Zwiększa wartość redukcji obrażeń „Świetlistego Przechwycenia” do 1d8+1/10 CHA.\n\n### Awanse (4)\n\nZwiększa wartość redukcji obrażeń „Świetlistego Przechwycenia” do 1d10+1/10 CHA.\n\n### Awanse (8)\n\nZwiększa wartość redukcji obrażeń „Świetlistego Przechwycenia” do 1d12+1/10 CHA.",
      combat: {
        pending: [
          {
            need: "modifiesOther",
            note: "Redukcja Świetlistego Przechwycenia: 1d8+1/10 CHA, po 4 awansach 1d10+1/10 CHA, po 8 awansach 1d12+1/10 CHA.",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 0,
    },
    {
      id: "ability:ksiega_tarczownika:w_miejscu_ucisnionych",
      kind: "ability",
      name: "W miejscu uciśnionych",
      page: 472,
      text: "Poświata światłości otacza wybranego sojusznika i tarczownika. Do początku kolejnej tury tarczownika, wszystkie obrażenia, które ma otrzymać cel, przekierowywane są na Ciebie. Dodatkowo otrzymujesz na ten okres 1/20 CHA Odporności na Magię. Można użyć raz na 4 tury.",
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 1 },
          bonuses: [
            {
              kind: "reminder",
              note: "Przejmujesz obrażenia wybranego sojusznika do początku kolejnej tury.",
            },
          ],
        },
        pending: [
          {
            need: "buff",
            note: "+1/20 CHA Odporności na Magię do początku kolejnej tury.",
          },
        ],
      },
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "wzmocnienie",
        Zasięg: "7",
        "Czas rzucania": "0,5 tury",
        Koszt: "4 Energii",
        Szansa: "UM+10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        range: {
          base: 7,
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
      id: "ability:ksiega_tarczownika:wigor_tarczownika",
      kind: "ability",
      name: "Wigor Tarczownika",
      page: 472,
      text: 'Tarczownik zyskuje określone bonusy, zależne od wartości Żywotności (STA):\n- 30 STA: Jeśli wykonujesz test na "Atletykę", możesz użyć Żywotności zamiast Siły jako bazy\n- 35 STA: Jeżeli ktoś próbuje przejść przez pole zajęte przez Tarczownika, rzut odbywa się z karą -15\n- 40 STA: Zwiększa maksymalne Obciążenie Tarczownika o 3 j.\n- 45 STA: Jeżeli w trakcie szarży Tarczownik przebył 4 j. w prostej linii, szarża zadaje obrażenia zwiększone o 1\n- 50 STA: Jeśli wykonujesz test na "Sztuki Walki", możesz użyć Żywotności jako bazy\n- 55 STA: Otrzymujesz +2 Maksymalnego Życia',
      combat: {
        passive: [
          {
            kind: "damage",
            scope: { kind: "basicAction", actionId: "action:szarza" },
            amount: 1,
            when: [
              {
                kind: "judged",
                note: "Przy 45 STA i po przebyciu 4 j. w prostej linii podczas Szarży.",
              },
            ],
          },
          {
            kind: "reminder",
            note: "Przy 35 STA próba przejścia przez pole Tarczownika otrzymuje −15 do rzutu.",
          },
        ],
        pending: [
          {
            need: "conditionalBonus",
            note: "Przy 30 STA można oprzeć Atletykę na STA zamiast STR; przy 50 STA można oprzeć Sztuki Walki na STA.",
          },
          {
            need: "conditionalBonus",
            note: "Przy 40 STA +3 j. maksymalnego Obciążenia; przy 55 STA +2 maksymalnego Życia.",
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
