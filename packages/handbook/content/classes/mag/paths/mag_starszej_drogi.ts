import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:mag:mag_starszej_drogi",
    kind: "classPath",
    name: "Mag Starszej Drogi",
    page: 161,
    images: [
      {
        src: "/wiki/images/classPath/mag_mag_starszej_drogi.avif",
        page: 161,
        width: 498,
        height: 557,
      },
      {
        src: "/wiki/images/classPath/mag_mag_starszej_drogi_02.avif",
        page: 161,
        width: 514,
        height: 674,
      },
      {
        src: "/wiki/images/classPath/mag_mag_starszej_drogi_03.avif",
        page: 161,
        width: 1258,
        height: 360,
      },
      {
        src: "/wiki/images/classPath/mag_mag_starszej_drogi_04.avif",
        page: 162,
        width: 546,
        height: 579,
      },
      {
        src: "/wiki/images/classPath/mag_mag_starszej_drogi_05.avif",
        page: 162,
        width: 576,
        height: 474,
      },
      {
        src: "/wiki/images/classPath/mag_mag_starszej_drogi_06.avif",
        page: 162,
        width: 1259,
        height: 591,
      },
    ],
    text: "",
    classId: "class:mag",
  },
  levels: [
    {
      level: {
        id: "pathLevel:mag:mag_starszej_drogi:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 161,
        text: "",
        classPathId: "classPath:mag:mag_starszej_drogi",
        level: 1,
      },
      options: [
        {
          id: "pathOption:mag:mag_starszej_drogi:1:wyladowanie",
          kind: "pathOption",
          name: "Wyładowanie",
          page: 161,
          text: "rzuty na sukces zaklęć w zakresie trafienia krytyczne powodują wyzwolenie dodatkowego efektu. Rzut na efekt z tabeli.",
          classPathId: "classPath:mag:mag_starszej_drogi",
          level: 1,
          refs: ["table:tabela_magii_entropii"],
        },
        {
          id: "pathOption:mag:mag_starszej_drogi:1:opt_2",
          kind: "pathOption",
          name: "+3 INT, +4 PER, +2 Maksymalnej Energii",
          page: 161,
          text: "",
          classPathId: "classPath:mag:mag_starszej_drogi",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 3,
            },
            {
              kind: "characteristic",
              stat: "PER",
              amount: 4,
            },
            {
              kind: "resourceMax",
              resource: "energy",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:mag_starszej_drogi:5",
        kind: "pathLevel",
        name: "Poziom 5",
        page: 161,
        text: "",
        classPathId: "classPath:mag:mag_starszej_drogi",
        level: 5,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:mag_starszej_drogi:5:wzmocnione_pociski",
          kind: "pathOption",
          name: "Wzmocnione Pociski",
          page: 161,
          text: "gdy rzuciłeś z sukcesem zdolność typu pocisk (nie „obszarowe” lub „grad”), możesz dopłacić 1 Energii, by zwiększyć zadane obrażenia o 1d4. Decyzja podejmowana po akcjach reakcji celu.",
          classPathId: "classPath:mag:mag_starszej_drogi",
          level: 5,
        },
        {
          id: "pathOption:mag:mag_starszej_drogi:5:tajemne_blyskawice",
          kind: "pathOption",
          name: "Tajemne Błyskawice",
          page: 161,
          text: "daje Magowi dostęp do zdolności 1. i 2. Kręgu z księgi Powietrza Szamana. Otrzymujesz 4 PU do wydania na zdolności z tej księgi.",
          classPathId: "classPath:mag:mag_starszej_drogi",
          level: 5,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:powietrze",
              maxCircle: 2,
            },
            {
              kind: "abilityPoints",
              amount: 4,
              schoolIds: ["abilitySchool:powietrze"],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:mag_starszej_drogi:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 161,
        text: "",
        classPathId: "classPath:mag:mag_starszej_drogi",
        level: 13,
      },
      options: [
        {
          id: "pathOption:mag:mag_starszej_drogi:13:wygnanie",
          kind: "pathOption",
          name: "Wygnanie",
          page: 161,
          text: "możesz wygnać wybrany cel ze świata materialnego na okres 1 tury. Cel pojawia się z powrotem na koniec kolejnej tury Maga. W tym czasie cel nie może otrzymywać, ani zadawać obrażeń, ale może się przemieszczać.\n\nMożna użyć na celu nie częściej niż 1 raz na 10 tur. Cel może zdać test na swoje UM-30, by wyjść z tego stanu (akcja ta wymaga 0,5 tury).",
          fields: {
            Typ: "„Inne”, klątwa",
            "Czas rzucania": "0,5 tury",
            Szansa: "UM+5",
            Koszt: "4 Energii",
            Odnowienie: "raz na 10 tur na cel",
          },
          classPathId: "classPath:mag:mag_starszej_drogi",
          level: 13,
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
      ],
    },
    {
      level: {
        id: "pathLevel:mag:mag_starszej_drogi:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 161,
        text: "",
        classPathId: "classPath:mag:mag_starszej_drogi",
        level: 17,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:mag_starszej_drogi:17:tarcza_many",
          kind: "pathOption",
          name: "Tarcza Many",
          page: 161,
          text: "otrzymujesz zdolność „[[Osłonę|keyword:oslona]] Mocy Tajemnych” z księgi Mocy Tajemnych Maga (jeśli już ją posiadasz, odzyskujesz 2 PU). Możesz użyć jej na sobie. Przelicznik wchłoniętych obrażeń na koszt Energii maga wzrasta z 3 do 4.",
          classPathId: "classPath:mag:mag_starszej_drogi",
          level: 17,
          grants: [
            {
              kind: "abilityOrPoints",
              abilityId: "ability:ksiega_mocy_tajemnych:oslona_mocy_tajemnych",
              pool: "generalPu",
              amount: 2,
            },
          ],
        },
        {
          id: "pathOption:mag:mag_starszej_drogi:17:pierscienie_mocy",
          kind: "pathOption",
          name: "Pierścienie Mocy",
          page: 161,
          text: "otaczają Cię magiczne znaki (liczba [[Punktów Przygotowania|keyword:punkty_przygotowania]]).\n\nPo zostaniu zaatakowanym (nawet jeśli atak nie trafił lub został zniwelowany reakcją), możesz aktywować pierścień (darmowa reakcja), by rzucić wybrane zaklęcie o czasie rzucania do 0,5 tury. Zdolność ta nie zużyje kosztu Energii, ale jej szansa na sukces jest zmniejszona o 15. Znaki odnawiają się wraz z Punktami Przygotowania.",
          classPathId: "classPath:mag:mag_starszej_drogi",
          level: 17,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:mag_starszej_drogi:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 161,
        text: "",
        classPathId: "classPath:mag:mag_starszej_drogi",
        level: 9,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:mag_starszej_drogi:9:krystalizacja",
          kind: "pathOption",
          name: "Krystalizacja",
          page: 161,
          text: "Mag zmienia strukturę ciała celu. Maksymalne Życie celu spada o 4, jego zasięg ruchów o -1/-2/-2, a jego Pancerz będzie wzrastał o 2. Efekt powtarza się co dobę. Kiedy ktoś próbuje oczyścić efekt, Mag i oczyszczający wykonują przeciwstawny rzut na 1d100+UM. Możesz rzucić na cel, który widziałeś w przeciągu ostatniej doby.",
          classPathId: "classPath:mag:mag_starszej_drogi",
          level: 9,
          fields: {
            Typ: "natychmiastowe, klątwa",
            "Czas rzucania": "1 tura",
            Koszt: "3 Energii",
            Szansa: "UM+10",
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
          id: "pathOption:mag:mag_starszej_drogi:9:mana_w_powietrzu",
          kind: "pathOption",
          name: "Mana w powietrzu",
          page: 161,
          text: "kiedy używasz [[Punktu Przeznaczenia|keyword:punkty_przeznaczenia]], koszt rzucenia twojej kolejnej zdolności zmniejsza się o 3 Energii. Wejście w Tryb Heroiczny przywraca całą Energię.",
          classPathId: "classPath:mag:mag_starszej_drogi",
          level: 9,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:mag_starszej_drogi:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 162,
        text: "Otrzymujesz 1 z poniższych (w zależności od talentu specjalizacji z poziomu 10.):",
        classPathId: "classPath:mag:mag_starszej_drogi",
        level: 22,
      },
      options: [
        {
          id: "pathOption:mag:mag_starszej_drogi:22:osobliwosc_magia_tajemna",
          kind: "pathOption",
          name: "Osobliwość [Magia Tajemna]",
          page: 162,
          text: "zakrzywiasz materię rzeczywistości w swojej dłoni, a następnie wysyłasz tą anomalię w wybranym kierunku (w linii prostej). Osobliwość przebija się przez wszystkie cele w linii i zadaje im obrażenia [[prawdziwe|keyword:prawdziwe]]. Mag może dokonać drugi rzut, który dokona detonacji Osobliwości w wybranym punkcie jej trasy [zadając obrażenia obszarowe (3)]. Jeśli Mag sam nie zdetonuje Osobliwości, wybuchnie ona na maksymalnym zasięgu zdolności.\n\nEnergia wpływa też na Maga. Musi zdać darmowy test na Koncentrację – jeśli zawiedzie zostaje Ogłuszony.",
          fields: {
            Typ: "pocisk, prawdziwe, obszarowe (3)",
            "Czas rzucania": "1 tura",
            Obrażenia:
              "1d12+1/10 INT (prawdziwe) [osobliwość], 1d20+1/20 INT [detonacja]",
            Koszt: "12 Energii",
            Zasięg: "20+1/5 INT",
            Szansa: "UM-15 (1. rzut na sukces, 2. na detonację)",
          },
          classPathId: "classPath:mag:mag_starszej_drogi",
          level: 22,
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 12,
              },
            ],
            range: {
              base: 20,
              scale: {
                characteristic: "INT",
                add: 1,
                per: 5,
              },
            },
            castTime: {
              turns: 1,
            },
          },
        },
        {
          id: "pathOption:mag:mag_starszej_drogi:22:meteor_ogien",
          kind: "pathOption",
          name: "Meteor [Ogień]",
          page: 162,
          text: "zsyłasz z Niebios ognisty głaz. Z opóźnieniem spada on na obszar, zadając olbrzymie obrażenia. Meteor spada z opóźnieniem.",
          fields: {
            Typ: "pocisk, obszarowe (5), obszarowe (33)",
            "Czas rzucania": "3 tury",
            Obrażenia:
              "5d10+1/2 INT [epicentrum], 2d10+1/5 INT [obszar zewnętrzny]",
            Koszt: "30 Energii (10 na początek każdej tury)",
            Opóźnienie: "1+1d4 tur (od zakończenia rzucania)",
            Zasięg: "50+1/2 INT",
            Szansa: "UM-20 (3x)",
          },
          classPathId: "classPath:mag:mag_starszej_drogi",
          level: 22,
          mechanics: {
            range: {
              base: 50,
              scale: {
                characteristic: "INT",
                add: 1,
                per: 2,
              },
            },
            castTime: {
              turns: 3,
            },
          },
        },
        {
          id: "pathOption:mag:mag_starszej_drogi:22:fala_glebi_mroz",
          kind: "pathOption",
          name: "Fala Głębi [Mróz]",
          page: 162,
          text: "przywołujesz falę z Wodnych Żywiołaków. Fala przesuwa się z prędkością do 3 jednostek na turę. Cel, który wejdzie w kontakt z falą otrzyma 1d20+1/10 INT obrażeń i zostanie spowolniony (1,1). Za początek każdej tury przebywania w obszarze fali, cel będzie musiał zdać test na Pływanie - 30 (za własne pół tury) – jeśli zawiedzie, otrzyma (1d4+liczba stopni porażki w teście) [[prawdziwych|keyword:prawdziwe]] obrażeń.",
          fields: {
            Typ: "[[przywołanie|keyword:przywolanie]] (okres 4+1/10 INT tur)",
            "Wymiary Fali": "3 x 10+1/10 INT",
            "Czas rzucania": "2 tury",
            Koszt: "15 Energii",
            Zasięg: "3+1/10 INT j. (najkrótsza odległość)",
            Szansa: "UM-20 (2x)",
          },
          classPathId: "classPath:mag:mag_starszej_drogi",
          level: 22,
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 15,
              },
            ],
            castTime: {
              turns: 2,
            },
          },
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
