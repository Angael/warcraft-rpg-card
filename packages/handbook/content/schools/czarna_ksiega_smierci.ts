import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:czarna_ksiega_smierci",
    kind: "abilitySchool",
    name: "Czarna Księga Śmierci",
    page: 400,
    images: [
      {
        src: "/wiki/images/abilitySchool/czarna_ksiega_smierci.avif",
        page: 400,
        width: 320,
        height: 276,
      },
    ],
    text: "",
  },
  abilities: [
    {
      id: "ability:czarna_ksiega_smierci:moc_runiczna",
      kind: "ability",
      name: "Moc Runiczna",
      page: 400,
      text: "Rycerz Śmierci zyskuje dodatkowy zasób w postaci Mocy Runicznej [MR]. Postać może mieć maksymalnie 6 punktów tego zasobu. Każdą walkę zaczynasz z połową maksymalnej Mocy Runicznej. Na koniec każdej tury walki generujesz 1 punkt Mocy Runicznej.",
      combat: {
        triggers: [
          {
            on: "turnEnd",
            when: [
              {
                kind: "inFight",
              },
            ],
            gain: [
              {
                pool: {
                  resource: "runicPower",
                },
                amount: 1,
              },
            ],
          },
        ],
        pending: [
          {
            need: "passive",
            note: "Odblokuj Moc Runiczną z bazowym maksimum 6. Każdą walkę zacznij z połową aktualnego maksimum.",
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:czarna_ksiega_smierci:glod_ostrza",
      kind: "ability",
      name: "Głód Ostrza",
      page: 400,
      text: "Kiedy trafiasz wroga krytycznie, możesz dopłacić 2 punkty Mocy Runicznej, by zadać mu dodatkowo 1d8+1/20 SPT obrażeń [[przebijających|keyword:przebijajace]] [Śmierć] (obrażenia liczą się jako osobny efekt natychmiastowy). Zadaje 3-krotnie więcej obrażeń, jeśli cel traci przytomność, a jeśli cel umrze od tego ciosu, przywracasz sobie 2 punkty Mocy Runicznej.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Po krytyku możesz zadać dodatkowo 1d8+1/20 SPT obrażeń przebijających Śmiercią jako osobny efekt natychmiastowy. Potrójne obrażenia przy utracie przytomności celu.",
          },
        ],
        triggers: [
          {
            on: "manual",
            label: "Dodatkowy cios (2 Mocy Runicznej)",
            gain: [{ pool: { resource: "runicPower" }, amount: -2 }],
          },
          {
            on: "manual",
            label: "Dodatkowy cios zabił",
            gain: [{ pool: { resource: "runicPower" }, amount: 2 }],
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:czarna_ksiega_smierci:studnia_dusz",
      kind: "ability",
      name: "Studnia Dusz",
      page: 400,
      text: "Rycerz Śmierci uczy się kontrolować Energię dusz zmarłych. Może przywołać je i próbować zmusić do udzielenia informacji (rzut na UM +/- modyfikator w zależności od mocy ducha). W przypadku pojedynczej duszy można próbować nie częściej niż raz na dzień.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Próba wymuszenia informacji od danej duszy raz dziennie, test UM z modyfikatorem zależnym od mocy ducha.",
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:czarna_ksiega_smierci:krwawy_pakt",
      kind: "ability",
      name: "Krwawy Pakt",
      page: 400,
      text: "Rycerz Śmierci może rzucać swoje zdolności za koszt punktów Życia (zamiast Energii). Koszt jest w tym przypadku zwiększony o jedną (1) jednostkę.",
      combat: {
        pending: [
          {
            need: "waysOfUse",
            note: "Przy rzucaniu własnej zdolności możesz zapłacić Życiem zamiast Energii; koszt wówczas większy o 1 jednostkę.",
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:czarna_ksiega_smierci:oczy_ciemnosci",
      kind: "ability",
      name: "Oczy Ciemności",
      page: 400,
      text: "Pozwala na dostosowanie oczu postaci do widzenia w absolutnej ciemności. Przez kolejne 10 minut, możesz widzieć w ciemności tak samo dobrze jak za dnia. Możesz odwołać zdolność jako akcja darmowa.",
      circle: 1,
      activation: "aktywna",
      puCost: 0,
      requirements: ["poziom 7"],
      combat: {
        effect: {
          kind: "buff",
          duration: {
            minutes: 10,
          },
          bonuses: [
            {
              kind: "renewal",
              resource: "energy",
              stop: true,
            },
            {
              kind: "reminder",
              note: "Widzisz przez 10 minut w absolutnej ciemności jak za dnia. Możesz darmowo odwołać efekt.",
            },
          ],
        },
      },
      minLevel: 7,
      fields: {
        Typ: "wzmocnienie",
        Koszt: "1 Energii, wstrzymuje bazową regenerację Energii",
        "Czas rzucania": "0,5 tury",
        Szansa: "pewne",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
      },
      mechanics: {
        castTime: {
          turns: 0.5,
        },
      },
      requirementRules: [
        [
          {
            kind: "level",
            min: 7,
          },
        ],
      ],
    },
    {
      id: "ability:czarna_ksiega_smierci:ozywienie_zwlok",
      kind: "ability",
      name: "Ożywienie zwłok",
      page: 400,
      text: "Przelewasz w pobliskie zwłoki zebraną Moc Runiczną, powołując je do służby jako [[Ożywione Zwłoki|creature:ozywione_zwloki]]. Są mało stabilne i rozpadają się po niedługim czasie. Jeśli masz wystarczającą ilość zasobów, możesz wskrzesić na raz nawet 2+1/20 SPT zwłok [szansa na sukces akcji zmniejszona o 5 za każde dodatkowe zwłoki jakie chcesz reanimować].",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Do 2+1/20 SPT zwłok naraz, −5 do sukcesu za każde dodatkowe zwłoki.",
          },
        ],
        pending: [
          {
            need: "scaledCost",
            note: "Za każde ożywione zwłoki zapłać 2 Energii i 2 Mocy Runicznej.",
          },
          { need: "summon", note: "Ożywione Zwłoki służą przez 10 minut." },
        ],
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "przywołanie",
        "Czas rzucania": "1 tura",
        "Czas przywołania": "10 minut",
        Koszt: "2 Energii, 2 Mocy Runicznej (za 1 ożywione zwłoki)",
        Zasięg: "5+1/20 SPT",
        Szansa: "UM+10 (-5 za każde dodatkowe zwłoki)",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
          {
            resource: "runicPower",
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
      id: "ability:czarna_ksiega_smierci:sekrety_zza_grobu",
      kind: "ability",
      name: "Sekrety zza Grobu",
      page: 401,
      text: "Daje dostęp do Drzewka talentów Rycerza Śmierci. Gracz sam wybiera, z którego z Drzewek (swojego czy Rycerza Śmierci) talent wybierze na danym poziomie. Możliwa jest zmiana do 2 wcześniej wybranych talentów w przypadku, jeśli wybór Ścieżki Rycerza Śmierci wystąpił po poziomie 5.",
      combat: {
        pending: [
          {
            need: "passive",
            note: "Dostęp do drzewka talentów Rycerza Śmierci. Po 5. poziomie można przy wyborze ścieżki zmienić do 2 wcześniejszych talentów.",
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:czarna_ksiega_smierci:mroczna_sztuka_kontroli_zmarlych",
      kind: "ability",
      name: "Mroczna Sztuka Kontroli Zmarłych",
      page: 401,
      text: "Zyskujesz możliwość ożywienia zwłok w sposób alternatywny. Możesz sprawić, by zwłoki nie rozpadały się po upływie 10 minut, a zamiast tego utrzymywały się dopóki Rycerz Śmierci jest przytomny. Za każde przywołane w ten sposób [[Ożywione Zwłoki|creature:ozywione_zwloki]], maksymalna Energia Rycerza Śmierci jest zmniejszona o 2. Po zniszczeniu Ożywionych Zwłok, Maksymalna Energia wraca do normy, jednak Energia obecna pozostaje na swoim poziomie. Możesz kontrolować w ten sposób maksymalnie 1+1/5 poziomu Ożywionych Zwłok.",
      circle: 1,
      activation: "pasywna",
      puCost: 0,
      requirements: ["poziom 5, zdolność „Ożywienie zwłok (aktywna)”"],
      combat: {
        passive: [
          {
            kind: "abilityNote",
            abilityIds: ["ability:czarna_ksiega_smierci:ozywienie_zwlok"],
            note: "może być trwałe do utraty przytomności: maksymalna Energia −2 za każde zwłoki, najwyżej 1+1/5 poziomu zwłok; zniszczenie zwłok przywraca maksimum bez zmiany obecnej Energii",
          },
        ],
      },
      minLevel: 5,
      requirementRules: [
        [
          {
            kind: "level",
            min: 5,
          },
          {
            kind: "owns",
            entryIds: ["ability:czarna_ksiega_smierci:ozywienie_zwlok"],
          },
        ],
      ],
    },
    {
      id: "ability:czarna_ksiega_smierci:walka_oburacz",
      kind: "ability",
      name: "Walka oburącz",
      page: 401,
      text: "Postać może korzystać podczas walki z broni trzymanych w obu rękach. Po zaatakowaniu celu w walce wręcz korzystając z broni jednoręcznej, może wykonać dodatkowy atak bronią trzymaną w drugiej ręce. Dodatkowy atak może wystąpić raz na turę.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Po ataku w zwarciu jednoręczną bronią możesz raz na turę wyprowadzić dodatkowy atak bronią z drugiej ręki.",
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:czarna_ksiega_smierci:wstega_smierci",
      kind: "ability",
      name: "Wstęga Śmierci",
      page: 401,
      text: "Wysyłasz we wroga pocisk Energii, która zadaje mu obrażenia [[prawdziwe|keyword:prawdziwe]] i przywraca Ci ilość punktów Życia równą zadanym obrażeniom.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Przywróć sobie Życie równe zadanym obrażeniom.",
          },
        ],
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "pocisk, prawdziwe",
        Obrażenia: "1d8+1/20 SPT [Śmierć]",
        "Czas rzucania": "0,5 tury",
        Koszt: "3 Energii, 5 Mocy Runicznej",
        Zasięg: "6+1/20 SPT",
        Szansa: "UM+15",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
          {
            resource: "runicPower",
            amount: 5,
          },
        ],
        range: {
          base: 6,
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
      id: "ability:czarna_ksiega_smierci:cios_smierci",
      kind: "ability",
      name: "Cios Śmierci",
      page: 401,
      text: "Wzmacniasz swój kolejny [[atak podstawowy|keyword:atak_podstawowy]] mrocznymi mocami. Trafienie tym ciosem sprawia, że przywracasz sobie 2 punkty Życia i Energii. Szansa na [[trafienie krytyczne|keyword:trafienie_krytyczne]] tego ciosu jest zwiększona o 15%. Jeśli cios trafi krytycznie, otrzymasz dodatkowo Osłonę o wartości 1/15 SPT + 1/15 STA do początku swojej następnej tury (jeśli objęty już jesteś osłoną, zwiększy się ona o tę wartość). Można użyć maksymalnie raz na turę.",
      combat: {
        effect: {
          kind: "buff",
          consumedBy: {
            kind: "basicAttack",
          },
          noManualExit: true,
          bonuses: [
            {
              kind: "critRange",
              scope: {
                kind: "basicAttack",
              },
              amount: 15,
            },
          ],
          triggers: [
            {
              on: "hit",
              scope: {
                kind: "basicAttack",
              },
              gain: [
                {
                  pool: {
                    resource: "health",
                  },
                  amount: 2,
                },
                {
                  pool: {
                    resource: "energy",
                  },
                  amount: 2,
                },
              ],
            },
          ],
        },
        pending: [
          {
            need: "buff",
            note: "Krytyk wzmocnionego ataku dodaje Osłonę 1/15 SPT + 1/15 STA do początku kolejnej tury, również jeśli Osłona już działa.",
          },
        ],
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie ataku, osłona",
        "Czas rzucania": "darmowa",
        Koszt: "4 Mocy Runicznej",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "runicPower",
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
      id: "ability:czarna_ksiega_smierci:reka_cieni",
      kind: "ability",
      name: "Ręka Cieni",
      page: 401,
      text: "Próbujesz przyciągnąć do siebie cel (duży lub mniejszy) wbrew jego woli. Wykonujesz przeciwstawny rzut na szansę zdolności przeciw „Wytrzymałości” celu. Za każdy stopień przewagi w teście, przyciągasz przeciwnika o 1j. w twoją stronę.",
      combat: {},
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe",
        "Czas rzucania": "darmowe",
        Koszt: "3 Energii, 1 Mocy Runicznej",
        Zasięg: "6+1/20 SPT",
        Szansa: "UM+15",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
          {
            resource: "runicPower",
            amount: 1,
          },
        ],
        range: {
          base: 6,
          scale: {
            characteristic: "SPT",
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
      id: "ability:czarna_ksiega_smierci:zamarzniete_pustkowia",
      kind: "ability",
      name: "Zamarznięte Pustkowia",
      page: 401,
      text: "Otaczasz się lodowatą wichurą. Wszystkie istoty na sąsiednich polach otrzymują na początku swojej tury obrażenia [[przebijające|keyword:przebijajace]]. Jeśli otrzyma jednorazowo 4 lub więcej obrażeń od tej zdolności, jego szansa na sukces kolejnej akcji spada o 10. Utrzymuje się maksymalnie 3 tury (licząc od kolejnej tury rycerza, do końca ostatniej tury).",
      combat: {
        effect: {
          kind: "sustained",
          duration: {
            turns: 4,
          },
          upkeep: {
            at: "turnStart",
            cost: [
              {
                resource: "runicPower",
                amount: 1,
              },
            ],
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
              note: "Sąsiednie istoty otrzymują obrażenia na początku swojej tury. Od 4 obrażeń w jednej instancji: −10 do sukcesu ich kolejnej akcji.",
            },
          ],
        },
        pending: [
          {
            need: "upkeep",
            note: "Po aktywacji maksymalnie 3 kolejne tury podtrzymania, każda zaczyna się testem UM+25.",
          },
        ],
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, podtrzymywane (3), przebijające",
        "Czas rzucania": "darmowe",
        Obrażenia: "1d4+1/20 SPT [Lód]",
        Koszt:
          "4 Energii, 1 Mocy Runicznej (aktywacja) / 1 Mocy Runicznej (podtrzymywanie)",
        Szansa:
          "UM+15 (aktywacja), UM+25 (na początku każdej tury podtrzymania)",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
          {
            resource: "runicPower",
            amount: 1,
          },
        ],
      },
      mechanics: {
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:czarna_ksiega_smierci:unicestwienie",
      kind: "ability",
      name: "Unicestwienie",
      page: 402,
      text: "Postać wyprowadza bezwzględny cios w walce wręcz, który jest niemożliwy do zniweczenia blokiem czy reakcją. Każdy trafiony atak podstawowy (wykonano rzut na obrażenia) zwiększa szansę na sukces najbliższego użycia tej zdolności o +5, jak również zmniejsza koszt jej Energii o 1 (bonusy mijają po 1 minucie bez wyprowadzenia [[ataku podstawowego|keyword:atak_podstawowy]]).",
      combat: {
        pending: [
          {
            need: "counter",
            note: "Każdy trafiony atak podstawowy kumuluje +5 do sukcesu i −1 Energii dla najbliższego Unicestwienia. Reset po 1 minucie bez ataku podstawowego.",
          },
        ],
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "uderzenie",
        Obrażenia: "1d6+6 [fizyczne]",
        "Czas rzucania": "darmowe",
        Koszt: "8 Energii, 2 Życia, 1 Mocy Runicznej",
        Szansa: "WS + MBB – 30",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 8,
          },
          {
            resource: "health",
            amount: 2,
          },
          {
            resource: "runicPower",
            amount: 1,
          },
        ],
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:czarna_ksiega_smierci:tarcza_antymagiczna",
      kind: "ability",
      name: "Tarcza Antymagiczna",
      page: 402,
      text: "Kiedy twoje życie spadnie poniżej 25% wartości maksymalnej, otrzymujesz Tarczę Antymagiczna. Tarcza może pochłonąć wszystkie obrażenia magiczne (łącznie z [[prawdziwymi|keyword:prawdziwe]]) do wartości 10+1/5 SPT, jak również chroni przed efektami kontroli tłumu. Utrzymuje się do początku następnej tury Rycerza Śmierci. Może aktywować się raz na godzinę.",
      combat: {
        pending: [
          {
            need: "buff",
            note: "Po spadku Życia poniżej 25%, raz na godzinę do początku następnej tury: pochłoń do 10+1/5 SPT obrażeń magicznych, także prawdziwych, i chroń przed kontrolą tłumu.",
          },
        ],
      },
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:czarna_ksiega_smierci:wir_smierci",
      kind: "ability",
      name: "Wir Śmierci",
      page: 402,
      text: "Modyfikator obrażeń twoich ataków bronią jednoręczną do walki wręcz korzystającej z Siły rośnie do +1/15 STR [zamiast być równy +1/20 STR]. Jeśli korzystasz z dwóch broni jednoręcznych, możesz zwiększyć koszt Ciosu Krzyżowca o 2 Energii, by ten objął swoim efektem ataki obiema z broni.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
      requirements: ["zdolność „Walka oburącz”; STR >= 35"],
      combat: {
        pending: [
          {
            need: "waysOfUse",
            note: "Z dwiema broniami jednoręcznymi możesz dopłacić 2 Energii do Ciosu Krzyżowca, by wzmocnić ataki obu broni.",
          },
        ],
        passive: [
          {
            kind: "reminder",
            note: "Jednoręczna broń do walki wręcz korzystająca z Siły: modyfikator obrażeń 1/15 STR zamiast 1/20 STR.",
          },
        ],
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:czarna_ksiega_smierci:walka_oburacz"],
          },
          {
            kind: "stat",
            stats: ["STR"],
            min: 35,
          },
        ],
      ],
    },
    {
      id: "ability:czarna_ksiega_smierci:cios_rycerza_smierci",
      kind: "ability",
      name: "Cios Rycerza Śmierci",
      page: 402,
      text: "Twój „Cios Krzyżowca” otrzymuje jeden z bonusów [zależny od bonusu ze ścieżki poziomu 11-tego]:\n- Moc Krwi – „Cios w Serce”: Jeśli atak wzmocniony „Ciosem Krzyżowca” trafi cel [nie zostanie sparowany lub zablokowany], Rycerz Śmierci regeneruje 1 punkt Życia (2 punkty Życia w przypadku broni dwuręcznej). [[Trafienie krytyczne|keyword:trafienie_krytyczne]] [[atakiem podstawowym|keyword:atak_podstawowy]] wzmocnionym „Ciosem Krzyżowca” przywraca dodatkowo 1 punkt Życia.\n- Moc Mrozu – „Mroźny Cios”: Usuwa koszt Energii „Ciosu Krzyżowca”. Jeśli cel trafiony „Ciosem Krzyżowca” opuści twoją strefę kontroli, możesz wyprowadzić w niego atak okazji bez kosztu reakcji. Jeśli cel zostanie trafiony tym atakiem okazji, zatrzyma się, a jego prędkość ruchów do początku jego następnej tury zostanie ustawiona na 0 (o ile jest duży lub mniejszy).\n- Moc Nieczysta – „Cios Plagi”: [[Cios Krzyżowca|ability:pomsta:cios_krzyzowca]] staje się akcją darmową, której użycia można podjąć jedynie raz na turę, a szansa na sukces zdolności jest mniejsza o 10. Zmniejsza bonus do obrażeń zapewniany przez „Cios Krzyżowca” o 1. Trafiony atak wzmocniony „Ciosem Krzyżowca” przywraca Rycerzowi Śmierci 1 punkt Energii.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Moc Mrozu: jeśli cel trafiony Ciosem Krzyżowca opuści strefę kontroli, wykonaj atak okazji bez wydawania reakcji. Trafienie zatrzymuje cel duży lub mniejszy i zeruje ruch do początku jego kolejnej tury.",
          },
          {
            kind: "abilityNote",
            abilityIds: ["ability:pomsta:cios_krzyzowca"],
            note: "Moc Nieczysta: najwyżej raz na turę, −10 do sukcesu, bonus do obrażeń mniejszy o 1",
          },
        ],
        pending: [
          {
            need: "trigger",
            note: "Moc Krwi: po trafieniu wzmocnionym atakiem odzyskaj 1 Życia, lub 2 bronią dwuręczną, i dodatkowo 1 przy krytyku. Moc Nieczysta: po trafieniu wzmocnionym atakiem odzyskaj 1 Energii.",
          },
        ],
      },
      grants: [
        {
          kind: "modifyAbility",
          abilityId: "ability:pomsta:cios_krzyzowca",
          ops: [
            {
              op: "setCost",
              resource: "energy",
              amount: 0,
            },
          ],
          when: {
            has: "pathOption:paladyn:rycerz_smierci:11:moc_mrozu",
          },
        },
        {
          kind: "modifyAbility",
          abilityId: "ability:pomsta:cios_krzyzowca",
          ops: [
            {
              op: "setCastTime",
              castTime: {
                free: true,
              },
            },
          ],
          when: {
            has: "pathOption:paladyn:rycerz_smierci:11:moc_nieczysta",
          },
        },
      ],
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:czarna_ksiega_smierci:runy_smierci",
      kind: "ability",
      name: "Runy Śmierci",
      page: 402,
      text: "Pasywna: Zwiększa maksymalną ilość Mocy Runicznej o 4. Za każdym razem, kiedy w promieniu 10 j. ginie istota (posiadająca duszę), generujesz dodatkowy punkt (1) Energii Runicznej. Aktywna: Chwytasz duszę wroga który stracił przytomność jednak nadal żyje, zadając jej dotkliwe obrażenia [[przebijające|keyword:przebijajace]]. Można użyć 1 raz na cel na dzień.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Odzyskaj 1 Mocy Runicznej za śmierć istoty z duszą w promieniu 10 j. Aktywnej zdolności użyj najwyżej 1 raz dziennie na konkretnym celu.",
          },
        ],
        pending: [
          {
            need: "passive",
            note: "Maksymalna Moc Runiczna +4.",
          },
        ],
      },
      circle: 3,
      activation: "pasywna/aktywna",
      fields: {
        Typ: "natychmiastowe, przebijające",
        Obrażenia: "1d12+1/10 SPT [Śmierć]",
        "Czas rzucania": "darmowe",
        Koszt: "2 Energii",
        Zasięg: "3",
        Szansa: "UM+20",
        Odnowienie: "raz na dzień na cel",
      },
      puCost: 2,
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        range: {
          base: 3,
        },
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:czarna_ksiega_smierci:zbeszczeszczajace_objecia",
      kind: "ability",
      name: "Zbeszczeszczające Objęcia",
      page: 402,
      text: "Zdolność „Konsekracja” otrzymuje jeden z bonusów [zależny od bonusu ze ścieżki poziomu 11-tego]:\n- Moc Krwi – „Zagotowanie Krwi”: zdolność „Konsekracja” nie jest już zdolnością działającą na obszar (4), a zamiast tego jest zdolnością typu [[rozbłysk|keyword:rozblysk]] (która działa jednak jedynie na wybrane przez Rycerza Śmierci cele). Czas rzucania „Konsekracji” zostaje skrócony do 0,5 tury, a jej koszt zmniejszony o 1 Energii za każdy trafiony cel. Każda istota trafiona „Konsekracją” zwiększa obrażenia kolejnego trafionego [[ataku podstawowego|keyword:atak_podstawowy]] o +1 (efekt kumuluje się do maksymalnie +5 i utrzymuje się do 1 minuty).\n- Moc Nieczysta – „Śmierć i Rozkład”: zwiększa obszar „Konsekracji” do obszarowe (7). Wszystkie cele, które otrzymały obrażenia od zdolności otrzymują na początku 3 swoich kolejnych tur 1/15 SPT punktów obrażeń [[prawdziwych|keyword:prawdziwe]] (kolejne nałożenia efektu odświeżają czas działania, wartość obrażeń natomiast nie kumuluje się). Zmniejsza koszt Energii „Konsekracji” o 2 punkty.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Moc Krwi: Konsekracja to rozbłysk na wybrane cele zamiast obszaru (4). Moc Nieczysta: obszar (7); trafieni otrzymują po 1/15 SPT prawdziwych obrażeń przez 3 tury, ponowne trafienie tylko odświeża efekt.",
          },
          {
            kind: "abilityNote",
            abilityIds: ["ability:ochrona:konsekracja"],
            note: "Moc Krwi: czas rzucania 0,5 tury, koszt −1 Energii za każdy trafiony cel",
          },
        ],
        pending: [
          {
            need: "counter",
            note: "Moc Krwi: +1 obrażeń kolejnego trafionego ataku podstawowego za każde trafienie Konsekracją, do +5 przez 1 minutę.",
          },
        ],
      },
      grants: [
        {
          kind: "modifyAbility",
          abilityId: "ability:ochrona:konsekracja",
          ops: [
            {
              op: "setCastTime",
              castTime: {
                turns: 0.5,
              },
            },
          ],
          when: {
            has: "pathOption:paladyn:rycerz_smierci:11:moc_krwi",
          },
        },
        {
          kind: "modifyAbility",
          abilityId: "ability:ochrona:konsekracja",
          ops: [
            {
              op: "addCost",
              resource: "energy",
              amount: -2,
            },
          ],
          when: {
            has: "pathOption:paladyn:rycerz_smierci:11:moc_nieczysta",
          },
        },
      ],
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:czarna_ksiega_smierci:natarcie_lodowca",
      kind: "ability",
      name: "Natarcie Lodowca",
      page: 403,
      text: "Trafienie pojedynczego wroga przy pomocy [[ataku podstawowego|keyword:atak_podstawowy]] dwa razy w przeciągu tury (wykonane zostały rzuty na obrażenia), powoduje generację 1 ładunku „Lodowych Sopli”.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
      requirements: [
        "zdolności „Walka oburącz”, „Moc Mrozu”; umiejętność zaawansowana Sztuka Magiczna (2)",
      ],
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Jeśli trafisz tego samego wroga 2 razy atakiem podstawowym w jednej turze, dodaj 1 ładunek Lodowych Sopli.",
          },
        ],
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: [
              "ability:czarna_ksiega_smierci:walka_oburacz",
              "pathOption:paladyn:rycerz_smierci:11:moc_mrozu",
            ],
          },
          {
            kind: "skill",
            skillId: "skill:sztuka_magiczna",
            rank: 2,
          },
        ],
      ],
    },
    {
      id: "ability:czarna_ksiega_smierci:nieczysta_aura",
      kind: "ability",
      name: "Nieczysta Aura",
      page: 403,
      text: "Wrogowie, którzy sąsiadują z Rycerzem Śmierci, mają swój Pancerz zredukowany o 1. Sojusznicy, którzy sąsiadują z Rycerzem Śmierci, regenerują pasywnie 1 punkt Życia na początku swojej tury. Efekt działa dopóki Rycerz Śmierci jest przytomny.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Dopóki Rycerz Śmierci jest przytomny, sąsiadujący wrogowie mają −1 Pancerza, a sąsiadujący sojusznicy odzyskują 1 Życia na początku własnej tury.",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:czarna_ksiega_smierci:mroczne_porazenie",
      kind: "ability",
      name: "Mroczne Porażenie",
      page: 404,
      text: "Zdolność „Święte [[Porażenie|ability:swiatlo_kaplana:porazenie]]” otrzymuje jeden z bonusów [zależny od bonusu ze ścieżki poziomu 11-tego]:\n- Moc Mrozu – „Ugryzienie Zimy”: zdolność „Święte Porażenie” zadaje obrażenia zwiększone o 1/15 INT, ale koszt jej użycia wzrasta o 1 Energii. Jeśli cel zdolności jest [[spowolniony|keyword:spowolnienie_x_y]], zdolność ma 40% szansy na zadanie 150% obrażeń i wygenerowanie dodatkowego ładunku „Lodowych Sopli” (rzut na sukces zdolności w zakresie od 01 do 40). Zdolności można użyć z sukcesem nie częściej niż raz na 3 tury.\n- Moc Nieczysta – „Fala Zarazy”: wartość Pancerza celu trafionego przez „Święte Porażenie” (wykonany rzut na obrażenia) zostaje zmniejszona o 1 do początku kolejnej tury Rycerza Śmierci [redukcja Pancerza nalicza się po otrzymaniu obrażeń, więc nie obejmuje jeszcze obrażeń od tej zdolności). Na początku swojej kolejnej tury cel trafiony przez „Święte Porażenie” otrzyma 1d4+1/10 poziomu obrażeń [[prawdziwych|keyword:prawdziwe]]. Zdolności można użyć z sukcesem nie częściej niż raz na 3 tury.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Moc Mrozu: przy spowolnionym celu rzut 01–40 zadaje 150% obrażeń i dodaje 1 Lodowy Sopel. Moc Nieczysta: trafiony cel ma −1 Pancerza do początku następnej tury Rycerza i otrzymuje 1d4+1/10 poziomu prawdziwych obrażeń na początku swojej kolejnej tury.",
          },
          {
            kind: "abilityNote",
            abilityIds: ["ability:swiatlo_kaplana:porazenie"],
            note: "Moc Mrozu: +1/15 INT obrażeń i +1 Energii kosztu; Moc Mrozu i Moc Nieczysta: sukces najwyżej raz na 3 tury",
          },
        ],
      },
      grants: [
        {
          kind: "modifyAbility",
          abilityId: "ability:pomsta:swiete_porazenie",
          ops: [
            {
              op: "addCost",
              resource: "energy",
              amount: 1,
            },
          ],
          when: {
            has: "pathOption:paladyn:rycerz_smierci:11:moc_mrozu",
          },
        },
      ],
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:czarna_ksiega_smierci:ostateczne_unicestwienie",
      kind: "ability",
      name: "Ostateczne Unicestwienie",
      page: 404,
      text: "Zdolność „Unicestwienie” otrzymuje jeden z bonusów [zależny od bonusu ze ścieżki poziomu 11-tego]: Moc Krwi – „Rzeźnia”: jeśli cel został trafiony „Unicestwieniem” (wykonano rzut na obrażenia), Rycerz Śmierci odzyskuje 1d6 punktów Życia (wartość z kości z rzutu na obrażenia zdolności). Moc Mrozu – „Okrutny Mróz”: „Unicestwienie” może zostać jako akcja darmowa wzmocnione zdolnością „Cios Krzyżowca” . Cel trafiony „Unicestwieniem” (wykonano rzut na obrażenia) zostaje [[spowolniony|keyword:spowolnienie_x_y]] (2,1).",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Moc Mrozu: trafiony cel zostaje spowolniony (2,1).",
          },
          {
            kind: "reminder",
            note: "Moc Krwi: odzyskujesz tyle Życia, ile wyrzuciła kość 1d6 w rzucie na obrażenia (popraw w powiadomieniu).",
          },
          {
            kind: "abilityNote",
            abilityIds: ["ability:czarna_ksiega_smierci:unicestwienie"],
            note: "Moc Mrozu: Cios Krzyżowca może wzmocnić Unicestwienie jako akcja darmowa",
          },
        ],
        triggers: [
          {
            on: "manual",
            label: "Moc Krwi: trafienie Unicestwieniem",
            gain: [{ pool: { resource: "health" }, amount: "1d6" }],
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:czarna_ksiega_smierci:sciezka_mrozu",
      kind: "ability",
      name: "Ścieżka Mrozu",
      page: 404,
      text: "Otacza Cię przeraźliwe Zimno. Na okres działania zdolności zamrażasz całą wodę w promieniu 3 jednostek od siebie. W przypadku zamrażania powierzchni większych akwenów, grubość pokrywy lodowej wynosi 1 metr.",
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 10 },
          bonuses: [
            {
              kind: "reminder",
              note: "Zamrażasz wodę w promieniu 3 j. Grubość lodu na większych akwenach: 1 m.",
            },
          ],
        },
        ways: [
          {
            id: "rzucenie",
            label: "Rzuć",
            mechanics: {
              cost: [{ resource: "energy", amount: 5 }],
              castTime: { turns: 0.5 },
            },
          },
          {
            id: "przedluzenie",
            label: "Przedłuż bez rzutu",
            mechanics: { cost: [], castTime: { free: true } },
          },
        ],
      },
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "0,5 tury",
        "Czas działania":
          "10 tur [można przedłużać jako akcję darmową, bez potrzeby rzutu na sukces akcji]",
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
          turns: 0.5,
        },
      },
    },
  ],
};

export default data;
