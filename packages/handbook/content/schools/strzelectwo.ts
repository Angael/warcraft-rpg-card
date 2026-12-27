import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:strzelectwo",
    kind: "abilitySchool",
    name: "Strzelectwo",
    page: 272,
    parentId: "class:lowca",
    text: "",
    classId: "class:lowca",
  },
  abilities: [
    {
      id: "ability:strzelectwo:duchowy_strzal",
      kind: "ability",
      name: "Duchowy strzał",
      page: 272,
      text: "Pocisk stworzony z siły duchowej Łowcy, które zadaje obrażenia pojedynczemu wrogowi.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[pocisk|keyword:pocisk]]",
        Obrażenia: "1d6+1/10 SPT [Magia Tajemna]",
        "Czas rzucania": "0,5 tury",
        Zasięg: "zasięg strzału podstawowego",
        Koszt: "3 Energii",
        Szansa: "UM + 20",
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
      id: "ability:strzelectwo:rykoszet",
      kind: "ability",
      name: "Rykoszet",
      page: 272,
      text: "Twój kolejny strzał podstawowy ma szansę odbić się od pierwotnego celu i uderzyć w dodatkowy cel w zasięgu – wymaga to jednak osiągnięcia 3 stopni sukcesu na rzucie na sukces strzału. Obrażenia odbitego strzału są tożsame z pierwotnym [rzut na obrażenia], jednak jego szansa na trafienie krytyczne jest zmniejszona o połowę.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie strzału",
        "Czas rzucania": "darmowe",
        Koszt: "1 Energii, 1 Punkt Przygotowania",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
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
      id: "ability:strzelectwo:wielostrzal",
      kind: "ability",
      name: "Wielostrzał",
      page: 272,
      text: "Wystrzeliwujesz obok siebie 2 strzały – każdą w inny cel w zasięgu. Akcja „Celowanie” może wpływać na tę zdolność.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "strzał",
        Obrażenia: "1d8+1/10 PER [fizyczne]",
        "Czas rzucania": "0,5 tury",
        Koszt: "4 Energii",
        Szansa: "BS+MBS-10",
      },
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
    },
    {
      id: "ability:strzelectwo:ostrozne_celowanie",
      kind: "ability",
      name: "Ostrożne celowanie",
      page: 272,
      text: "Podnosi bonus za celowanie z 10 do 15.",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:strzelectwo:aspekt_sokola",
      kind: "ability",
      name: "Aspekt Sokoła",
      page: 272,
      text: "Podnosi szansę na sukces umiejętności „Spostrzegawczość” o 10. Zwiększa szansę na trafienie Strzałem podstawowym o 5.",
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
          kind: "skillChance",
          skillId: "skill:spostrzegawczosc",
          amount: 10,
          when: { activeStance: "ability:strzelectwo:aspekt_sokola" },
        },
        {
          kind: "derivedStat",
          stat: "shotHit",
          amount: 5,
          when: { activeStance: "ability:strzelectwo:aspekt_sokola" },
        },
      ],
    },
    {
      id: "ability:strzelectwo:duchowe_mistrzostwo",
      kind: "ability",
      name: "Duchowe Mistrzostwo",
      page: 273,
      text: "Trafienie celu strzałem podstawowym, zwiększa szansę na sukces kolejnego „Duchowego Strzału” o 5, a jego obrażenia o +1 (może się kumulować maksymalnie 3 razy).",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:strzelectwo:mierzony_strzal",
      kind: "ability",
      name: "Mierzony strzał",
      page: 273,
      text: "Kiedy zadajesz obrażenia strzałem podstawowym poprzedzonym celowaniem, odzyskujesz 1 punkt Energii.",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:strzelectwo:staly_grunt",
      kind: "ability",
      name: "Stały Grunt",
      page: 273,
      text: "Jeśli nie wykonałeś w ciągu tury akcji „Ruch”, „Szarża”, Bieg” lub zdolności typu „Translokacja”, zyskujesz ładunek „Stałego Gruntu”. Kiedy zbierzesz 5 ładunków, możesz je zużyć, by wykonać 1 darmowy strzał podstawowy. Możesz mieć maksymalnie 7 ładunków. Walkę zaczynasz z 2 ładunkami.",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:strzelectwo:zadlo_wiwerny",
      kind: "ability",
      name: "Żądło Wiwerny",
      page: 273,
      text: "Strzelasz we wroga pocisk z usypiającym jadem, który przy trafieniu powoduje test na [[Uśpienie|keyword:uspienie_x]] celu.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "strzał, [[uśpienie|keyword:uspienie_x]] (10)",
        "Czas rzucania": "1 tura",
        Zasięg: "zasięg strzału podstawowego",
        Obrażenia: "1d8+1/10 PER [fizyczne]",
        Koszt: "4 Energii",
        Szansa: "BS + MBS + 5",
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
      id: "ability:strzelectwo:szybki_ostrzal",
      kind: "ability",
      name: "Szybki ostrzał",
      page: 273,
      text: "Wystrzeliwujesz we wroga 4 pociski. Zużywa 4 strzały. Zasięg równy strzałowi podstawowemu.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "strzał, grad (4)",
        Obrażenia: "1d8+1/10 PER [fizyczne]",
        "Czas rzucania": "1 tura",
        Koszt: "6 Energii",
        Szansa: "BS+MBS+5",
        Zasięg: "zasięg strzału podstawowego",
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
      id: "ability:strzelectwo:wybuchowy_pocisk",
      kind: "ability",
      name: "Wybuchowy Pocisk",
      page: 273,
      text: "Przygotowujesz do wystrzału specjalny wybuchowy pocisk, który natychmiastowo zada celowi oraz wszystkim istotom na obszarze [[rozbłysku|keyword:rozblysk]] wokół niego 1d6+3 obrażeń. Wytworzenie wybuchowego pocisku wymaga 1x Żółtego prochu i 1x strzały, bełtu lub pocisku do broni palnej.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "strzał, obszarowe (3), [[natychmiastowe|keyword:natychmiastowe]]",
        "Czas rzucania": "0,5 tury",
        Zasięg: "zasięg strzału podstawowego",
        Obrażenia: "1d6+3 [fizyczne]",
        Koszt: "4 Energii",
        Szansa: "BS + MBS",
      },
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
    },
    {
      id: "ability:strzelectwo:zabojczy_strzal",
      kind: "ability",
      name: "Zabójczy Strzał",
      page: 273,
      text: "Potężny strzał, który zadaje dotkliwe obrażenia wszystkim celom w linii. Zadanie obrażeń za pomocą „Duchowego strzału” zmniejsza koszt następnego użycia tej umiejętności o 1.",
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "strzał, przeszycie",
        Obrażenia: "1d10+1/10 PER [fizyczne]",
        "Czas rzucania": "darmowa",
        Zasięg: "zasięg strzału podstawowego",
        Koszt: "10 Energii",
        Szansa: "BS + MBS + 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 10,
          },
        ],
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:strzelectwo:strzaly_mocy",
      kind: "ability",
      name: "Strzały Mocy",
      page: 273,
      text: "Strzały podstawowe mogą przeszyć pierwszy trafiony cel. Jeśli strzał osiągnął co najmniej 3 stopnie sukcesu, może trafić kolejny cel linii. Taki strzał liczy się jako posiadający efekt Przeszycie (1).\n\nDodatkowo trafiony cel może wykonywać [[reakcje|keyword:reakcja_2]], jakby był trafiony zwyczajnym strzałem podstawowym. Wykonywany jest jeden rzut na obrażenia na oba potencjalne cele.",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:strzelectwo:celne_oko",
      kind: "ability",
      name: "Celne oko",
      page: 273,
      text: "Celowanie zwiększa obrażenia kolejnego strzału podstawowego o dodatkowe 1/20 PER. Trafienie krytyczne strzału podstawowego w cel „Znaku Łowcy” przywraca również 1 punkt Energii.",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:strzelectwo:znak_lowcy",
      kind: "ability",
      name: "Znak Łowcy",
      page: 274,
      text: "Wybierasz sobie swoją zwierzynę. Obrażenia Twoje i twojego Zwierzęcego Towarzysza będą niwelować 1/15 PER pancerza. Znak łowcy nie może obejmować więcej niż 1 cel na raz.\n\nTwój „Duchowy Strzał” – jeśli jest wymierzony w cel „Znaku Łowcy” – zadaje obrażenia równe 1d8+1/10 SPT (zamiast 1d6). Utrzymuje się 10 tur. (licząc od kolejnej tury Łowcy, do końca ostatniej tury).",
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "[[klątwa|keyword:klatwa_x]]",
        "Czas rzucania": "1 tura",
        Koszt: "4 Energii",
        Szansa: "BS + MBS + 10",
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
      id: "ability:strzelectwo:ciagly_ogien",
      kind: "ability",
      name: "Ciągły Ogień",
      page: 274,
      text: "Jeśli wykonałeś lub próbowałeś wykonać strzał podstawowy 3 tury pod rząd, w czwartej turze i każdej kolejnej (o ile wymagania pozostają spełnione) [po kolejnym strzale / próbie; maksymalnie raz na turę] możesz wystrzelić dodatkowe 2 strzały podstawowe jako darmową akcję.\n\nSzansa na trafienie tych strzałów, jak również ich szansa na trafienie krytyczne, są równe jedynie połowie tych wartości dla zwykłego strzału podstawowego, jak również z obrażeniami zmniejszonymi o -1. Strzały te nie mogą być wzmocnione zdolnościami i efektami typu „Wzmocnienie strzału”.",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:strzelectwo:potrojny_wielostrzal",
      kind: "ability",
      name: "Potrójny Wielostrzał",
      page: 274,
      text: "Możesz zwiększyć ilość celów „Wielostrzału” do trzech, dopłacając do jego kosztu 1 punkt Energii.\n\n### Awanse (4)\n\nTrafienie krytyczne może oddziaływać na obrażenia „Wielostrzału”.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:strzelectwo:strzal_w_tyl_glowy",
      kind: "ability",
      name: "Strzał w tył głowy",
      page: 274,
      text: "Podczas użycia Ataku Okazji, możesz wykonać strzał podstawowy (zamiast ataku podstawowego) w cel.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
  ],
};

export default data;
