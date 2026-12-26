import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:zniszczenie",
    kind: "abilitySchool",
    name: "Zniszczenie",
    page: 354,
    parentId: "class:czarnoksieznik",
    text: "",
    classId: "class:czarnoksieznik",
  },
  abilities: [
    {
      id: "ability:zniszczenie:adept_magii_upadku",
      kind: "ability",
      name: "Adept Magii Upadku",
      page: 354,
      text: "Zyskujesz możliwość wpływania poprzez Moc Fel na otaczające Cię żywioły. Możesz używać tej zdolności na poniższe sposoby:\n- Możesz wpływać na niemagiczny ogień.\n- Możesz sprawić, że rozprzestrzeni się on o 1 j. w wybranym kierunku, o ile ma tam potrzebne paliwo.\n- Możesz sprawić, że płomień na polu 1 j. przygasi się lub zgaśnie całkowicie.\n- Możesz sprawić, by ogień rozjaśniał silniej, w niewielkim rozbłysku.\n- Możesz zmienić kolor płomienia na zielony.\n- Możesz wpływać na niemagiczną wodę.\n- Możesz sprawić, by woda na polu 1 j. przestała być zdatna do picia. Będzie miała ohydny smak i zapach, a po wypiciu będzie powodować wymioty.\n- Możesz wpływać na niemagiczny wiatr.\n- Możesz sprawić, by siła podmuchów wiatru w obszarze do 10 j. wokół ciebie osłabła. Znosi słaby wiatr, jak również osłabia efekty silnych wichur.",
      activation: "aktywna",
      circle: 1,
      puCost: 0,
      requirements: ["INT >= 30"],
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        Koszt: "brak",
        "Czas rzucania": "1 tura",
        Zasięg: "10",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [],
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
            min: 30,
          },
        ],
      ],
    },
    {
      id: "ability:zniszczenie:inkantacja_do_chaosu",
      kind: "ability",
      name: "Inkantacja do Chaosu",
      page: 354,
      text: "Składasz Energii Fel ofiarę ze swoich myśli. Zdolności tej można użyć w tej samej turze, co innej zdolności lub użyć jej dwukrotnie. Rzucasz na losy z 6 efektów (rzut 1d6):\n- 1. Zadaje wszystkim istotom (w zasięgu 10 j.) i Tobie 1 punkt obrażeń [[prawdziwych|keyword:prawdziwe]].\n- 2. Zwiększa obrażenia zadawane przez następny atak, [[strzał podstawowy|keyword:strzal_podstawowy]] lub [[pocisk|keyword:pocisk]] Twój i twoich sojuszników (maksymalnie 1+1/20 INT istot, w zasięgu 10j. od rzucającego) o 3 w kolejnej turze.\n- 3. Przywraca 3 Energii.\n- 4. Przywołujesz 2 Impy na 2 najbliższych od ciebie wolnych polach.\n- 5. Nakładasz na siebie klątwę. Zadaje Ci ona 1 punkt prawdziwych obrażeń na początku każdej tury przez 4 kolejne tury. Dodatkowo przywracasz najbliższej, innej istocie 3 punkty Życia.\n- 6. Otrzymujesz 1d4 obrażeń prawdziwych, oraz 2d4/+1d4 punkty Osłony, utrzymującej się przez kolejne 2 tury.",
      summons: [
        { text: "2 Impy", creatures: ["creature:zalosny_imp"], count: 2 },
      ],
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]] / [[wzmocnienie|keyword:wzmocnienie]] / natychmiastowe / [[przywołanie|keyword:przywolanie]] / klątwa / natychmiastowe, [[osłona|keyword:oslona]]",
        Koszt: "1 Energii",
        Szansa: "UM + 20",
        "Czas rzucania": "0,5 tury",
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
      id: "ability:zniszczenie:pocisk_chaosu",
      kind: "ability",
      name: "Pocisk Chaosu",
      page: 355,
      text: "Potężny [[pocisk|keyword:pocisk]] Energii Chaosu, który zadaje dotkliwe obrażenia. Zadajesz sobie obrażenia własne.",
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[pocisk|keyword:pocisk]]",
        Obrażenia: "2d8+1+1/10 INT [Fel]",
        Koszt: "4 Energii",
        "Czas rzucania": "1 tura",
        Zasięg: "10+1/10 PER",
        Szansa: "UM + 15",
        "Obrażenia własne": "1d4+1",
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
      id: "ability:zniszczenie:stozek_promieni_spaczenia",
      kind: "ability",
      name: "Stożek Promieni Spaczenia",
      page: 355,
      text: "Uwalniasz w wybranym kierunku falę niszczącego promieniowania. Cele otrzymują obrażenia.",
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], stożek",
        Obrażenia: "1d10+1/20 INT [Fel]",
        Koszt: "4 Energii",
        "Czas rzucania": "0,5 tury",
        Szansa: "UM + 5",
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
      id: "ability:zniszczenie:fala_fel",
      kind: "ability",
      name: "Fala Fel",
      page: 355,
      text: "Jeśli rzut na „Stożek Płomieni Spaczenia” został rzucony w zakresie trafienia krytycznego, kolejny będzie liczył się jako akcja typu „Inne” i zada obrażenia [[przebijające|keyword:przebijajace]]. Efekt zanika po 1 minucie poza walką.",
      activation: "pasywna",
      circle: 1,
    },
    {
      id: "ability:zniszczenie:zaczerpniecie_zycia",
      kind: "ability",
      name: "Zaczerpnięcie Życia",
      page: 355,
      text: "Czarnoksiężnik karmi energię Fel swoją siłą życiową. Otrzymuje [[prawdziwe|keyword:prawdziwe]] obrażenia i przywraca sobie Energię. Można użyć maksymalnie 2 razy na turę.",
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        "Przywrócona Energia": "1d4+1",
        Koszt: "3 Życia",
        "Czas rzucania": "darmowe",
        Szansa: "pewne",
        Odnowienie: "2 razy na turę",
      },
      circle: 1,
      mechanics: {
        cost: [
          {
            resource: "health",
            amount: 3,
          },
        ],
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:zniszczenie:zaklinanie",
      kind: "ability",
      name: "Zaklinanie",
      page: 355,
      text: "Otrzymujesz dostęp do Księgi Zaklinania. Otrzymujesz zdolność pasywną „Odczarowanie” z tejże księgi.",
      activation: "pasywna",
      circle: 1,
      grants: [
        {
          kind: "ability",
          abilityId: "ability:ksiega_zaklinania:odczarowanie",
        },
      ],
    },
    {
      id: "ability:zniszczenie:niestabilnosc_dusz",
      kind: "ability",
      name: "Niestabilność Dusz",
      page: 355,
      text: "Jeśli twoja akcja ofensywna pozbawia wroga przytomności, wróg ten otrzymuje dodatkowo 2d4 punktów Obrażeń [[prawdziwych|keyword:prawdziwe]] [Fel].\n\nPozbawienie go przytomności (maksymalnie 1 raz na wroga na dzień) zwiększa obrażenia twojej następnej instancji obrażeń ze zdolności o 1+1/20 INT. Bonus do Obrażeń może kumulować się do maksymalnie 2 razy. Zabicie wroga zapewnia dodatkową kumulację bonusu, poza limitem dziennym.",
      activation: "pasywna",
      circle: 2,
    },
    {
      id: "ability:zniszczenie:ogien_piekielny",
      kind: "ability",
      name: "Ogień Piekielny",
      page: 355,
      text: "Zadajesz obrażenia wszystkim celom wokół Ciebie.",
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], [[rozbłysk|keyword:rozblysk]]",
        Obrażenia: "1d6+1/10 INT [Fel]",
        "Czas rzucania": "0,5 tury",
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
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:zniszczenie:niestabilna_teleportacja",
      kind: "ability",
      name: "Niestabilna teleportacja",
      page: 355,
      text: "Przenosisz się na dystans. Można użyć będąc Powalonym. Generujesz losowo jeden z 6 efektów (rzut 1d6).\n- 1. Zakrzywienie Czasoprzestrzeni – zmniejsza szansę na trafienie Cię w kolejnej turze o 10.\n- 2. Wyrwa – zadaje obrażenia wszystkim wokół celu teleportacji w wysokości 1d4+1/10 INT.\n- 3. Żart Chaosu – tracisz dodatkowo 2 punkty Energii. Jeśli nie masz Energii, nic się nie dzieje.\n- 4. Pobranie z Otchłani – regenerujesz 2 punkty Życia\n- 5. Zawroty Głowy – zmniejsza szansę na sukces kolejnej akcji ofensywnej o 15.\n- 6. Wybrany z pozostałych efektów.",
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "[[translokacja|keyword:translokacja]]",
        Zasięg: "4+1/20 INT j.",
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
        range: {
          base: 4,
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
      id: "ability:zniszczenie:dotyk_spaczenia",
      kind: "ability",
      name: "Dotyk Spaczenia",
      page: 356,
      text: "Dotykasz wroga swoją dłonią, przelewając w niego czystą Energię Fel.",
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "dotyk, [[prawdziwe|keyword:prawdziwe]]",
        Obrażenia: "1d8+1+1/20 INT [Fel]",
        "Czas rzucania": "1 tura",
        Koszt: "3 Energii",
        Szansa: "UM + 10 (1. test) oraz WS+MBB+10 (2. test)",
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
      id: "ability:zniszczenie:ognisty_deszcz",
      kind: "ability",
      name: "Ognisty Deszcz",
      page: 356,
      text: "Z nieba spadają rozpalone energią Fel głazy. Zadają obrażenia do 2+1/20 INT wybranym celom na obszarze.",
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], obszarowe (5)",
        Obrażenia: "1d6+1/10 INT [Fel]",
        "Czas rzucania": "1 Tura",
        Koszt: "5 Energii",
        Zasięg: "10+1/10 PER",
        Szansa: "UM + 10",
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
            per: 10,
          },
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:zniszczenie:wybuch_duszy",
      kind: "ability",
      name: "Wybuch duszy",
      page: 356,
      text: "Kiedy zabijasz lub pozbawiasz przytomności wroga poprzez twoje zdolności, możesz wywołać jego wybuch. Cel [jeśli żyje] oraz istoty wokół niego [[[rozbłysk|keyword:rozblysk]]] otrzymują 1d8+1/10 INT obrażeń [[[Natychmiastowe|keyword:natychmiastowe]], Fel].",
      activation: "pasywna",
      circle: 3,
      puCost: 2,
    },
    {
      id: "ability:zniszczenie:chaotyczny_smiech_demonow",
      kind: "ability",
      name: "Chaotyczny Śmiech Demonów",
      page: 356,
      text: "Zadanie obrażeń w turze zwiększa obrażenia zadawane przez twoją pierwszą zdolność w kolejnej turze o 1 [może się kumulować do maksymalnego bonusu +3 obrażeń].",
      activation: "pasywna",
      circle: 3,
      puCost: 2,
    },
    {
      id: "ability:zniszczenie:osmioramienna_gwiazda_chaosu",
      kind: "ability",
      name: "Ośmioramienna Gwiazda Chaosu",
      page: 356,
      text: "Ostateczne zaklęcie Chaosu. Czarnoksiężnik wykrzywia granicę czasu i przestrzeni, pobierając z Wirującej Pustki gigantyczne ilości Energii, którą spuszcza na wrogów. Ilość Energii jest zbyt duża, by móc z pewnością określić efekt (rzut 1d8).\n- 1. Wybrany z pozostałych efektów.\n- 2. Płomienie z zewnątrz – zadaje 1d12+3+1/10 INT obrażeń. [[[Natychmiastowe|keyword:natychmiastowe]], Fel]\n- 3. Pierścień Ognia – wytwarza krąg ognia (4x4), którego przekroczenie (oraz rozpoczęcie tury na polu zajętym przez pierścień) zadaje 1d10+1/10INT [Natychmiastowe, Fel] obrażeń. Czas działania ściany to 10 tur.\n- 4. Bicz Dusz – [[pocisk|keyword:pocisk]], który zadaje 1d12+1/10 INT [Fel] obrażeń. Jeśli istota traci przytomność w wyniku działania tej zdolności, zamiast tego umiera. Jeśli Bicz zabije cel, na stałe zwiększa Energię o 1 [kumuluje się maksymalnie 5 razy].\n- 5. Zdradziecki Chaos – ty i wszystkie cele w rozbłysku otrzymujecie 1d10+1/10 INT obrażeń [Natychmiastowe, Fel]\n- 6. Gniew Mrocznego Tytana – ostateczny wybuch Energii Fel. Zadaje 2d20+1/5 INT obrażeń [Natychmiastowe, Fel] na obszarze (10). Obszar zostaje skażony na wieki. Każdy kto rozpoczyna na nim turę otrzymuje 1 punkt [[prawdziwych|keyword:prawdziwe]] obrażeń\n- 7. Ściana Ognia – wytwarza ścianę (6x1) z ognia, której przekroczenie (oraz rozpoczęcie tury na polu zajętej przez ścianę zadaje 1d10+1/10 INT [Fel] obrażeń natychmiastowych. Czas działania ściany to 10 tur.\n- 8. [[Portal|keyword:portal]] do Pustki – na niebie otwierają się wrota do Wirującej Pustki. Losowe pomniejsze Demony (w liczbie 1d4+1 na turę, rodzaj demona określany rzutem 1d10 wg. Spisu w Istotach Przywołanych) wylewają się z nich przez 1d4+1/20 INT tur. Nie masz kontroli nad tymi Demonami.",
      activation: "aktywna",
      circle: 3,
      puCost: 3,
      fields: {
        Typ: "? / [[natychmiastowe|keyword:natychmiastowe]] / natychmiastowe, pierścień (4) / [[pocisk|keyword:pocisk]] / natychmiastowe / natychmiastowe / natychmiastowe / [[przywołanie|keyword:przywolanie]]",
        "Czas rzucania": "2 tury",
        Zasięg: "10+1/10 PER",
        Koszt: "9 Energii",
        Szansa:
          "UM – 10 (x2) [dowolny z rzutów liczy się do trafienia krytycznego, jeśli oba zostaną rzucone w zakresie trafienia krytycznego, obrażenia zwiększają się o kolejne 50%]",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 9,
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
          turns: 2,
        },
      },
    },
    {
      id: "ability:zniszczenie:niestabilne_wyladowania",
      kind: "ability",
      name: "Niestabilne Wyładowania",
      page: 356,
      text: "Zdolności ofensywne Czarnoksiężnika [nie w czasie] mogą zadawać obrażenia krytyczne [150%]. Zwiększa szansę na trafienie krytyczne Czarnoksiężnika o +3%.\n\n### Awanse (5)\n\nRzut na sukces zdolności ofensywnej w zakresie połowy wartości trafienia krytycznego zadaje 200% obrażeń (zamiast 150%).",
      activation: "pasywna",
      circle: 3,
      puCost: 2,
      grants: [{ kind: "derivedStat", stat: "criticalChance", amount: 3 }],
    },
    {
      id: "ability:zniszczenie:mroczny_portal",
      kind: "ability",
      name: "Mroczny Portal",
      page: 357,
      text: "Potężne zaklęcie translokacji. Rzucający rozrywa strukturę rzeczywistości i otwiera [[portal|keyword:portal]] do wybranej przez siebie, odwiedzonej już lokacji. Przez owe przejście może przejść każdy (działa w obie strony).\n\nOsoba przechodząca przez portal musi wykonać rzut na [[Koncentrację|skill:koncentracja]] lub [[Wytrzymałość|skill:wytrzymalosc]] (wybór rzucającego). Jeśli go nie zda, jest otumaniona od nadmiaru Energii Magicznej zaklęcia i cierpi na objawy podobne do choroby lokomocyjnej.\n\nW najbliższym okresie czasu osoba taka, będzie posiadała karę -10 do wszystkich testów. Czas efektu kumuluje się w przypadku kolejnych porażek w teście.\n\nOtwarty portal wstrzymuje bazową regenerację Energii. Portalu można użyć raz na dzień.",
      activation: "aktywna",
      fields: {
        Typ: "[[portal|keyword:portal]]",
        Zasięg: "4+1/20 INT j.",
        "Czas rzucania": "3 tury",
        Koszt:
          "10 Energii (otwarcie) oraz 2 Energii za każdą istotę, która przemieszcza się przez [[Portal|keyword:portal]]",
        Szansa: "UM (3 rzuty – 1 na każdą turę rzucania)",
        Dystans: "miejsce, które odwiedził już rzucający",
        "Długość efektu otępienia": "(1 x ilość stopni porażki) godzin",
        Odnowienie: "raz na dzień",
      },
      circle: 3,
      puCost: 2,
      requirements: ["„Niestabilna Teleportacja”, INT >/= 55"],
      mechanics: {
        range: {
          base: 4,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 3,
        },
        cooldown: {
          every: 1,
          unit: "day",
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:zniszczenie:niestabilna_teleportacja"],
          },
          {
            kind: "stat",
            stats: ["INT"],
            min: 55,
          },
        ],
      ],
    },
  ],
};

export default data;
